import {MaybeGUID} from "@shared/types/GUID";
import {draggingElementIDAtom} from "@/rendering/scenegraph/useDraggingElementID";
import {selectedElementIDsAtom} from "@editor/selection/stores/elementSelectionStore";
import executeCommand from "@editor/history/executeCommand";
import primaryStore from "@shared/store";
import {moveElementToParent} from "@editor/document/elements/moveElementToParent";

/**
 * Handle dragging and dropping an element in the scene graph.
 * @param targetElementID - ID of the element that is being dropped onto (undefined if dropped onto origin)
 */
export default function handleSceneGraphDrop(targetElementID: MaybeGUID) {
    const draggingElementID = primaryStore.get(draggingElementIDAtom);
    const selectedElementIDs = primaryStore.get(selectedElementIDsAtom);

    // If there is no dragging element, do nothing
    if (!draggingElementID)
        return;

    // If multiple elements are selected, and the dragging element is one of them,
    // we will move all selected elements under the target element
    const isDraggingElementSelected = selectedElementIDs.includes(draggingElementID);
    const elementIDsToMove = isDraggingElementSelected ? selectedElementIDs : [draggingElementID];

    if (elementIDsToMove.length === 0)
        return;

    executeCommand(map => {
        for (const elementID of elementIDsToMove)
            moveElementToParent(elementID, targetElementID)(map);
    });
}
