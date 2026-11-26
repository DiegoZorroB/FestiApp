import MascotaCard from './MascotaCard.jsx';
export default function MascotaLista({mascotas,onEliminar,ocupado}) {
 if(!mascotas.length) return <div className="empty-state">Todavía no hay mascotas registradas.</div>;
 return <div className="pet-grid">{mascotas.map(m=><MascotaCard key={m.id} mascota={m} onEliminar={onEliminar} ocupado={ocupado}/>)}</div>;
}
