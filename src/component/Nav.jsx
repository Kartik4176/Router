import { BrowserRouter,Routes,Route,Link } from "react-router-dom";

function Nav(){


    return<>
    
    <ul style={{ display: "flex", listStyle: "none", gap: "100px", padding: 0 , active:"#19e810"  }}>
        <li> <Link to = '/'> Home </Link></li>
        <li> <Link to = '/About'> About</Link></li>
        <li> <Link to = '/Prams/Kartik'> Kartik</Link></li>
        <li> <Link to = '/Prams/Ram'> Ram</Link></li>
    </ul>
    
    
    
    
    </>
}

export default Nav