export default function MascotaCard({mascota, onEliminar, ocupado}) {
 return <article className="pet-card">
   <img src={mascota.imagen || '/mascotas/perro.jpg'} alt={mascota.nombre}/>
   <div className="pet-card-body"><span className="pet-species">{mascota.especie}</span>
   <h3>{mascota.nombre}</h3><p>{mascota.edad} {Number(mascota.edad)===1?'año':'años'} de edad</p>
   <button className="btn btn-outline-danger btn-sm" disabled={ocupado} onClick={()=>onEliminar(mascota.id)}>Eliminar mascota</button></div>
 </article>;
}
