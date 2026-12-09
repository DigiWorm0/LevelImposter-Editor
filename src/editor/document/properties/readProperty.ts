import {PropertiesTable, PropertyKeys, PropertySchema} from "@editor/document/properties/PropertiesTable";

export function readProperty<K extends keyof typeof PropertyKeys>(
    properties: PropertiesTable | undefined,
    key: K
): PropertySchema[K] | undefined;

export function readProperty<T>(
    properties: PropertiesTable | undefined,
    key: string,
    isT: (value: unknown) => value is T
): T | undefined;

export function readProperty(
    properties: PropertiesTable | undefined,
    key: string,
    isT?: (value: unknown) => boolean
): unknown {
    if (!properties)
        return undefined;

    const value = properties[key];

    const validator = isT
        ? {is: isT}
        : key in PropertyKeys
            ? PropertyKeys[key as keyof typeof PropertyKeys]
            : undefined;

    return validator?.is(value) ? value : undefined;
}