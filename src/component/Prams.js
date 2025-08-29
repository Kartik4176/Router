import { useParams } from "react-router-dom";

function Prams(){
    const params = useParams();
    const {name} =params;
    console.warn(name)
    
    return (

        <div>
            <h1>This is a {name}'s Page</h1>
        </div>
    )
}

export default Prams

