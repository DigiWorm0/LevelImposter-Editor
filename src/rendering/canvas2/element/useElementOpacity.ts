import getElementVisibility, {ElemVisibility} from "@editor/document/elements/types/getElementVisibility";
import {useSelectedElemPropValue} from "@editor/selection/useSelectedElemProperty";
import {MaybeGUID} from "@shared/types/GUID";
import useIsElementSelected from "@editor/selection/useIsElementSelected";
import {Color} from "pixi.js";
import {useElement} from "@editor/document/elements/useElement";
import {useAtomValue} from "jotai";
import {isColliderSelectedAtom} from "@editor/selection/stores/colliderSelectionStore";
import {settingsAtom} from "@editor/settings/settingsStore";
import {readProperty} from "@editor/document/properties/readProperty";
import {isScriptViewAtom} from "@editor/viewport/viewModeStore";
import isTriggerElement from "@editor/document/elements/types/isTriggerElement";

const SECONDARY_RENDER_TYPES = [
    "util-starfield",
    "util-blankscroll",
    "util-blankfloat"
];

export default function useElementOpacity(elementID: MaybeGUID): number {
    const isColliderSelected = useAtomValue(isColliderSelectedAtom);
    const isSelected = useIsElementSelected(elementID);
    const {invisibleOpacity} = useAtomValue(settingsAtom);
    const isScriptView = useAtomValue(isScriptViewAtom);
    const elem = useElement(elementID);
    const animTargets = useSelectedElemPropValue("animTargets");

    if (!elem)
        return 0;

    const elemColorOpacity = new Color(readProperty(elem.properties, "color")).alpha;
    const isAnimTarget = animTargets?.some(t => t.id === elementID);
    const elemVisibility = getElementVisibility(elem);
    const isVisible = readProperty(elem.properties, "isVisible") ?? true;
    const isTrigger = isTriggerElement(elem.type);
    const visibilityOpacity = isScriptView
        ? (isTrigger ? 1 : 0.1)
        : (elemVisibility === ElemVisibility.Visible || isSelected ? 1 : invisibleOpacity);
    return elemColorOpacity * // The base opacity from the element color
        (isAnimTarget ? 0.5 : 1) * // If Element is Anim Target
        (isColliderSelected ? 0.5 : 1) * // If Collider is Selected
        (isVisible ? 1 : (isSelected ? invisibleOpacity : 0)) * // If Element is Visible
        visibilityOpacity * // Visibility for the current view
        (SECONDARY_RENDER_TYPES.includes(elem.type) && isSelected ? invisibleOpacity : 1); // If Element has Secondary Render
}
