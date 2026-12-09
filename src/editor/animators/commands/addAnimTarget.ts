import GUID from "@/shared/types/GUID";
import {EditorCommand} from "@editor/history/executeCommand";
import {getSelectedElement} from "@editor/document/elements/getSelectedElement";
import {readProperty} from "@editor/document/properties/readProperty";

export const addAnimTarget = (targetID: GUID): EditorCommand => map => {
    const selectedElement = getSelectedElement(map);
    if (!selectedElement)
        throw new Error("No selected element");

    const animTargets = readProperty(selectedElement.properties, "animTargets");

    selectedElement.properties.animTargets = [
        ...animTargets ?? [],
        {id: targetID, properties: {}}
    ];
};