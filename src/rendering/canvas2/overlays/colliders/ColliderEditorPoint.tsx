import {UNITY_SCALE} from "@editor/viewport/coordinates";
import {getSelectOperationFromEvent} from "@/rendering/canvas2/utils/getSelectOperationFromEvent";
import Draggable from "../../draggable/Draggable";
import React from "react";
import Vector2 from "../../../../shared/types/Vector2";
import LICollider from "@/map-format/LICollider";
import useMapElementRef from "../../element/useMapElementRef";
import getOffsetFromElement, {getReverseOffsetToElement} from "../../utils/getOffsetFromElement";
import {useAtomValue} from "jotai";
import {selectedElementIDAtom} from "@editor/selection/stores/elementSelectionStore";
import {SelectOperation} from "@editor/selection/selectElementID";
import {settingsAtom} from "@editor/settings/settingsStore";

export interface ColliderEditorPointProps {
    id: string;
    selected: boolean;

    collider: LICollider;
    point: Vector2;

    onRemovePoint: (split: boolean) => void;
    onUpdatePoint: (point: Vector2) => void;
    onSelectPoint: (operation: SelectOperation) => void;

    onForceRedraw: (point: Vector2) => void;
}

export default function ColliderEditorPoint(props: ColliderEditorPointProps) {
    const {
        gridSnapResolution,
        colliderHandleSize,
        isGridSnapEnabled
    } = useAtomValue(settingsAtom);
    const [isHovering, setIsHovering] = React.useState(false);
    const draggedPointRef = React.useRef<Vector2>({...props.point});

    const selectedElementID = useAtomValue(selectedElementIDAtom);
    const mapElementRef = useMapElementRef(selectedElementID);

    const {id, point, selected, collider} = props;

    /*
        Transform point to world space (relative to the map element)
     */
    const transformedPoint = getOffsetFromElement(mapElementRef.current, {
        x: point.x * -UNITY_SCALE,
        y: point.y * -UNITY_SCALE
    });
    const getReverseTransformedPoint = (point: Vector2) => {
        const reversePoint = getReverseOffsetToElement(mapElementRef.current, point);
        return {
            x: reversePoint.x / -UNITY_SCALE,
            y: reversePoint.y / -UNITY_SCALE
        };
    };

    const handleSize = colliderHandleSize * 0.7 * (selected ? 1.1 : 1) * (isHovering ? 1.1 : 1);

    const stroke = collider?.blocksLight ? "#ff0000" : "#00ff00";
    const fillSelected = collider?.blocksLight ? "#990000" : "#009900";
    const fill = collider?.blocksLight ? "#660000" : "#006600";

    return (
        <Draggable
            id={id}
            draggable
            allowRightClick
            selected={selected}

            x={transformedPoint.x}
            y={transformedPoint.y}

            gridSnapResolution={isGridSnapEnabled ? gridSnapResolution * UNITY_SCALE : undefined}

            onClick={(e) => {
                // Shift + right click deletes the point and splits the collider.
                if (e.pointerEvent?.button === 2)
                    props.onRemovePoint(Boolean(e.pointerEvent.ctrlKey));
                else
                    props.onSelectPoint(getSelectOperationFromEvent(e.pointerEvent));
            }}
            onDragStart={(e) => {
                const isTarget = e.targetID === id;
                if (!isTarget)
                    return;

                draggedPointRef.current = {...point};
                props.onSelectPoint(getSelectOperationFromEvent(e.pointerEvent, selected, true));
            }}
            onDragMove={(e) => {
                const reverseTransformedPoint = getReverseTransformedPoint({x: e.x, y: e.y});
                draggedPointRef.current = reverseTransformedPoint;
                props.onForceRedraw(reverseTransformedPoint);
            }}
            onDragEnd={() => props.onUpdatePoint({...draggedPointRef.current})}
        >
            <pixiGraphics
                eventMode={"static"}
                cursor={"pointer"}
                draw={(g) => {
                    g.clear();
                    g.beginPath();
                    g.rect(handleSize * -0.5, handleSize * -0.5, handleSize, handleSize);
                    g.stroke({color: stroke, width: selected ? 4 : 3, alignment: 0.5});
                    g.fill({color: selected || isHovering ? fillSelected : fill});
                }}

                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
            />
        </Draggable>
    );
}
