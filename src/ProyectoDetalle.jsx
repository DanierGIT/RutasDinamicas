import {useNavigate} from 'react-router-dom'
import {useParams} from 'react-router-dom'
function ProyectoDetalle(){
    const {codigo}=useParams();
    const navigate=useNavigate();
    const redirije=()=>{
        navigate('/dashboard')
    }
    return(
        <div>
            <h1>Proyecto Detalle</h1>
            <p>{codigo}</p>
            <button onClick={redirije}>Producto</button>
        </div>
    )
}
export default ProyectoDetalle