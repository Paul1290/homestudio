// Wire format shared with custom_components/homestudio/schema.py.
export type ThermalRole = "supply" | "return" | "neutral";
export type ThermalKind = "storage" | "fireplace" | "wood_gasifier" | "pellet" | "gas" | "oil" | "heat_pump" | "solar_thermal";
export type ThermalPoint = {x:number;y:number;z:number};
export type ThermalPortRef = {plan:string;floor:string;tank:string;port:string};
export interface ThermalPort {id:string;name:string;height:number;angle:number;diameter:number;role:ThermalRole}
export interface ThermalHeater {id:string;entity:string;height:number;angle:number}
export interface ThermalBadges {position?:"inside"|"right"|"left"|"off";scale?:number;opacity?:number;offset?:number;decimals?:0|1;levelName?:boolean;top?:boolean;middle?:boolean;bottom?:boolean}
export type ThermalInfoCard = Partial<Record<"enabled"|"showName"|"showSupply"|"showReturn"|"showDelta"|"showStatus"|"showRate"|"showTop"|"showMiddle"|"showBottom"|"showExtra",boolean> &
  Record<"supply"|"return"|"status"|"rate"|"extra"|"title"|"extraLabel",string> & {position:"left"|"right";scale:number;width:number;statusMode:"icon"|"text";opacity:number;offset:number}>;
export interface ThermalTank extends ThermalPoint {id:string;name:string;kind?:ThermalKind;roof_face?:string;pitch?:number;rotation?:number;diameter:number;height:number;top:string;middle:string;bottom:string;ports:ThermalPort[];heaters?:ThermalHeater[];badges?:ThermalBadges;infoCard?:ThermalInfoCard}
export interface ThermalAttachment {id:string;kind:"sensor"|"pump";name:string;entity:string;position:number;color?:string}
export interface ThermalPipeBase {id:string;name:string;role:ThermalRole;diameter:number;entity:string;direction?:"forward"|"reverse";attachments?:ThermalAttachment[]}
export interface ThermalPipe extends ThermalPipeBase {points:(ThermalPoint & {port?:string})[]}
export interface SiteThermalPipe extends ThermalPipeBase {points:(ThermalPoint|ThermalPortRef)[]}
export interface ResolvedSiteThermalPipe extends ThermalPipeBase {points:ThermalPoint[];hsEndpoints:ThermalPortRef[]}
export interface ThermalFloor {tanks:ThermalTank[];pipes:ThermalPipe[]}
