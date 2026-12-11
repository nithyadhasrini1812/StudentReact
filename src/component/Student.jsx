import { useState } from "react";
function Student(){
    const[count,setCount]=useState(0);
    return(
        <>
        <h1>This is data from student component</h1>
        <button  onClick={()=> setCount(count+1)}>Add</button>
        <p>{count}</p>
        <button  onClick={()=> setCount(count-1)}>Sub</button>
        </>
    )

}
export default Student