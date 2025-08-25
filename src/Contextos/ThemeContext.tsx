import { createContext } from "react";



export interface ThemeContextType {
  darkmode: Boolean  
  setDarkmode: React.Dispatch<React.SetStateAction<boolean>>;

}

export const ThemeContext = createContext<ThemeContextType | undefined>(undefined)