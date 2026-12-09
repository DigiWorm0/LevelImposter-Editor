import React from "react";
import NumericPanelInput, {ChildNumericInputProps} from "../panel/NumericPanelInput";
import useSelectedElemProp from "@editor/selection/useSelectedElemProperty";
import {PropertySchema} from "@editor/document/properties/PropertiesTable";

export default function ElementPropNumericInput(props: ChildNumericInputProps<PropertySchema>) {
    const [prop, setProp] = useSelectedElemProp(props.prop);

    return (
        <NumericPanelInput
            value={prop ?? props.defaultValue}
            onChange={setProp}
            {...props}
        />
    );
}
