import { useContext } from "react";
import { SettingsContext } from "../utilities/SettingsContext.jsx";

export function useSettings() {
  return useContext(SettingsContext);
}
