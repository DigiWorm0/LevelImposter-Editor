import {MaybeGUID} from "@shared/types/GUID";
import {textureFromURLAtomFamily} from "@/rendering/canvas2/hooks/texture/useTextureFromURL";
import cachedAtomFamily from "@shared/atomics/cachedAtomFamily";
import {assetsAtomFamily} from "@editor/document/assets/useAsset";

export const textureAtomFamily = cachedAtomFamily((assetID: MaybeGUID, get) => {
    // Get map asset
    const asset = get(assetsAtomFamily(assetID));
    if (!asset || !asset.url)
        return null;

    // Load texture from URL
    return get(textureFromURLAtomFamily(asset.url));
});