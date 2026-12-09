import MapElement from "./MapElement";
import MapElementError from "./MapElementError";
import ErrorBoundary from "../../utils/ErrorBoundary";
import {useAtomValue} from "jotai";
import {currentSceneAtom} from "@editor/document/scenes/sceneStore";

export default function MapElementsRenderer() {
    const currentScene = useAtomValue(currentSceneAtom);
    const rootElementIDs = currentScene?.childrenIDs ?? [];

    return (
        <pixiContainer>
            {rootElementIDs.map(id => (
                <ErrorBoundary
                    key={id}
                    fallback={<MapElementError elementID={id}/>}
                >
                    <MapElement elementID={id}/>
                </ErrorBoundary>
            ))}
        </pixiContainer>
    );
}
