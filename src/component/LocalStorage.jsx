import { useState } from "react"

function LocalStorage(){
const[Value1,setValue1]=useState();
const[Value2,setValue2]=useState();

const handlechange =(e)=>{
    setValue1(e.target.Value);
}
const save=()=>{
    if(Value1){
        localStorage.setItem("KeyofDemo",Value1);
    }
}
const view=()=>{
    let a=localStorage.getItem("keyofDemo");
    if(a){
        setValue2(a);
    }
}
    return(
        <>
<p>This is from the LocalStorage</p>
<input type="text" placeholder="Enter the value"onChange={handlechange}/>
<button onClick={save}>Save at local</button>
<h2>Value from local storage</h2>
<button onClick={view}>View from localstorage</button>
<p>{Value2}</p>





        </>
    )
}
export default LocalStorage;