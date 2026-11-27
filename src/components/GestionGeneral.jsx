/**
 * Componente temporal GestionGeneral
 * Representa la pestaña donde irán los formularios de registro de artistas
 * y programación de presentaciones (responsabilidad de tus compañeros).
 */
export default function GestionGeneral({ onCrearArtista, onCrearPresentacion, ocupado }) {
  return (
    <div className="row g-4">
      <div className="col-lg-6">
        <div className="card festi-card p-4">
          <h3 className="h5 fw-bold text-white mb-2">Registrar Artista</h3>
          <p className="text-secondary-festi small mb-0">
            Componente temporal (ArtistaForm). Aquí tu compañero conectará el formulario POST /artistas.
          </p>
        </div>
      </div>

      <div className="col-lg-6">
        <div className="card festi-card p-4">
          <h3 className="h5 fw-bold text-white mb-2">Programar Presentación</h3>
          <p className="text-secondary-festi small mb-0">
            Componente temporal (PresentacionForm). Aquí tu compañero conectará el formulario POST /presentaciones.
          </p>
        </div>
      </div>
    </div>
  );
}