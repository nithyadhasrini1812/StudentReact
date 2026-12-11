import axios from "axios"
import { useEffect,useState } from "react";


function Apiinteg(){
    const[user,setUser]=useState([]);
    const[loader,setLoader]=useState(true);
    useEffect(()=>{
        axios.get("https://jsonplaceholder.typicode.com/users")
        .then(response=>{
            Console.log(response);
            setUser(response.data);
            setLoader(false);
        })
        .catch(error=>{
            console.log("Error occured",error);
            setLoader(false);
        })
},[])
        return(
            <>
            <h1>This is the content from Api componenet</h1>
            <div>
                {
                    user.map(user=>(
                        <li>
                            <p>{user.name} - {user.email} - {user.phone}</p>
                        </li>
                    ))
                }
            </div>
            </>
        )
}
export default Apiinteg;