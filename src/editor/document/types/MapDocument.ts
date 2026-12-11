import GUID from "@/shared/types/GUID";
import {PropertiesTable} from "@editor/document/properties/PropertiesTable";

export interface MapDocument {
    id: GUID;
    name: string;

    elements: Record<GUID, MapElement>;
    scenes: Record<GUID, MapScene>;
    assets: Record<GUID, MapAsset>;
    properties: PropertiesTable;
}

export interface MapElement {
    id: GUID;

    type: string;
    name: string;

    childrenIDs: GUID[];

    transform: Transform;
    properties: PropertiesTable;
}

export interface Transform {
    x: number;
    y: number;
    z: number;
    xScale: number;
    yScale: number;
    rotation: number;
}

export interface MapScene {
    id: GUID;
    name: string;
    childrenIDs: GUID[];
}

export interface MapAsset {
    id: GUID;
    type: string;
    url: string;
    blob: Blob;
}
