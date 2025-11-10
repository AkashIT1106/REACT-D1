// import React from "react";
// import { useState } from "react";
// function App() {
//   const [count, setCount] = useState(false);
//   return (
//     <div>
//       <h1>Hello World</h1>
//       <button onClick={()=> setCount(!count)}>{count?"Hide":"Show"}</button>

//       <div>
//         {count ? (<button>This is a toggleable paragraph.</button>):(<button>Paragraph is hidden.</button>)}
//         {/* {!count && <button>Paragraph is hidden.</button>} */}
//       </div>
//     </div>
//   )
// }
// export default App;

import React from 'react'
import { useState } from 'react';

function App() {
    const [count, setCount] = useState(0);
    function i (){
        setCount((c) => c + 1);
    }
    function d (){
      if(count>0)
        setCount((c) => c - 1);
    }
    const [sub, unsub]= useState(false);
    function increment(){
       unsub(!sub)
    }
   return (
    <div>
        <h1>Count: {count}</h1>
        <button onClick= {()=>{i()}}>Add</button>
        <button onClick= {()=>{d()}}>Sub</button>
        <br /><br />
    <button onClick={increment}>{sub?"unsubscribe":"subscribe"}</button>
    </div>
  )
}

export default App

