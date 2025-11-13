import {BrowserRouter,Routes,Route,Link} from 'react-router-dom'
import Home from './pages/Home'
import Destination from './pages/Destination'
import Destinationdetails from './pages/Destinationdetails'
import Gallery from './pages/Gallery'
import Contact from './pages/Contact'
import './App.css'

function App() {
 

  return (
    <>
      <BrowserRouter>
    <nav>
      <ul>
      <li><Link to="/" >Home</Link></li>
      <li><Link to="/destination" >Destination</Link></li>
      <li><Link to="/destinationdetails" >DestinationDetails</Link></li>
      <li><Link to="/gallery" >Gallery</Link></li>
      <li><Link to="/contact" >Contact</Link></li>
      <li>Information</li>
      </ul>
    </nav>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/home" element={<Home/>}/>
      <Route path="/destination" element={<Destination/>}/>
      <Route path="/destinationdetails" element={<Destinationdetails/>}/>
      <Route path="/gallery" element={<Gallery/>}/>
      <Route path="/contact" element={<Contact/>}/>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App
