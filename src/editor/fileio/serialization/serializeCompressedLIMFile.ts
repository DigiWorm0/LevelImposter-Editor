import GUID from "@shared/types/GUID";
import {zip} from "fflate";
import {toUTF8} from "@editor/fileio/serialization/toUTF8";
import {MapDocument} from "@editor/document/types/MapDocument";
import convertDocumentToMap from "@editor/fileio/serialization/convertDocumentToMap";

export default async function serializeCompressedLIMFile(document: MapDocument): Promise<Uint8Array> {

    // Serialize JSON
    const jsonObject = convertDocumentToMap(document);
    const jsonString = toUTF8(JSON.stringify(jsonObject));
    const jsonData = new Uint8Array(jsonString.length);
    const textEncoder = new TextEncoder();
    textEncoder.encodeInto(jsonString, jsonData);

    // Serialize Assets
    const serializableAssets: Record<GUID, Uint8Array> = {};
    const allAssets = Object.values(document.assets);
    for (const asset of allAssets) {
        const arrayBuffer = await asset.blob.arrayBuffer();
        serializableAssets[asset.id] = new Uint8Array(arrayBuffer);
    }

    // Compress Data
    return await new Promise<Uint8Array>((resolve, reject) => {
        zip({
            "map.json": jsonData,
            ...serializableAssets
        }, (err, data) => {
            if (err)
                reject(err);
            else
                resolve(data);
        });
    });
}
