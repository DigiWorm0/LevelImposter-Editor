import {Box, List, Typography} from "@mui/material";
import React from "react";
import GUID, {MaybeGUID} from "../../../../shared/types/GUID";
import MapAssetModalDropdown from "../MapAssetModalDropdown";
import SoundAssetModalButton from "./SoundAssetModalButton";
import {useAtomValue} from "jotai";
import {docAssetsAtom} from "@editor/document/documentStore";

export interface SoundAssetModalListProps {
    onClick: (id: GUID) => void;
    selectedID: MaybeGUID;
}

export default function SoundAssetModalList(props: SoundAssetModalListProps) {
    const allAssets = Object.values(useAtomValue(docAssetsAtom));

    const soundAssets = allAssets?.filter(asset => asset.type.startsWith("audio/"));
    const hasSoundAssets = soundAssets && soundAssets.length > 0;

    return (
        <MapAssetModalDropdown name={"Sounds"}>
            <List dense>
                {soundAssets?.map(asset => (
                    <SoundAssetModalButton
                        key={asset.id}
                        id={asset.id}
                        isActive={props.selectedID === asset.id}
                        onClick={() => props.onClick(asset.id)}
                    />
                )) ?? []}

                {!hasSoundAssets && (
                    <Box sx={{textAlign: "center", m: 2}}>
                        <Typography
                            color={"text.secondary"}
                            variant={"body2"}
                        >
                            No sound assets found.
                        </Typography>
                    </Box>
                )}
            </List>
        </MapAssetModalDropdown>
    );
}
