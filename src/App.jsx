import {useEffect,useState} from 'react';
import MascotaLista from './components/MascotaLista.jsx';
import MascotaForm from './components/MascotaForm.jsx';
import {obtenerMascotas,crearMascota,eliminarMascota} from './services/mascotaService.js';
export default function App(){
 const [mascotas,setMascotas]=useState([]);
 const [cargando,setCargando]=useState(true);
 const [ocupado,setOcupado]=useState(false);
 const [mensaje,setMensaje]=useState('');
 const [error,setError]=useState('');
 async function cargar(){
  setCargando(true);setError('');
  try {const datos=await obtenerMascotas();setMascotas(Array.isArray(datos)?datos:[]);}
  catch(e){setError(e.message === 'CONFIGURACION_PENDIENTE' ? 'Configura la URL de MockAPI para consultar las mascotas.' : 'No fue posible consultar las mascotas. Revisa la conexión con la API.');}
  finally{setCargando(false);}
 }
 useEffect(()=>{cargar()},[]);
 async function agregar(datos){
  setOcupado(true);setError('');setMensaje('');
  try{await crearMascota(datos);await cargar();setMensaje('Mascota registrada correctamente.');return true;}
  catch(e){setError('No fue posible registrar la mascota.');return false;}
  finally{setOcupado(false);}
 }
 async function borrar(id){
  if(!window.confirm('¿Eliminar esta mascota?'))return;
  setOcupado(true);setError('');setMensaje('');
  try{await eliminarMascota(id);await cargar();setMensaje('Mascota eliminada correctamente.');}
  catch(e){setError('No fue posible eliminar la mascota.');}
  finally{setOcupado(false);}
 }
 return <><header className="topbar"><div className="container d-flex justify-content-between align-items-center"><strong>🐾 PetAmigos</strong><span>Catálogo de mascotas</span></div></header>
 <section className="hero"><div className="container"><span className="eyebrow">NUESTROS AMIGOS</span><h1>Pequeñas huellas,<br/>grandes historias.</h1><p>Consulta y administra las mascotas desde un solo lugar.</p></div></section>
 <main className="container content"><div className="row g-4"><div className="col-lg-8"><div className="section-heading"><div><span className="eyebrow">EXPLORA</span><h2>Mascotas registradas</h2></div><button className="btn btn-outline-secondary btn-sm" onClick={cargar}>Actualizar</button></div>
 {error&&<div className="alert alert-danger">{error}</div>}{mensaje&&<div className="alert alert-success">{mensaje}</div>}
 {cargando?<p className="muted">Consultando mascotas...</p>:<MascotaLista mascotas={mascotas} onEliminar={borrar} ocupado={ocupado}/>}</div>
 <div className="col-lg-4"><MascotaForm onCrear={agregar} ocupado={ocupado}/></div></div></main>
 <footer>PetAmigos · Catálogo de mascotas</footer></>;
}
