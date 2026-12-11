import {generateGUID} from "@/shared/types/GUID";
import {MapAsset} from "@editor/document/types/MapDocument";
import {EditorCommand} from "@editor/history/executeCommand";

export const createAsset = (type: string, blob: Blob): EditorCommand<MapAsset> => {
    let mapAsset: MapAsset | undefined;
    return map => {
        mapAsset ??= {
            id: generateGUID(),
            type,
            blob,
            url: URL.createObjectURL(blob),
        };
        return registerAsset(mapAsset)(map);
    };
};

export const registerAsset = (mapAsset: MapAsset): EditorCommand<MapAsset> => map => {
    map.assets[mapAsset.id] = mapAsset;
    return mapAsset;
};
