import React from "react";
import useSelectedElemProp from "@editor/selection/useSelectedElemProperty";
import {PropertySchema} from "@editor/document/properties/PropertiesTable";
import TextPanelInput, {ChildTextInputProps} from "../panel/TextPanelInput";

export default function ElementPropTextInput(props: ChildTextInputProps<PropertySchema>) {
    const [prop, setProp] = useSelectedElemProp(props.prop);

    return (
        <TextPanelInput
            value={prop ?? props.defaultValue ?? ""}
            onChange={setProp}
            {...props}
        />
    );
}
