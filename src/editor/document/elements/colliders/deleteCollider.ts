import GUID from "@shared/types/GUID";
import {EditorCommand} from "../../../history/executeCommand";
import {getSelectedElement} from "../getSelectedElement";
import {readProperty} from "@editor/document/properties/readProperty";

export const deleteCollider = (colliderID: GUID): EditorCommand => map => {
    const selectedElement = getSelectedElement(map);
    if (!selectedElement)
        return;

    selectedElement.properties.colliders = readProperty(selectedElement.properties, "colliders")?.filter(c => c.id !== colliderID);
};
