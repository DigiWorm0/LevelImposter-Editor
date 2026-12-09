import GUID from "@shared/types/GUID";
import {MINIMAP_HEIGHT, MINIMAP_WIDTH} from "@/db/elementDefaults";
import {UNITY_SCALE} from "@editor/viewport/coordinates";
import {useElement} from "@editor/document/elements/useElement";
import {readProperty} from "@editor/document/properties/readProperty";

export interface MinimapOverlayProps {
    elementID: GUID;
}

export default function MinimapOverlay(props: MinimapOverlayProps) {
    const element = useElement(props.elementID);

    const scale = readProperty(element?.properties, "minimapScale") ?? 1;
    const width = MINIMAP_WIDTH * scale * UNITY_SCALE;
    const height = MINIMAP_HEIGHT * scale * UNITY_SCALE;

    if (!element || element.type !== "util-minimap")
        return null;
    return (
        <pixiGraphics
            eventMode={"none"}
            draw={(g) => {
                g.clear();
                g.rect(
                    -width / 2,
                    -height / 2,
                    width,
                    height
                )
                    .fill({color: "green", alpha: 0.4})
                    .stroke({color: "green", width: 5, alignment: 0.5});
            }}
        />
    );
}
