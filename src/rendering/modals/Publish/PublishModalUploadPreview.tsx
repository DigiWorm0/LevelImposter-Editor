import {documentAtom} from "@editor/document/documentStore";
import useMapThumbnailURL from "@editor/firebase/hooks/useMapThumbnailURL";
import {useAtomValue} from "jotai";
import MapCard from "@/rendering/utils/MapCard";
import convertDocumentToMap from "@editor/fileio/serialization/convertDocumentToMap";

export default function PublishModalUploadPreview() {
    const document = useAtomValue(documentAtom);
    const thumbnailURL = useMapThumbnailURL();

    const map = convertDocumentToMap(document);

    return (
        <MapCard
            map={{
                ...map,
                thumbnailURL
            }}
        />
    );
}