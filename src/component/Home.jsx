import {Link} from "react-router-dom"

function Home(){



    return <>
<div> 

<h2> Home page.</h2>
<p> This ia a home page guys.</p>
<p> Have you guys enjoying it . </p>
<Link to= '/about'> Click here to go to a about page.</Link>
</div>



</>
}

export default Home