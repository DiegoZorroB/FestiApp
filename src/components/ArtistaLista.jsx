import { useState } from 'react';
import '../style/Artistas.css';

// Obtiene el género real priorizando el campo enviado por el formulario ('genero')
// sobre el campo autogenerado de MockAPI ('genero_musical 6', etc.)
function obtenerGeneroReal(artista) {
  const generoForm = artista.genero || artista.generoMusical;
  if (generoForm && String(generoForm).trim() !== '') {
    return String(generoForm).trim();
  }

  const generoApi = artista.genero_musical;
  if (generoApi && !/^genero_musical\s*\d+$/i.test(String(generoApi).trim())) {
    return String(generoApi).trim();
  }

  return 'Sin género';
}

function obtenerClaseGenero(genero = '') {
  const limpio = genero
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .trim();

  if (limpio.includes('rock')) return 'rock';
  if (limpio.includes('pop')) return 'pop';
  if (limpio.includes('electronica')) return 'electronica';
  if (limpio.includes('urbano')) return 'urbano';
  if (limpio.includes('indie')) return 'indie';
  return '';
}

export default function ArtistaLista({
  artistas = [],
  presentaciones = [],
  favoritos = [],
  onToggleFavorito,
  onSeleccionarArtista,
}) {
  const [busqueda, setBusqueda] = useState('');

  // Filtra en tiempo real por nombre, género real o país
  const artistasFiltrados = artistas.filter((artista) => {
    const termino = busqueda.toLowerCase().trim();
    if (!termino) return true;

    const nombre = (artista.nombre || '').toLowerCase();
    const genero = obtenerGeneroReal(artista).toLowerCase();
    const pais = (artista.pais || '').toLowerCase();

    return (
      nombre.includes(termino) ||
      genero.includes(termino) ||
      pais.includes(termino)
    );
  });

  const contarPresentaciones = (idArtista) => {
    return presentaciones.filter((p) => {
      const idPresArtista = p.id_artista ?? p.artistaId;
      return String(idPresArtista) === String(idArtista);
    }).length;
  };

  return (
    <section className="mt-2">
      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3 mb-4">
        <h2 className="h5 text-white fw-bold mb-0">
          Artistas Participantes{' '}
          <span className="text-secondary fw-normal">
            ({artistasFiltrados.length})
          </span>
        </h2>

        <div className="festi-buscador-wrapper">
          <svg
            className="festi-buscador-icono"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            className="festi-buscador-input"
            placeholder="Buscar artista por nombre, género o país..."
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            aria-label="Buscar artista por nombre, género o país"
          />
        </div>
      </div>

      {artistasFiltrados.length === 0 ? (
        <div className="festi-estado-vacio">
          <p className="mb-1 text-white fw-semibold">
            No se encontraron artistas
          </p>
          <p className="small mb-0">
            Intenta con otro nombre, género musical o país.
          </p>
        </div>
      ) : (
        <div className="row g-4">
          {artistasFiltrados.map((artista) => {
            const idArtista = artista.id_artista ?? artista.id;
            const esFavorito = favoritos.includes(String(idArtista));
            const totalShows = contarPresentaciones(idArtista);
            const inicial = (artista.nombre || '?').charAt(0).toUpperCase();
            const generoMostrar = obtenerGeneroReal(artista);
            const claseGenero = obtenerClaseGenero(generoMostrar);

            return (
              <div key={idArtista} className="col-12 col-md-6 col-lg-4">
                <article
                  className={`festi-artista-card ${
                    esFavorito ? 'es-favorito' : ''
                  }`}
                >
                  <div>
                    <div className="d-flex align-items-center justify-content-between gap-2 mb-3">
                      <div className="d-flex align-items-center gap-3">
                        <div className="festi-avatar">{inicial}</div>
                        <h3 className="festi-artista-nombre">
                          {artista.nombre}
                        </h3>
                      </div>

                      <button
                        type="button"
                        className={`festi-btn-favorito ${
                          esFavorito ? 'activo' : ''
                        }`}
                        onClick={() => onToggleFavorito(idArtista)}
                        title={
                          esFavorito
                            ? 'Quitar de favoritos'
                            : 'Agregar a favoritos'
                        }
                        aria-label={
                          esFavorito
                            ? `Quitar a ${artista.nombre} de favoritos`
                            : `Agregar a ${artista.nombre} a favoritos`
                        }
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill={esFavorito ? 'currentColor' : 'none'}
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                        </svg>
                      </button>
                    </div>

                    <div>
                      <span className={`festi-badge-genero ${claseGenero}`}>
                        {generoMostrar}
                      </span>
                    </div>

                    <div className="festi-pais-texto">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                        <circle cx="12" cy="10" r="3" />
                      </svg>
                      <span>{artista.pais || 'País no especificado'}</span>
                    </div>
                  </div>

                  <button
                    type="button"
                    className="festi-link-presentaciones"
                    onClick={() => onSeleccionarArtista(artista)}
                  >
                    Ver presentaciones ({totalShows}) →
                  </button>
                </article>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}