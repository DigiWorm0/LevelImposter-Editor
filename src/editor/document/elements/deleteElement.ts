import GUID from "@shared/types/GUID";
import {EditorCommand} from "../../history/executeCommand";
import store from "@shared/store";
import {selectedElementIDsAtom} from "../../selection/stores/elementSelectionStore";
import {deselectAll} from "@editor/selection/deselectAll";
import {getElementParentID} from "@editor/document/elements/getElementParentID";

export const deleteElement = (elementID: GUID): EditorCommand => map => {
    const recursivelyDeleteElement = (id: GUID) => {
        // Recurse through children and delete them first
        const element = map.elements[id];
        if (!element)
            return;

        for (const childID of element.childrenIDs)
            recursivelyDeleteElement(childID);

        // Delete the element itself
        console.log(`Removed ${id} (child of ${elementID})`);
        delete map.elements[id];
    };

    const parentID = getElementParentID(map, elementID);
    if (parentID) {
        const parent = map.elements[parentID] ?? map.scenes[parentID];
        if (parent)
            parent.childrenIDs = parent.childrenIDs.filter(id => id !== elementID);
    }

    recursivelyDeleteElement(elementID);
    deselectAll();
};

export const deleteSelectedElements = (): EditorCommand => map => {
    const selectedElementIDs = store.get(selectedElementIDsAtom);
    for (const id of selectedElementIDs)
        deleteElement(id)(map);
};
