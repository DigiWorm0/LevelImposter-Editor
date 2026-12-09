import {atom} from "jotai";
import GUID, {EmptyGUID, MaybeGUID} from "@shared/types/GUID";
import {sceneAtomFamily} from "@editor/document/scenes/useScene";
import {docElementsAtom, docScenesAtom} from "@editor/document/documentStore";
import compareArrays from "@shared/utils/compareArrays";

export const currentSceneIDAtom = atom<MaybeGUID>(undefined);
export const currentSceneAtom = atom((get) => {
    const currentSceneID = get(currentSceneIDAtom);
    return (currentSceneID && get(sceneAtomFamily(currentSceneID)))
        ?? get(sceneAtomFamily(EmptyGUID))
        ?? Object.values(get(docScenesAtom))[0];
});

let previousCurrentSceneElementIDs: GUID[] = [];
export const currentSceneElementIDsAtom = atom((get) => {
    const scene = get(currentSceneAtom);
    const elements = get(docElementsAtom);
    const elementIDs: GUID[] = [];
    const visited = new Set<GUID>();
    const visitElement = (elementID: GUID) => {
        if (visited.has(elementID))
            return;

        const element = elements[elementID];
        if (!element)
            return;

        visited.add(elementID);
        elementIDs.push(elementID);
        element.childrenIDs.forEach(visitElement);
    };

    scene?.childrenIDs.forEach(visitElement);
    if (!compareArrays(elementIDs, previousCurrentSceneElementIDs))
        previousCurrentSceneElementIDs = elementIDs;
    return previousCurrentSceneElementIDs;
});
