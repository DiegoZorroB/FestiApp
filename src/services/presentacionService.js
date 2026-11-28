const API_URL = 'https://6b0208d24a8cad87bd8f79bc.mockapi.io/presentaciones';

/**
 * Función auxiliar para peticiones HTTP del recurso presentaciones.
 */
async function solicitud(url, opciones) {
  if (API_URL.includes('TU_ID_DE_MOCKAPI')) {
    throw new Error('CONFIGURACION_PENDIENTE');
  }
  const respuesta = await fetch(url, opciones);
  if (!respuesta.ok) throw new Error(`Error HTTP ${respuesta.status}`);
  if (respuesta.status === 204) return null;
  const texto = await respuesta.text();
  return texto ? JSON.parse(texto) : null;
}

// GET /presentaciones -> Consulta todas las presentaciones registradas
export const obtenerPresentaciones = () => solicitud(API_URL);

// POST /presentaciones -> Crea una nueva presentación vinculada a un artistaId
export const crearPresentacion = (presentacion) =>
  solicitud(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(presentacion),
  });

// DELETE /presentaciones/:id -> Elimina una presentación específica por su ID
export const eliminarPresentacion = (id) =>
  solicitud(`${API_URL}/${encodeURIComponent(id)}`, {
    method: 'DELETE',
  });

  export const actualizarPresentacion = (id, presentacion) =>
  solicitud(`${API_URL}/${encodeURIComponent(id)}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(presentacion),
  });