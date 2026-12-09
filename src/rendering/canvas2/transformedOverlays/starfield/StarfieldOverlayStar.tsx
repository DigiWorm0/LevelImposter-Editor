import React, {useRef} from "react";
import useElementSprite from "../../hooks/texture/useElementSprite";
import {Sprite} from "pixi.js";
import {DEFAULT_STARFIELD_HEIGHT, DEFAULT_STARFIELD_LENGTH, DEFAULT_STARFIELD_MAXSPEED, DEFAULT_STARFIELD_MINSPEED} from "@/db/elementDefaults";
import {UNITY_SCALE} from "@editor/viewport/coordinates";
import {useTick} from "@pixi/react";
import {StarfieldOverlayProps} from "./StarfieldOverlay";
import {useElement} from "@editor/document/elements/useElement";
import {readProperty} from "@editor/document/properties/readProperty";

export default function StarfieldOverlayStar(props: StarfieldOverlayProps) {
    const element = useElement(props.elementID);
    const sprite = useElementSprite(props.elementID);
    const spriteRef = useRef<Sprite>(null);

    // Get Properties
    const height = readProperty(element?.properties, "starfieldHeight") ?? DEFAULT_STARFIELD_HEIGHT;
    const length = readProperty(element?.properties, "starfieldLength") ?? DEFAULT_STARFIELD_LENGTH;
    const minSpeed = readProperty(element?.properties, "starfieldMinSpeed") ?? DEFAULT_STARFIELD_MINSPEED;
    const maxSpeed = readProperty(element?.properties, "starfieldMaxSpeed") ?? DEFAULT_STARFIELD_MAXSPEED;
    const minSize = readProperty(element?.properties, "starfieldMinSize") ?? 100;
    const maxSize = readProperty(element?.properties, "starfieldMaxSize") ?? 100;
    const scaleSpeedBySize = readProperty(element?.properties, "starfieldScaleSpeedBySize") ?? true;

    // Save speed/position between re-renders
    const starState = React.useRef({
        x: Math.random() * length,
        y: Math.random() * height - height / 2,
        speed: Math.random() * (maxSpeed - minSpeed) + minSpeed,
        size: Math.random() * (maxSize - minSize) + minSize,
    });
    let {x, y, speed, size} = starState.current;

    // Update position on each tick
    useTick(({deltaTime}) => {
        if (!spriteRef.current)
            return;


        // Update the star's position
        const speedMultiplier = scaleSpeedBySize ? size / maxSize : 1;
        x += speedMultiplier * speed * deltaTime * 0.01;

        // If the star goes beyond the length, reset its position and speed
        if (x > length) {
            x = 0;
            y = Math.random() * height - height / 2;
            speed = Math.random() * (maxSpeed - minSpeed) + minSpeed;
            size = Math.random() * (maxSize - minSize) + minSize;
        }

        // Save to the ref for the next tick
        starState.current = {x, y, speed, size};

        // Update the sprite position
        spriteRef.current.x = -x * UNITY_SCALE;
        spriteRef.current.y = y * UNITY_SCALE;

        // Update the sprite scale
        spriteRef.current.scale.set(size * 0.01);
    });


    if (!sprite || sprite.destroyed)
        return null;
    return (
        <pixiSprite
            ref={spriteRef}
            texture={sprite}
            eventMode={"none"}
            anchor={0.5}
            x={x * UNITY_SCALE}
            y={y * UNITY_SCALE}
        />
    );
}
