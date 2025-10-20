export const DocumentationPanel = () => {
    return (
        <div className="h-full bg-card p-2 text-card-foreground">
            <div className="space-y-6  h-full overflow-y-auto scroll-container">
                <div>
                    <h1 className="text-2xl font-bold mb-4">
                        Instalación de Rust con Rustup: Una Guía Rápida
                    </h1>

                    <div className="prose prose-invert max-w-none">
                        <p className="text-card-foreground/80 mb-4">
                            Rust es un lenguaje de programación de sistemas que se enfoca en la seguridad,
                            velocidad y concurrencia. Rustup es la herramienta oficial para instalar y
                            gestionar versiones de Rust.
                        </p>

                        <h2 className="text-xl font-semibold mb-3">¿Qué es Rustup?</h2>
                        <p className="text-card-foreground/80 mb-4">
                            Rustup es el instalador oficial de Rust que te permite:
                        </p>
                        <ul className="list-disc list-inside space-y-2 text-card-foreground/80 mb-6">
                            <li>Instalar y gestionar múltiples versiones de Rust</li>
                            <li>Cambiar entre canales (stable, beta, nightly)</li>
                            <li>Instalar herramientas adicionales como clippy y rustfmt</li>
                            <li>Gestionar targets para compilación cruzada</li>
                        </ul>

                        <h2 className="text-xl font-semibold mb-3">Instalación en Windows</h2>
                        <p className="text-card-foreground/80 mb-4">
                            Para instalar Rust en Windows, sigue estos pasos:
                        </p>
                        <ol className="list-decimal list-inside space-y-2 text-card-foreground/80 mb-6">
                            <li>Visita <a href="https://rustup.rs" className="text-primary hover:underline">rustup.rs</a></li>
                            <li>Descarga <code className="bg-gray-700 px-2 py-1 rounded text-sm">rustup-init.exe</code></li>
                            <li>Ejecuta el instalador y sigue las instrucciones</li>
                            <li>Reinicia tu terminal o IDE</li>
                        </ol>

                        <h2 className="text-xl font-semibold mb-3">Verificar la instalación</h2>
                        <p className="text-card-foreground/80 mb-4">
                            Para verificar que Rust se instaló correctamente, ejecuta:
                        </p>
                        <div className="bg-gray-800 p-4 rounded-lg mb-6">
                            <code className="text-green-400">rustc --version</code>
                        </div>

                        <h2 className="text-xl font-semibold mb-3">Tu primer programa</h2>
                        <p className="text-card-foreground/80 mb-4">
                            Crea un archivo <code className="bg-gray-700 px-2 py-1 rounded text-sm">main.rs</code>
                            con el siguiente contenido:
                        </p>
                        <div className="bg-gray-800 p-4 rounded-lg mb-6">
                            <pre className="text-green-400">
                                {`fn main() {
    println!("¡Hola, mundo!");
}`}
                            </pre>
                        </div>

                        <p className="text-card-foreground/80">
                            Compila y ejecuta con:
                        </p>
                        <div className="bg-gray-800 p-4 rounded-lg">
                            <code className="text-green-400">rustc main.rs && ./main</code>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
