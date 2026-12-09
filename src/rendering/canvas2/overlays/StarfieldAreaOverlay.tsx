import TickingGraphics from "../common/TickingGraphics";
import getOffsetFromElement from "../utils/getOffsetFromElement";
import useMapElementRef from "../element/useMapElementRef";
import {DEFAULT_STARFIELD_HEIGHT, DEFAULT_STARFIELD_LENGTH} from "@/db/elementDefaults";
import {UNITY_SCALE} from "@editor/viewport/coordinates";
import GUID from "@shared/types/GUID";
import {useElement} from "@editor/document/elements/useElement";
import {readProperty} from "@editor/document/properties/readProperty";

export interface StarfieldAreaOverlayProps {
    elementID: GUID;
}

export default function StarfieldAreaOverlay(props: StarfieldAreaOverlayProps) {
    const element = useElement(props.elementID);
    const mapElementRef = useMapElementRef(props.elementID);

    const height = readProperty(element?.properties, "starfieldHeight") ?? DEFAULT_STARFIELD_HEIGHT;
    const length = readProperty(element?.properties, "starfieldLength") ?? DEFAULT_STARFIELD_LENGTH;

    if (!element || element.type !== "util-starfield")
        return null;
    return (
        <TickingGraphics
            draw={(g) => {
                const topLeft = getOffsetFromElement(mapElementRef.current, {
                    x: 0,
                    y: (-height / 2) * UNITY_SCALE
                });
                const bottomRight = getOffsetFromElement(mapElementRef.current, {
                    x: length * UNITY_SCALE,
                    y: (height / 2) * UNITY_SCALE
                });
                const topRight = getOffsetFromElement(mapElementRef.current, {
                    x: length * UNITY_SCALE,
                    y: (-height / 2) * UNITY_SCALE
                });
                const bottomLeft = getOffsetFromElement(mapElementRef.current, {
                    x: 0,
                    y: (height / 2) * UNITY_SCALE
                });

                g.moveTo(topLeft.x, topLeft.y)
                    .lineTo(topRight.x, topRight.y)
                    .lineTo(bottomRight.x, bottomRight.y)
                    .lineTo(bottomLeft.x, bottomLeft.y)
                    .lineTo(topLeft.x, topLeft.y)
                    .closePath()
                    .stroke({color: 0xffaa00, width: 5});
            }}
        />
    );
}
