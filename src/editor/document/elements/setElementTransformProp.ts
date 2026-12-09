import GUID from "@shared/types/GUID";
import {EditorCommand} from "../../history/executeCommand";
import store from "@shared/store";
import {selectedElementIDAtom} from "../../selection/stores/elementSelectionStore";
import {MapElement, Transform} from "@editor/document/types/MapDocument";

export type TransformProperty = keyof Transform | "type" | "name";
export type TransformPropertyValue<T extends TransformProperty> =
    T extends keyof Transform ? Transform[T] : string;

export const setElementTransformProp = <T extends TransformProperty>(
    elementID: GUID,
    prop: T,
    newValue: TransformPropertyValue<T>
): EditorCommand => map => {
    const element = map.elements[elementID];
    if (prop === "type")
        element.type = newValue as string;
    else if (prop === "name")
        element.name = newValue as string;
    else {
        const transformProperty = prop as keyof Transform;
        element.transform[transformProperty] = newValue as Transform[keyof Transform];
    }
};

export const setSelectedElementTransformProp = <T extends TransformProperty>(
    prop: T,
    newValue: TransformPropertyValue<T>
): EditorCommand => map => {
    const selectedElementID = store.get(selectedElementIDAtom);
    if (!selectedElementID)
        return;

    setElementTransformProp(selectedElementID, prop, newValue)(map);
};
