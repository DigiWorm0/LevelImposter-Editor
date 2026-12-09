import GUID from "@shared/types/GUID";
import {DEFAULT_DISPLAY_HEIGHT, DEFAULT_DISPLAY_WIDTH} from "@/db/elementDefaults";
import TickingGraphics from "../common/TickingGraphics";
import getOffsetFromElement from "../utils/getOffsetFromElement";
import useMapElementRef from "../element/useMapElementRef";
import {useElement} from "@editor/document/elements/useElement";
import {readProperty} from "@editor/document/properties/readProperty";

export interface DisplayOverlayProps {
    elementID: GUID;
}

export default function DisplayOverlay(props: DisplayOverlayProps) {
    const element = useElement(props.elementID);
    const mapElementRef = useMapElementRef(props.elementID);

    const camHeight = readProperty(element?.properties, "displayHeight") ?? DEFAULT_DISPLAY_HEIGHT;
    const camWidth = readProperty(element?.properties, "displayWidth") ?? DEFAULT_DISPLAY_WIDTH;

    if (!element || element.type !== "util-display")
        return null;
    return (
        <TickingGraphics
            draw={(g) => {
                const topLeft = getOffsetFromElement(mapElementRef.current, {
                    x: -camWidth / 2,
                    y: -camHeight / 2
                });
                const bottomRight = getOffsetFromElement(mapElementRef.current, {
                    x: camWidth / 2,
                    y: camHeight / 2
                });
                const topRight = getOffsetFromElement(mapElementRef.current, {
                    x: camWidth / 2,
                    y: -camHeight / 2
                });
                const bottomLeft = getOffsetFromElement(mapElementRef.current, {
                    x: -camWidth / 2,
                    y: camHeight / 2
                });

                g.moveTo(topLeft.x, topLeft.y)
                    .lineTo(topRight.x, topRight.y)
                    .lineTo(bottomRight.x, bottomRight.y)
                    .lineTo(bottomLeft.x, bottomLeft.y)
                    .lineTo(topLeft.x, topLeft.y)
                    .closePath()
                    .stroke({color: 0x2889DE, width: 5})
                    .fill({color: 0x2889DE, alpha: 0.4});
            }}
        />
    );
}
