//Conditional Rendering

function UserGreet(props){
    if(props.isLoggedIn){
        return <h2>Welcome {props.username}</h2>
    }
    return <h2>Please Login to continue</h2>
}
export default UserGreet;