/**
 * Componente Favoritos
 * Filtra y muestra únicamente los artistas marcados como favoritos por el usuario,
 * permitiendo acceder a su vista detallada o quitarlos de la lista.
 */
export default function Favoritos({
  artistas,
  favoritos,
  onToggleFavorito,
  onSeleccionarArtista,
}) {
  // Filtramos los artistas cuyo ID esté guardado en el array de favoritos
  const artistasFavoritos = artistas.filter((art) =>
    favoritos.includes(String(art.id_artista ?? art.id))
  );

  if (artistasFavoritos.length === 0) {
    return (
      <div className="card festi-card p-5 text-center">
        <h3 className="h5 fw-bold text-white mb-2">Aún no tienes artistas favoritos</h3>
        <p className="text-secondary-festi small mb-0">
          Marca con estrella (☆) a los artistas desde la pestaña Artistas para guardarlos aquí.
        </p>
      </div>
    );
  }

  return (
    <div className="row g-3">
      {artistasFavoritos.map((art) => {
        const idArt = art.id_artista ?? art.id;
        const genero = art.genero_musical || art.genero || 'Sin género';

        return (
          <div key={idArt} className="col-md-6 col-lg-4">
            <div className="card festi-card p-4 h-100 d-flex flex-column justify-content-between">
              <div>
                <div className="d-flex justify-content-between align-items-start mb-2">
                  <h4 className="h5 fw-bold text-white mb-0">{art.nombre}</h4>
                  <button
                    type="button"
                    className="btn btn-sm btn-festi-ghost text-warning"
                    onClick={() => onToggleFavorito(idArt)}
                    title="Quitar de favoritos"
                  >
                    ★
                  </button>
                </div>
                <span className="badge-genero badge-default d-inline-block mb-2">
                  {genero}
                </span>
                <p className="text-secondary-festi small mb-3">{art.pais}</p>
              </div>

              <button
                type="button"
                className="btn btn-sm btn-festi-ghost w-100"
                onClick={() => onSeleccionarArtista(art)}
              >
                Ver presentaciones →
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}