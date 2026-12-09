import {MaybeGUID} from "@/shared/types/GUID";
import useElementSprite from "../hooks/texture/useElementSprite";
import React from "react";
import {useElementChildIDs} from "@editor/document/elements/useElementChildIDs";
import {UNITY_SCALE} from "@editor/viewport/coordinates";
import getGlobalZFromTransform from "../utils/getGlobalZFromTransform";
import degToRad from "@shared/math/degToRad";
import {Container} from "pixi.js";
import {useElement} from "@editor/document/elements/useElement";

export interface StaticMapElementProps {
    containerRef?: React.RefObject<Container | null>;
    elementID: MaybeGUID;
    disableTransformation?: boolean;
}

export default function StaticMapElement(props: StaticMapElementProps) {
    const sprite = useElementSprite(props.elementID);
    const element = useElement(props.elementID);
    const childElementIDs = useElementChildIDs(props.elementID);

    if (!sprite || sprite.destroyed)
        return null;
    if (!element || !props.elementID)
        return null;

    return (
        <pixiContainer
            ref={props.containerRef}
            x={props.disableTransformation ? 0 : element.transform.x * UNITY_SCALE}
            y={props.disableTransformation ? 0 : -element.transform.y * UNITY_SCALE}
            zIndex={props.disableTransformation ? 0 : -getGlobalZFromTransform(element.transform)}
            scale={{
                x: props.disableTransformation ? 1 : element.transform.xScale,
                y: props.disableTransformation ? 1 : element.transform.yScale
            }}
            rotation={props.disableTransformation ? 0 : -degToRad(element.transform.rotation)}
        >
            <pixiSprite
                anchor={0.5}
                x={0}
                y={0}
                texture={sprite}
                eventMode={"none"}
            />

            {childElementIDs.map(childID => (
                <StaticMapElement
                    key={childID}
                    elementID={childID}
                />
            ))}
        </pixiContainer>
    );
}