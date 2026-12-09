import LICollider from "@/map-format/LICollider";
import {generateGUID} from "@shared/types/GUID";
import {EditorCommand} from "@editor/history/executeCommand";
import {getSelectedCollider} from "./getSelectedCollider";
import {getSelectedElement} from "../getSelectedElement";
import {readProperty} from "@editor/document/properties/readProperty";

export const splitColliderAtPoint = (pointIndex: number): EditorCommand => map => {
    const selectedCollider = getSelectedCollider(map);
    if (!selectedCollider)
        throw new Error("No collider selected");

    if (pointIndex < 0 || pointIndex >= selectedCollider.points.length)
        throw new Error("Point index out of bounds");

    // There is no second segment to create when removing an endpoint.
    if (pointIndex === 0 || pointIndex === selectedCollider.points.length - 1) {
        selectedCollider.points.splice(pointIndex, 1);
        return;
    }

    const selectedElement = getSelectedElement(map);
    const colliders = readProperty(selectedElement?.properties, "colliders");
    if (!selectedElement || !colliders)
        throw new Error("No colliders found on selected element");

    const secondCollider: LICollider = {
        ...selectedCollider,
        id: generateGUID(),
        name: `${selectedCollider.name ?? "Collider"} (split)`,
        points: selectedCollider.points
            .slice(pointIndex + 1)
            .map(point => ({...point}))
    };

    // Remove the split point and the points after it from the original collider.
    selectedCollider.points.splice(pointIndex);
    selectedElement.properties.colliders = [...colliders, secondCollider];
};
