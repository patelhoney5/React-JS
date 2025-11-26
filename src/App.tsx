import { Children } from "react";
import Alert from "./Components/Alert";
import Button from "./Components/Button";
// import Alert from "./Components/Alert";
// import ListGroup from "./Components/ListGroup";

function App(){

  return <div>
     <Alert>My Alert</Alert>
     <Button color="dark" onClick={()=>console.log('Clicked Hello')}>This is Button</Button></div>
    // Alert file
    // return <div>
    //   <Alert>
    //     Hello <span>world</span> 
    //     </Alert>
    // </div>


  //ListGroup file
  // let items = ["surat", "dubai", "landon", "olpad"];

  // const onSelectItem=(item:string)=>{
  //   console.log(item);
  // }
  // return <div><ListGroup items={items} heading={"cities"} onSelectItem={onSelectItem}/></div>
}

export default App;

