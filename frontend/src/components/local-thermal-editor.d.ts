import type { html, svg, nothing, TemplateResult } from "lit";
import type { Floor, uid } from "../model.ts";
import type { roofFaces } from "../solar.ts";
import type { ThermalFloor } from "../thermal-model.ts";
export function localThermalMethods(deps: {
  html: typeof html; svg: typeof svg; nothing: typeof nothing;
  uid: typeof uid; roofFaces: typeof roofFaces;
}): {
  thermalChange(change: (thermal: ThermalFloor) => void): void;
  thermalClick(world: [number,number], target: Element): void;
  renderThermalPlan(floor: Floor): TemplateResult;
  renderThermalEditor(floor: Floor): TemplateResult;
};
