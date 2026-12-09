import React from "react";
import {PropertySchema} from "@editor/document/properties/PropertiesTable";
import SwitchPanelInput, {ChildSwitchInputProps} from "../panel/SwitchPanelInput";
import useSelectedElemProp from "@editor/selection/useSelectedElemProperty";


export default function ElementPropSwitch(props: ChildSwitchInputProps<PropertySchema>) {
    const [prop, setProp] = useSelectedElemProp(props.prop);

    return (
        <SwitchPanelInput
            value={prop ?? props.defaultValue}
            onChange={setProp}
            {...props}
        />
    );
}
