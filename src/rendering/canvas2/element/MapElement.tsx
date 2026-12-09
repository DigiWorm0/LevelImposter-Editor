import React from "react";
import {MaybeGUID} from "@/shared/types/GUID";
import getGlobalZFromTransform from "../utils/getGlobalZFromTransform";
import {UNITY_SCALE} from "@editor/viewport/coordinates";
import useElementOpacity from "./useElementOpacity";
import degToRad from "@shared/math/degToRad";
import useMapElementRef from "./useMapElementRef";
import useIsElementSelected from "@editor/selection/useIsElementSelected";
import useElementSprite from "../hooks/texture/useElementSprite";
import Draggable from "../draggable/Draggable";
import {getSelectOperationFromEvent} from "@/rendering/canvas2/utils/getSelectOperationFromEvent";
import mapElementEventEmitter from "./mapElementEventEmitter";
import TransformedMapElementOverlays from "./TransformedMapElementOverlays";
import Spinner from "../common/Spinner";
import {useAtomValue} from "jotai";
import {isColliderSelectedAtom} from "@editor/selection/stores/colliderSelectionStore";
import selectElementID from "../../../editor/selection/selectElementID";
import {useElement} from "@editor/document/elements/useElement";
import executeCommand from "../../../editor/history/executeCommand";
import {moveElement} from "@editor/document/elements/moveElement";
import {settingsAtom} from "@editor/settings/settingsStore";
import {isEmbedded} from "@editor/url/getEmbedFromURL";
import {readProperty} from "@editor/document/properties/readProperty";
import {isScriptViewAtom} from "@editor/viewport/viewModeStore";
import isTriggerElement from "@editor/document/elements/types/isTriggerElement";

export interface MapElementProps {
    elementID: MaybeGUID;
}

export default function MapElement(props: MapElementProps) {
    const {isGridSnapEnabled, gridSnapResolution} = useAtomValue(settingsAtom);
    const isSelected = useIsElementSelected(props.elementID);
    const element = useElement(props.elementID);
    const sprite = useElementSprite(props.elementID);
    const opacity = useElementOpacity(props.elementID);
    const containerRef = useMapElementRef(props.elementID);

    const isColliderSelected = useAtomValue(isColliderSelectedAtom);
    const isScriptView = useAtomValue(isScriptViewAtom);
    const isVisible = readProperty(element?.properties, "isVisible") ?? true;
    const color = readProperty(element?.properties, "color") ?? "#ffffff";

    const isScriptLocked = isScriptView && !isTriggerElement(element?.type);
    const isListening = !isColliderSelected && !isEmbedded && isVisible && !isScriptLocked;
    const isLocked = !isListening || readProperty(element?.properties, "isLocked");

    // Check if sprite is loaded
    if (!element || !props.elementID)
        return null;

    return (
        <Draggable
            id={props.elementID}
            x={element.transform.x * UNITY_SCALE}
            y={-element.transform.y * UNITY_SCALE}
            zIndex={-getGlobalZFromTransform(element.transform)}
            xScale={element.transform.xScale}
            yScale={element.transform.yScale}
            rotation={-degToRad(element.transform.rotation)}

            gridSnapResolution={isGridSnapEnabled ? gridSnapResolution * UNITY_SCALE : undefined}
            selected={isSelected}
            draggable={!isLocked}

            onClick={(e) => {
                selectElementID(
                    element.id,
                    getSelectOperationFromEvent(e.pointerEvent)
                );
            }}

            onDragStart={(e) => {
                const isTarget = e.targetID === props.elementID;
                if (!isTarget)
                    return;

                selectElementID(
                    element.id,
                    getSelectOperationFromEvent(e.pointerEvent, isSelected, true)
                );
            }}

            onDragEnd={(e) => {
                if (isLocked)
                    return;

                executeCommand(moveElement(element.id, {
                    x: e.x / UNITY_SCALE,
                    y: -e.y / UNITY_SCALE
                }));
            }}

            nonInteractableChildren={isVisible && element.childrenIDs.map(id => <MapElement key={id} elementID={id}/>)}
        >
            <pixiContainer ref={containerRef}>
                {sprite && (
                    <pixiSprite
                        texture={sprite}
                        tint={color}

                        anchor={0.5}
                        x={0}
                        y={0}
                        alpha={opacity}
                        cursor={isLocked ? "default" : "pointer"}

                        eventMode={isListening ? "static" : "none"}
                        onMouseEnter={() => mapElementEventEmitter.emit("mouseOver", element.id)}
                        onMouseLeave={() => mapElementEventEmitter.emit("mouseOut", element.id)}

                        cullable
                    />
                )}
                {!sprite && <Spinner/>}

                <TransformedMapElementOverlays elementID={props.elementID}/>
            </pixiContainer>
        </Draggable>
    );
}
