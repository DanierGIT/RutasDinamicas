import {useNavigate} from 'react-router-dom'
function Servicios (){
    const navigate=useNavigate();
    const redirije=()=>{
        navigate('/dashboard')
    }
    return(
        <div>
            <h1>Servicios</h1>
            <button onClick={redirije}>Dashboard</button>
        </div>
    )
}

export default Servicios