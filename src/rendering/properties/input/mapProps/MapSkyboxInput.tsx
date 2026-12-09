import React from "react";
import {useTranslation} from "react-i18next";
import {docPropertiesAtom} from "@editor/document/documentStore";
import ColorPicker from "../../../utils/ColorPicker";
import LIColor from "@/map-format/LIColor";
import {Button, ButtonGroup, ListItem, ListItemButton, ListItemIcon, ListItemText} from "@mui/material";
import {Palette, Refresh} from "@mui/icons-material";
import {useAtomValue} from "jotai";
import executeCommand from "@editor/history/executeCommand";
import {setMapProperty} from "@editor/document/mapPropertyCommands";
import {readProperty} from "@editor/document/properties/readProperty";


export default function MapSkyboxInput() {
    const {t} = useTranslation();
    const properties = useAtomValue(docPropertiesAtom);

    const hexToColor = (hex: string): LIColor => {
        const r = parseInt(hex.substring(1, 3), 16);
        const g = parseInt(hex.substring(3, 5), 16);
        const b = parseInt(hex.substring(5, 7), 16);
        return {r, g, b, a: 1};
    };

    const colorToHex = (color: LIColor): string => {
        const r = Math.round(color.r).toString(16).padStart(2, "0");
        const g = Math.round(color.g).toString(16).padStart(2, "0");
        const b = Math.round(color.b).toString(16).padStart(2, "0");
        return `#${r}${g}${b}`;
    };

    return (
        <ListItem
            dense
            disablePadding
            secondaryAction={
                <ButtonGroup>
                    <ColorPicker
                        disableAlpha
                        title={t("settings.map.setColor")}
                        color={hexToColor(readProperty(properties, "bgColor") || "#ffffff")}
                        onChange={color => executeCommand(setMapProperty("bgColor", colorToHex(color)))}
                    />
                    <Button
                        color={"error"}
                        onClick={() => executeCommand(setMapProperty("bgColor", undefined))}
                    >
                        <Refresh/>
                    </Button>
                </ButtonGroup>
            }
        >
            <ListItemButton>
                <ListItemIcon><Palette/></ListItemIcon>
                <ListItemText primary={t("settings.map.skyboxColor")}/>
            </ListItemButton>
        </ListItem>
    );
}
