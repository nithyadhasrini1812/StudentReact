function Conditionalcom(props){
    return(
        <>
        <p>this is from conditional rendering</p>
        {
            props.isLoggedIn ?
             (<div>Welcome back!!!</div>)
             :
             (<div>Please login!!!</div>)
        }
        </>
    )
}
export default Conditionalcom