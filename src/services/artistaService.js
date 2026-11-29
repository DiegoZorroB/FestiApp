const API_URL = 'https://6b0208d24a8cad87bd8f79bc.mockapi.io/artistas';

/**
 * Función auxiliar reutilizable (idéntica a la plantilla de la profesora)
 * para centralizar el manejo de fetch, cabeceras y errores HTTP.
 */
async function solicitud(url, opciones) {
  if (API_URL.includes('TU_ID_DE_MOCKAPI')) {
    throw new Error('CONFIGURACION_PENDIENTE');
  }
  const respuesta = await fetch(url, opciones);
  // Si el servidor responde con error (400, 404, 500, etc.), lanzamos excepción
  if (!respuesta.ok) throw new Error(`Error HTTP ${respuesta.status}`);
  // Si la respuesta es 204 (Sin contenido), retornamos null
  if (respuesta.status === 204) return null;
  // Convertimos el texto de la respuesta a JSON solo si no está vacío
  const texto = await respuesta.text();
  return texto ? JSON.parse(texto) : null;
}

// GET /artistas -> Obtiene todo el listado de artistas
export const obtenerArtistas = () => solicitud(API_URL);

// POST /artistas -> Registra un nuevo artista enviando sus datos en JSON
export const crearArtista = (artista) => {
  const payload = {
    ...artista,
    genero_musical:
      artista.genero_musical || artista.genero || artista.generoMusical || '',
  };

  return solicitud(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
};