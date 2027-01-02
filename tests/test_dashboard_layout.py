"""Shared dashboard layouts: backwards compatibility, constraints and local navigation."""

from __future__ import annotations

import copy

import pytest
import voluptuous as vol

from custom_components.homestudio.dashboard import validate_layout


def layout() -> dict:
    return {
        "version": 1,
        "startPageId": "home",
        "pages": [
            {
                "id": "home",
                "title": "Home",
                "widgets": [
                    {
                        "id": "btn",
                        "kind": "navigation",
                        "title": "Wärme",
                        "bounds": {"x": 10, "y": 20, "width": 30, "height": 10},
                        "responsive": {"phone": {"x": 0, "y": 80, "width": 100, "height": 10}},
                        "action": {"kind": "page", "pageId": "heat"},
                    }
                ],
            },
            {"id": "heat", "title": "Wärme", "widgets": []},
        ],
        "navigation": {
            "position": "left",
            "items": [
                {"id": "home", "title": "Home", "action": {"kind": "page", "pageId": "home"}},
                {"id": "heat", "title": "Wärme", "action": {"kind": "page", "pageId": "heat"}},
                {"id": "temp", "title": "Temperatur", "action": {"kind": "more-info", "entityId": "sensor.temp"}},
                {"id": "energy", "title": "Energie", "action": {"kind": "navigate", "path": "/lovelace/energy"}},
            ],
        },
    }


def test_legacy_dashboard_layout_stays_unchanged():
    old = layout()
    del old["navigation"]
    widget = old["pages"][0]["widgets"][0]
    del widget["action"]
    widget["targetPageId"] = "heat"
    assert validate_layout(old) == old


@pytest.mark.parametrize("position", ["top", "bottom", "left", "right"])
def test_dashboard_navigation_positions_and_actions_are_saved(position):
    value = layout()
    value["navigation"]["position"] = position
    assert validate_layout(value) == value


@pytest.mark.parametrize(
    "action",
    [
        {"kind": "page", "pageId": "missing"},
        {"kind": "more-info", "entityId": "not_an_entity"},
        {"kind": "more-info", "entityId": "sensor.temp\n"},
        {"kind": "navigate", "path": "//evil.example"},
        {"kind": "navigate", "path": "https://evil.example"},
        {"kind": "navigate", "path": "/\\evil"},
        {"kind": "navigate", "path": "/\nfoo"},
        {"kind": "navigate", "path": "/lovelace\n"},
        {"kind": "service", "domain": "light"},
        {"kind": "toggle", "entityId": "lock.front_door"},
        {"kind": "scene", "entityId": "script.not_a_scene"},
    ],
)
def test_invalid_actions_are_rejected_everywhere(action):
    for field in ("navigation", "widget"):
        value = layout()
        if field == "navigation":
            value["navigation"]["items"][0]["action"] = copy.deepcopy(action)
        else:
            value["pages"][0]["widgets"][0]["action"] = copy.deepcopy(action)
        with pytest.raises(vol.Invalid):
            validate_layout(value)


def test_duplicate_navigation_items_and_conflicting_actions_are_rejected():
    value = layout()
    value["navigation"]["items"][1]["id"] = "home"
    with pytest.raises(vol.Invalid):
        validate_layout(value)
    value = layout()
    value["pages"][0]["widgets"][0]["targetPageId"] = "home"
    with pytest.raises(vol.Invalid):
        validate_layout(value)


@pytest.mark.parametrize("presentation", ["auto", "free", "overview"])
def test_page_presentation_is_optional_and_persisted(presentation):
    value = layout()
    value["pages"][0]["presentation"] = presentation
    assert validate_layout(value) == value


def test_invalid_page_presentation_is_rejected():
    value = layout()
    value["pages"][0]["presentation"] = "unexpected"
    with pytest.raises(vol.Invalid):
        validate_layout(value)


@pytest.mark.parametrize(
    "action", [{"kind": "toggle", "entityId": "light.kitchen"}, {"kind": "scene", "entityId": "scene.evening"}]
)
def test_configured_device_actions_are_explicit_and_validated(action):
    value = layout()
    value["navigation"]["items"][0]["action"] = copy.deepcopy(action)
    value["pages"][0]["widgets"][0]["action"] = copy.deepcopy(action)
    assert validate_layout(value) == value


def test_dashboard_chrome_and_roof_settings_are_optional_and_round_trip():
    value = layout()
    page = value["pages"][0]
    page["chrome"] = {
        "sidebarWidth": 280,
        "sidebarMode": "overview",
        "thermalPipeDistance": 65,
        "pathOpacity": 40,
        "showFloorPins": True,
        "showHomeStatus": False,
        "showWaste": True,
        "wasteSources": ["calendar.muell", "sensor.papier"],
        "wasteDates": [{"start": "2027-06-09", "summary": "Papier"}],
        "floorPinDistance": 20,
        "floorPinSize": 95,
        "floorPinOpacity": 70,
        "thermalBadgeDistance": 0,
        "thermalCardDistance": 18,
        "dockPosition": "left",
        "dockDirection": "vertical",
        "showKiosk": False,
        "positions": {"camera": {"x": 22.5, "y": 17}, "dock": {"x": 100, "y": 0}},
        "cameraButtons": [{"action": "explode", "icon": "explode"}],
        "buttons": [{"action": "heat", "label": "Heizung", "icon": "sun", "showLabel": True}],
        "headerMode": "floating",
        "showDate": False,
        "dockColor": "#284159",
    }
    page["widgets"].append(
        {
            "id": "house",
            "kind": "building",
            "title": "Haus",
            "bounds": {"x": 0, "y": 0, "width": 100, "height": 100},
            "view": {
                "roof_mode": "auto",
                "roof_fade_start": 45,
                "roof_fade_range": 20,
                "roof_lift": 1.4,
                "roof_animation": True,
                "roof_fade_only": False,
                "roof_duration": 750,
            },
        }
    )
    assert validate_layout(copy.deepcopy(value)) == value
    page["chrome"]["buttons"] = []
    assert validate_layout(copy.deepcopy(value)) == value
    for key, invalid in (
        ("roof_mode", "other"),
        ("roof_lift", -1),
        ("roof_duration", float("nan")),
        ("roof_fade_range", 0),
    ):
        invalid_layout = copy.deepcopy(value)
        invalid_layout["pages"][0]["widgets"][1]["view"][key] = invalid
        with pytest.raises(vol.Invalid):
            validate_layout(invalid_layout)


@pytest.mark.parametrize(
    "chrome",
    [
        {"dockPosition": "fixed"},
        {"positions": {"camera": {"x": -1, "y": 45}}},
        {"positions": {"dock": {"x": 12, "y": 120}}},
        {"sidebarWidth": 9999},
        {"pathOpacity": 101},
        {"floorPinDistance": 0},
        {"floorPinOpacity": -1},
        {"floorPinSize": 150},
        {"thermalBadgeDistance": 121},
        {"thermalCardDistance": -1},
        {"thermalPipeDistance": 121},
        {"sidebarMode": "tree"},
        {"wasteDates": [{"start": "2027-02-29", "summary": "Papier"}]},
        {"wasteDates": [{"start": "2027-03-11", "summary": "Papier", "url": "test"}]},
        {"wasteDates": [{"start": "2027-03-11", "summary": "Papier"}] * 367},
        {"wasteSources": ["switch.outdoor"]},
        {"wasteSources": ["calendar.invalid/path"]},
        {"wasteSources": ["sensor.bin"] * 13},
        {"headerSize": float("inf")},
        {"buttons": [{"action": "service"}]},
        {"buttons": [{"action": "roof", "icon": "invalid"}]},
        {"buttons": [{"action": "fit"}] * 13},
        {"dockColor": "url(invalid)"},
    ],
)
def test_dashboard_rejects_invalid_chrome(chrome):
    value = layout()
    value["pages"][0]["chrome"] = chrome
    with pytest.raises(vol.Invalid):
        validate_layout(value)


def test_free_info_pins_save_safely():
    value = layout()
    card = {
        "id": "pv",
        "title": "PV-Anlage",
        "scene": "site",
        "building": "main",
        "floor": "upper",
        "x": 3.4,
        "y": 8.5,
        "z": -2.0,
        "kind": "card",
        "visibility": "all",
        "distance": 45,
        "width": 210,
        "opacity": 88,
        "size": 100,
        "columns": 2,
        "background": "#172731",
        "accent": "#a7e8db",
        "foreground": "#edf5f7",
        "iconPosition": "top",
        "occlusion": True,
        "rows": [
            {"id": "pv", "type": "chart", "entity": "sensor.pv", "icon": "mdi:solar-power"},
            {"id": "switch", "type": "button", "entity": "switch.light", "action": "toggle"},
        ],
    }
    value["pages"][0]["chrome"] = {"infoPins": [card]}
    assert validate_layout(value) == value
    for patch in ({"distance": -1}, {"x": float("nan")}, {"background": "url(bad)"}, {"columns": 4}):
        invalid = copy.deepcopy(value)
        invalid["pages"][0]["chrome"]["infoPins"][0].update(patch)
        with pytest.raises(vol.Invalid):
            validate_layout(invalid)
    invalid = copy.deepcopy(value)
    invalid["pages"][0]["chrome"]["infoPins"][0]["rows"][1]["entity"] = "lock.front_door"
    with pytest.raises(vol.Invalid):
        validate_layout(invalid)
    invalid = copy.deepcopy(value)
    invalid["pages"][0]["chrome"]["infoPins"].append(card)
    with pytest.raises(vol.Invalid):
        validate_layout(invalid)


def test_info_pins_reject_arbitrary_action_and_duplicate_rows():
    value = layout()
    row = {"id": "r", "type": "button", "entity": "sensor.test", "action": "service"}
    pin = {
        "id": "pin",
        "title": "Pin",
        "scene": "main",
        "x": 0,
        "y": 0,
        "z": 0,
        "kind": "pin",
        "visibility": "overview",
        "distance": 10,
        "rows": [row],
    }
    value["pages"][0]["chrome"] = {"infoPins": [pin]}
    with pytest.raises(vol.Invalid):
        validate_layout(value)
    row["action"] = "more-info"
    pin["rows"].append(copy.deepcopy(row))
    with pytest.raises(vol.Invalid):
        validate_layout(value)


def test_info_card_grid_anchoring_and_transparency():
    value = layout()
    card = {
        "id": "pv",
        "title": "PV",
        "scene": "site",
        "floor": "main:upper",
        "attachment": "roof",
        "roofKey": "main:pv:a",
        "x": 1,
        "y": 6,
        "z": 2,
        "kind": "card",
        "visibility": "all",
        "distance": 45,
        "width": 400,
        "height": 180,
        "arrow": "heat",
        "stem": True,
        "layout": "free",
        "tap": "energy",
        "rows": [
            {
                "box": {"x": 10.2, "y": 11, "w": 60, "h": 50.4},
                "id": "symbol",
                "type": "icon",
                "entity": "",
                "slot": 5,
                "span": 2,
                "iconPosition": "top",
            }
        ],
    }
    card.update(solar=True, collector="house:panel")
    card["rows"][0].update(effect="pulse", source="sensor.pv", part="icon", when="above", threshold=0.25)
    value["pages"][0]["chrome"] = {"infoPins": [card], "roofTransparency": 40, "wallTransparency": 65}
    assert validate_layout(value) == value
    for field, invalid in (("height", 601), ("layout", "floating"), ("tap", "toggle")):
        bad = copy.deepcopy(value)
        bad["pages"][0]["chrome"]["infoPins"][0][field] = invalid
        with pytest.raises(vol.Invalid):
            validate_layout(bad)
    for field, invalid in (
        ("effect", "invalid"),
        ("when", "arbitrary"),
        ("source", "bad id"),
        ("threshold", float("inf")),
        ("slot", 36),
        ("span", 4),
        ("iconPosition", "invalid"),
        ("box", {"x": -1, "y": 0, "w": 50, "h": 50}),
    ):
        bad = copy.deepcopy(value)
        bad["pages"][0]["chrome"]["infoPins"][0]["rows"][0][field] = invalid
        with pytest.raises(vol.Invalid):
            validate_layout(bad)
    value["pages"][0]["chrome"]["roofTransparency"] = 101
    with pytest.raises(vol.Invalid):
        validate_layout(value)


def test_home_card_has_a_bounded_frame_and_restricted_actions():
    value = layout()
    card = {
        "id": "terrace",
        "title": "Außenlicht",
        "kind": "pin",
        "design": "ink",
        "frame": {"x": 4, "y": 10, "w": 45, "h": 80},
        "tap": "details",
        "arrow": "energy",
        "rows": [{"id": "light", "type": "button", "entity": "light.patio", "action": "toggle"}],
    }
    value["pages"][0]["chrome"] = {"homeCards": [card]}
    assert validate_layout(value) == value
    for patch in (
        {"frame": {**card["frame"], "x": 60}},
        {"frame": {**card["frame"], "h": float("inf")}},
        {"tap": "toggle"},
        {"arrow": "navigate"},
        {"design": "url"},
        {"rows": [{**card["rows"][0], "entity": "sensor.patio"}]},
    ):
        invalid = copy.deepcopy(value)
        invalid["pages"][0]["chrome"]["homeCards"][0].update(patch)
        with pytest.raises(vol.Invalid):
            validate_layout(invalid)
    value["pages"][0]["chrome"]["homeCards"].append(card)
    with pytest.raises(vol.Invalid):
        validate_layout(value)
