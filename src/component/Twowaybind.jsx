import { useEffect,useState} from "react";
import Sample from "./Sample";
import "./Twowaybind.css";

function Twowaybind(){

const[name,setName]=useState({
    registerno:"",
    email:""
});
const handlechange=(e) =>{
     const {name,value}= e.target;
     setName((prev)=> ({...prev,[name]:value}));
}

// useEffect(() =>{
//     console.log("updated name is:",name)
// },[name])
    return(
        <div  id="two">

        <p>This is from Twowaybind</p>
        <label  for="html">Registerno:</label>
        <input type="text"  for="html"name="registerno" value={name.registerno} onChange={handlechange} />
        <br></br>
        <label for="mail">Email   </label>
        <input type="text"  for="mail"name="email" value={name.email} onChange={handlechange}/>
        
        <Sample data={name}/>
        
        </div>
    )
}
export default  Twowaybind