export default function isTriggerElement(type?: string) {
    return Boolean(type && type.startsWith("util-trigger"));
}
