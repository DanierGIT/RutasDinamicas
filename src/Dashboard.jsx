import {useNavigate} from 'react-router-dom'
function Dashboard (){
    const navigate=useNavigate();
    const redirije=()=>{
        navigate('/servicios')
    }
    return(
        <div>
            <h1>Dashboard</h1>
            <button onClick={redirije}>Servicios</button>
        </div>
    )
}
export default Dashboard