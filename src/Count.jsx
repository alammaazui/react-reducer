import React, { useReducer, useState } from 'react';

const Count = () => {

  function reducer (state,action) {
    console.log("state : " , state );
    console.log("action : " , action );
    
    switch (action.type){

      case "INCREMENT" : return state = state + 1 
      case "DECREMENT" : return state = state - 1
      case "ADD 5" : return(state = state + 5)
      case "SUB 5" : return(state = state - 5)

    }


  }
  // const [counter,setCounter ] = useState(0)

  const [count ,dispatch] = useReducer( reducer , 0)

  return (
    <div>

        <h1>{count}</h1>
        <button onClick={()=>{dispatch({type : "INCREMENT",payload:{}})}}>increment</button>
        <hr />
        <button onClick={()=>{dispatch({type:"DECREMENT",payload:{}})}}>decrement</button>
        <hr />
        <button onClick={()=>{dispatch({type:"ADD 5",payload:{}})}}>add 5</button>
        <hr />
    </div>
  );
}

export default Count;
