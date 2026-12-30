import type {RoomHeating} from "./floor-heating-model.ts";
export const DEFAULT_HEATING: RoomHeating;
export function normalizeRoomHeating(config?:Partial<RoomHeating>|null):RoomHeating;
export interface HeatingCircuit {shapes:[number,number][][];length:number;pattern?:string;fallback?:boolean}
export function heatingLoops(points:readonly [number,number][],config?:Partial<RoomHeating>):{circuits:HeatingCircuit[];splits:number[]};
