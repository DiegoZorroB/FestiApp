/**
 * Componente temporal ArtistaLista
 * Lista los artistas obtenidos de la API y permite abrir su vista detallada
 * o marcarlos como favoritos.
 */
export default function ArtistaLista({
  artistas,
  favoritos,
  onToggleFavorito,
  onSeleccionarArtista,
}) {
  if (!artistas.length) {
    return (
      <div className="card festi-card p-4 text-center">
        <p className="text-secondary-festi mb-0">No hay artistas registrados en la API.</p>
      </div>
    );
  }

  return (
    <div className="card festi-card p-4">
      <h3 className="h5 fw-bold text-white mb-3">
        Artistas participantes ({artistas.length})
      </h3>
      <div className="d-flex flex-wrap gap-2">
        {artistas.map((art) => {
          const idArt = art.id_artista ?? art.id;
          const esFav = favoritos.includes(String(idArt));

          return (
            <div
              key={idArt}
              className="d-flex align-items-center gap-2 p-2 px-3 rounded-3"
              style={{
                backgroundColor: 'rgba(255,255,255,0.03)',
                border: '1px solid var(--border-subtle)',
              }}
            >
              <button
                type="button"
                className="btn btn-sm btn-festi-ghost"
                onClick={() => onSeleccionarArtista(art)}
              >
                {art.nombre} →
              </button>

              <button
                type="button"
                className="btn btn-sm btn-festi-ghost"
                onClick={() => onToggleFavorito(idArt)}
                title={esFav ? 'Quitar de favoritos' : 'Agregar a favoritos'}
              >
                {esFav ? '★' : '☆'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}