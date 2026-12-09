import {EditorCommand} from "@editor/history/executeCommand";
import GUID, {EmptyGUID, MaybeGUID} from "@shared/types/GUID";
import {MapDocument, Transform} from "@editor/document/types/MapDocument";
import {getElementParentID} from "./getElementParentID";

interface Matrix {
    a: number;
    b: number;
    c: number;
    d: number;
    x: number;
    y: number;
}

const IDENTITY: Matrix = {a: 1, b: 0, c: 0, d: 1, x: 0, y: 0};

/**
 * Reparents an element while preserving its representable world-space 2D transform.
 */
export const moveElementToParent = (
    elementID: GUID,
    newParentID?: MaybeGUID
): EditorCommand => document => {
    const element = document.elements[elementID];
    if (!element)
        return;

    const targetParentID = newParentID ?? EmptyGUID;
    const targetParent = document.elements[targetParentID] ?? document.scenes[targetParentID];
    if (!targetParent)
        return;

    const currentParentID = getElementParentID(document, elementID);
    if (currentParentID === targetParentID)
        return;

    // Don't allow moving an element beneath itself or one of its descendants.
    let ancestorID: MaybeGUID = newParentID;
    while (ancestorID) {
        if (ancestorID === elementID)
            return;
        ancestorID = getElementParentID(document, ancestorID);
    }

    const worldTransform = multiply(
        getParentWorldMatrix(document, currentParentID),
        toMatrix(element.transform)
    );
    const targetParentWorldMatrix = getParentWorldMatrix(document, newParentID);
    const inverseTargetMatrix = invert(targetParentWorldMatrix);
    if (!inverseTargetMatrix)
        return;

    const localTransform = toTransform(multiply(inverseTargetMatrix, worldTransform), element.transform);

    if (currentParentID) {
        const currentParent = document.elements[currentParentID] ?? document.scenes[currentParentID];
        if (currentParent)
            currentParent.childrenIDs = currentParent.childrenIDs.filter(id => id !== elementID);
    }
    targetParent.childrenIDs.push(elementID);
    element.transform = localTransform;
};

const getParentWorldMatrix = (
    document: Pick<MapDocument, "elements" | "scenes">,
    parentID?: MaybeGUID,
    ancestors: Set<string> = new Set()
): Matrix => {
    if (!parentID || !document.elements[parentID] || ancestors.has(parentID))
        return IDENTITY;

    ancestors.add(parentID);
    const parent = document.elements[parentID];
    const grandparentID = getElementParentID(document, parentID);
    return multiply(
        getParentWorldMatrix(document, grandparentID, ancestors),
        toMatrix(parent.transform)
    );
};

const toMatrix = ({x, y, xScale, yScale, rotation}: Transform): Matrix => {
    const radians = rotation * Math.PI / 180;
    const cos = Math.cos(radians);
    const sin = Math.sin(radians);
    return {
        a: cos * xScale,
        b: sin * xScale,
        c: -sin * yScale,
        d: cos * yScale,
        x,
        y
    };
};

const multiply = (left: Matrix, right: Matrix): Matrix => ({
    a: left.a * right.a + left.c * right.b,
    b: left.b * right.a + left.d * right.b,
    c: left.a * right.c + left.c * right.d,
    d: left.b * right.c + left.d * right.d,
    x: left.a * right.x + left.c * right.y + left.x,
    y: left.b * right.x + left.d * right.y + left.y
});

const invert = (matrix: Matrix): Matrix | undefined => {
    const determinant = matrix.a * matrix.d - matrix.b * matrix.c;
    if (Math.abs(determinant) < 1e-8)
        return undefined;

    const inverseDeterminant = 1 / determinant;
    const a = matrix.d * inverseDeterminant;
    const b = -matrix.b * inverseDeterminant;
    const c = -matrix.c * inverseDeterminant;
    const d = matrix.a * inverseDeterminant;
    return {
        a,
        b,
        c,
        d,
        x: -(a * matrix.x + c * matrix.y),
        y: -(b * matrix.x + d * matrix.y)
    };
};

const toTransform = (matrix: Matrix, original: Transform): Transform => {
    const xScale = Math.hypot(matrix.a, matrix.b);
    if (xScale < 1e-8)
        return {...original, x: matrix.x, y: matrix.y, xScale: 0};

    const determinant = matrix.a * matrix.d - matrix.b * matrix.c;
    return {
        ...original,
        x: matrix.x,
        y: matrix.y,
        xScale,
        yScale: determinant / xScale,
        rotation: Math.atan2(matrix.b, matrix.a) * 180 / Math.PI
    };
};
