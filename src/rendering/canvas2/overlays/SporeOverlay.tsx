import GUID from "@shared/types/GUID";
import {DEFAULT_SPORE_GAS_RANGE} from "@/db/elementDefaults";
import {UNITY_SCALE} from "@editor/viewport/coordinates";
import {useElement} from "@editor/document/elements/useElement";
import {readProperty} from "@editor/document/properties/readProperty";

export interface SporeOverlayProps {
    elementID: GUID;
}

export default function SporeOverlay(props: SporeOverlayProps) {
    const element = useElement(props.elementID);

    const radius = readProperty(element?.properties, "sporeRange") ?? DEFAULT_SPORE_GAS_RANGE;

    if (!element || element.type !== "util-spore")
        return null;
    return (
        <pixiGraphics
            eventMode={"none"}
            draw={(g) => {
                g.clear();

                g.beginPath();
                g.arc(0, 0, radius * UNITY_SCALE, 0, Math.PI * 2, false)
                    .fill({color: 0x00aaff, alpha: 0.4})
                    .stroke({color: 0x00aaff, width: 4, alignment: 0.5});
                g.closePath();
                g.stroke();
            }}
        />
    );
}
