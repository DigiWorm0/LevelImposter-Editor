import GUID from "@shared/types/GUID";
import {PropertiesTable} from "@editor/document/properties/PropertiesTable";

export default interface LIElement {
    id: GUID;
    parentID?: GUID;
    childrenIDs?: GUID[];

    name: string;
    type: string;
    x: number;
    y: number;
    z: number;
    xScale: number;
    yScale: number;
    rotation: number;
    properties: PropertiesTable;
}
