import GUID from "@shared/types/GUID";
import {UNITY_SCALE} from "@editor/viewport/coordinates";
import {useElement} from "@editor/document/elements/useElement";
import {readProperty} from "@editor/document/properties/readProperty";
import {useAtomValue} from "jotai";
import {settingsAtom} from "@editor/settings/settingsStore";
import {isScriptViewAtom} from "@editor/viewport/viewModeStore";

interface RoomOverlayProps {
    elementID: GUID;
}

export default function RoomOverlay(props: RoomOverlayProps) {
    const elem = useElement(props.elementID);
    const {isRoomNameVisible} = useAtomValue(settingsAtom);
    const isScriptView = useAtomValue(isScriptViewAtom);

    const isRoom = elem?.type === "util-room";
    const isElemNameVisible = readProperty(elem?.properties, "isRoomNameVisible") ?? true;

    if (!elem ||
        !isRoom ||
        !isRoomNameVisible ||
        !isElemNameVisible ||
        isScriptView)
        return null;

    return (
        <pixiBitmapText
            eventMode={"none"}
            text={elem?.name ?? ""}
            x={0}
            y={0}

            // height={ROOM_TEXT_HEIGHT * UNITY_SCALE}
            anchor={0.5}

            alpha={0.5}
            style={{
                fontFamily: "Arial",
                fontWeight: "bold",
                align: "center",
                fill: "white",
                stroke: {color: "black", width: 10},
                fontSize: UNITY_SCALE,
            }}
        />
    );
}
