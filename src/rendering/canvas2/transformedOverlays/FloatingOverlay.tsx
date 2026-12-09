import React from "react";
import GUID from "@shared/types/GUID";
import {DEFAULT_FLOATING_HEIGHT, DEFAULT_FLOATING_SPEED} from "@/db/elementDefaults";
import {UNITY_SCALE} from "@editor/viewport/coordinates";
import useMapElementRef from "../element/useMapElementRef";
import StaticMapElement from "../element/StaticMapElement";
import {Container} from "pixi.js";
import {useTick} from "@pixi/react";
import {useElement} from "@editor/document/elements/useElement";
import {readProperty} from "@editor/document/properties/readProperty";

export interface FloatingOverlayProps {
    elementID: GUID;
}

export default function FloatingOverlay(props: FloatingOverlayProps) {
    const element = useElement(props.elementID);
    const containerRef = React.useRef<Container>(null);
    const mapElementRef = useMapElementRef(props.elementID);

    const height = readProperty(element?.properties, "floatingHeight") ?? DEFAULT_FLOATING_HEIGHT;
    const speed = readProperty(element?.properties, "floatingSpeed") ?? DEFAULT_FLOATING_SPEED;

    useTick(() => {
        if (!containerRef.current ||
            !mapElementRef.current)
            return;

        // Calculate the new position based on the sine wave
        const t = new Date().getTime() / 1000;
        const y = -(Math.sin(t * speed) + 1) * height / 2;

        // Get the element rotation

        // Update the sprite position
        containerRef.current.y = y * UNITY_SCALE;
    });

    if (!element || element.type !== "util-blankfloat")
        return null;
    return (
        <StaticMapElement
            containerRef={containerRef}
            elementID={props.elementID}
            disableTransformation
        />
    );
}
