import {useTranslation} from "react-i18next";
import {docPropertiesAtom} from "@editor/document/documentStore";
import {Button, Tooltip} from "@mui/material";
import {Launch} from "@mui/icons-material";
import React from "react";
import {useAtomValue} from "jotai";
import {EmptyGUID} from "@/shared/types/GUID";
import {isEmbedded} from "@editor/url/getEmbedFromURL";
import {getMapIDFromURL} from "@editor/url/getMapIDFromURL";
import {readProperty} from "@editor/document/properties/readProperty";

export default function OpenInEditor() {
    const docProperties = useAtomValue(docPropertiesAtom);
    const mapID = React.useMemo(() => getMapIDFromURL(), []);
    const {t} = useTranslation();

    const url = React.useMemo(() => {
        const url = new URL(window.location.href);
        url.searchParams.delete("embed");
        url.searchParams.set("id", mapID ?? EmptyGUID);
        return url.toString();
    }, [docProperties]);

    if (!isEmbedded || !mapID)
        return null;

    const canRemix = readProperty(docProperties, "canRemix") ?? true;

    return (
        <div
            style={{
                position: "absolute",
                top: 10,
                right: 10,
                zIndex: 1
            }}
        >

            <Tooltip
                title={!canRemix ? t("map.errorRemix") : undefined}
            >
                <span>
                    <Button
                        size={"large"}
                        variant={"contained"}
                        color={"inherit"}
                        onClick={() => window.open(url, "_blank")}
                        endIcon={<Launch/>}
                        disabled={!canRemix}
                    >
                        {t("embed.openInEditor")}
                    </Button>
                </span>
            </Tooltip>
        </div>
    );
}
