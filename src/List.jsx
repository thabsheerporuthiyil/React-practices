//

function List(){
    // const fruits=["Apple","Banana","Orange","Pineapple"];
    // const listFruits=fruits.map(fruit=><li>{fruit}</li>);
    // return <ul>{listFruits}</ul>

    const users=[
        {id:1, name:"Thabsheer", age:22},
        {id:2, name:"Nisar", age:21},
        {id:3, name:"Safvan", age:23}
    ]

    const listUsers=users.map(user=><li key={user.id}>{user.name}</li>);
    return (<ol>{listUsers}</ol>)
}
export default List;