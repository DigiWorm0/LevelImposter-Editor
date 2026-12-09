import {EditorCommand} from "../../history/executeCommand";
import GLOBAL_PROPERTIES from "./GlobalProps";
import store from "@shared/store";
import {viewportAtom} from "@/rendering/canvas2/hooks/useViewport";
import {UNITY_SCALE} from "@editor/viewport/coordinates";
import selectElementID from "../../selection/selectElementID";
import {MapElement} from "@editor/document/types/MapDocument";
import {PropertySchema} from "@editor/document/properties/PropertiesTable";
import {readProperty} from "@editor/document/properties/readProperty";
import getElementVisibility, {ElemVisibility} from "@editor/document/elements/types/getElementVisibility";
import {generateGUID} from "@shared/types/GUID";

export const createElement = (partialElem: Partial<MapElement>): EditorCommand => map => {
    const elem = populatePartialElement(partialElem);

    // Add global properties to the element
    // TODO: This is a hacky workaround to create map-level properties in individual elements.
    const globalProps = GLOBAL_PROPERTIES.filter((globalProp) => globalProp.types.includes(partialElem.type ?? ""));

    const allElements = Object.values(map.elements);
    for (const globalProp of globalProps) {
        const prop = globalProp.prop as keyof PropertySchema;
        const existingElement = allElements.find(e => globalProp.types.includes(e.type ?? ""));
        if (existingElement)
            elem.properties[prop] = readProperty(existingElement.properties, prop);
    }

    // Add the element to the map
    map.elements[elem.id] = elem;

    // Select element
    selectElementID(elem.id);
};

export const createElementAtCamera = (partialElem: Partial<MapElement>): EditorCommand => map => {
    const viewport = store.get(viewportAtom);
    partialElem.x = (viewport?.center.x ?? 0) / UNITY_SCALE;
    partialElem.y = (viewport?.center.y ?? 0) / -UNITY_SCALE;
    partialElem.z = getDefaultZ(populatePartialElement(partialElem));

    createElement(partialElem)(map);
};

const getDefaultZ = (elem: MapElement) => {
    if (elem.type === "util-layer")
        return 0;
    if (elem.type?.startsWith("room-"))
        return 20;
    if (getElementVisibility(elem) === ElemVisibility.Invisible || elem.type === "util-room")
        return -20;
    return 0;
};

const populatePartialElement = (partialElem: Partial<MapElement>): MapElement => {
    return {
        id: generateGUID(),
        name: partialElem.type ?? "",
        type: "util-blank",
        x: 0,
        y: 0,
        z: 0,
        xScale: 1,
        yScale: 1,
        rotation: 0,
        childrenIDs: [],
        properties: {},
        ...partialElem
    };
};
