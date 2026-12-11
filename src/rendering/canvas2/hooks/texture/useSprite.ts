import {atomFamily, unwrap} from "jotai/utils";
import {MaybeGUID} from "@shared/types/GUID";
import {atom, useAtomValue} from "jotai";
import {textureFromURLAtomFamily} from "@/rendering/canvas2/hooks/texture/useTextureFromURL";
import {assetsAtomFamily} from "@editor/document/assets/useAsset";

export const spriteAtomFamily = atomFamily((spriteID: MaybeGUID) => {
    return atom(async (get) => {
        const asset = get(assetsAtomFamily(spriteID));
        if (!asset)
            return null;

        return await get(textureFromURLAtomFamily(asset.url));
    });
});

export default function useSprite(spriteID: MaybeGUID) {
    return useAtomValue(unwrap(spriteAtomFamily(spriteID)));
}