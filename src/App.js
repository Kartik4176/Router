import logo from './logo.svg';
import './App.css';

import {BrowserRouter,Routes,Route, Navigate} from 'react-router-dom'

import Home from './component/Home';
import About from './component/About';
import Page404 from './component/Page404';
import Prams from './component/Prams';
import Nav from './component/Nav';



function App() {
  return (
    <div className="App">
      
     <BrowserRouter>
     <Nav/>
       <Routes>
              
             <Route path ="/" element={<Home/>} />
             <Route path ="/about" element={<About/>} />
             <Route path ="/*" element = {<Page404/>} />
             {/* <Route path ="/*" element ={<Navigate to ="/" />} /> */}

             <Route path ="/Prams/:name" element ={<Prams/>}/>
       </Routes>
     
     </BrowserRouter>

     
    </div>
  );
}

export default App;
