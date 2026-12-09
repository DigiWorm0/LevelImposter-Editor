import {MaybeGUID} from "@shared/types/GUID";
import {useAtomValue} from "jotai";
import {docScenesAtom} from "@editor/document/documentStore";
import cachedAtomFamily from "@shared/atomics/cachedAtomFamily";

export const sceneAtomFamily = cachedAtomFamily((id: MaybeGUID, get) => {
    if (id === undefined)
        return undefined;
    return get(docScenesAtom)[id];
});

export const useScene = (id: MaybeGUID) => useAtomValue(sceneAtomFamily(id));