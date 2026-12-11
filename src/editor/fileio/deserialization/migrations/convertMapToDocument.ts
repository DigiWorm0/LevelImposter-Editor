import LIMap from "@/map-format/LIMap";
import {MapDocument, MapElement} from "@editor/document/types/MapDocument";
import {EmptyGUID} from "@shared/types/GUID";
import LIElement from "@/map-format/LIElement";

export const convertMapToDocument = (map: LIMap): MapDocument => {
    return {
        id: map.id,
        name: map.name,
        elements: Object.fromEntries(map.elements.map(e => [e.id, convertElement(map, e)])),
        assets: {},
        scenes: {
            [EmptyGUID]: {
                id: EmptyGUID,
                name: "Default Scene",
                childrenIDs: map.elements
                    .filter(e => e.parentID == null || e.parentID === EmptyGUID)
                    .map(e => e.id)
            }
        },
        properties: {
            ...map.properties,
            authorID: map.authorID,
            authorName: map.authorName,
            createdAt: map.createdAt,
            thumbnailURL: map.thumbnailURL,
            remixOf: map.remixOf,
            mapTarget: map.mapTarget,
            isPublic: map.isPublic,
        }
    };
};

const convertElement = (
    map: LIMap,
    elem: LIElement
): MapElement => {
    return {
        id: elem.id,
        name: elem.name,
        type: elem.type,
        transform: {
            x: elem.x,
            y: elem.y,
            z: elem.z,
            xScale: elem.xScale,
            yScale: elem.yScale,
            rotation: elem.rotation
        },
        childrenIDs: map.elements.filter(e => e.parentID === elem.id).map(e => e.id),
        properties: {...elem.properties}
    };
};
