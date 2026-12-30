import type {ThermalTank,ThermalPort,ThermalPoint} from "./thermal-model.ts";
import type {HassEntity} from "./types.ts";
export function readTemperature(s:HassEntity|undefined|null):number|null;
export function hsHeaterActive(state:unknown):boolean;
export function thermalPortPoint(tank:ThermalTank,port:ThermalPort):ThermalPoint&{port:string};
export function temperatureColor(value:number|null):[number,number,number];
