"""Run a real HA boot, install HomeStudio, save a plan, then boot again in a separate process."""
import asyncio
import sys

from aiohttp import ClientSession
from homeassistant import bootstrap, config_entries, runner
from homeassistant.const import __version__
from homeassistant.data_entry_flow import FlowResultType
from homeassistant.components.frontend import DATA_PANELS

async def main(phase: str):
    assert __version__ == "2026.12.3", __version__
    hass = await bootstrap.async_setup_hass(runner.RuntimeConfig(config_dir="/config", skip_pip=True))
    assert hass is not None and not hass.config.recovery_mode, "Core booted in recovery mode"
    try:
        await hass.async_start()
        if phase == "create":
            flow = await hass.config_entries.flow.async_init("homestudio", context={"source": config_entries.SOURCE_USER})
            assert flow["type"] == FlowResultType.FORM, flow
            result = await hass.config_entries.flow.async_configure(flow["flow_id"], {})
            assert result["type"] == FlowResultType.CREATE_ENTRY, result
        await hass.async_block_till_done()
        entries = hass.config_entries.async_entries("homestudio")
        assert len(entries) == 1 and entries[0].state == config_entries.ConfigEntryState.LOADED, entries
        assert {"homestudio", "homestudio-dashboard"} <= hass.data[DATA_PANELS].keys()
        # Both custom panels and the regular HA homepage must be reachable after setup.
        async with ClientSession() as session:
            for path in ("/", "/homestudio_static/homestudio.js", "/homestudio_static/homestudio-editor.js"):
                async with session.get("http://127.0.0.1:8123" + path, timeout=20) as response:
                    assert response.status == 200, (path, response.status)
                    assert len(await response.read()) > 100
        from custom_components.homestudio.schema import BUILDING_SCHEMA, empty_building
        from custom_components.homestudio.dashboard import DashboardStore, validate_layout

        dashboard = DashboardStore(hass)
        layout = validate_layout({
            "version": 1, "startPageId": "home",
            "pages": [{"id": "home", "title": "Zuhause",
                       "chrome": {"showGreeting": True, "dockPosition": "top", "buttons": [{"action": "heat"}]},
                       "widgets": [{"id": "house", "kind": "building", "title": "Haus",
                                    "bounds": {"x": 0, "y": 0, "width": 100, "height": 100},
                                    "view": {"roof_mode": "auto", "roof_fade_start": 35, "roof_fade_range": 25}}]}],
        })
        expected = {"revision": 1, "layout": layout}
        if phase == "create":
            await dashboard.store.async_save(expected)
        assert await dashboard.load() == expected, "Dashboard settings changed after storage"
        data = hass.data["homestudio"]
        if phase == "create":
            plan = empty_building()
            plan["floors"] = [{
                "id":"eg", "name":"Ground floor", "elevation":0, "height":2.6, "cut_height":1.2,
                "rooms":[{"id":"r1", "name":"Living", "area_id":None, "points":[[0,0],[4,0],[4,3],[0,3]], "floor_material":"wood",
                    "heating":{"mode":"loops", "entity":"climate.room", "spacing":.18, "width":.02, "color":"#ff782e", "brightness":.9, "direction":"horizontal", "circuitCount":2, "circuitEntities":["climate.one","climate.two"]}}],
                "openings":[], "furniture":[], "placements":[], "background":None,
                "thermal":{"tanks":[], "pipes":[]},
            }]
            plan["energy"].update(flow_min_watts=30, ventilation_flows=True)
            await data.async_save_building(BUILDING_SCHEMA(plan))
        else:
            assert data.main.revision == 1
            plan = data.main.building
            assert plan["energy"]["flow_min_watts"] == 30 and plan["energy"]["ventilation_flows"] is True
            assert plan["floors"][0]["rooms"][0]["heating"]["circuitEntities"] == ["climate.one","climate.two"]
            assert plan["floors"][0]["thermal"] == {"tanks": [], "pipes": []}
        print(f"HA {__version__} {phase}: loaded entry, both panels, HTTP and stored heating/energy plan OK", flush=True)
    finally:
        await hass.async_stop()

if __name__ == "__main__":
    loop = runner.create_event_loop()
    asyncio.set_event_loop(loop)
    try:
        loop.run_until_complete(main(sys.argv[1]))
    finally:
        loop.close()
