import GUID from "@shared/types/GUID";
import {DEFAULT_PLATFORM_ENTER, DEFAULT_PLATFORM_EXIT, DEFAULT_PLATFORM_OFFSET, PLATFORM_RADIUS} from "@/db/elementDefaults";
import {UNITY_SCALE} from "@editor/viewport/coordinates";
import TickingGraphics from "../common/TickingGraphics";
import getOffsetFromElement from "../utils/getOffsetFromElement";
import useMapElementRef from "../element/useMapElementRef";
import {useElement} from "@editor/document/elements/useElement";
import {readProperty} from "@editor/document/properties/readProperty";

export interface PlatformOverlayProps {
    elementID: GUID;
}

export default function PlatformPathOverlay(props: PlatformOverlayProps) {
    const element = useElement(props.elementID);
    const mapElementRef = useMapElementRef(props.elementID);

    if (!element || !element.type.startsWith("util-platform"))
        return null;

    const platformYOffset = readProperty(element.properties, "platformYOffset");
    const platformXOffset = readProperty(element.properties, "platformXOffset");
    const platformXEntranceOffset = readProperty(element.properties, "platformXEntranceOffset");
    const platformYEntranceOffset = readProperty(element.properties, "platformYEntranceOffset");
    const platformXExitOffset = readProperty(element.properties, "platformXExitOffset");
    const platformYExitOffset = readProperty(element.properties, "platformYExitOffset");


    const xOffset = platformXOffset ?? DEFAULT_PLATFORM_OFFSET;
    const yOffset = platformYOffset ?? 0;

    const xEntranceOffset = platformXEntranceOffset ?? DEFAULT_PLATFORM_ENTER;
    const yEntranceOffset = platformYEntranceOffset ?? 0;

    const xExitOffset = platformXExitOffset ?? DEFAULT_PLATFORM_EXIT;
    const yExitOffset = platformYExitOffset ?? 0;

    return (
        <TickingGraphics
            draw={(g) => {
                // Movement Path
                const movementOffset = getOffsetFromElement(mapElementRef.current, {
                    x: xOffset * -UNITY_SCALE,
                    y: yOffset * UNITY_SCALE
                });

                g.moveTo(0, 0)
                    .lineTo(movementOffset.x, movementOffset.y)
                    .stroke({color: 0xffaa00, width: 4, alignment: 0.5})
                    .closePath();

                // Entrance Offset
                const entranceOffset = getOffsetFromElement(mapElementRef.current, {
                    x: xEntranceOffset * -UNITY_SCALE,
                    y: yEntranceOffset * UNITY_SCALE
                });

                g.arc(
                    entranceOffset.x,
                    entranceOffset.y,
                    PLATFORM_RADIUS * UNITY_SCALE,
                    0,
                    2 * Math.PI,
                    false
                )
                    .fill({color: 0xffaa00, alpha: 0.4})
                    .stroke({color: 0xffaa00, width: 4, alignment: 0.5})
                    .closePath();

                // Exit Offset
                const exitOffset = getOffsetFromElement(mapElementRef.current, {
                    x: (xExitOffset + xOffset) * -UNITY_SCALE,
                    y: (yExitOffset + yOffset) * UNITY_SCALE
                });

                g.arc(
                    exitOffset.x,
                    exitOffset.y,
                    PLATFORM_RADIUS * UNITY_SCALE,
                    0,
                    2 * Math.PI,
                    false
                )
                    .fill({color: 0xffaa00, alpha: 0.4})
                    .stroke({color: 0xffaa00, width: 4, alignment: 0.5})
                    .closePath();
            }}
        />
    );
}
