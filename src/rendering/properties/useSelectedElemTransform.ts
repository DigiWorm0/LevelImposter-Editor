import {atomFamily} from "jotai/utils";
import {atom, useAtom} from "jotai";
import type {Transform} from "@editor/document/types/MapDocument";
import {selectedElementAtom} from "@editor/selection/stores/elementSelectionStore";
import {
    setSelectedElementTransformProp,
    TransformProperty,
    TransformPropertyValue
} from "@editor/document/elements/setElementTransformProp";
import executeCommand from "@editor/history/executeCommand";

export type NumericTransformProperty = keyof Transform;

const selectedElemTransformAtomFamily = atomFamily((prop: TransformProperty) => {
    return atom((get) => {
        const element = get(selectedElementAtom);
        if (prop === "name" || prop === "type")
            return element?.[prop];
        return element?.transform[prop];
    }, (_get, _set, newValue: TransformPropertyValue<TransformProperty>) => {
        executeCommand(setSelectedElementTransformProp(prop, newValue));
    });
});

export default function useSelectedElemTransform<T extends TransformProperty>(prop: T) {
    return useAtom(selectedElemTransformAtomFamily(prop)) as [
        TransformPropertyValue<T> | undefined, (update: TransformPropertyValue<T>) => void
    ];
}
