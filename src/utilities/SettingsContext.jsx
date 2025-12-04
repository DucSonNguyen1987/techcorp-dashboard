import { createContext, useState } from "react";

export const SettingsContext = createContext();

export function SettingsProvider({ children }) {
  const [theme, setTheme] = useState("light");
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [notifications, setNotifications] = useState(true);

  return (
    <SettingsContext.Provider
      value={{
        theme,
        setTheme,
        itemsPerPage,
        setItemsPerPage,
        notifications,
        setNotifications,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}
