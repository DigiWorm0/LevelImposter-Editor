import {MaybeGUID} from "@/shared/types/GUID";
import store from "../../shared/store";
import {MapAsset} from "@editor/document/types/MapDocument";
import {documentAtom} from "@editor/document/documentStore";

export const deleteAsset = (assetID: MaybeGUID) => {
    const document = store.get(documentAtom);
    const asset = assetID ? document.assets[assetID] : undefined;
    if (!asset)
        return;

    // Clean up Asset
    cleanupAsset(asset);

    // Remove from map assets
    const assets = {...document.assets};
    delete assets[asset.id];
    store.set(documentAtom, {
        ...document,
        assets
    });
};

/**
 * Cleans up resources associated with a map asset.
 * @param asset - The map asset to clean up.
 */
export const cleanupAsset = (asset: MapAsset) => {
    // Wait to release URL object(s)
    URL.revokeObjectURL(asset.url);
};
