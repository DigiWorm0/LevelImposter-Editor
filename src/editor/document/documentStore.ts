import {atom} from "jotai";
import {createNewMapDocument} from "@editor/document/types/DefaultMapDocument";
import {MapDocument} from "@editor/document/types/MapDocument";

export const documentAtom = atom<MapDocument>(createNewMapDocument());
export const isDocSavedAtom = atom(true);

// Computed Atoms
export const docIDAtom = atom((get) => get(documentAtom).id);
export const docNameAtom = atom((get) => get(documentAtom).name);
export const docElementsAtom = atom((get) => get(documentAtom).elements);
export const docAssetsAtom = atom((get) => get(documentAtom).assets);
export const docScenesAtom = atom((get) => get(documentAtom).scenes);
export const docPropertiesAtom = atom((get) => get(documentAtom).properties);