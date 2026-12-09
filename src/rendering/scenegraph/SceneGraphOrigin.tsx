import {IconButton, ListItemButton, ListItemIcon, ListItemText, Tooltip} from "@mui/material";
import {SceneGraphListItem} from "./SceneGraphListItem";
import {Layers, Public} from "@mui/icons-material";
import useDraggingElementID from "./useDraggingElementID";
import React from "react";
import handleSceneGraphDrop from "./handleSceneGraphDrop";
import {useAtomValue} from "jotai";
import selectElementID from "../../editor/selection/selectElementID";
import {panToElement} from "@editor/viewport/panToElement";
import {currentSceneAtom} from "@editor/document/scenes/sceneStore";
import SceneManagementModal from "../modals/SceneManagementModal";
import {useTranslation} from "react-i18next";

export default function SceneGraphOrigin() {
    const {t} = useTranslation();
    const scene = useAtomValue(currentSceneAtom);
    const [isSceneManagerOpen, setSceneManagerOpen] = React.useState(false);

    const [, setDraggingID] = useDraggingElementID();
    const [isDragOver, setDragOver] = React.useState(false);

    return (
        <>
            <SceneGraphListItem
                disablePadding
                intent={"secondary"}
                secondaryAction={(
                    <Tooltip title={t("scene.manage")}>
                        <IconButton
                            edge="end"
                            aria-label={t("scene.manage")}
                            onClick={(event: React.MouseEvent<HTMLButtonElement>) => {
                                event.stopPropagation();
                                setSceneManagerOpen(true);
                            }}
                        >
                            <Layers/>
                        </IconButton>
                    </Tooltip>
                )}
                onDragOver={(e) => {
                    e.preventDefault();
                    setDragOver(true);
                    e.stopPropagation();
                }}
                onDragLeave={(e) => {
                    e.preventDefault();
                    setDragOver(false);
                    e.stopPropagation();
                }}
                onDrop={(e) => {
                    e.preventDefault();
                    handleSceneGraphDrop(scene?.id);

                    setDragOver(false);
                    setDraggingID(undefined);
                    e.stopPropagation();
                }}
            >
                <ListItemButton
                    onClick={() => selectElementID(undefined)}
                    onDoubleClick={() => panToElement(undefined)}
                    dense
                    selected={isDragOver}
                    sx={{pr: 7}}
                >
                    <ListItemIcon sx={{minWidth: 40}}>
                        <Public/>
                    </ListItemIcon>
                    <ListItemText primary={scene?.name || t("scene.unnamed")}/>
                </ListItemButton>
            </SceneGraphListItem>
            <SceneManagementModal
                isOpen={isSceneManagerOpen}
                onClose={() => setSceneManagerOpen(false)}
            />
        </>
    );
}
