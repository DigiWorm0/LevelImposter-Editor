import {MapDocument} from "@editor/document/types/MapDocument";
import {EmptyGUID, generateGUID} from "@/shared/types/GUID";

export const DefaultMapDocument: MapDocument = {
    id: EmptyGUID,
    name: "New Map",
    properties: {},
    elements: {},
    assets: {},
    scenes: {
        [EmptyGUID]: {
            id: EmptyGUID,
            name: "Default Scene",
            childrenIDs: []
        }
    }
};

/**
 * Creates a new MapDocument object with default values.
 * (Ensures that a new object is created each time to avoid shared references.)
 */
export const createNewMapDocument = (): MapDocument => {
    return {
        ...JSON.parse(JSON.stringify(DefaultMapDocument)),
        id: generateGUID()
    };
};
