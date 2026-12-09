import {THUMBNAIL_HEIGHT, THUMBNAIL_WIDTH} from "@editor/firebase/publish/thumbnailDimensions";
import React from "react";
import openUploadDialog from "@shared/utils/openUploadDialog";
import useToaster from "../toast/useToaster";
import {useTranslation} from "react-i18next";
import {docPropertiesAtom} from "@editor/document/documentStore";
import {Box, Button, ButtonGroup, CardMedia, Typography} from "@mui/material";
import {CloudUpload, Refresh} from "@mui/icons-material";
import useMapThumbnailURL from "@editor/firebase/hooks/useMapThumbnailURL";
import {useAtom, useAtomValue} from "jotai";
import {publishThumbnailAtom} from "@editor/firebase/publish/publishStore";
import {readProperty} from "@editor/document/properties/readProperty";

export default function ThumbnailEdit() {
    const docProperties = useAtomValue(docPropertiesAtom);
    const toaster = useToaster();
    const [thumbnail, setThumbnail] = useAtom(publishThumbnailAtom);
    const thumbnailURL = useMapThumbnailURL();
    const {t} = useTranslation();

    /**
     * Set default thumbnail.
     */
    React.useEffect(() => {
        const newThumbnailURL = readProperty(docProperties, "thumbnailURL");
        if (!newThumbnailURL || thumbnail)
            return;
        fetch(newThumbnailURL)
            .then((response) => response.blob())
            .then((blob) => setThumbnail(blob))
            .catch(toaster.error);
    }, [docProperties, setThumbnail]);

    /**
     * Resizes an image to the specified width and height.
     */
    const resizeImage = React.useCallback(async (
        blob: Blob,
        width: number,
        height: number
    ) => {

        // Create Canvas
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");
        const image = new Image();
        image.src = URL.createObjectURL(blob);

        // Wait for image to load
        await new Promise((resolve, reject) => {
            image.onload = resolve;
            image.onerror = reject;
        });

        // Draw Image
        canvas.width = width;
        canvas.height = height;
        ctx?.drawImage(image, 0, 0, width, height);

        // Convert to Blob
        const resizedBlob = await new Promise<Blob>((resolve, reject) => {
            canvas.toBlob((blob) => {
                if (!blob)
                    return reject(new Error(t("publish.errorBlobConvert")));
                return resolve(blob);
            }, "image/png");
        });

        // Return Blob
        URL.revokeObjectURL(image.src);
        return resizedBlob;
    }, [t]);

    /**
     * Uploads and resizes a thumbnail.
     */
    const onUploadClick = React.useCallback(() => {
        const uploadThumbnail = async () => {
            const imageBlob = await openUploadDialog("image/*");
            const resizedBlob = await resizeImage(imageBlob, THUMBNAIL_WIDTH, THUMBNAIL_HEIGHT);
            setThumbnail(resizedBlob);
        };

        uploadThumbnail().catch(toaster.error);
    }, [setThumbnail, resizeImage, toaster]);

    return (
        <Box
            sx={{
                textAlign: "center",
                flex: 1,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
            }}
        >
            <Typography
                variant={"subtitle2"}
                color={"text.secondary"}
            >
                {`${THUMBNAIL_WIDTH}x${THUMBNAIL_HEIGHT} ${t("publish.thumbnail")}`}
            </Typography>
            <Box sx={{maxWidth: THUMBNAIL_WIDTH}}>
                <CardMedia
                    component={"img"}
                    src={thumbnailURL}
                    sx={{borderRadius: 1}}
                />
                <ButtonGroup fullWidth>
                    <Button
                        startIcon={<CloudUpload/>}
                        onClick={onUploadClick}
                        variant={"text"}
                    >
                        {t("publish.uploadThumbnail") as string}
                    </Button>
                    <Button
                        startIcon={<Refresh/>}
                        onClick={() => setThumbnail(null)}
                        color={"error"}
                        variant={"text"}
                    >
                        {t("publish.resetThumbnail") as string}
                    </Button>
                </ButtonGroup>
            </Box>
        </Box>
    );
}
