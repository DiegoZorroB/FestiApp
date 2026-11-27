import { useState } from 'react';
import '../style/Cronograma.css';

// Formatea la fecha tanto si viene en texto como si es timestamp numérico de MockAPI
function formatearFecha(valorFecha) {
  if (!valorFecha) return 'Fecha por confirmar';
  if (typeof valorFecha === 'number' || /^\d+$/.test(String(valorFecha))) {
    const ms = Number(valorFecha) < 10000000000 ? Number(valorFecha) * 1000 : Number(valorFecha);
    return new Date(ms).toLocaleString('es-CO', {
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  return valorFecha;
}

/**
 * Componente Cronograma
 * Muestra el listado de presentaciones del festival con filtro por nombre de artista
 * y opción de eliminar cada presentación (DELETE).
 */
export default function Cronograma({
  presentaciones,
  artistas,
  onEliminar,
  onSeleccionarArtista,
  ocupado,
}) {
  // Estado local para el buscador "Buscar por artista..."
  const [busqueda, setBusqueda] = useState('');

  // Busca el artista correspondiente cruzando artistaId / id_artista
  const buscarArtista = (idRef) => {
    return artistas.find(
      (art) => String(art.id_artista ?? art.id) === String(idRef)
    );
  };

  // Filtra las presentaciones según el texto ingresado en el buscador
  const presentacionesFiltradas = presentaciones.filter((item) => {
    const idRefArtista = item.id_artista ?? item.artistaId;
    const artista = buscarArtista(idRefArtista);
    const nombreArtista = artista ? artista.nombre.toLowerCase() : '';
    return nombreArtista.includes(busqueda.toLowerCase().trim());
  });

  return (
    <div className="cronograma-contenedor">
      {/* Encabezado de la caja: Presentaciones (N) + Input buscador */}
      <div className="d-flex flex-column flex-sm-row justify-content-between align-items-sm-center gap-3 mb-4">
        <h3 className="h5 fw-bold text-white mb-0">
          Presentaciones ({presentacionesFiltradas.length})
        </h3>

        <input
          type="text"
          className="cronograma-buscador"
          placeholder="Buscar por artista..."
          value={busqueda}
          onChange={(e) => setBusqueda(e.target.value)}
        />
      </div>

      {/* Listado de presentaciones */}
      {presentacionesFiltradas.length === 0 ? (
        <p className="text-secondary-festi text-center py-4 mb-0">
          {busqueda
            ? 'No se encontraron presentaciones para ese artista.'
            : 'No hay presentaciones programadas todavía.'}
        </p>
      ) : (
        <div className="d-flex flex-column gap-3">
          {presentacionesFiltradas.map((item) => {
            const idRefArtista = item.id_artista ?? item.artistaId;
            const idPres = item.id_presentacion ?? item.id;
            const artista = buscarArtista(idRefArtista);

            return (
              <div
                key={idPres}
                className="cronograma-fila d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3"
              >
                {/* Izquierda: Icono calendario + Nombre del artista + Escenario */}
                <div className="d-flex align-items-center gap-3">
                  <div className="cronograma-icono-box">
                    <img src="/mic.png" alt="Icono de microfono" className="icono-sm" />
                  </div>

                  <div>
                    <button
                      type="button"
                      className="btn btn-link p-0 text-decoration-none cronograma-artista-link d-block text-start"
                      onClick={() => artista && onSeleccionarArtista(artista)}
                      title="Ver presentaciones de este artista"
                    >
                      {artista ? artista.nombre : `Artista #${idRefArtista}`}
                    </button>

                    <div className="d-flex align-items-center gap-1 text-secondary-festi small mt-1">
                      <img src="/pin.png" alt="Icono de pin" className="icono-sm" />
                      <span>{item.escenario}</span>
                    </div>
                  </div>
                </div>

                {/* Derecha: Horario con reloj + Botón Eliminar */}
                <div className="d-flex align-items-center justify-content-between justify-content-md-end gap-4">
                  <span className="d-flex align-items-center gap-2 text-secondary-festi small">
                    <img src="/clock.png" alt="Icono de reloj" className="icono-sm" />
                    <span>{formatearFecha(item.fecha || item.fecha_hora)}</span>
                  </span>

                  <button
                    type="button"
                    className="btn btn-sm btn-festi-danger d-flex align-items-center gap-2 px-3 py-2 boton-eliminar"
                    onClick={() => onEliminar(idPres)}
                    disabled={ocupado}
                  >
                    <img src="/trash.png" alt="Icono de basura" className="icono-sm" />
                    <span>Eliminar</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}