import { createContext, useContext, useState, useEffect } from 'react'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    const saved = localStorage.getItem('globoandina_theme')
    if (saved === 'light') {
      setIsDark(false)
      document.body.classList.add('light-mode')
    }
  }, [])

  const toggleTheme = () => {
    setIsDark(prev => {
      const newDark = !prev
      if (!newDark) {
        document.body.classList.add('light-mode')
        localStorage.setItem('globoandina_theme', 'light')
      } else {
        document.body.classList.remove('light-mode')
        localStorage.setItem('globoandina_theme', 'dark')
      }
      return newDark
    })
  }

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
