import GUID from "@shared/types/GUID";
import {PropertiesTable} from "@editor/document/properties/PropertiesTable";

export default interface LITrigger {
    id: string;
    elemID?: GUID;
    triggerID?: string;
    properties?: PropertiesTable;
}
