import React from "react";
import {docPropertiesAtom} from "@editor/document/documentStore";
import {Paper} from "@mui/material";
import Canvas2 from "../canvas2/Canvas2";
import {useAtomValue} from "jotai";
import {setFocus} from "@editor/hotkeys/setFocus";
import {Scope} from "@editor/hotkeys/focusStore";
import {readProperty} from "@editor/document/properties/readProperty";

export default function Canvas() {
    const properties = useAtomValue(docPropertiesAtom);

    return (
        <Paper
            style={readProperty(properties, "bgColor") ? {backgroundColor: readProperty(properties, "bgColor")} : undefined}
            tabIndex={-1}
            elevation={0}
            onClick={() => setFocus(Scope.Canvas)}

            sx={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "100%",
                pointerEvents: "auto"
            }}
        >
            <Canvas2/>
            {/*<Stage*/}
            {/*    id="canvas"*/}
            {/*    width={windowWidth}*/}
            {/*    height={windowHeight}*/}
            {/*    x={windowWidth / 2}*/}
            {/*    y={windowHeight / 2}*/}
            {/*    ref={stageRef}*/}
            {/*    perfectDrawEnabled={false}*/}
            {/*    imageSmoothingEnabled={readProperty(properties, "pixelArtMode") !== true}*/}
            {/*    onClick={deselectAll}*/}
            {/*>*/}
            {/*    <Layer>*/}
            {/*        <MapElementsRenderer/>*/}
            {/*        <SelectedMapElement/>*/}
            {/*        <CanvasGrid/>*/}
            {/*    </Layer>*/}
            {/*</Stage>*/}
        </Paper>
    );
}
