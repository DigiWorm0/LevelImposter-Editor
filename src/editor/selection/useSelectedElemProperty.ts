import {atom, useAtom, useAtomValue, useSetAtom} from "jotai";
import {atomFamily} from "jotai/utils";
import executeCommand from "@editor/history/executeCommand";
import {setSelectedElementProp} from "@editor/document/elements/setElementProp";
import {selectedElementAtom} from "@editor/selection/stores/elementSelectionStore";
import {readProperty} from "@editor/document/properties/readProperty";
import {PropertySchema} from "@editor/document/properties/PropertiesTable";

// Atoms
export const selectedElementPropAtom = atomFamily((propName: keyof PropertySchema) => {
    return atom((get) => {
        const selectedElement = get(selectedElementAtom);
        return readProperty(
            selectedElement?.properties,
            propName
        );
    }, (_get, _set, newValue: any) => {
        executeCommand(setSelectedElementProp(propName, newValue));
    });
});

// Hooks
export default function useSelectedElemProp<T extends keyof PropertySchema>(propName: T) {
    return useAtom(selectedElementPropAtom(propName)) as [PropertySchema[T] | undefined, (newValue: PropertySchema[T] | undefined) => void];
}

export function useSetSelectedElemProp<T extends keyof PropertySchema>(propName: T) {
    return useSetAtom(selectedElementPropAtom(propName)) as (newValue: PropertySchema[T] | undefined) => void;
}

export function useSelectedElemPropValue<T extends keyof PropertySchema>(propName: T) {
    return useAtomValue(selectedElementPropAtom(propName)) as PropertySchema[T] | undefined;
}
