import {Assets, Texture} from "pixi.js";
import {docAssetsAtom, docPropertiesAtom} from "@editor/document/documentStore";
import cachedAtomFamily from "@shared/atomics/cachedAtomFamily";

export const textureFromURLAtomFamily = cachedAtomFamily(async (url: string | undefined, get) => {
    try {
        // If the URL is undefined, return null
        if (!url)
            return null;

        // DDS files need Pixi's DDS parser; the default texture parser
        // delegates to browser image decoding, which cannot decode DDS.
        const allAssets = Object.values(get(docAssetsAtom));
        const mapAsset = allAssets.find(asset => asset.url === url);
        const isDDS = mapAsset?.type === "image/dds";

        // Load the asset from the URL
        const texture = await Assets.load({
            src: url,
            loadParser: isDDS ? "loadDDS" : "loadTextures"
        }) as Texture | null;
        if (!texture)
            return null;

        // Flip the texture vertically if it's a DDS format (using UV coordinates)
        if (isDDS) {
            // @ts-expect-error Manually editing texture UVs to fix DDS flipping issue
            texture.uvs = {
                x0: 0, y0: 1,
                x1: 1, y1: 1,
                x2: 1, y2: 0,
                x3: 0, y3: 0
            };
        }

        // If the map is pixel-art, set the texture's scale mode to NEAREST
        const {pixelArtMode} = get(docPropertiesAtom);
        if (pixelArtMode)
            texture.source.scaleMode = "nearest";

        return texture as Texture;
    } catch (error) {
        console.warn(`Failed to load texture from URL: ${url}`, error);
        return null;
    }
});
