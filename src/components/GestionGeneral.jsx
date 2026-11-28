
import { useState } from 'react';

export default function GestionGeneral({
  artistas,
  onCrearArtista,
  onCrearPresentacion,
  ocupado,
}){
  // Estados del formulario de artistas
  const [nombre, setNombre] = useState('');
  const [genero, setGenero] = useState('');
  const [pais, setPais] = useState('');

  // Estados del formulario de presentaciones
  const [artistaSeleccionado, setArtistaSeleccionado] = useState('');
  const [escenario, setEscenario] = useState('');
  const [fecha, setFecha] = useState('');
  const fechaMinima = new Date();

  fechaMinima.setMinutes(
    fechaMinima.getMinutes() - fechaMinima.getTimezoneOffset()
  );
  const fechaMinimaFormato = fechaMinima.toISOString().slice(0, 16);

  // Registrar artista
  async function manejarRegistroArtista(e) {
    e.preventDefault();

    const nombreLimpio = nombre.trim();
    const generoLimpio = genero.trim();
    const paisLimpio = pais.trim();

    if (!nombreLimpio || !generoLimpio || !paisLimpio) {
      alert('Por favor, completa todos los campos correctamente.');
      return;
    }

    const artista = {
      nombre: nombreLimpio,
      genero: generoLimpio,
      pais: paisLimpio,
    };

    const resultado = await onCrearArtista(artista);

    if (resultado) {
      setNombre('');
      setGenero('');
      setPais('');
    }
  }

  // Programar presentación
  async function manejarRegistroPresentacion(e) {
    e.preventDefault();

    const escenarioLimpio = escenario.trim();
    const fechaSeleccionada = new Date(fecha).getTime();

    if (!artistaSeleccionado || !escenarioLimpio || !fecha) {
      alert('Por favor, completa todos los campos de la presentación.');
      return;
    }

    if (fechaSeleccionada <= Date.now()) {
      alert('La presentación debe programarse para una fecha futura.');
      return;
    }

    const presentacion = {
      id_artista: artistaSeleccionado,
      escenario: escenarioLimpio,
      fecha: fechaSeleccionada,
    };

    const resultado = await onCrearPresentacion(presentacion);

    if (resultado) {
      setArtistaSeleccionado('');
      setEscenario('');
      setFecha('');
    }
  }

  return (
    <div className="row g-4">

      {/* FORMULARIO REGISTRAR ARTISTA */}
      <div className="col-lg-6">
        <div className="card festi-card p-4">
          <h3 className="h5 fw-bold text-white mb-3">
            Registrar Artista
          </h3>

          <form onSubmit={manejarRegistroArtista}>
            <div className="mb-3">
              <label className="form-label text-white">
                Nombre del artista
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Nombre del artista"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label text-white">
                Género musical
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Ej. Rock, Pop, Salsa"
                value={genero}
                onChange={(e) => setGenero(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label className="form-label text-white">
                País
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="País de origen"
                value={pais}
                onChange={(e) => setPais(e.target.value)}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-success w-100"
              disabled={ocupado}
            >
              {ocupado ? 'Registrando...' : 'Registrar artista'}
            </button>
          </form>
        </div>
      </div>

      {/* FORMULARIO PROGRAMAR PRESENTACIÓN */}
      <div className="col-lg-6">
        <div className="card festi-card p-4">
          <h3 className="h5 fw-bold text-white mb-3">
            Programar Presentación
          </h3>

          <form onSubmit={manejarRegistroPresentacion}>
            {/* Seleccionar artista */}
            <div className="mb-3">
              <label className="form-label text-white">
                Artista
              </label>

              <select
                className="form-select"
                value={artistaSeleccionado}
                onChange={(e) => setArtistaSeleccionado(e.target.value)}
                required
              >
                <option value="">Selecciona un artista</option>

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

            {/* Escenario */}
            <div className="mb-3">
              <label className="form-label text-white">
                Escenario
              </label>

              <input
                type="text"
                className="form-control"
                placeholder="Nombre del escenario"
                value={escenario}
                onChange={(e) => setEscenario(e.target.value)}
                required
              />
            </div>

            {/* Fecha y hora */}
            <div className="mb-3">
              <label className="form-label text-white">
                Fecha y hora de presentación
              </label>

              <input
                type="datetime-local"
                min={fechaMinimaFormato}
                className="form-control"
                value={fecha}
                onChange={(e) => setFecha(e.target.value)}
                required
              />
            </div>

            {/* Botón programar */}
            <button
              type="submit"
              className="btn btn-success w-100"
              disabled={ocupado || artistas.length === 0}
            >
              {ocupado ? 'Programando...' : 'Programar presentación'}
            </button>

            {artistas.length === 0 && (
              <p className="text-secondary-festi small mt-2 mb-0">
                Primero debes registrar un artista.
              </p>
            )}
          </form>
        </div>
      </div>

    </div>
  );
}
