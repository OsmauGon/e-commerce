import React, { useState } from 'react'
import { ThemeContext } from '../Contextos/ThemeContext'

type Props = {
    children: React.ReactNode
}

export const ThemeProvider = ({children} :Props) =>{
  const [darkmode,setDarkmode] = useState(false)
  return (
    <ThemeContext.Provider value={{darkmode,setDarkmode}}>
      {children}
    </ThemeContext.Provider>
  )
}