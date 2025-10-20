import { useState } from 'react'

export type Theme = 'light' | 'dark'

export const useChangeTheme = () => {
    const [theme, setTheme] = useState<Theme>('dark') // Tema oscuro por defecto

    const changeTheme = (newTheme: Theme) => {
        setTheme(newTheme)
        // Limpiar todas las clases de tema existentes
        document.documentElement.classList.remove('light', 'dark')
        // Agregar la nueva clase de tema
        document.documentElement.classList.add(newTheme)
    }

    const toggleTheme = () => {
        const newTheme = theme === 'light' ? 'dark' : 'light'
        changeTheme(newTheme)
    }

    const isDark = theme === 'dark'
    const isLight = theme === 'light'

    return {
        theme,
        isDark,
        isLight,
        changeTheme,
        toggleTheme
    }
}
