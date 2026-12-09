import GUID from "@shared/types/GUID";
import {EditorCommand} from "@editor/history/executeCommand";
import {MapScene} from "@editor/document/types/MapDocument";

export const addScene = (scene: MapScene): EditorCommand => map => {
    map.scenes[scene.id] = scene;
};

export const renameScene = (sceneID: GUID, name: string): EditorCommand => map => {
    const scene = map.scenes[sceneID];
    if (scene)
        scene.name = name;
};

export const removeScene = (sceneID: GUID): EditorCommand => map => {
    const scene = map.scenes[sceneID];
    if (!scene || Object.keys(map.scenes).length <= 1)
        return;

    const visited = new Set<GUID>();
    const removeElementTree = (elementID: GUID) => {
        if (visited.has(elementID))
            return;

        const element = map.elements[elementID];
        if (!element)
            return;

        visited.add(elementID);
        element.childrenIDs.forEach(removeElementTree);
        delete map.elements[elementID];
    };

    scene.childrenIDs.forEach(removeElementTree);
    delete map.scenes[sceneID];
};
