# FestiApp — Gestión de Artistas y Presentaciones

Aplicación web desarrollada en **React + Vite** para la gestión integral de un festival musical, consumiendo una API REST simulada en **MockAPI** mediante peticiones asíncronas (`fetch` + `async/await`).

---

## 1. Requisitos previos e instalación

Para ejecutar este proyecto de manera local se requiere tener instalado:
* **Node.js** (versión 18 o superior) y **npm**.
* Conexión a internet para consultar los endpoints activos en MockAPI.

### Pasos para levantar el proyecto:

1. **Clonar el repositorio o descargar el código fuente:**
   ```bash
   git clone <https://github.com/DiegoZorroB/FestiApp.git>
   cd FestiApp
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Ejecutar el servidor de desarrollo:**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador:**
   Acceder a `http://localhost:5173`.

---

## 2. Configuración y Endpoints de la API (MockAPI)

La aplicación se conecta a dos recursos relacionados en MockAPI:

* **Base URL:** `https://6b0208d24a8cad87bd8f79bc.mockapi.io`
* **Recurso 1 (`/artistas`):** `https://6b0208d24a8cad87bd8f79bc.mockapi.io/artistas`
* **Recurso 2 (`/presentaciones`):** `https://6b0208d24a8cad87bd8f79bc.mockapi.io/presentaciones`

### Estructura de datos (JSON)

**Objeto Artista (`/artistas`):**
```json
{
  "id_artista": "1",
  "nombre": "Luna Rojas",
  "genero_musical": "Rock",
  "pais": "México"
}
```

**Objeto Presentación (`/presentaciones`):**
```json
{
  "id_presentacion": "1",
  "id_artista": 1,
  "escenario": "Escenario Principal",
  "fecha": "Vie, 14 Nov, 21:00"
}
```
> **Nota:** El campo `id_artista` (o `artistaId`) establece la relación entre cada presentación y el artista correspondiente.

---

## 3. Arquitectura del Proyecto

```text
FestiApp/
├── public/                     # Recursos estáticos e iconos PNG (mic, cal, clock, pin, trash, etc.)
├── src/
│   ├── components/             # Componentes modulares de la interfaz
│   │   ├── Navbar.jsx          # Barra superior, navegación por pestañas, botón recargar y estado API
│   │   ├── EncabezadoFestival.jsx # Título dinámico de vista y tarjetas KPI (Artistas y Shows)
│   │   ├── GestionGeneral.jsx  # Formularios para registrar artistas y programar presentaciones (POST)
│   │   ├── ArtistaLista.jsx    # Catálogo de artistas con buscador en tiempo real y favoritos
│   │   ├── ArtistaDetalle.jsx  # Perfil de un artista específico con sus presentaciones vinculadas
│   │   ├── Favoritos.jsx       # Vista filtrada de artistas marcados como favoritos
│   │   └── Cronograma.jsx      # Listado general de shows con filtro, edición (PUT) y borrado (DELETE)
│   ├── services/               # Capa de acceso a datos (fetch + manejo de errores HTTP)
│   │   ├── artistaService.js   # Operaciones GET y POST para /artistas
│   │   └── presentacionService.js # Operaciones GET, POST, PUT y DELETE para /presentaciones
│   ├── style/                  # Hojas de estilo CSS modulares por componente
│   │   ├── Navbar.css
│   │   ├── EncabezadoFestival.css
│   │   ├── Artistas.css
│   │   ├── ArtistaDetalle.css
│   │   └── Cronograma.css
│   ├── App.jsx                 # Componente orquestador (estados globales, efectos y rutas visuales)
│   ├── index.css               # Variables CSS de paleta oscura, tipografía y clases utilitarias
│   └── main.jsx                # Punto de entrada de React e importación de Bootstrap
├── index.html
└── package.json
```

---

## 4. Funcionalidades implementadas

* **Consulta inicial y sincronización (`GET`):** Carga paralela de artistas y presentaciones al iniciar la app (`Promise.all`) y botón manual de actualización en la barra superior.
* **Registro de Artistas y Presentaciones (`POST`):** Formularios controlados en *Gestión General* con validación de campos y selección dinámica de artistas obtenidos desde la API.
* **Edición de Presentaciones (`PUT`):** Edición en línea dentro del *Cronograma* para modificar artista, escenario o fecha/hora.
* **Eliminación de Presentaciones (`DELETE`):** Disponible tanto en el *Cronograma* como en la vista *ArtistaDetalle*, con confirmación previa y recarga automática.
* **Búsqueda y Filtrado en tiempo real:** Filtro por nombre, género o país en *Artistas*, y filtro por artista en *Cronograma*.
* **Sección de Favoritos:** Marcado rápido de artistas favoritos con contador dinámico en la barra de navegación.
* **Manejo de estados HTTP:** Indicadores de carga (`cargando`), bloqueo de botones durante peticiones (`ocupado`) y alertas visuales de éxito o error.