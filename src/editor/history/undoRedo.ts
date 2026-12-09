import store from "../../shared/store";
import {allPatchesAtom, patchHeadIndexAtom} from "./historyStore";
import {documentAtom} from "../document/documentStore";
import {applyPatches} from "immer";

export function undo() {
    movePatchHead("undo");
}

export function redo() {
    movePatchHead("redo");
}

/**
 * Moves the patch head one forward or backward in history.
 * If the patch head is at the beginning or end of the history, it does nothing.
 * @param action - "undo" to move backward, "redo" to move forward.
 */
function movePatchHead(action: "undo" | "redo") {
    const allPatches = store.get(allPatchesAtom);
    const patchHeadIndex = store.get(patchHeadIndexAtom);
    const patchIndex = action === "undo" ? patchHeadIndex : patchHeadIndex + 1;
    if (action === "undo" ? patchIndex < 0 : patchIndex >= allPatches.length)
        return;

    const currentPatch = allPatches[patchIndex];
    const currentDocument = store.get(documentAtom);

    const nextDocument = applyPatches(
        currentDocument,
        action === "undo" ? currentPatch.inversePatches : currentPatch.patches,
    );

    store.set(patchHeadIndexAtom, action === "undo" ? patchHeadIndex - 1 : patchHeadIndex + 1);
    store.set(documentAtom, nextDocument);
}
