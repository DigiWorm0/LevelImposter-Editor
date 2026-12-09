import {atom, useAtomValue} from "jotai";
import {atomFamily} from "jotai/utils";
import GUID, {EmptyGUID, MaybeGUID} from "@shared/types/GUID";
import compareArrays from "@shared/utils/compareArrays";

import {documentAtom} from "@editor/document/documentStore";

export const elementChildIDsAtomFamily = atomFamily((id: MaybeGUID) => {
    let prevValue: GUID[] = [];
    return atom(
        (get) => {
            const currentDocument = get(documentAtom);
            const parentID = id ?? EmptyGUID;
            const filteredValues = currentDocument.elements[parentID]?.childrenIDs
                ?? currentDocument.scenes[parentID]?.childrenIDs
                ?? [];

            // HACK: Only update if the values have changed
            if (!compareArrays(filteredValues, prevValue))
                prevValue = filteredValues;

            return prevValue;
        }
    );
});

export function useElementChildIDs(id: MaybeGUID) {
    return useAtomValue(elementChildIDsAtomFamily(id));
}
