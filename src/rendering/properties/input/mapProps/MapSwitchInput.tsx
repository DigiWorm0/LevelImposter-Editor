import React from "react";
import LIMapProperties from "@/map-format/LIMapProperties";
import {docPropertiesAtom} from "@editor/document/documentStore";
import {Checkbox, ListItem, ListItemButton, ListItemIcon, ListItemText} from "@mui/material";
import {useAtom} from "jotai";
import {setMapProperty} from "@editor/document/mapPropertyCommands";
import {BooleanPropertyKey} from "@editor/document/properties/PropertiesTable";
import {readProperty} from "@editor/document/properties/readProperty";

export interface MapSwitchInputProps {
    name: string;
    prop?: Extract<keyof LIMapProperties, BooleanPropertyKey>;
    defaultValue: boolean;

    icon?: React.ReactNode;
}

export default function MapSwitchInput(props: MapSwitchInputProps) {
    const [properties, setProperties] = useAtom(docPropertiesAtom);

    const value = React.useMemo(() => {
        if (props.prop === undefined)
            return false;
        return readProperty(properties, props.prop) ?? props.defaultValue;
    }, [properties, props.prop, props.defaultValue]);

    const onChange = React.useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
        if (props.prop === undefined)
            return;
        setMapProperty(props.prop, e.target.checked);
    }, [properties, props.prop, setProperties]);

    const onClick = React.useCallback(() => {
        if (props.prop === undefined)
            return;
        setMapProperty(props.prop, !value);
    }, [properties, props.prop, setProperties, value]);

    return (
        <ListItem
            dense
            disablePadding
            secondaryAction={
                <Checkbox
                    edge={"end"}
                    checked={value}
                    onChange={onChange}
                />
            }
        >
            <ListItemButton onClick={onClick}>
                {props.icon && <ListItemIcon>{props.icon}</ListItemIcon>}
                <ListItemText primary={props.name}/>
            </ListItemButton>
        </ListItem>
    );
}
