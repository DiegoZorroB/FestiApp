import {useState} from 'react';
const imagenes = [{nombre:'Perro',ruta:'/mascotas/perro.jpg'},{nombre:'Gato',ruta:'/mascotas/gato.jpg'},{nombre:'Conejo',ruta:'/mascotas/conejo.jpg'},{nombre:'Raton',ruta:'/mascotas/raton.jpg'},{nombre:'Humano',ruta:'/mascotas/humano.jpg'}];
export default function MascotaForm({onCrear,ocupado}) {
 const [nombre,setNombre]=useState('');
 const [especie,setEspecie]=useState('Perro');
 const [edad,setEdad]=useState('1');
 async function enviar(e) {
  e.preventDefault();
  if(!nombre.trim() || !Number.isInteger(Number(edad)) || Number(edad)<0 || Number(edad)>30) return;
  const exito=await onCrear({nombre:nombre.trim(),especie,edad:Number(edad),imagen:imagenes.find(x=>x.nombre===especie).ruta});
  if(exito){setNombre('');setEdad('1');}
 }
 return <form onSubmit={enviar} className="form-panel">
  <h2>Registrar mascota</h2><p className="muted">Agrega un nuevo integrante al catálogo.</p>
  <label className="form-label">Nombre</label><input className="form-control mb-3" value={nombre} onChange={e=>setNombre(e.target.value)} maxLength="40" required placeholder="Ej. Rocky"/>
  <label className="form-label">Especie</label><select className="form-select mb-3" value={especie} onChange={e=>setEspecie(e.target.value)}>{imagenes.map(x=><option key={x.nombre}>{x.nombre}</option>)}</select>
  <label className="form-label">Edad (años)</label><input type="number" min="0" max="30" step="1" className="form-control mb-4" value={edad} onChange={e=>setEdad(e.target.value)} required/>
  <button className="btn btn-pet w-100" disabled={ocupado}>{ocupado?'Guardando...':'Agregar mascota'}</button>
 </form>;
}
