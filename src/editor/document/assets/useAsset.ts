// Computed
import cachedAtomFamily from "@shared/atomics/cachedAtomFamily";
import {MaybeGUID} from "@shared/types/GUID";
import {documentAtom} from "@editor/document/documentStore";
import {useAtomValue} from "jotai";

export const assetsAtomFamily = cachedAtomFamily((id: MaybeGUID, get) => {
    if (!id)
        return undefined;
    return get(documentAtom).assets[id];
});

export function useAsset(id: MaybeGUID) {
    return useAtomValue(assetsAtomFamily(id));
}