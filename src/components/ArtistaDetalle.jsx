import '../style/ArtistaDetalle.css';

/**
 * Formatea la fecha tanto si viene como texto ("2026-11-28 20:00")
 * como si viene en formato timestamp numérico de MockAPI (ej. 1795738507).
 */
function formatearFecha(valorFecha) {
  if (!valorFecha) return 'Fecha por confirmar';
  // Si es un número (timestamp en segundos de MockAPI), lo pasamos a milisegundos
  if (typeof valorFecha === 'number' || /^\d+$/.test(String(valorFecha))) {
    const ms = Number(valorFecha) < 10000000000 ? Number(valorFecha) * 1000 : Number(valorFecha);
    return new Date(ms).toLocaleString('es-CO', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  }
  return valorFecha;
}

export default function ArtistaDetalle({
  artista,
  presentaciones,
  onCerrar,
  onEliminarPresentacion,
  ocupado,
}) {
  if (!artista) return null;

  // Leemos genero_musical (como lo creaste en MockAPI) o genero como respaldo
  const genero = artista.genero_musical || artista.genero || 'Sin género';
  const inicial = artista.nombre ? artista.nombre.charAt(0).toUpperCase() : '?';

  const obtenerClaseGenero = (texto = '') => {
    const g = texto.toLowerCase();
    if (g.includes('rock')) return 'badge-rock';
    if (g.includes('pop')) return 'badge-pop';
    if (g.includes('electr')) return 'badge-electronica';
    if (g.includes('urban')) return 'badge-urbano';
    if (g.includes('indie')) return 'badge-indie';
    if (g.includes('jazz')) return 'badge-jazz';
    return 'badge-default';
  };

  return (
    <section className="mb-4">
      {/* Botón Volver */}
      <button
        type="button"
        className="btn btn-sm btn-festi-ghost d-inline-flex align-items-center gap-2 mb-3 px-3 py-2"
        onClick={onCerrar}
      >
        <img src="/x.png" alt="" className="icono-btn" />
        <span>Volver a artistas</span>
      </button>

      {/* Tarjeta principal del artista */}
      <div className="card festi-card detalle-card-principal p-4 mb-4">
        <div className="d-flex justify-content-between align-items-center flex-wrap gap-3">
          <div className="d-flex align-items-center gap-3">
            <div className="artista-avatar">{inicial}</div>
            <div>
              <h3 className="fw-bold text-white mb-2">{artista.nombre}</h3>
              <div className="d-flex flex-wrap align-items-center gap-3">
                <span className={`badge-genero ${obtenerClaseGenero(genero)}`}>
                  {genero}
                </span>
                <span className="d-flex align-items-center gap-1 text-secondary-festi small">
                  <img src="/pin.png" alt="" className="icono-sm" />
                  {artista.pais}
                </span>
              </div>
            </div>
          </div>

          <div className="detalle-contador">
            <div className="detalle-contador-numero">{presentaciones.length}</div>
            <div className="text-secondary-festi small">presentaciones</div>
          </div>
        </div>
      </div>

      {/* Listado de presentaciones vinculadas al artista */}
      <h4 className="h5 fw-bold text-white mb-3">
        Presentaciones de {artista.nombre}
      </h4>

      {presentaciones.length === 0 ? (
        <div className="card festi-card p-4 text-center">
          <p className="text-secondary-festi mb-0">
            Este artista aún no tiene presentaciones registradas.
          </p>
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {presentaciones.map((pres) => {
            // Obtenemos el ID real configurado en MockAPI (id_presentacion o id)
            const idPres = pres.id_presentacion ?? pres.id;

            return (
              <div
                key={idPres}
                className="detalle-show-item p-3 d-flex justify-content-between align-items-center gap-3"
              >
                <div className="d-flex align-items-center gap-3">
                  <div className="detalle-icono-box">
                    <img src="/cal.png" alt="" className="icono-sm" />
                  </div>
                  <div>
                    <div className="fw-bold text-white">{pres.escenario}</div>
                    <div className="d-flex flex-wrap align-items-center gap-2 text-secondary-festi small mt-1">
                      <img src="/clock.png" alt="" className="icono-sm" />
                      <span>{formatearFecha(pres.fecha || pres.fecha_hora)}</span>
                    </div>
                  </div>
                </div>

                <button
                  type="button"
                  className="btn btn-sm btn-festi-danger d-flex align-items-center gap-2 px-3 py-2"
                  onClick={() => onEliminarPresentacion(idPres)}
                  disabled={ocupado}
                >
                  <img src="/trash.png" alt="" className="icono-sm" />
                  <span>Eliminar</span>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}