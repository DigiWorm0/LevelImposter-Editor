import {trimUnusedAssets} from "@editor/assets/trimUnusedAssets";
import serializeCompressedLIMFile from "@editor/fileio/serialization/serializeCompressedLIMFile";
import {documentAtom, isDocSavedAtom} from "@editor/document/documentStore";
import store from "@shared/store";
import {downloadFileFromBlob} from "@editor/fileio/download/downloadFileFromURL";
import serializeLIMFile from "@editor/fileio/serialization/serializeLIMFile";
import convertDocumentToMap from "@editor/fileio/serialization/convertDocumentToMap";

export const downloadMapFile = async (
    format: "signature" | "compressed" = "compressed"
) => {
    // Trim Assets before save
    trimUnusedAssets();

    // Serialize Map
    const map = convertDocumentToMap(store.get(documentAtom));
    const mapData = format === "compressed"
        ? await serializeCompressedLIMFile(map)
        : await serializeLIMFile(map);

    // Save File Blob
    const blob = new Blob([mapData], {type: "application/levelimposter.map"});
    downloadFileFromBlob(blob, `${map.name}.lim2`);

    // Set Saved
    store.set(isDocSavedAtom, true);
}
