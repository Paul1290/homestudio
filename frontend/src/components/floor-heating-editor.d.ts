import type { html, svg, nothing, TemplateResult } from "lit";
import type { bounds, Floor, Room } from "../model.ts";
export function floorHeatingEditorMethods(deps:{html:typeof html;svg:typeof svg;nothing:typeof nothing;bounds:typeof bounds}):{
  renderHeatingOverlay(floor:Floor):TemplateResult;
  renderHomeStudioHeating(room:Room):TemplateResult;
};
