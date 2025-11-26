// function ListGroup() {
//   const items = ["surat", "dubai", "landon", "olpad"];
//   return (
//     <>
//       <h2>List Group</h2>
//       <ul className="list-group">
//         {items.map((item) => (
//           <li key={item}>{(item)}</li>
//         ))}
//       </ul>
//     </>
//   );
// }

import { useState } from "react";

// export default ListGroup;

// function ListGroup() {
//   let items = ["surat", "dubai", "landon", "olpad"];
//   const [setselecteditems,selecteditems] = useState(-1);
//   //   items=[];
//   return (
//     <>
//       <h2>List Group</h2>
//       {/* if condition */}
//       {items.length === 0 && <p>Items not Found</p>}
//       <ul className="list-group">
//         {items.map((item,index) => (
//           <li
//             className={setselecteditems === index ? 'list-group-item active' : 'list-group-item'}
//             key={item}
//             onClick={()=>selecteditems(index)}
//           >
//             {item}
//           </li>
//         ))}
//       </ul>
//     </>
//   );
// }

// export default ListGroup;



// passing data via props
interface Props{
    items:string[];
    heading:string;
    onSelectItem:(item:string)=>void;
}
function ListGroup({items,heading,onSelectItem}:Props) {
  const [setselecteditems,selecteditems] = useState(-1);
  //   items=[];
  return (
    <>
      <h2>{heading}</h2>
      {/* if condition */}
      {items.length === 0 && <p>Items not Found</p>}
      <ul className="list-group">
        {items.map((item,index) => (
          <li
            className={setselecteditems === index ? 'list-group-item active' : 'list-group-item'}
            key={item}
            onClick={()=>{
                selecteditems(index)
                onSelectItem(item)
            }
        }
          >
            {item}
          </li>
        ))}
      </ul>
    </>
  );
}



export default ListGroup;

