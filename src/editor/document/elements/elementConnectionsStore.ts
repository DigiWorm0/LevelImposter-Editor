import {atomFamily} from "jotai/utils";
import GUID, {MaybeGUID} from "@shared/types/GUID";
import {atom} from "jotai";
import {elementAtomFamily} from "@editor/document/elements/useElement";
import {elementIDsAtom} from "@editor/document/elements/useElementIDs";
import {readProperty} from "@editor/document/properties/readProperty";

export const outboundConnectionIDsAtomFamily = atomFamily((elemID: MaybeGUID) => atom(get => {
    const elem = get(elementAtomFamily(elemID));
    if (!elem)
        return [];

    return [
        readProperty(elem.properties, "leftVent"),
        readProperty(elem.properties, "middleVent"),
        readProperty(elem.properties, "rightVent"),
        readProperty(elem.properties, "teleporter"),
        readProperty(elem.properties, "parent"),
        readProperty(elem.properties, "doorA"),
        readProperty(elem.properties, "doorB"),
        readProperty(elem.properties, "triggerGateValueID"),
        readProperty(elem.properties, "comparatorValueID1"),
        readProperty(elem.properties, "comparatorValueID2"),
        ...(readProperty(elem.properties, "triggers")?.map(t => t.elemID) || []),
        ...(readProperty(elem.properties, "animTargets")?.map(t => t.id) || [])
    ].filter(id => id != undefined) as GUID[];
}));

export const inboundConnectionIDsAtomFamily = atomFamily((elemID: MaybeGUID) => atom(get => {
    const allElementIDs = get(elementIDsAtom);

    return allElementIDs.filter(id => {

        // Skip myself
        if (id === elemID)
            return false;

        // Check if the current element has an outbound connection to elemID
        const outboundConnections = get(outboundConnectionIDsAtomFamily(id));
        return outboundConnections.includes(elemID as GUID);
    });
}));
