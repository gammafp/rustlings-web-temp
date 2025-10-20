import { useChangeTheme } from "../hooks/useChangeTheme"

export const Home = () => {
    const { theme, isDark, toggleTheme } = useChangeTheme()

    return (
        <div className="min-h-screen bg-background text-foreground transition-colors duration-200">
            <div className="container mx-auto px-4 py-8">
                {/* Header con botón de cambio de tema */}
                <header className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-bold text-foreground">
                        Mi Aplicación
                    </h1>
                    <button
                        onClick={toggleTheme}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg bg-card text-card-foreground hover:bg-primary hover:text-primary-foreground transition-colors duration-200"
                        aria-label={`Cambiar a tema ${isDark ? 'claro' : 'oscuro'}`}
                    >
                        {isDark ? (
                            <>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                                Modo Claro
                            </>
                        ) : (
                            <>
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                </svg>
                                Modo Oscuro
                            </>
                        )}
                    </button>
                </header>

                {/* Contenido principal */}
                <main className="space-y-6">
                    <div className="bg-card text-card-foreground rounded-lg p-6">
                        <h2 className="text-xl font-semibold mb-4">
                            Bienvenido al Sistema de Temas
                        </h2>
                        <p className="text-card-foreground/80">
                            Este es un ejemplo de aplicación con sistema de temas implementado usando Tailwind CSS v4.
                            El tema oscuro está configurado como predeterminado y puedes alternar entre temas usando el botón en la esquina superior derecha.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="bg-primary/10 text-primary-foreground rounded-lg p-6">
                            <h3 className="text-lg font-medium mb-2">
                                Tema Actual
                            </h3>
                            <p>
                                Estás usando el tema: <span className="font-semibold capitalize">{theme}</span>
                            </p>
                        </div>

                        <div className="bg-green-500/10 text-green-600 dark:text-green-400 rounded-lg p-6">
                            <h3 className="text-lg font-medium mb-2">
                                Tailwind v4
                            </h3>
                            <ul className="space-y-1">
                                <li>• CSS Variables nativas</li>
                                <li>• Sin configuración extra</li>
                                <li>• Transiciones suaves</li>
                                <li>• Tema temporal por sesión</li>
                            </ul>
                        </div>
                    </div>
                </main>
            </div>
        </div>
    )
}
