function Message(){
    // JSX:JavaScript XML
    // if condition ma name match thay toh first condition return kareshe ne name ni hoy toh second condition
    const name="Honey"
    if(name)
         return <h1>Hello {name}</h1>
         return <h1>Hello World</h1>;
}

export default Message;