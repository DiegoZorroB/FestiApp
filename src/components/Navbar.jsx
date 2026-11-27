import '../style/Navbar.css';

export default function Navbar({
  vistaActiva,
  onCambiarVista,
  onRecargar,
  cargando,
  conectado,
  totalFavoritos = 0,
}) {
  return (
    <header className="topbar">
      <div className="container d-flex flex-wrap justify-content-between align-items-center gap-3">
        {/* Logo FestiApp */}
        <div className="d-flex align-items-center gap-2">
          <div className="brand-icon-box">
            <img src="/music.png" alt="Logo FestiApp" className="icono-sm" />
          </div>
          <span className="brand-logo">FestiApp</span>
        </div>

        {/* Navegación tipo píldora con las 4 pestañas de Figma */}
        <nav className="nav-pills-festi">
          <button
            type="button"
            className={`nav-tab-festi ${vistaActiva === 'general' ? 'active' : ''}`}
            onClick={() => onCambiarVista('general')}
          >
            Gestión General
          </button>

          <button
            type="button"
            className={`nav-tab-festi ${vistaActiva === 'artistas' ? 'active' : ''}`}
            onClick={() => onCambiarVista('artistas')}
          >
            Artistas
          </button>

          <button
            type="button"
            className={`nav-tab-festi ${vistaActiva === 'favoritos' ? 'active' : ''}`}
            onClick={() => onCambiarVista('favoritos')}
          >
            Favoritos ({totalFavoritos})
          </button>

          <button
            type="button"
            className={`nav-tab-festi ${vistaActiva === 'cronograma' ? 'active' : ''}`}
            onClick={() => onCambiarVista('cronograma')}
          >
            Cronograma de Presentaciones
          </button>
        </nav>

        {/* Botón Actualizar con reload.png y estado API Conectada */}
        <div className="d-flex align-items-center gap-2">
          <button
            type="button"
            className="btn btn-reload-festi d-flex align-items-center gap-2"
            onClick={onRecargar}
            disabled={cargando}
            title="Recargar datos desde la API"
          >
            <img src="/reload.png" alt="Recargar" className="icono-sm" />
            <span>Actualizar</span>
          </button>

          {conectado && (
            <span className="badge-api-ok d-flex align-items-center gap-2">
              <span className="api-dot"></span>
              API Conectada
            </span>
          )}
        </div>
      </div>
    </header>
  );
}