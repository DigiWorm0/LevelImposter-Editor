import {MapDocument} from "@editor/document/types/MapDocument";
import {PropertiesTable} from "@editor/document/properties/PropertiesTable";
import LIElement from "@/map-format/LIElement";
import LIMap from "@/map-format/LIMap";
import {MAP_FORMAT_VER} from "@/map-format/version";
import {readProperty} from "@editor/document/properties/readProperty";
import GUID from "@shared/types/GUID";

const MAP_METADATA_KEYS = [
    "id",
    "idVersion",
    "description",
    "isPublic",
    "authorID",
    "authorName",
    "createdAt",
    "likeCount",
    "downloadCount",
    "isVerified",
    "thumbnailURL",
    "remixOf",
    "mapTarget"
];

export default function convertDocumentToMap(document: MapDocument): LIMap {
    const parentIDs = new Map<GUID, GUID>();
    for (const element of Object.values(document.elements)) {
        for (const childID of element.childrenIDs) {
            if (!parentIDs.has(childID))
                parentIDs.set(childID, element.id);
        }
    }

    const elements: LIElement[] = Object.values(document.elements).map(element => ({
        id: element.id,
        parentID: parentIDs.get(element.id),
        name: element.name,
        type: element.type,
        x: element.transform.x,
        y: element.transform.y,
        z: element.transform.z,
        xScale: element.transform.xScale,
        yScale: element.transform.yScale,
        rotation: element.transform.rotation,
        properties: {...element.properties}
    }));

    const properties: PropertiesTable = {...document.properties};
    for (const key of MAP_METADATA_KEYS)
        delete properties[key];

    return {
        v: MAP_FORMAT_VER,
        id: readProperty(document.properties, "id") ?? document.id,
        idVersion: readProperty(document.properties, "idVersion") ?? null,
        name: document.name,
        description: readProperty(document.properties, "description") ?? "",
        isPublic: readProperty(document.properties, "isPublic") ?? false,
        authorID: readProperty(document.properties, "authorID") ?? "",
        authorName: readProperty(document.properties, "authorName") ?? "",
        createdAt: readProperty(document.properties, "createdAt") ?? -1,
        likeCount: readProperty(document.properties, "likeCount") ?? 0,
        downloadCount: readProperty(document.properties, "downloadCount") ?? 0,
        isVerified: readProperty(document.properties, "isVerified") ?? false,
        thumbnailURL: readProperty(document.properties, "thumbnailURL") ?? null,
        remixOf: readProperty(document.properties, "remixOf") ?? null,
        mapTarget: readProperty(document.properties, "mapTarget") ?? null,
        elements,
        properties
    };
}
