// Importamos los hooks principales de React para manejar estado y ciclo de vida
import { useEffect, useState } from 'react';

// Importamos las funciones de la capa de servicios que consumen MockAPI (GET, POST, DELETE)
import { obtenerArtistas, crearArtista } from './services/artistaService.js';
import {
  obtenerPresentaciones,
  crearPresentacion,
  eliminarPresentacion,
  actualizarPresentacion,
} from './services/presentacionService.js';

// Importamos los componentes globales de la interfaz (barra superior y encabezado con KPIs)
import Navbar from './components/Navbar.jsx';
import EncabezadoFestival from './components/EncabezadoFestival.jsx';

// Importamos los componentes de cada vista (tus componentes + placeholders para tus compañeros)
import GestionGeneral from './components/GestionGeneral.jsx';
import ArtistaLista from './components/ArtistaLista.jsx';
import ArtistaDetalle from './components/ArtistaDetalle.jsx';
import Favoritos from './components/Favoritos.jsx';
import Cronograma from './components/Cronograma.jsx';

export default function App() {
  // 1. ESTADOS DE DATOS DE LA API
  // Almacenan los arreglos traídos desde los recursos /artistas y /presentaciones de MockAPI
  const [artistas, setArtistas] = useState([]);
  const [presentaciones, setPresentaciones] = useState([]);

// 2. ESTADOS DE NAVEGACIÓN E INTERFAZ
  // Controla qué pestaña está activa ('general' | 'artistas' | 'favoritos' | 'cronograma')
  const [vistaActiva, setVistaActiva] = useState('general');
  // Guarda el objeto del artista seleccionado cuando se abre la vista ArtistaDetalle (o null si está cerrada)
  const [artistaSeleccionado, setArtistaSeleccionado] = useState(null);

  // Almacena los IDs de los artistas marcados como favoritos, recuperándolos de localStorage al iniciar
  const [favoritos, setFavoritos] = useState(() => {
    try {
      const guardados = localStorage.getItem('festiapp_favoritos');
      return guardados ? JSON.parse(guardados) : [];
    } catch {
      return [];
    }
  });

  // Sincroniza automáticamente localStorage cada vez que cambia el estado favoritos
  useEffect(() => {
    try {
      localStorage.setItem('festiapp_favoritos', JSON.stringify(favoritos));
    } catch {
      // Evita fallos si el almacenamiento local está bloqueado en el navegador
    }
  },  [favoritos]);

  // 3. ESTADOS DE CONTROL HTTP (Patrón de la plantilla de la profesora)
  // Indica si se están descargando datos inicialmente (muestra mensaje de carga)
  const [cargando, setCargando] = useState(true);
  // Bloquea botones de envío/eliminación mientras hay una petición POST o DELETE en curso
  const [ocupado, setOcupado] = useState(false);
  // Guarda mensajes de confirmación exitosa para mostrar alertas verdes al usuario
  const [mensaje, setMensaje] = useState('');
  // Guarda mensajes de fallo HTTP para mostrar alertas rojas al usuario
  const [error, setError] = useState('');

  // Oculta automáticamente los mensajes después de 4 segundos
useEffect(() => {
  if (!mensaje && !error) return;

  const temporizador = setTimeout(() => {
    setMensaje('');
    setError('');
  }, 4000);

  return () => clearTimeout(temporizador);
}, [mensaje, error]);

  /**
   * Consulta ambos recursos relacionados de la API en paralelo (GET /artistas y GET /presentaciones).
   * Actualiza los estados principales y captura cualquier error de red o configuración.
   */
  async function cargar() {
    setCargando(true);
    setError('');
    try {
      const [datosArtistas, datosPresentaciones] = await Promise.all([
        obtenerArtistas(),
        obtenerPresentaciones(),
      ]);
      // Verificamos que las respuestas sean arreglos válidos antes de guardarlas en el estado
      setArtistas(Array.isArray(datosArtistas) ? datosArtistas : []);
      setPresentaciones(Array.isArray(datosPresentaciones) ? datosPresentaciones : []);
    } catch (e) {
      setError(
        e.message === 'CONFIGURACION_PENDIENTE'
          ? 'Configura la URL de MockAPI para consultar los datos del festival.'
          : 'No fue posible consultar la API. Revisa la conexión con MockAPI.'
      );
    } finally {
      setCargando(false);
    }
  }

  // Ejecuta la carga inicial de datos una sola vez al montar el componente App
  useEffect(() => {
    cargar();
  }, []);

  /**
   * Registra un nuevo artista enviando una petición POST /artistas.
   * Retorna true si tuvo éxito (para que el formulario limpie sus campos) o false si falló.
   */
  async function agregarArtista(datos) {
    setOcupado(true);
    setError('');
    setMensaje('');
    try {
      await crearArtista(datos);
      await cargar(); // Recargamos la lista actualizada desde la API
      setMensaje('Artista registrado correctamente.');
      return true;
    } catch (e) {
      setError('No fue posible registrar el artista.');
      return false;
    } finally {
      setOcupado(false);
    }
  }

  /**
   * Programa una nueva presentación vinculada a un artista (POST /presentaciones).
   * Retorna true si se guardó correctamente o false en caso de error.
   */
  async function agregarPresentacion(datos) {
    setOcupado(true);
    setError('');
    setMensaje('');
    try {
      await crearPresentacion(datos);
      await cargar(); // Sincronizamos el cronograma con el nuevo registro
      setMensaje('Presentación programada correctamente.');
      return true;
    } catch (e) {
      setError('No fue posible registrar la presentación.');
      return false;
    } finally {
      setOcupado(false);
    }
  } 

    // Actualiza una presentación existente
  async function editarPresentacion(id, datos) {
    setOcupado(true);
    setError('');
    setMensaje('');

    try {
      await actualizarPresentacion(id, datos);
      await cargar();
      setMensaje('Presentación actualizada correctamente.');
      return true;
    } catch (e) {
      setError('No fue posible actualizar la presentación.');
      return false;
    } finally {
      setOcupado(false);
    }
  }

  /**
   * Elimina una presentación existente por su ID (DELETE /presentaciones/:id).
   * Pide confirmación al usuario antes de ejecutar la solicitud destructiva.
   */
  async function borrarPresentacion(id) {
    if (!window.confirm('¿Eliminar esta presentación del cronograma?')) return;
    setOcupado(true);
    setError('');
    setMensaje('');
    try {
      await eliminarPresentacion(id);
      await cargar(); // Actualizamos la interfaz para reflejar la eliminación
      setMensaje('Presentación eliminada correctamente.');
    } catch (e) {
      setError('No fue posible eliminar la presentación.');
    } finally {
      setOcupado(false);
    }
  }

  /**
   * Agrega o quita el ID de un artista en el estado local de favoritos.
   */
  function toggleFavorito(idArtista) {
    const idStr = String(idArtista);
    setFavoritos((prev) =>
      prev.includes(idStr) ? prev.filter((id) => id !== idStr) : [...prev, idStr]
    );
  }

  /**
   * Cambia la pestaña activa en la barra superior y cierra cualquier vista detallada abierta.
   */
  function cambiarVista(nuevaVista) {
    setVistaActiva(nuevaVista);
    setArtistaSeleccionado(null);
  }

  /**
   * Activa la vista detallada de un artista específico y navega a la sección 'artistas'.
   */
  function abrirDetalleArtista(artista) {
    setArtistaSeleccionado(artista);
    setVistaActiva('artistas');
  }

  // Filtramos las presentaciones que pertenecen al artista seleccionado mediante la relación artistaId / id_artista
  const presentacionesDelArtista = artistaSeleccionado
    ? presentaciones.filter((p) => {
        const idPresArtista = p.id_artista ?? p.artistaId;
        const idArtista = artistaSeleccionado.id_artista ?? artistaSeleccionado.id;
        return String(idPresArtista) === String(idArtista);
      })
    : [];

  // Mapa de títulos dinámicos que recibe el componente global EncabezadoFestival
  const titulosVista = {
    general: 'Panel del festival',
    artistas: 'Artistas',
    favoritos: 'Favoritos',
    cronograma: 'Cronograma',
  };

  return (
    <>
      {/* Barra de navegación superior separada en su propio componente */}
      <Navbar
        vistaActiva={vistaActiva}
        onCambiarVista={cambiarVista}
        onRecargar={cargar}
        cargando={cargando}
        conectado={!error && !cargando}
        totalFavoritos={favoritos.length}
      />

      <main className="container py-4">
        {/* Encabezado global con el título de la pestaña y los contadores KPI (Artistas / Shows) */}
        <EncabezadoFestival
          titulo={titulosVista[vistaActiva]}
          totalArtistas={artistas.length}
          totalShows={presentaciones.length}
        />

        {/* Alertas visuales de error o confirmación HTTP */}
        {error && (
          <div className="alert alert-danger d-flex align-items-center gap-2">
            <img src="/alert.png" alt="Error" className="icono-sm" />
            <span>{error}</span>
          </div>
        )}
        {mensaje && (
          <div className="alert alert-success d-flex align-items-center gap-2">
            <img src="/check.png" alt="Éxito" className="icono-sm" />
            <span>{mensaje}</span>
          </div>
        )}

        {/* Renderizado condicional según si los datos siguen cargando o ya están listos */}
        {cargando ? (
          <p className="text-secondary-festi">Consultando datos del festival...</p>
        ) : (
          <>
            {/* PESTAÑA 1: Gestión General (Formularios de registro de artistas y presentaciones) */}
            {vistaActiva === 'general' && (
              <GestionGeneral
                artistas={artistas}
                presentaciones={presentaciones}
                onCrearArtista={agregarArtista}
                onCrearPresentacion={agregarPresentacion}
                ocupado={ocupado}
              />
            )}

            {/* PESTAÑA 2: Artistas (Alterna entre el listado general y la vista detallada de un artista) */}
            {vistaActiva === 'artistas' && (
              artistaSeleccionado ? (
                <ArtistaDetalle
                  artista={artistaSeleccionado}
                  presentaciones={presentacionesDelArtista}
                  onCerrar={() => setArtistaSeleccionado(null)}
                  onEliminarPresentacion={borrarPresentacion}
                  ocupado={ocupado}
                />
              ) : (
                <ArtistaLista
                  artistas={artistas}
                  presentaciones={presentaciones}
                  favoritos={favoritos}
                  onToggleFavorito={toggleFavorito}
                  onSeleccionarArtista={abrirDetalleArtista}
                />
              )
            )}

            {/* PESTAÑA 3: Favoritos (Artistas guardados con estrella) */}
            {vistaActiva === 'favoritos' && (
              <Favoritos
                artistas={artistas}
                presentaciones={presentaciones}
                favoritos={favoritos}
                onToggleFavorito={toggleFavorito}
                onSeleccionarArtista={abrirDetalleArtista}
              />
            )}

            {/* PESTAÑA 4: Cronograma de Presentaciones (Listado completo con buscador y eliminación) */}
            {vistaActiva === 'cronograma' && (
              <Cronograma
                presentaciones={presentaciones}
                artistas={artistas}
                onEliminar={borrarPresentacion}
                onSeleccionarArtista={abrirDetalleArtista}
                onEditar={editarPresentacion}
                ocupado={ocupado}
              />
            )}
          </>
        )}
      </main>

      {/* Pie de página institucional de la aplicación */}
      <footer className="text-center text-secondary-festi small py-4 border-top border-secondary border-opacity-10">
        FestiApp · Gestión de Artistas y Presentaciones
      </footer>
    </>
  );
}