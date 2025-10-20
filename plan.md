# Plan de Desarrollo - Plataforma de Aprendizaje Rust

## 🎯 **Objetivo**
Desarrollar una plataforma interactiva de aprendizaje de Rust por capítulos, similar a rustlings, donde los usuarios pueden aprender conceptos a través de ejercicios guiados y verificación automática.

## 📋 **Estructura del Proyecto**

### **1. Arquitectura de Capítulos**

#### **Estructura de Markdown**
```yaml
---
id: "chapter-01"
title: "Variables y Mutabilidad"
order: 1
difficulty: "beginner"
rustVersion: "1.70.0"
playground: true
hints: 3
expectedCode: "fn main() {\n    let mut x = 5;\n    println!(\"{x}\");\n}"
expectedOutput: "5"
timeLimit: 600
---

# Variables y Mutabilidad

## Objetivo de Aprendizaje
En este capítulo aprenderás sobre las diferencias entre variables inmutables y mutables en Rust.

## Conceptos Clave
- `let` vs `let mut`
- Principio de inmutabilidad por defecto
- Shadowing

## Instrucciones
Modifica el código siguiente para hacer que `x` sea mutable y luego cambia su valor.

```rust
// TODO: Hacer esta variable mutable
let x = 5;
// TODO: Cambiar el valor de x a 10
x = 10;
println!("El valor de x es: {}", x);
```

## Ejercicio
Completa el código para que compile y muestre "El valor de x es: 10"
```

#### **Estructura de Archivos**
```
src/
├── chapters/
│   ├── data/
│   │   ├── chapter-01.md
│   │   ├── chapter-02.md
│   │   └── index.json
│   └── types/
│       └── chapter.ts
├── services/
│   ├── chapterLoader.ts
│   ├── rustPlayground.ts
│   └── validationService.ts
└── components/
    ├── ChapterViewer.tsx
    ├── CodeRunner.tsx
    └── ProgressTracker.tsx
```

### **2. Tipos y Interfaces**

#### **Chapter Interface**
```typescript
interface Chapter {
  id: string;
  title: string;
  order: number;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  rustVersion: string;
  playground: boolean;
  hints: number;
  expectedCode?: string;
  expectedOutput?: string;
  timeLimit?: number;
  content: string;
  codeTemplate: string;
}
```

#### **Validation Result**
```typescript
interface ValidationResult {
  success: boolean;
  stdout: string;
  stderr: string;
  compilationError: boolean;
  runtimeError: boolean;
  passedTests: boolean;
  executionTime: number;
}
```

## 🔧 **Funcionalidades Principales**

### **1. Cargador de Capítulos**
- Parsear markdown con frontmatter YAML
- Extraer código template del markdown
- Cargar progreso del usuario
- Validar estructura del capítulo

### **2. Editor Integrado**
- Monaco Editor con sintaxis Rust
- Autocompletado específico de Rust
- Highlighting de errores en tiempo real
- Templates de código por capítulo

### **3. Sistema de Verificación**
- Integración con Rust Playground API
- Validación de compilación
- Verificación de output esperado
- Manejo de errores de ejecución
- Sistema de hints progresivos

### **4. Sistema de Progreso**
- Persistencia de progreso por capítulo
- Tracking de intentos
- Sistema de puntuación
- Logros y badges

## 🌐 **Integraciones**

### **Rust Playground API**
```typescript
POST https://play.rust-lang.org/execute
{
  "code": string,
  "edition": "2021",
  "channel": "stable"
}
```

### **Respuesta del Playground**
```json
{
  "success": boolean,
  "stdout": string,
  "stderr": string,
  "error": string
}
```

## 🎨 **UI/UX Design**

### **Layout Principal**
- Panel izquierdo: Contenido del capítulo (DocumentationPanel)
- Panel central: Editor de código (CodeEditor)
- Panel derecho: Resultados y hints (ValidationPanel)

### **Componentes de Interfaz**
- **ChapterViewer**: Renderizado del markdown educativo
- **CodeEditor**: Editor con Monaco + tabs (Código/Output)
- **ValidationPanel**: Resultados, hints, progreso
- **ProgressTracker**: Barras de progreso, capítulos completados

### **Estados de la Aplicación**
1. **Cargando capítulo**: Loading state
2. **Ejercicio activo**: Usuario editando código
3. **Validación**: Ejecutando código en playground
4. **Completado**: Capítulo resuelto exitosamente
5. **Error**: Mostrando errores y sugerencias

## 🚀 **Roadmap de Desarrollo**

### **Fase 1: Fundación** ✅
- [x] Setup del proyecto (React + TypeScript + Vite)
- [x] Sistema de temas (light/dark)
- [x] Editor con paneles redimensionables
- [x] Integración básica de Monaco Editor

### **Fase 2: Sistema de Capítulos**
- [ ] Parser de markdown con frontmatter
- [ ] Cargador de capítulos dinámico
- [ ] Componente ChapterViewer
- [ ] Estructura de datos para capítulos

### **Fase 3: Validación**
- [ ] Integración con Rust Playground API
- [ ] Sistema de validación de código
- [ ] Manejo de errores y hints
- [ ] Componente ValidationPanel

### **Fase 4: Progreso y Persistencia**
- [ ] Sistema de progreso local
- [ ] Tracking de completado por capítulo
- [ ] Sistema de hints progresivos
- [ ] Navegación entre capítulos

### **Fase 5: Mejoras UX**
- [ ] Loading states
- [ ] Animaciones de transición
- [ ] Sistema de feedback visual
- [ ] Optimizaciones de rendimiento

## 📊 **Estructura de Datos**

### **Chapter Index**
```json
{
  "chapters": [
    {
      "id": "chapter-01",
      "title": "Variables y Mutabilidad",
      "order": 1,
      "difficulty": "beginner",
      "completed": false,
      "bestTime": null
    }
  ]
}
```

### **User Progress**
```json
{
  "userId": "user-123",
  "chapters": {
    "chapter-01": {
      "completed": true,
      "attempts": 3,
      "bestTime": 245,
      "completedAt": "2024-01-15T10:30:00Z",
      "code": "fn main() { ... }"
    }
  }
}
```

## 🛠️ **Tecnologías Utilizadas**

- **Frontend**: React 19 + TypeScript
- **Build**: Vite
- **Styling**: Tailwind CSS v4
- **Editor**: Monaco Editor
- **Routing**: React Router
- **State**: React hooks (posible migración a Zustand)
- **Panels**: react-resizable-panels
- **Markdown**: markdown-it + frontmatter parser

## 📝 **Notas de Implementación**

### **Consideraciones Técnicas**
- CORS para Rust Playground API (usar proxy si es necesario)
- Límites de rate limiting del playground
- Manejo de errores de red
- Cache de capítulos para mejor performance

### **Accesibilidad**
- Navegación por teclado en el editor
- Screen reader support
- Contraste adecuado en ambos temas
- Focus management entre paneles

### **Performance**
- Lazy loading de capítulos
- Debounce en validación de código
- Memoización de componentes pesados
- Optimización de re-renders
