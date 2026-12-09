import {docNameAtom, docPropertiesAtom, isDocSavedAtom} from "@editor/document/documentStore";
import {Helmet} from "react-helmet";
import {useAtomValue} from "jotai";
import {readProperty} from "@editor/document/properties/readProperty";

export default function MapHelmet() {
    const name = useAtomValue(docNameAtom);
    const isSaved = useAtomValue(isDocSavedAtom);
    const properties = useAtomValue(docPropertiesAtom);
    const description = readProperty(properties, "description");

    return (
        <Helmet>
            <title>{name}{isSaved ? "" : "*"}</title>
            <meta name="description" content={description || ""}/>
        </Helmet>
    );
}
