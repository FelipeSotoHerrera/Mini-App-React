# 📝 Lista de Tareas ✨ — Mi Primera Aplicación en React

Mini aplicación desarrollada para la **Evaluación Semana 4 de Programación Front End (IPG)**, correspondiente a la Unidad 2: *Mi Primera Aplicación en React*.

Este proyecto integra las dos funcionalidades propuestas en el encargo académico:
1. **Lista de tareas (To-Do List):** Gestión completa para añadir, completar y eliminar tareas.
2. **Cambiador de tema:** Alternancia dinámica entre **Modo Claro** y **Modo Oscuro**.

La gestión del estado y la reactividad se centralizan mediante el hook **`useState`** de React, garantizando una interfaz fluida sin manipulación directa del DOM.

---

## 🚀 Cómo ejecutar el proyecto

### Requisitos previos
* **Node.js 18+**
* Un editor de código (recomendado: **Visual Studio Code**)

### Pasos para iniciar

    # 1. Instalar las dependencias del proyecto
    npm install

    # 2. Iniciar el servidor de desarrollo
    npm run dev

    # 3. Acceder a la URL proporcionada (usualmente http://localhost:8080)

### Generación de Producción

    # Crear el bundle optimizado
    npm run build

    # Previsualizar la versión de producción localmente
    npm run preview

---

## 🧠 Flujo de la Aplicación

La aplicación se compone de una sola vista principal (SPA) organizada jerárquicamente:

    ┌─────────────────────────────────────────────┐
    │  HEADER  → Título + Botón Cambio de Tema    │
    ├─────────────────────────────────────────────┤
    │  MAIN    → Tarjeta de Lista de Tareas       │
    │            • Input + Botón "Añadir"         │
    │            • Lista dinámica (Checkbox + ✕)  │
    ├─────────────────────────────────────────────┤
    │  FOOTER  → Créditos y Autoría               │
    └─────────────────────────────────────────────┘

### Recorrido del Usuario
1. **Carga Inicial:** Se monta la página `src/routes/index.tsx`, orquestando los componentes `<ThemeToggle />` y `<TaskList />`.
2. **Toggle de Tema:** Al accionar el botón ☀️/🌙, `ThemeToggle` actualiza su estado `isDark`. Un `useEffect` inyecta la clase `.dark` en el `<html>`, activando los tokens de **Tailwind CSS v4**.
3. **Gestión de Tareas:**
    * **Añadir:** Se valida el input, se genera un ID único con `crypto.randomUUID()` y se actualiza el array mediante inmutabilidad (`[...tasks, nueva]`).
    * **Completar:** Se utiliza `.map()` para invertir el booleano `completed`.
    * **Eliminar:** Se utiliza `.filter()` para remover el ID seleccionado.

---

## 🧩 Estructura de Carpetas

    src/
    ├── routes/
    │   ├── __root.tsx    ← Layout raíz (HTML, fuentes, providers)
    │   └── index.tsx     ← Página principal (composición)
    ├── components/
    │   ├── ThemeToggle.tsx  ← Lógica del tema (useState + useEffect)
    │   └── TaskList.tsx     ← Gestión interactiva de tareas (useState)
    ├── client.tsx        ← Punto de entrada (entry point)
    ├── router.tsx        ← Configuración del enrutador
    ├── routeTree.gen.ts  ← Árbol de rutas generado (TanStack Router)
    └── styles.css        ← Diseño (tokens oklch, fuentes, gradientes)

---

## 🔧 Componentes Principales

### 1. ThemeToggle
* **Estado:** `isDark` (boolean).
* **Lógica:** Sincroniza el estado con la clase `.dark` del documento para habilitar el modo nocturno definido en los tokens de diseño.
* **Accesibilidad:** Uso de `aria-label` para lectores de pantalla.

### 2. TaskList
* **Estado:** `tasks` (array de objetos) e `input` (string para el campo controlado).
* **Principios aplicados:**
    * **Inmutabilidad:** No se mutan estados directamente; se generan nuevas referencias.
    * **Keys:** Uso de IDs únicos para optimizar el renderizado de listas.
* **Accesibilidad:** Soporte para envío de formulario mediante la tecla `Enter`.

---

## 🎨 Decisiones de Diseño

### Identidad Visual: "Pop & Vibrant"
Se alejó del diseño genérico buscando una estética juvenil y dinámica.
* **Paleta (Espacio OKLCH):**
    * **Primario:** Rosa intenso para llamar a la acción.
    * **Acento:** Naranja y amarillo para gradientes suaves.
* **Tipografía:** Combinación de **Fraunces** (carácter editorial en títulos) y **Plus Jakarta Sans** (legibilidad moderna).
* **UX:** Microinteracciones mediante escalado suave (`scale-105`) y transiciones de opacidad para tareas completadas.

---

## 🛠️ Tecnologías Utilizadas

* **React 19 + TypeScript:** Tipado fuerte para evitar errores en tiempo de ejecución.
* **TanStack Router:** Enrutamiento robusto basado en archivos.
* **Vite 7:** Herramienta de construcción ultrarrápida.
* **Tailwind CSS v4:** Motor de estilos basado en tokens semánticos.

---

## ✅ Cumplimiento de la Rúbrica

| Indicador | Evidencia en el Proyecto |
| :--- | :--- |
| **Estructura** | Separación clara entre `routes/` y `components/`. |
| **Hooks** | Uso intensivo de `useState` para tema, tareas e inputs. |
| **Interactividad** | Eventos `onClick`, `onChange` y `onSubmit` operativos. |
| **HTML Semántico** | Uso de `<header>`, `<main>`, `<section>`, `<footer>`, `<form>`. |
| **Estilos** | Sistema de tokens centralizado en `styles.css`. |
| **Personalización** | Paleta de colores propia, gradientes y tipografía externa. |

---

## 👤 Autor

**Felipe Soto**
Proyecto desarrollado para la asignatura **Programación Front End** del IPG.
*Abril, 2026.*
```