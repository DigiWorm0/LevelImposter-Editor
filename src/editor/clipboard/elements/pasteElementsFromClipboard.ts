import executeCommand, {EditorCommand} from "../../history/executeCommand";
import GUID, {generateGUID, MaybeGUID} from "../../../shared/types/GUID";
import getClipboard from "../getClipboard";
import ClipboardContent from "../ClipboardContent";
import {createElement} from "@editor/document/elements/createElement";
import store from "../../../shared/store";
import {selectedElementIDsAtom} from "../../selection/stores/elementSelectionStore";
import {readProperty} from "@editor/document/properties/readProperty";
import {getElementParentID} from "@editor/document/elements/getElementParentID";

/**
 * Pastes elements from the clipboard into the map.
 * Internally calls `executeCommand` after getting clipboard content asynchronously.
 */
export const pasteElementsFromClipboard = async () => {
    // Get the clipboard data
    const clipboardData = await getClipboard();
    if (!clipboardData)
        return;

    return executeCommand(pasteElementsFromClipboardContent(clipboardData));
};

const pasteElementsFromClipboardContent = (
    clipboardContent: ClipboardContent
): EditorCommand => map => {

    // Get Elements
    const elements = clipboardContent.elem;
    if (!elements)
        return;

    // Function to get a new ID from an old ID
    // Generates a new ID if reference something in the same selection
    // Otherwise, reuse the existing ID to maintain references to elements not in the selection
    const newIDs = new Map<GUID, GUID>();
    for (const elem of elements)
        if (!newIDs.has(elem.id))
            newIDs.set(elem.id, generateGUID());

    const getNewIDFromOldID = (id: MaybeGUID, alwaysMakeNewID: boolean = false) => {
        if (id === undefined)
            return undefined;

        if (newIDs.has(id))
            return newIDs.get(id);

        const elementIsInSelection = elements.some(elem => elem.id === id);
        if (elementIsInSelection || alwaysMakeNewID) {
            const newID = generateGUID();
            newIDs.set(id, newID);
            return newID;
        }

        return id;
    };

    // Iterate through each element
    // Add each element to the map
    elements.forEach(elem => {

        // Generate a new name + id
        const newID = getNewIDFromOldID(elem.id, true) ?? generateGUID();

        // Find the parent in the pasted hierarchy, or retain the original parent.
        const copiedParent = elements.find(e => e.childrenIDs.includes(elem.id));
        const parentID = copiedParent
            ? getNewIDFromOldID(copiedParent.id)
            : getElementParentID(map, elem.id);

        // Add the element to the map
        createElement({
            ...elem,

            // New ID, name, and position
            id: newID,
            name: `${elem.name} (Copy)`,
            transform: {
                ...elem.transform,
                x: elem.transform.x + (copiedParent ? 0 : 1)
            },
            childrenIDs: [],

            // Set new IDs for property references.
            properties: {
                ...elem.properties,
                parent: getNewIDFromOldID(readProperty(elem.properties, "parent")),
                leftVent: getNewIDFromOldID(readProperty(elem.properties, "leftVent")),
                rightVent: getNewIDFromOldID(readProperty(elem.properties, "rightVent")),
                middleVent: getNewIDFromOldID(readProperty(elem.properties, "middleVent")),
                teleporter: getNewIDFromOldID(readProperty(elem.properties, "teleporter"))
            }
        }, parentID)(map);
    });

    if (!clipboardContent.focusIDs)
        return;

    // Set the selected ID
    // (Uses new IDs for selected elements if they are in the selection)
    store.set(
        selectedElementIDsAtom,
        clipboardContent.focusIDs.map(id => newIDs.get(id) || id)
    );
};
