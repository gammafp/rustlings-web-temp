import { Panel, PanelGroup, PanelResizeHandle } from 'react-resizable-panels'
import { DocumentationPanel } from '../components/DocumentationPanel'
import { CodeEditor } from '../components/CodeEditor'

export const Editor = () => {
    return (
        <div className="h-screen bg-background text-foreground p-2">
            {/* <div className="header pb-4">
                <h1 className="text-2xl font-bold">Editor</h1>
            </div> */}
            <PanelGroup direction="horizontal" className="h-full">
                {/* Panel izquierdo - Documentación */}
                <Panel defaultSize={60} minSize={30} className="min-w-0 rounded-lg">
                    <DocumentationPanel />
                </Panel>

                {/* Divider arrastrable sutil */}
                <PanelResizeHandle className="resize-handle" />

                {/* Panel derecho - Editor de código */}
                <Panel defaultSize={40} minSize={20} className="min-w-0 rounded-lg">
                    <CodeEditor />
                </Panel>
            </PanelGroup>
        </div>
    )
}