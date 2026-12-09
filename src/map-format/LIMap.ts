import LIElement from "./LIElement";
import LIMetadata from "./LIMetadata";
import {PropertiesTable} from "@editor/document/properties/PropertiesTable";

export default interface LIMap extends LIMetadata {
    elements: LIElement[];
    properties: PropertiesTable;
}
