import MapElement from "./MapElement";
import {useElementChildIDs} from "@editor/document/elements/useElementChildIDs";
import MapElementError from "./MapElementError";
import ErrorBoundary from "../../utils/ErrorBoundary";

export default function MapElementsRenderer() {
    const rootElementIDs = useElementChildIDs(undefined);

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
