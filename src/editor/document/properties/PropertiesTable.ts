import GUID from "@shared/types/GUID";
import LICollider from "@/map-format/LICollider";
import LIAnimTarget from "@/map-format/LIAnimTarget";
import LISound from "@/map-format/LISound";
import LIMinigameSprite from "@/map-format/LIMinigameSprite";
import LISpriteAnimation from "@/map-format/LISpriteAnimation";
import LITrigger from "@/map-format/LITrigger";
import LIColor from "@/map-format/LIColor";
import LIMinigameProps from "@/map-format/LIMinigameProps";
import LICustomText from "@/map-format/LICustomText";
import MapTarget from "@/map-format/MapTarget";

export type PropertiesTable = Record<string, unknown>;

export interface PropertyInfo<T> {
    is: (value: unknown) => value is T;
}

export type PropertySchema = {
    [K in keyof typeof PropertyKeys]:
    typeof PropertyKeys[K] extends PropertyInfo<infer T> ? T : never;
};

export type BooleanPropertyKey = {
    [K in keyof PropertySchema]: PropertySchema[K] extends boolean ? K : never;
}[keyof PropertySchema];

function property<T>(
    is: (value: unknown) => value is T
): PropertyInfo<T> {
    return {is};
}

const isString = (v: unknown): v is string => typeof v === "string";
const isNumber = (v: unknown): v is number => typeof v === "number";
const isBoolean = (v: unknown): v is boolean => typeof v === "boolean";
const isGUID = (v: unknown): v is GUID => typeof v === "string" && v.length === 36;
const isArray = <T>() => (v: unknown): v is T[] => Array.isArray(v);
const isObject = (v: unknown): v is Record<string, unknown> =>
    typeof v === "object" && v !== null;
const isColor = (v: unknown): v is LIColor =>
    typeof v === "object" && v !== null &&
    "r" in v && typeof v.r === "number" &&
    "g" in v && typeof v.g === "number" &&
    "b" in v && typeof v.b === "number" &&
    "a" in v && typeof v.a === "number";
const isMinigameProps = (v: unknown): v is LIMinigameProps => isObject(v);
const isCustomText = (v: unknown): v is LICustomText =>
    isObject(v) && Object.values(v).every(value => typeof value === "string");
const isSound = (v: unknown): v is LISound =>
    isObject(v) && isGUID(v.id) && isNumber(v.volume) && isBoolean(v.isPreset);
const isMapTarget = (v: unknown): v is MapTarget =>
    v === MapTarget.Game || v === MapTarget.Lobby;

export const PropertyKeys = {
    // GUIDs
    spriteID: property(isGUID),
    meetingBackgroundID: property(isGUID),
    parent: property(isGUID),
    triggerGateValueID: property(isGUID),
    comparatorValueID1: property(isGUID),
    comparatorValueID2: property(isGUID),
    doorA: property(isGUID),
    doorB: property(isGUID),
    leftVent: property(isGUID),
    middleVent: property(isGUID),
    rightVent: property(isGUID),
    teleporter: property(isGUID),

    // Numbers
    triggerCount: property(isNumber),
    triggerFadeTime: property(isNumber),
    fadeTime: property(isNumber),
    triggerTime: property(isNumber),
    soundPriority: property(isNumber),
    shakeAmount: property(isNumber),
    shakePeriod: property(isNumber),
    towelPickupCount: property(isNumber),
    sporeDuration: property(isNumber),
    sporeCooldown: property(isNumber),
    physicsBounciness: property(isNumber),
    physicsFriction: property(isNumber),
    physicsMass: property(isNumber),
    physicsDrag: property(isNumber),
    physicsAngularDrag: property(isNumber),
    deconDuration: property(isNumber),
    scrollingXSpeed: property(isNumber),
    scrollingYSpeed: property(isNumber),
    camXOffset: property(isNumber),
    camYOffset: property(isNumber),
    camZoom: property(isNumber),
    displayWidth: property(isNumber),
    displayHeight: property(isNumber),
    range: property(isNumber),
    sporeRange: property(isNumber),
    ladderHeight: property(isNumber),
    ladderCooldown: property(isNumber),
    ladderOffset: property(isNumber),
    ejectPreTextDuration: property(isNumber),
    ejectTextDuration: property(isNumber),
    ejectPostTextDuration: property(isNumber),
    platformXOffset: property(isNumber),
    platformYOffset: property(isNumber),
    platformXEntranceOffset: property(isNumber),
    platformYEntranceOffset: property(isNumber),
    platformXExitOffset: property(isNumber),
    platformYExitOffset: property(isNumber),
    starfieldMinSpeed: property(isNumber),
    starfieldMaxSpeed: property(isNumber),
    starfieldCount: property(isNumber),
    starfieldHeight: property(isNumber),
    starfieldLength: property(isNumber),
    starfieldMinSize: property(isNumber),
    starfieldMaxSize: property(isNumber),
    floatingHeight: property(isNumber),
    floatingSpeed: property(isNumber),
    sabDuration: property(isNumber),
    minimapScale: property(isNumber),
    createdAt: property(isNumber),
    idVersion: property(isNumber),
    likeCount: property(isNumber),
    downloadCount: property(isNumber),

    // Arrays
    colliders: property(isArray<LICollider>()),
    animTargets: property(isArray<LIAnimTarget>()),
    sounds: property(isArray<LISound>()),
    minigames: property(isArray<LIMinigameSprite>()),
    animations: property(isArray<LISpriteAnimation>()),
    triggers: property(isArray<LITrigger>()),
    minigameProps: property(isMinigameProps),
    customText: property(isCustomText),

    // Strings
    valuePresetType: property(isString),
    comparatorOperation: property(isString),
    soundPresetType: property(isString),
    spriteData: property(isString),
    doorType: property(isString),
    description: property(isString),
    taskLength: property(isString),
    meetingBackground: property(isString),
    bgColor: property(isString),
    exileID: property(isString),
    thumbnailURL: property(isString),
    authorID: property(isString),
    authorName: property(isString),

    // Booleans
    triggerClientSide: property(isBoolean),
    triggerLoop: property(isBoolean),
    createDeadBody: property(isBoolean),
    defaultBoolValue: property(isBoolean),
    loopGIF: property(isBoolean),
    isImposterIgnored: property(isBoolean),
    physicsFreezeX: property(isBoolean),
    physicsFreezeY: property(isBoolean),
    physicsFreezeRotation: property(isBoolean),
    preserveOffset: property(isBoolean),
    isGhostEnabled: property(isBoolean),
    onlyFromBelow: property(isBoolean),
    checkCollision: property(isBoolean),
    isDoorInteractable: property(isBoolean),
    isDoorClosed: property(isBoolean),
    starfieldScaleSpeedBySize: property(isBoolean),
    isRoomNameVisible: property(isBoolean),
    isRoomAdminVisible: property(isBoolean),
    isRoomUIVisible: property(isBoolean),
    imposterOnly: property(isBoolean),
    spawnDummies: property(isBoolean),
    isLocked: property(isBoolean),
    isVisible: property(isBoolean),
    isExpanded: property(isBoolean),
    pixelArtMode: property(isBoolean),
    canRemix: property(isBoolean),
    triggerLogging: property(isBoolean),
    triggerDetectStackOverflow: property(isBoolean),
    showPingIndicator: property(isBoolean),
    preloadAllGIFs: property(isBoolean),
    isPublic: property(isBoolean),
    isVerified: property(isBoolean),

    // Colors
    highlightColor: property(isColor),
    color: property(isColor),
    gasColor: property(isColor),
    id: property(isGUID),
    remixOf: property(isGUID),
    mapTarget: property(isMapTarget),
    sabotageSound: property(isSound),
};
