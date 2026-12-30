export type HeatingDirection = "horizontal"|"vertical";
export interface RoomHeating {
  mode:"surface"|"loops"|"off";
  entity:string|null;
  spacing:number;
  width:number;
  color:string;
  brightness:number;
  direction:HeatingDirection;
  pattern?:"spiral"|"meander";
  edgeGap?:number;
  bendRadius?:number;
  startSide?:"top"|"right"|"bottom"|"left";
  circuitGap?:number;
  circuitCount?:number;
  circuitSplits?:number[]|null;
  circuitDirections?:(HeatingDirection|null)[];
  circuitEntities?:(string|null)[];
}
export interface HeatingDefaults {
  mode?:RoomHeating["mode"];
  entities?:Record<string,string|null>;
}
