import {Link} from "react-router-dom"

function Page404(){

    return <>
    <div>
<h1> Page 404 Error</h1>
<p> This page is not found.</p>
<h1> Sorry for your inconvince</h1>
<Link to='/'>Go to Home page.</Link>


    </div>
    
    
    
    
    </>
}

export default Page404