import {Download} from "@mui/icons-material";
import {ListItem, ListItemButton, ListItemIcon, ListItemText, MenuItem, Select} from "@mui/material";
import {useAtom} from "jotai";
import React from "react";
import {useTranslation} from "react-i18next";
import {settingsAtom} from "@editor/settings/settingsStore";
import {EditorSettings} from "@editor/settings/EditorSettings";

export default function SettingsDownloadFormatInput() {
    const {t} = useTranslation();
    const [settings, setSettings] = useAtom(settingsAtom);
    const selectRef = React.useRef<HTMLSelectElement>(null);

    return (
        <ListItem
            dense
            disablePadding
            secondaryAction={(
                <Select
                    value={settings.downloadFormat}
                    onChange={(event) => setSettings({
                        ...settings,
                        downloadFormat: event.target.value as EditorSettings["downloadFormat"]
                    })}
                    size="small"
                    variant="standard"
                    style={{width: 200}}
                    ref={selectRef}
                >
                    <MenuItem value="compressed">{t("settings.interface.compressed")}</MenuItem>
                    <MenuItem value="signature">{t("settings.interface.signature")}</MenuItem>
                </Select>
            )}
        >
            <ListItemButton onClick={() => selectRef.current?.click()}>
                <ListItemIcon><Download/></ListItemIcon>
                <ListItemText primary={t("settings.interface.downloadFormat")}/>
            </ListItemButton>
        </ListItem>
    );
}
