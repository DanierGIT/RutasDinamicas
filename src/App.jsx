import Dashboard from './Dashboard'
import Servicios from './Servicios'
import Portafolio from './Portafolio'
import Soporte from './Soporte'
import Navbar from './Navbar'
import ProyectoDetalle from './ProyectoDetalle'
import { BrowserRouter,Route,Routes} from 'react-router-dom'

function App() {
  

  return (
      <div>
        <BrowserRouter>
        <Navbar></Navbar>
          <Routes>
            <Route path="/dashboard/" element={<Dashboard></Dashboard>}></Route>
            <Route path='/' element={<Dashboard></Dashboard>}></Route>
            <Route path='/servicios' element={<Servicios></Servicios>}></Route>
            <Route path='/portafolio' element={<Portafolio></Portafolio>}></Route>
            <Route path='/soporte' element={<Soporte></Soporte>}></Route>
            <Route path='/proyecto/:codigo' element={<ProyectoDetalle></ProyectoDetalle>}></Route>
          </Routes>
        </BrowserRouter>
      </div>
  )
}

export default App
