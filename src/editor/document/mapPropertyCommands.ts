import {EditorCommand} from "../history/executeCommand";
import {PropertiesTable} from "@editor/document/properties/PropertiesTable";

export const setMapName = (v: string): EditorCommand => map => map.name = v;
export const setMapProperty = (
    key: keyof PropertiesTable,
    value: unknown
): EditorCommand => map => {
    map.properties[key] = value;
};
