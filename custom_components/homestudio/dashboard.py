"""Independent dashboard layout storage. No Lovelace files are modified."""

from __future__ import annotations

import asyncio
from datetime import date
import json
import math
from typing import Any

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store
import voluptuous as vol

from .const import DOMAIN

_KEY = f"{DOMAIN}.dashboard"
_ID = vol.All(str, vol.Match(r"^[A-Za-z0-9_-]{1,64}$"))
_TITLE = vol.All(str, vol.Length(max=120))
_NUMBER = vol.All(vol.Coerce(float), lambda n: n if math.isfinite(n) else _invalid_number(), vol.Range(min=0, max=100))


def _waste_date(value):
    try:
        parsed = date.fromisoformat(value)
    except ValueError as exc:
        raise vol.Invalid("Invalid collection date") from exc
    if parsed.isoformat() != value:
        raise vol.Invalid("Expected YYYY-MM-DD")
    return value


def _invalid_number():
    raise vol.Invalid("Number must be finite")


def _bounds(value):
    b = vol.Schema({vol.Required(k): _NUMBER for k in ("x", "y", "width", "height")})(value)
    if b["width"] < 1 or b["height"] < 1 or b["x"] + b["width"] > 100.000001 or b["y"] + b["height"] > 100.000001:
        raise vol.Invalid("Widget is outside canvas")
    return b


def _card_config(value):
    if not isinstance(value, dict) or not isinstance(value.get("type"), str) or not value["type"]:
        raise vol.Invalid("Card type required")
    if "dashboard-card" in value["type"] or "dashboard-panel" in value["type"]:
        raise vol.Invalid("Recursive dashboard")
    try:
        encoded = json.dumps(value, allow_nan=False)
    except (ValueError, TypeError, RecursionError) as err:
        raise vol.Invalid("Invalid card configuration") from err
    if len(encoded) > 20000:
        raise vol.Invalid("Card configuration too large")
    return value


_COLOR = vol.All(str, vol.Match(r"^#[0-9A-Fa-f]{6}$"))


def _finite_range(minimum, maximum):
    return vol.All(
        vol.Coerce(float), lambda n: n if math.isfinite(n) else _invalid_number(), vol.Range(min=minimum, max=maximum)
    )


_START_VIEW = vol.Schema(
    {
        vol.Required("theta"): _finite_range(-math.pi, math.pi),
        vol.Required("phi"): _finite_range(0, math.pi),
        vol.Required("radius"): _finite_range(0.001, 100000),
        vol.Required("target"): {vol.Required(axis): _finite_range(-100000, 100000) for axis in ("x", "y", "z")},
    }
)

_VIEW = vol.Schema(
    {
        vol.Optional("studio_transparent"): bool,
        vol.Optional("idle_return"): vol.All(int, vol.Range(min=0, max=86400)),
        vol.Optional("start_view"): vol.Any(None, _START_VIEW),
        vol.Optional("start_floor"): vol.Any(None, _ID),
        **{
            vol.Optional(k): bool
            for k in (
                "explode",
                "surroundings",
                "room_names",
                "floor_thumbs",
                "controls",
                "room_panel",
                "roof_fade",
                "angle_lock",
                "view_only",
                "energy",
                "flows",
                "weather",
                "walk",
                "marker_names",
            )
        },
        vol.Optional("thermal_mode"): vol.In(["normal", "focus", "off"]),
        vol.Optional("roof_mode"): vol.In(["auto", "always", "hidden", "manual"]),
        vol.Optional("roof_animation"): bool,
        vol.Optional("roof_fade_only"): bool,
        vol.Optional("roof_duration"): _finite_range(0, 3000),
        vol.Optional("roof_lift"): _finite_range(0, 6),
        vol.Optional("roof_fade_start"): _finite_range(0, 95),
        vol.Optional("roof_fade_range"): _finite_range(1, 100),
        vol.Optional("theme"): vol.All(str, vol.Length(max=40)),
        vol.Optional("zoom_style"): vol.All(str, vol.Length(max=40)),
        vol.Optional("weather_entity"): vol.All(str, vol.Length(max=255)),
        vol.Optional("accent"): _COLOR,
        vol.Optional("quality"): vol.In(["auto", "low", "high"]),
        vol.Optional("markers"): vol.In(["none", "important", "all", "room"]),
        vol.Optional("walls"): vol.In(["auto", "cut"]),
        vol.Optional("floor_stack"): vol.In(["dim", "stacked", "single"]),
        vol.Optional("heatmap"): vol.In(["none", "temperature", "humidity", "co2", "values"]),
    }
)
# A dashboard action is explicit, local to Home Assistant, and never arbitrary JavaScript.
_ACTION = vol.Any(
    vol.Schema({vol.Required("kind"): "page", vol.Required("pageId"): _ID}),
    vol.Schema(
        {
            vol.Required("kind"): "more-info",
            vol.Required("entityId"): vol.All(str, vol.Length(max=255), vol.Match(r"^[a-z0-9_]+\.[a-z0-9_]+\Z")),
        }
    ),
    vol.Schema(
        {
            vol.Required("kind"): "toggle",
            vol.Required("entityId"): vol.All(
                str, vol.Length(max=255), vol.Match(r"^(?:light|switch|fan|input_boolean)\.[a-z0-9_]+\Z")
            ),
        }
    ),
    vol.Schema(
        {
            vol.Required("kind"): "scene",
            vol.Required("entityId"): vol.All(str, vol.Length(max=255), vol.Match(r"^scene\.[a-z0-9_]+\Z")),
        }
    ),
    vol.Schema(
        {
            vol.Required("kind"): "navigate",
            vol.Required("path"): vol.All(str, vol.Length(max=512), vol.Match(r"^/(?!/)[^\\\x00-\x20]*\Z")),
        }
    ),
)
_NAVIGATION_ITEM = vol.Schema(
    {
        vol.Required("id"): _ID,
        vol.Required("title"): _TITLE,
        vol.Optional("icon"): vol.All(str, vol.Length(max=100)),
        vol.Required("action"): _ACTION,
    }
)
_NAVIGATION = vol.Schema(
    {
        vol.Required("position"): vol.In(["top", "bottom", "left", "right"]),
        vol.Required("items"): vol.All([_NAVIGATION_ITEM], vol.Length(max=12)),
    }
)
_WIDGET = vol.Schema(
    {
        vol.Required("id"): _ID,
        vol.Required("kind"): vol.In(
            [
                "building",
                "sensor",
                "clock",
                "weather",
                "text",
                "navigation",
                "sidebar",
                "chart",
                "ha-card",
                "entities",
                "gauge",
                "settings",
            ]
        ),
        vol.Required("title"): _TITLE,
        vol.Required("bounds"): _bounds,
        vol.Optional("responsive"): {vol.In(["desktop", "tablet", "phone"]): _bounds},
        vol.Optional("entityId"): vol.All(str, vol.Length(max=255)),
        vol.Optional("text"): vol.All(str, vol.Length(max=2000)),
        vol.Optional("targetPageId"): _ID,
        vol.Optional("action"): _ACTION,
        vol.Optional("planId"): _ID,
        vol.Optional("floorId"): _ID,
        vol.Optional("roomIds"): vol.All([_ID], vol.Length(max=200)),
        vol.Optional("showRoof"): bool,
        vol.Optional("showFurniture"): bool,
        vol.Optional("transparent"): bool,
        vol.Optional("view"): _VIEW,
        vol.Optional("appearance"): {
            vol.Optional("background"): _COLOR,
            vol.Optional("color"): _COLOR,
            vol.Optional("radius"): vol.All(vol.Coerce(float), vol.Range(min=0, max=40)),
            vol.Optional("fontScale"): vol.All(vol.Coerce(float), vol.Range(min=0.5, max=2.5)),
            vol.Optional("opacity"): vol.All(vol.Coerce(float), vol.Range(min=0, max=1)),
        },
        vol.Optional("entities"): vol.All([vol.All(str, vol.Length(max=255))], vol.Length(max=30)),
        vol.Optional("targetWidgetId"): _ID,
        vol.Optional("min"): vol.All(vol.Coerce(float), vol.Range(min=-1000000000, max=1000000000)),
        vol.Optional("max"): vol.All(vol.Coerce(float), vol.Range(min=-1000000000, max=1000000000)),
        vol.Optional("icon"): vol.All(str, vol.Length(max=100)),
        vol.Optional("showTitle"): bool,
        vol.Optional("cardConfig"): _card_config,
    }
)
_DOCK_ACTIONS = (
    "reset",
    "roof",
    "furniture",
    "heat",
    "settings",
    "top",
    "fit",
    "plus",
    "minus",
    "search",
    "expand",
    "explode",
)
_DOCK_BUTTON = vol.Schema(
    {
        vol.Required("action"): vol.In(_DOCK_ACTIONS),
        vol.Optional("icon"): vol.In((*_DOCK_ACTIONS, "home", "building", "floor", "grid", "sun", "menu")),
        vol.Optional("label"): vol.All(str, vol.Length(min=1, max=40)),
        vol.Optional("visible"): bool,
        vol.Optional("showLabel"): bool,
    }
)
_INFO_ENTITY = vol.Any("", vol.All(str, vol.Length(max=255), vol.Match(r"^[a-z0-9_]+\.[a-z0-9_]+\Z")))
_INFO_ICON = vol.Any("", vol.All(str, vol.Match(r"^mdi:[a-z0-9-]{1,80}\Z")))
_INFO_ROW = vol.Schema(
    {
        vol.Required("id"): _ID,
        vol.Required("type"): vol.In(["value", "button", "chart", "icon"]),
        vol.Required("entity"): _INFO_ENTITY,
        vol.Optional("label"): _TITLE,
        vol.Optional("icon"): _INFO_ICON,
        vol.Optional("action"): vol.In(["more-info", "toggle", "scene"]),
        vol.Optional("box"): {vol.Required(k): _finite_range(0, 100) for k in ("x", "y", "w", "h")},
        vol.Optional("slot"): vol.All(int, vol.Range(min=0, max=35)),
        vol.Optional("span"): vol.All(int, vol.Range(min=1, max=3)),
        vol.Optional("iconOnly"): bool,
        vol.Optional("effect"): vol.In(["none", "glow", "pulse"]),
        vol.Optional("part"): vol.In(["both", "icon", "text"]),
        vol.Optional("when"): vol.In(["above", "below", "on", "always"]),
        vol.Optional("threshold"): _finite_range(-1e9, 1e9),
        vol.Optional("source"): _INFO_ENTITY,
        vol.Optional("iconPosition"): vol.In(["inherit", "left", "top", "none"]),
    }
)
_CARD_ACTIONS = ("none", "details", "energy", "heat", "home", "building")
_CARD_FIELDS = {
    vol.Required("id"): _ID,
    vol.Required("title"): _TITLE,
    vol.Optional("icon"): _INFO_ICON,
    vol.Required("kind"): vol.In(["pin", "card"]),
    vol.Optional("width"): _finite_range(120, 420),
    vol.Optional("height"): _finite_range(0, 600),
    vol.Optional("layout"): vol.In(["grid", "free"]),
    vol.Optional("tap"): vol.In(_CARD_ACTIONS),
    vol.Optional("opacity"): _finite_range(15, 100),
    vol.Optional("size"): _finite_range(80, 140),
    vol.Optional("columns"): vol.In([1, 2, 3]),
    vol.Optional("background"): _COLOR,
    vol.Optional("foreground"): _COLOR,
    vol.Optional("accent"): _COLOR,
    vol.Optional("iconPosition"): vol.In(["left", "top"]),
    vol.Required("rows"): vol.All([_INFO_ROW], vol.Length(max=12)),
    vol.Optional("design"): vol.In(["classic", "glass", "ink", "paper", "tide"]),
    vol.Optional("solar"): bool,
    vol.Optional("collector"): vol.All(str, vol.Length(max=200)),
    vol.Optional("arrow"): vol.In(["same", *_CARD_ACTIONS]),
}
_INFO_PIN = vol.Schema(
    {
        **_CARD_FIELDS,
        vol.Required("scene"): _ID,
        vol.Optional("building"): vol.Any("", _ID),
        vol.Optional("floor"): vol.All(str, vol.Length(max=160)),
        vol.Optional("attachment"): vol.In(["auto", "world", "floor", "roof"]),
        vol.Optional("roofKey"): vol.All(str, vol.Length(max=200)),
        vol.Required("x"): _finite_range(-100000, 100000),
        vol.Required("y"): _finite_range(-100000, 100000),
        vol.Required("z"): _finite_range(-100000, 100000),
        vol.Required("visibility"): vol.In(["all", "overview", "floor", "heat", "normal"]),
        vol.Required("distance"): _finite_range(0, 200),
        vol.Optional("occlusion"): bool,
        vol.Optional("stem"): bool,
    }
)


def _home_frame(value):
    frame = vol.Schema(
        {
            vol.Required("x"): _finite_range(0, 70),
            vol.Required("y"): _finite_range(0, 36000),
            vol.Required("w"): _finite_range(30, 100),
            vol.Required("h"): _finite_range(60, 600),
        }
    )(value)
    if frame["x"] + frame["w"] > 100:
        raise vol.Invalid("Card is outside the sidebar")
    return frame


_HOME_CARD = vol.Schema({**_CARD_FIELDS, vol.Required("frame"): _home_frame})
_CHROME = vol.Schema(
    {
        vol.Optional("homeCards"): vol.All([_HOME_CARD], vol.Length(max=24)),
        vol.Optional("infoPins"): vol.All([_INFO_PIN], vol.Length(max=24)),
        vol.Optional("wallTransparency"): _finite_range(0, 100),
        vol.Optional("roofTransparency"): _finite_range(0, 100),
        vol.Optional("pathOpacity"): _NUMBER,
        vol.Optional("floorPinDistance"): _finite_range(2, 120),
        vol.Optional("wasteDates"): vol.All(
            [
                {
                    vol.Required("start"): vol.All(str, _waste_date),
                    vol.Required("summary"): vol.All(str, vol.Length(min=1, max=120)),
                }
            ],
            vol.Length(max=366),
        ),
        vol.Optional("wasteSources"): vol.All(
            [vol.All(str, vol.Length(max=255), vol.Match(r"^(calendar|sensor)\.[a-z0-9_]+\Z"))],
            vol.Length(max=12),
        ),
        vol.Optional("sidebarMode"): vol.In(["context", "overview"]),
        vol.Optional("floorPinOpacity"): _NUMBER,
        vol.Optional("floorPinSize"): _finite_range(75, 130),
        vol.Optional("thermalBadgeDistance"): _finite_range(0, 120),
        vol.Optional("thermalCardDistance"): _finite_range(0, 120),
        vol.Optional("thermalPipeDistance"): _finite_range(0, 120),
        vol.Optional("sidebarWidth"): _finite_range(220, 380),
        vol.Optional("headerMode"): vol.In(["floating", "classic"]),
        vol.Optional("headerAlign"): vol.In(["left", "center", "right"]),
        vol.Optional("headerSize"): _finite_range(75, 130),
        vol.Optional("headerGap"): _finite_range(4, 36),
        vol.Optional("headerOpacity"): _NUMBER,
        vol.Optional("greeting"): _TITLE,
        vol.Optional("dockPosition"): vol.In(["top", "bottom", "left", "right"]),
        vol.Optional("dockAlign"): vol.In(["start", "center", "end"]),
        vol.Optional("dockDirection"): vol.In(["horizontal", "vertical"]),
        vol.Optional("dockSize"): _finite_range(16, 32),
        vol.Optional("dockGap"): _finite_range(0, 20),
        vol.Optional("dockOpacity"): _NUMBER,
        vol.Optional("dockBlur"): _finite_range(0, 28),
        vol.Optional("dockColor"): _COLOR,
        vol.Optional("positions"): vol.Schema(
            {
                vol.Optional(key): {vol.Required("x"): _finite_range(0, 100), vol.Required("y"): _finite_range(0, 100)}
                for key in ("camera", "dock", "crumbs", "identity", "context", "navigation")
            }
        ),
        vol.Optional("cameraButtons"): vol.All([_DOCK_BUTTON], vol.Length(max=12)),
        vol.Optional("buttons"): vol.All([_DOCK_BUTTON], vol.Length(max=12)),
        **{
            vol.Optional(key): bool
            for key in (
                "showFloorPins",
                "showHomeStatus",
                "showWaste",
                "showKiosk",
                "headerGlass",
                "headerShadow",
                "showTitle",
                "showGreeting",
                "showClock",
                "showDate",
                "showWeather",
                "dockShadow",
                "compactEffects",
            )
        },
    }
)
_PAGE = vol.Schema(
    {
        vol.Required("id"): _ID,
        vol.Required("title"): _TITLE,
        vol.Required("widgets"): vol.All([_WIDGET], vol.Length(max=80)),
        vol.Optional("chrome"): _CHROME,
        vol.Optional("presentation"): vol.In(["auto", "free", "overview"]),
    }
)
_LAYOUT = vol.Schema(
    {
        vol.Required("version"): 1,
        vol.Required("pages"): vol.All([_PAGE], vol.Length(min=1, max=20)),
        vol.Required("startPageId"): _ID,
        vol.Optional("displayLayout"): vol.In(["desktop", "tablet", "phone", "auto"]),
        vol.Optional("navigation"): _NAVIGATION,
        vol.Optional("kiosk"): bool,
        vol.Optional("background"): vol.All(str, vol.Match(r"^#[0-9A-Fa-f]{6}$")),
    }
)


def validate_layout(value):
    d = _LAYOUT(value)
    ids = {p["id"] for p in d["pages"]}
    if len(ids) != len(d["pages"]) or d["startPageId"] not in ids:
        raise vol.Invalid("Duplicate page ID or missing start page")
    for page in d["pages"]:
        if len({w["id"] for w in page["widgets"]}) != len(page["widgets"]):
            raise vol.Invalid("Duplicate widget ID")
        chrome = page.get("chrome", {})
        pins = chrome.get("infoPins", []) + chrome.get("homeCards", [])
        if len({pin["id"] for pin in pins}) != len(pins):
            raise vol.Invalid("Duplicate info pin ID")
        for pin in pins:
            if len({row["id"] for row in pin["rows"]}) != len(pin["rows"]):
                raise vol.Invalid("Duplicate info row ID")
            for row in pin["rows"]:
                if row["type"] == "button" and row["entity"]:
                    _ACTION({"kind": row.get("action", "more-info"), "entityId": row["entity"]})
        for widget in page["widgets"]:
            if widget.get("targetPageId") and widget["targetPageId"] not in ids:
                raise vol.Invalid("Missing navigation target")
            action = widget.get("action")
            if action and (widget["kind"] != "navigation" or "targetPageId" in widget):
                raise vol.Invalid("Only an explicit navigation widget may define an action")
            if action and action["kind"] == "page" and action["pageId"] not in ids:
                raise vol.Invalid("Missing navigation target")
    if navigation := d.get("navigation"):
        items = navigation["items"]
        if len({item["id"] for item in items}) != len(items):
            raise vol.Invalid("Duplicate navigation item ID")
        if any(item["action"]["kind"] == "page" and item["action"]["pageId"] not in ids for item in items):
            raise vol.Invalid("Missing navigation target")
    return d


def _initial():
    return {
        "version": 1,
        "startPageId": "home",
        "pages": [{"id": "home", "title": "Übersicht", "widgets": []}],
        "background": "#101827",
        "displayLayout": "tablet",
    }


class DashboardStore:
    def __init__(self, hass):
        self.store: Store[dict[str, Any]] = Store(hass, 1, _KEY)
        self.lock = asyncio.Lock()
        self.value = None

    async def load(self):
        if self.value is None:
            self.value = await self.store.async_load() or {"revision": 0, "layout": _initial()}
        return self.value


def _store(hass):
    if _KEY not in hass.data:
        hass.data[_KEY] = DashboardStore(hass)
    return hass.data[_KEY]


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/dashboard/get"})
@websocket_api.async_response
async def ws_dashboard_get(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    store = _store(hass)
    async with store.lock:
        connection.send_result(msg["id"], await store.load())


@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/dashboard/save",
        vol.Required("layout"): validate_layout,
        vol.Required("base_revision"): vol.All(int, vol.Range(min=0)),
    }
)
@websocket_api.require_admin
@websocket_api.async_response
async def ws_dashboard_save(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    store = _store(hass)
    async with store.lock:
        current = await store.load()
        if current["revision"] != msg["base_revision"]:
            connection.send_error(msg["id"], "stale_dashboard", "Dashboard changed elsewhere. Reload before saving.")
            return
        value = {"revision": current["revision"] + 1, "layout": msg["layout"]}
        await store.store.async_save(value)
        store.value = value
        connection.send_result(msg["id"], value)
