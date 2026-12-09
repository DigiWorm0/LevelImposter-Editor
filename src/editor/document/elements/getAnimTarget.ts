import {DocDraft} from "@editor/history/executeCommand";
import GUID from "@shared/types/GUID";
import {getSelectedElement} from "@editor/document/elements/getSelectedElement";
import LIAnimPropertyType from "@/map-format/LIAnimPropertyType";
import {readProperty} from "@editor/document/properties/readProperty";

export const getAnimTarget = (map: DocDraft, id: GUID) => {
    const selectedElement = getSelectedElement(map);
    const animTargets = readProperty(selectedElement?.properties, "animTargets") ?? [];
    return animTargets.find(c => c.id === id);
};

export const getAnimTargetProperty = (
    map: DocDraft,
    targetID: GUID,
    property: LIAnimPropertyType
) => {
    const animTarget = getAnimTarget(map, targetID);
    return animTarget?.properties[property];
};