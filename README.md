# Pinterest Clone - Refactorizado

Proyecto desarrollado con Vite + JavaScript Vanilla utilizando la API de Unsplash.

## Objetivo

Este proyecto replica una experiencia similar a Pinterest aplicando:

- Componentización
- Arquitectura escalable
- Manipulación del DOM mediante `createElement`
- Separación de responsabilidades (SOLID)
- Consumo de APIs externas
- Gestión básica de estado
- Paginación
- Caché de peticiones

---

# Tecnologías

- Vite
- JavaScript ESModules
- CSS3
- Unsplash API

---

# Instalación

## 1. Clonar el proyecto

```bash
git clone https://github.com/SantiBrimstone/pinterest_clon.git
```

## 2. Entrar en el proyecto

```bash
cd pinterest_clon
```

## 3. Instalar dependencias

```bash
npm install
```

> Si PowerShell bloquea npm:

```powershell
Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
```


```powershell
npm.cmd install
```

o utilizar git bash en su defecto
---

# Variables de entorno

Crear un archivo `.env` en la raíz:

```env
VITE_UNSPLASH_ACCESS_KEY=TU_API_KEY
```

Puedes obtener la API Key en:

https://unsplash.com/developers

---

# Ejecutar el proyecto

```bash
npm run dev
```

Abrir en el navegador:

```txt
http://localhost:5173
```

---

# Arquitectura del proyecto

```txt
src/
│
├── components/
│   ├── Gallery/
│   ├── Header/
│   ├── ImageCard/
│   ├── LoadMoreButton/
│   └── StatusBar/
│
├── services/
│   └── unsplash.js
│
├── state/
│   └── appState.js
│
├── utils/
│   └── createElement.js
│
├── styles/
│
├── main.js
```

---

# Principios aplicados

## Componentización

Cada componente contiene:

- Su propio JS
- Su propio CSS
- Responsabilidad única

---

## SOLID

Se aplica especialmente:

### Single Responsibility Principle

Cada componente tiene una única responsabilidad.

Ejemplos:

- `ImageCard` → renderizar una imagen
- `Gallery` → mostrar listado
- `Header` → búsqueda
- `LoadMoreButton` → paginación

---

# Mejoras implementadas

## Eliminación de innerHTML

Toda la UI se genera utilizando:

```js
document.createElement()
```

---

## Optimización de peticiones

Antes:

- Se realizaba una petición a Unsplash al hacer hover sobre cada imagen.

Ahora:

- Se eliminan peticiones automáticas innecesarias.
- Se utiliza caché para evitar duplicados.

---

## Paginación funcional

Se implementa:

- Estado de página actual
- Botón "Load More"
- Incremento dinámico de resultados

---

## CSS escalable

Antes:

- Todo el CSS estaba centralizado.

Ahora:

- Cada componente posee su propio CSS.

---

# Funcionalidades

- Buscar imágenes
- Ver imágenes editoriales
- Cargar más resultados
- Diseño responsive
- Renderizado dinámico
- Caché de datos

---

# API utilizada

Unsplash API

Documentación:

https://unsplash.com/documentation

---

# Scripts disponibles

## Desarrollo

```bash
npm run dev
```

## Build producción

```bash
npm run build
```

## Preview

```bash
npm run preview
```

---

# Autor

Santiago Garcés Muñoz
