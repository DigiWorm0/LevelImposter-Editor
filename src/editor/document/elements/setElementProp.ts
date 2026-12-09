import GUID from "@shared/types/GUID";
import {EditorCommand} from "../../history/executeCommand";
import {PropertySchema} from "@editor/document/properties/PropertiesTable";
import store from "@shared/store";
import {selectedElementIDAtom} from "../../selection/stores/elementSelectionStore";

export const setElementProp = <T extends keyof PropertySchema>(
    elementID: GUID,
    prop: T,
    newValue: PropertySchema[T] | undefined
): EditorCommand => map => {
    map.elements[elementID].properties[prop] = newValue;
};

export const setSelectedElementProp = <T extends keyof PropertySchema>(
    prop: T,
    newValue: PropertySchema[T] | undefined
): EditorCommand => map => {
    const selectedElementID = store.get(selectedElementIDAtom);
    if (!selectedElementID)
        return;

    setElementProp(selectedElementID, prop, newValue)(map);
};
