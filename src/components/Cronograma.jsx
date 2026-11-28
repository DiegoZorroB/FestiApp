
import { useState } from 'react';
import '../style/Cronograma.css';

// Formatea la fecha de MockAPI
function formatearFecha(valorFecha) {
  if (!valorFecha) return 'Fecha por confirmar';

  if (typeof valorFecha === 'number' || /^\d+$/.test(String(valorFecha))) {
    const ms =
      Number(valorFecha) < 10000000000
        ? Number(valorFecha) * 1000
        : Number(valorFecha);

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

// Convierte la fecha al formato del input datetime-local
function convertirFecha(valorFecha) {
  if (!valorFecha) return '';

  const fecha = new Date(
    typeof valorFecha === 'number' || /^\d+$/.test(String(valorFecha))
      ? Number(valorFecha) < 10000000000
        ? Number(valorFecha) * 1000
        : Number(valorFecha)
      : valorFecha
  );

  if (isNaN(fecha.getTime())) return '';

  const fechaLocal = new Date(
    fecha.getTime() - fecha.getTimezoneOffset() * 60000
  );

  return fechaLocal.toISOString().slice(0, 16);
}

export default function Cronograma({
  presentaciones,
  artistas,
  onEliminar,
  onEditar,
  onSeleccionarArtista,
  ocupado,
}) {
  const [busqueda, setBusqueda] = useState('');
  const [editando, setEditando] = useState(null);
  const [artista, setArtista] = useState('');
  const [escenario, setEscenario] = useState('');
  const [fecha, setFecha] = useState('');

  // Busca el artista relacionado con la presentación
  const buscarArtista = (idRef) =>
    artistas.find(
      (art) => String(art.id_artista ?? art.id) === String(idRef)
    );

  // Filtra las presentaciones por nombre de artista
  const presentacionesFiltradas = presentaciones.filter((item) => {
    const artistaItem = buscarArtista(item.id_artista ?? item.artistaId);
    return artistaItem?.nombre.toLowerCase().includes(busqueda.toLowerCase().trim());
  });

  // Abre el formulario de edición
  function iniciarEdicion(item) {
    setEditando(item.id_presentacion ?? item.id);
    setArtista(String(item.id_artista ?? item.artistaId ?? ''));
    setEscenario(item.escenario ?? '');
    setFecha(convertirFecha(item.fecha ?? item.fecha_hora));
  }

  // Cierra el formulario
  function cancelarEdicion() {
    setEditando(null);
    setArtista('');
    setEscenario('');
    setFecha('');
  }

  // Guarda los cambios
  async function guardarEdicion(item) {
    if (!artista || !escenario.trim() || !fecha) {
      alert('Completa todos los campos.');
      return;
    }

    if (new Date(fecha).getTime() <= Date.now()) {
      alert('La presentación debe tener una fecha futura.');
      return;
    }

    const datos = {
      ...item,
      id_artista: artista,
      escenario: escenario.trim(),
      fecha: new Date(fecha).getTime(),
    };

    const resultado = await onEditar(
      item.id_presentacion ?? item.id,
      datos
    );

    if (resultado) cancelarEdicion();
  }

  return (
    <div className="cronograma-contenedor">
      {/* Encabezado y buscador */}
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

      {/* Presentaciones */}
      {presentacionesFiltradas.length === 0 ? (
        <p className="text-secondary-festi text-center py-4 mb-0">
          {busqueda
            ? 'No se encontraron presentaciones para ese artista.'
            : 'No hay presentaciones programadas todavía.'}
        </p>
      ) : (
        <div className="d-flex flex-column gap-3">
          {presentacionesFiltradas.map((item) => {
            const idArtista = item.id_artista ?? item.artistaId;
            const idPres = item.id_presentacion ?? item.id;
            const artistaItem = buscarArtista(idArtista);

            return (
              <div
                key={idPres}
                className="cronograma-fila d-flex flex-column gap-3"
              >
                {String(editando) === String(idPres) ? (
                  /* Formulario de edición */
                  <div className="w-100">
                    <h5 className="text-white fw-bold mb-3">
                      Editar presentación
                    </h5>

                    <div className="row g-3">
                      <div className="col-md-4">
                        <label className="form-label text-white">
                          Artista
                        </label>

                        <select
                          className="form-select"
                          value={artista}
                          onChange={(e) => setArtista(e.target.value)}
                          disabled={ocupado}
                        >
                          <option value="">Seleccionar artista</option>

                          {artistas.map((art) => (
                            <option
                              key={art.id_artista ?? art.id}
                              value={art.id_artista ?? art.id}
                            >
                              {art.nombre}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="col-md-4">
                        <label className="form-label text-white">
                          Escenario
                        </label>

                        <input
                          className="form-control"
                          value={escenario}
                          onChange={(e) => setEscenario(e.target.value)}
                          disabled={ocupado}
                        />
                      </div>

                      <div className="col-md-4">
                        <label className="form-label text-white">
                          Fecha y hora
                        </label>

                        <input
                          type="datetime-local"
                          className="form-control"
                          value={fecha}
                          onChange={(e) => setFecha(e.target.value)}
                          disabled={ocupado}
                        />
                      </div>
                    </div>

                    <div className="d-flex justify-content-end gap-2 mt-3">
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        onClick={cancelarEdicion}
                        disabled={ocupado}
                      >
                        Cancelar
                      </button>

                      <button
                        type="button"
                        className="btn btn-success btn-sm"
                        onClick={() => guardarEdicion(item)}
                        disabled={ocupado}
                      >
                        {ocupado ? 'Guardando...' : 'Guardar'}
                      </button>
                    </div>
                  </div>
                ) : (
                  /* Presentación normal */
                  <>
                    <div className="d-flex align-items-center gap-3">
                      <div className="cronograma-icono-box">
                        <img
                          src="/mic.png"
                          alt="Micrófono"
                          className="icono-sm"
                        />
                      </div>

                      <div>
                        <button
                          type="button"
                          className="btn btn-link p-0 text-decoration-none cronograma-artista-link d-block text-start"
                          onClick={() =>
                            artistaItem && onSeleccionarArtista(artistaItem)
                          }
                        >
                          {artistaItem
                            ? artistaItem.nombre
                            : `Artista #${idArtista}`}
                        </button>

                        <div className="d-flex align-items-center gap-1 text-secondary-festi small mt-1">
                          <img
                            src="/pin.png"
                            alt="Pin"
                            className="icono-sm"
                          />
                          <span>{item.escenario}</span>
                        </div>
                      </div>
                    </div>

                    <div className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3">
                      <span className="d-flex align-items-center gap-2 text-secondary-festi small">
                        <img
                          src="/clock.png"
                          alt="Reloj"
                          className="icono-sm"
                        />
                        {formatearFecha(item.fecha || item.fecha_hora)}
                      </span>

                      <div className="d-flex gap-2">
                        <button
                          type="button"
                          className="btn btn-sm btn-outline-light"
                          onClick={() => iniciarEdicion(item)}
                          disabled={ocupado}
                        >
                        🖋️ Editar 
                        </button>

                        <button
                          type="button"
                          className="btn btn-sm btn-festi-danger d-flex align-items-center gap-2 px-3 py-2 boton-eliminar"
                          onClick={() => onEliminar(idPres)}
                          disabled={ocupado}
                        >
                          <img
                            src="/trash.png"
                            alt="Eliminar"
                            className="icono-sm"
                          />
                          <span>Eliminar</span>
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
