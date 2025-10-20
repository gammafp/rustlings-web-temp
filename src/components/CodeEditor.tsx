import { Editor as MonacoEditor } from '@monaco-editor/react'
import { useState } from 'react'

export const CodeEditor = () => {
    const [code, setCode] = useState(`fn main() {
    println!("¡Hola, mundo!");
}`)

    const [output, setOutput] = useState('')
    const [activeTab, setActiveTab] = useState<'code' | 'output'>('code')

    const handleRun = () => {
        // Simular ejecución de código
        setOutput('¡Hola, mundo!')
        setActiveTab('output')
    }

    return (
        <div className="h-full bg-card text-card-foreground flex flex-col">
            {/* Tabs */}
            <div className="flex border-b border-gray-600">
                <button
                    onClick={() => setActiveTab('code')}
                    className={`px-4 py-2 text-sm font-medium ${activeTab === 'code'
                            ? 'bg-primary text-primary-foreground'
                            : 'text-card-foreground/60 hover:text-card-foreground'
                        }`}
                >
                    Código
                </button>
                <button
                    onClick={() => setActiveTab('output')}
                    className={`px-4 py-2 text-sm font-medium ${activeTab === 'output'
                            ? 'bg-primary text-primary-foreground'
                            : 'text-card-foreground/60 hover:text-card-foreground'
                        }`}
                >
                    &gt;_ Output
                </button>

                {/* Botón Ejecutar */}
                <div className="ml-auto p-2">
                    <button
                        onClick={handleRun}
                        className="flex items-center gap-2 px-3 py-1 bg-green-600 hover:bg-green-700 text-white rounded text-sm font-medium transition-colors"
                    >
                        <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M8 5v14l11-7z" />
                        </svg>
                        Ejecutar
                    </button>
                </div>
            </div>

            {/* Contenido del editor */}
            <div className="flex-1">
                {activeTab === 'code' ? (
                    <MonacoEditor
                        height="100%"
                        language="rust"
                        theme="vs-dark"
                        value={code}
                        onChange={(value) => setCode(value || '')}
                        options={{
                            minimap: { enabled: false },
                            fontSize: 14,
                            lineNumbers: 'on',
                            roundedSelection: false,
                            scrollBeyondLastLine: false,
                            automaticLayout: true,
                            tabSize: 4,
                            insertSpaces: true,
                            wordWrap: 'on',
                        }}
                    />
                ) : (
                    <div className="h-full p-4 bg-gray-900 text-green-400 font-mono text-sm overflow-auto">
                        <pre>{output || 'No hay salida disponible. Ejecuta el código para ver el resultado.'}</pre>
                    </div>
                )}
            </div>
        </div>
    )
}
