// URL del recurso mascotas creado en MockAPI.
const API_URL = 'https://6b0208d24a8cad87bd8f79bc.mockapi.io/mascotas';
async function solicitud(url, opciones) {
  if (API_URL.includes('PEGAR_URL_DE_MOCKAPI_AQUI')) throw new Error('CONFIGURACION_PENDIENTE');
  const respuesta = await fetch(url, opciones);
  if (!respuesta.ok) throw new Error(`Error HTTP ${respuesta.status}`);
  if (respuesta.status === 204) return null;
  const texto = await respuesta.text();
  return texto ? JSON.parse(texto) : null;
}
export const obtenerMascotas = () => solicitud(API_URL);
export const crearMascota = (mascota) => solicitud(API_URL, {
  method: 'POST', headers: {'Content-Type':'application/json'}, body:JSON.stringify(mascota)
});
export const eliminarMascota = (id) => solicitud(`${API_URL}/${encodeURIComponent(id)}`, {method:'DELETE'});
