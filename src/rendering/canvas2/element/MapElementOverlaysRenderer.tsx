import MapElementError from "./MapElementError";
import ErrorBoundary from "../../utils/ErrorBoundary";
import {useAtomValue} from "jotai";
import {currentSceneElementIDsAtom} from "@editor/document/scenes/sceneStore";
import MapElementOverlays from "./MapElementOverlays";
import usePlayheadTicker from "../../timeline/hooks/usePlayheadTicker";

export default function MapElementOverlaysRenderer() {
    const elementIDs = useAtomValue(currentSceneElementIDsAtom);
    usePlayheadTicker();

    return (
        <pixiContainer>
            {elementIDs.map(id => (
                <ErrorBoundary
                    key={id}
                    fallback={<MapElementError elementID={id}/>}
                >
                    <MapElementOverlays elementID={id}/>
                </ErrorBoundary>
            ))}
        </pixiContainer>
    );
}
