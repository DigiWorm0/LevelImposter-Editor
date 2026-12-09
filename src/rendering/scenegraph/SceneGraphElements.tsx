import SceneGraphElement from "./SceneGraphElement";
import React from "react";
import {Divider, List} from "@mui/material";
import SceneGraphOrigin from "./SceneGraphOrigin";
import {useAtomValue} from "jotai";
import {currentSceneAtom} from "@editor/document/scenes/sceneStore";

export interface SceneGraphElementsProps {
    searchQuery: string;
}

export default function SceneGraphElements(props: SceneGraphElementsProps) {
    const currentScene = useAtomValue(currentSceneAtom);
    const elementIDs = currentScene?.childrenIDs ?? [];
    return (
        <List sx={{flexGrow: 1, overflowY: "auto"}}>
            <SceneGraphOrigin/>
            <Divider sx={{m: 0.5}}/>

            {elementIDs.map((elemID) => (
                <SceneGraphElement
                    key={elemID}
                    elementID={elemID}
                    searchQuery={props.searchQuery}
                    depth={0}
                />
            ))}
        </List>
    );
}
