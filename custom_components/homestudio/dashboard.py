"""Independent dashboard layout storage. No Lovelace files are modified."""
from __future__ import annotations

import asyncio
import math
from typing import Any

import voluptuous as vol
from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import DOMAIN

_KEY = f"{DOMAIN}.dashboard"
_ID = vol.All(str, vol.Match(r"^[A-Za-z0-9_-]{1,64}$"))
_TITLE = vol.All(str, vol.Length(max=120))
_NUMBER = vol.All(vol.Coerce(float), lambda n: n if math.isfinite(n) else _invalid_number(), vol.Range(min=0, max=100))


def _invalid_number():
    raise vol.Invalid("Number must be finite")


def _bounds(value):
    b = vol.Schema({vol.Required(k): _NUMBER for k in ("x", "y", "width", "height")})(value)
    if b["width"] < 1 or b["height"] < 1 or b["x"] + b["width"] > 100.000001 or b["y"] + b["height"] > 100.000001:
        raise vol.Invalid("Widget is outside canvas")
    return b


_WIDGET = vol.Schema({
    vol.Required("id"): _ID,
    vol.Required("kind"): vol.In(["building", "sensor", "clock", "weather", "text", "navigation", "sidebar", "chart", "ha-card"]),
    vol.Required("title"): _TITLE,
    vol.Required("bounds"): _bounds,
    vol.Optional("responsive"): {vol.In(["desktop", "tablet", "phone"]): _bounds},
    vol.Optional("entityId"): vol.All(str, vol.Length(max=255)),
    vol.Optional("text"): vol.All(str, vol.Length(max=2000)),
    vol.Optional("targetPageId"): _ID,
    vol.Optional("planId"): _ID,
    vol.Optional("floorId"): _ID,
    vol.Optional("roomIds"): vol.All([_ID], vol.Length(max=200)),
    vol.Optional("showRoof"): bool,
    vol.Optional("showFurniture"): bool,
    vol.Optional("transparent"): bool,
})
_PAGE = vol.Schema({
    vol.Required("id"): _ID,
    vol.Required("title"): _TITLE,
    vol.Required("widgets"): vol.All([_WIDGET], vol.Length(max=80)),
})
_LAYOUT = vol.Schema({
    vol.Required("version"): 1,
    vol.Required("pages"): vol.All([_PAGE], vol.Length(min=1, max=20)),
    vol.Required("startPageId"): _ID,
    vol.Optional("displayLayout"): vol.In(["desktop", "tablet", "phone", "auto"]),
    vol.Optional("background"): vol.All(str, vol.Match(r"^#[0-9A-Fa-f]{6}$")),
})


def validate_layout(value):
    d = _LAYOUT(value)
    ids = {p["id"] for p in d["pages"]}
    if len(ids) != len(d["pages"]) or d["startPageId"] not in ids:
        raise vol.Invalid("Duplicate page ID or missing start page")
    for page in d["pages"]:
        if len({w["id"] for w in page["widgets"]}) != len(page["widgets"]):
            raise vol.Invalid("Duplicate widget ID")
        if any(w.get("targetPageId") and w["targetPageId"] not in ids for w in page["widgets"]):
            raise vol.Invalid("Missing navigation target")
    return d


def _initial():
    return {"version": 1, "startPageId": "home", "pages": [{"id": "home", "title": "Übersicht", "widgets": []}], "background": "#101827", "displayLayout": "tablet"}


class DashboardStore:
    def __init__(self, hass):
        self.store = Store(hass, 1, _KEY)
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
async def ws_dashboard_get(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
    store = _store(hass)
    async with store.lock:
        connection.send_result(msg["id"], await store.load())


@websocket_api.websocket_command({
    vol.Required("type"): f"{DOMAIN}/dashboard/save",
    vol.Required("layout"): validate_layout,
    vol.Required("base_revision"): vol.All(int, vol.Range(min=0)),
})
@websocket_api.require_admin
@websocket_api.async_response
async def ws_dashboard_save(hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]) -> None:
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
