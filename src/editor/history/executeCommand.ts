import {getDefaultStore} from "jotai";
import {documentAtom} from "../document/documentStore";
import {Draft, enableArrayMethods, enablePatches, produceWithPatches} from "immer";
import savePatch from "./savePatch";
import {MapDocument} from "@editor/document/types/MapDocument";

export type DocDraft = Draft<MapDocument>;
export type EditorCommand<T = void> = (doc: DocDraft) => T;

// Improves Immer performance at the cost of 2kb of bundle size.
enableArrayMethods();

// Enables Immer patches, which are used for undo/redo functionality
enablePatches();

/**
 * Executes an editor command.
 * Ensures that the correct state is mutated and undo/redo history is saved.
 * @param cmd - The command to execute.
 */
export default function executeCommand<T>(cmd: EditorCommand<T>): T {
    let result!: T;
    executeCommands([doc => {
        result = cmd(doc);
    }]);
    return result;
}

/**
 * Executes a batch of editor commands.
 * All the commands are batched into a single undo/redo entry.
 * @param commands - A list of commands to execute.
 */
export function executeCommands(commands: EditorCommand[]) {
    const store = getDefaultStore();
    const [nextDocument, patches, inversePatches] = produceWithPatches(
        store.get(documentAtom),
        draft => {
            for (const cmd of commands)
                cmd(draft);
        }
    );

    store.set(documentAtom, nextDocument);
    savePatch({patches, inversePatches});
}
