import GUID from "@shared/types/GUID";
import {MapDocument} from "@editor/document/types/MapDocument";

export const getElementParentID = (
    document: Pick<MapDocument, "elements" | "scenes">,
    elementID: GUID
): GUID | undefined => {
    const parentElement = Object.values(document.elements)
        .find(element => element.childrenIDs.includes(elementID));
    if (parentElement)
        return parentElement.id;

    return Object.values(document.scenes)
        .find(scene => scene.childrenIDs.includes(elementID))
        ?.id;
};
