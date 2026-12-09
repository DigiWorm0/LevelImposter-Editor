import LIElement from "./LIElement";
import LIMetadata from "./LIMetadata";
import LISpriteAtlas from "./LISpriteAtlas";
import {PropertiesTable} from "@editor/document/properties/PropertiesTable";

export default interface LIMap extends LIMetadata {
    elements: LIElement[];
    spriteAtlases?: LISpriteAtlas[];
    properties: PropertiesTable;
}
