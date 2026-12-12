export const useTheme = () => {
  const isDark = useState<boolean>('clc-dark-mode', () => false)

  const applyThemeClass = (dark: boolean) => {
    if (import.meta.client) {
      const root = document.documentElement
      if (dark) {
        root.classList.add('dark')
      } else {
        root.classList.remove('dark')
      }
    }
  }

  const initTheme = () => {
    if (!import.meta.client) return
    const stored = localStorage.getItem('clc-theme')
    if (stored === 'dark' || stored === 'light') {
      isDark.value = stored === 'dark'
    } else {
      isDark.value = window.matchMedia('(prefers-color-scheme: dark)').matches
    }
    applyThemeClass(isDark.value)
  }

  const toggleTheme = () => {
    isDark.value = !isDark.value
    if (import.meta.client) {
      localStorage.setItem('clc-theme', isDark.value ? 'dark' : 'light')
    }
    applyThemeClass(isDark.value)
  }

  return {
    isDark,
    initTheme,
    toggleTheme,
  }
}
