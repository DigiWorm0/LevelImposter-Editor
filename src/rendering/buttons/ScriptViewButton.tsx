import {AccountTree} from "@mui/icons-material";
import {IconButton, Tooltip} from "@mui/material";
import {useAtom} from "jotai";
import {useTranslation} from "react-i18next";
import {isScriptViewAtom} from "@editor/viewport/viewModeStore";

export default function ScriptViewButton() {
    const {t} = useTranslation();
    const [isScriptView, setIsScriptView] = useAtom(isScriptViewAtom);
    const label = t(isScriptView ? "view.default" : "view.script");

    return (
        <Tooltip title={label}>
            <IconButton
                color={isScriptView ? "primary" : "default"}
                aria-label={label}
                aria-pressed={isScriptView}
                onClick={() => setIsScriptView(!isScriptView)}
            >
                <AccountTree/>
            </IconButton>
        </Tooltip>
    );
}
