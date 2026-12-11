import "./Twowaybind.css"


function Sample(props){
    return(
        <>
        <div id="sam">
        <h1> Register no:{props.data.registerno}</h1>
        <h1>email:{props.data.email}</h1>
        </div>
        </>
    )
}
export default Sample