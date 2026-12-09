import GUID from "@shared/types/GUID";
import {DEFAULT_SPAWN_RANGE, SPAWN_PLAYER_COUNT} from "@/db/elementDefaults";
import {UNITY_SCALE} from "@editor/viewport/coordinates";
import useTextureOfType from "@/rendering/canvas2/hooks/texture/useTextureOfType";
import {useElement} from "@editor/document/elements/useElement";
import {readProperty} from "@editor/document/properties/readProperty";

export interface SpawnOverlayProps {
    elementID: GUID;
}

export default function SpawnOverlay(props: SpawnOverlayProps) {
    const element = useElement(props.elementID);
    const sprite = useTextureOfType("util-dummy");

    const isSpawningDummies = readProperty(element?.properties, "spawnDummies") ?? false;
    const radius = readProperty(element?.properties, "range") ?? DEFAULT_SPAWN_RANGE;
    const dummyArray = new Array(SPAWN_PLAYER_COUNT).fill(0);

    if (!sprite || sprite.destroyed)
        return null;
    if (!element || !element.type.startsWith("util-spawn"))
        return null;
    return (
        <pixiContainer
            sortableChildren={true}
            eventMode={"none"}
        >
            {dummyArray.map((_, i) => {
                const x = Math.cos(2 * Math.PI * (i / SPAWN_PLAYER_COUNT) + (Math.PI / 2)) * radius;
                const y = Math.sin(2 * Math.PI * (i / SPAWN_PLAYER_COUNT) + (Math.PI / 2)) * radius;

                return (
                    <pixiSprite
                        key={i}
                        alpha={isSpawningDummies ? 1.0 : 0.3}
                        anchor={0.5}
                        x={x * UNITY_SCALE}
                        y={y * UNITY_SCALE}
                        zIndex={y}
                        texture={sprite}
                    />
                );
            })}
        </pixiContainer>
    );
}
