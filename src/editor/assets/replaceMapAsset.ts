import {EditorCommand} from "../history/executeCommand";
import {MaybeGUID} from "@shared/types/GUID";
import {readProperty} from "@editor/document/properties/readProperty";

// Return the number of references replaced by the last call to replaceMapAsset
export let replaceMapAssetReferenceCount = 0;

export const replaceMapAsset = (
    fromID: MaybeGUID,
    toID: MaybeGUID
): EditorCommand => map => {

    // Helper function to check asset ID
    replaceMapAssetReferenceCount = 0;
    const checkID = (value: MaybeGUID) => {
        if (value === fromID) {
            replaceMapAssetReferenceCount++;
            return toID;
        }
        return value;
    };

    // Iterate through all elements
    const allElements = Object.values(map.elements);
    for (const element of allElements) {

        // Update other properties
        element.properties.spriteID = checkID(readProperty(element.properties, "spriteID"));
        element.properties.meetingBackgroundID = checkID(readProperty(element.properties, "meetingBackgroundID"));

        // Minigames
        const minigames = readProperty(element.properties, "minigames");
        for (const minigame of minigames || [])
            minigame.spriteID = checkID(minigame.spriteID);

        // Sounds
        const sounds = readProperty(element.properties, "sounds");
        for (const sound of sounds || [])
            sound.dataID = checkID(sound.dataID);

        // Animations
        const animations = readProperty(element.properties, "animations");
        for (const animation of animations || [])
            for (const frame of animation.frames)
                frame.spriteID = checkID(frame.spriteID) || frame.spriteID;
    }

    // Remove the old asset from the document.
    if (fromID)
        delete map.assets[fromID];
};
