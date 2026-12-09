import {Add, DeleteOutline, Layers} from "@mui/icons-material";
import {Button, IconButton, List, ListItemButton, ListItemText, Tooltip} from "@mui/material";
import {useAtomValue, useSetAtom} from "jotai";
import React from "react";
import {useTranslation} from "react-i18next";
import {addScene, removeScene} from "@editor/document/scenes/commands/sceneCommands";
import {currentSceneAtom, currentSceneIDAtom} from "@editor/document/scenes/sceneStore";
import {docScenesAtom} from "@editor/document/documentStore";
import executeCommand from "@editor/history/executeCommand";
import {deselectAll} from "@editor/selection/deselectAll";
import GUID, {EmptyGUID, generateGUID} from "@shared/types/GUID";
import GenericModal from "./GenericModal";
import {SceneGraphListItem} from "@/rendering/scenegraph/SceneGraphListItem";

export interface SceneManagementModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function SceneManagementModal(props: SceneManagementModalProps) {
    const {t} = useTranslation();
    const scenes = useAtomValue(docScenesAtom);
    const currentScene = useAtomValue(currentSceneAtom);
    const setCurrentSceneID = useSetAtom(currentSceneIDAtom);
    const sceneList = Object.values(scenes);

    const onAddScene = () => {
        const sceneID = generateGUID();
        const sceneNames = new Set(sceneList.map(scene => scene.name));
        let index = sceneList.length + 1;
        let name = t("scene.defaultName", {index});
        while (sceneNames.has(name)) {
            index++;
            name = t("scene.defaultName", {index});
        }

        executeCommand(addScene({
            id: sceneID,
            name,
            childrenIDs: []
        }));
        deselectAll();
        setCurrentSceneID(sceneID);
    };

    const onRemoveScene = (sceneID: GUID) => {
        executeCommand(removeScene(sceneID));
        deselectAll();
        if (currentScene?.id === sceneID) {
            const nextScene = sceneList.find(scene => scene.id !== sceneID);
            setCurrentSceneID(nextScene?.id);
        }
    };

    return (
        <GenericModal
            icon={<Layers/>}
            open={props.isOpen}
            onClose={() => props.onClose()}
            title={t("scene.title")}
            actions={
                <Button
                    color="success"
                    startIcon={<Add/>}
                    onClick={onAddScene}
                >
                    {t("scene.add")}
                </Button>
            }
        >
            <List disablePadding>
                {sceneList.map(scene => (
                    <SceneManagementRow
                        key={scene.id}
                        sceneID={scene.id}
                        sceneName={scene.name}
                        isCurrent={currentScene?.id === scene.id}
                        canRemove={scene.id !== EmptyGUID}
                        onSelect={() => {
                            if (currentScene?.id !== scene.id) {
                                deselectAll();
                                setCurrentSceneID(scene.id);
                            }
                        }}
                        onRemove={() => onRemoveScene(scene.id)}
                    />
                ))}
            </List>
        </GenericModal>
    );
}

interface SceneManagementRowProps {
    sceneID: GUID;
    sceneName: string;
    isCurrent: boolean;
    canRemove: boolean;
    onSelect: () => void;
    onRemove: () => void;
}

function SceneManagementRow(props: SceneManagementRowProps) {
    const {t} = useTranslation();

    return (
        <SceneGraphListItem
            intent={"secondary"}
            disablePadding
            secondaryAction={props.canRemove && (
                <Tooltip title={t("scene.remove")}>
                    <IconButton
                        edge="end"
                        aria-label={t("scene.remove")}
                        onClick={props.onRemove}
                    >
                        <DeleteOutline/>
                    </IconButton>
                </Tooltip>
            )}
        >
            <ListItemButton
                dense
                selected={props.isCurrent}
                onClick={props.onSelect}
            >
                <ListItemText primary={props.sceneName}/>
            </ListItemButton>
        </SceneGraphListItem>
    );
}