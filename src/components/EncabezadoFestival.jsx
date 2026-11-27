import '../style/EncabezadoFestival.css';

/**
 * Componente EncabezadoFestival
 * Muestra el título dinámico de la ruta/pestaña actual junto con las
 * tarjetas KPI globales (total de artistas y total de shows).
 */
export default function EncabezadoFestival({
  titulo = 'Panel del festival',
  subtitulo = 'Gestiona artistas y programa sus presentaciones.',
  totalArtistas = 0,
  totalShows = 0,
}) {
  return (
    <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
      {/* Título dinámico según la vista/ruta */}
      <div>
        <h1 className="h2 fw-bold text-white mb-1">{titulo}</h1>
        <p className="text-secondary-festi small mb-0">{subtitulo}</p>
      </div>

      {/* Tarjetas KPI compartidas en todas las rutas */}
      <div className="d-flex align-items-center gap-3">
        <div className="kpi-card">
          <div className="kpi-icon-fucsia">
            <img src="/mic.png" alt="Artistas" className="icono-sm" />
          </div>
          <div>
            <div className="fw-bold text-white lh-1">{totalArtistas}</div>
            <div className="text-secondary-festi" style={{ fontSize: '0.75rem' }}>
              Artistas
            </div>
          </div>
        </div>

        <div className="kpi-card">
          <div className="kpi-icon-orange">
            <img src="/cal.png" alt="Shows" className="icono-sm" />
          </div>
          <div>
            <div className="fw-bold text-white lh-1">{totalShows}</div>
            <div className="text-secondary-festi" style={{ fontSize: '0.75rem' }}>
              Shows
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}