import {Transform} from "@editor/document/types/MapDocument";

/**
 * Calculates the global Z index from the local Z and Y values
 * to account for change in Z index based on Y position.
 * @param transform - The transform object containing Z and Y values.
 * @return The global Z index value.
 */
export default function getGlobalZFromTransform(transform: Transform): number {
    return transform.z + (transform.y / 1000);
}