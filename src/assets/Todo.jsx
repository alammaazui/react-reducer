import { useReducer, useState } from "react";

export default function Todo() {
    
  function reducer(state, action) {
    switch (action.type) {
      case "ADDTODO":
        return [...state, action.payload];
      case "REMOVETODO":
        return state.filter((todo) => todo.id != action.payload.id);
      case "CHANGESTATUS":
        return state.map((todo) => {
          if (todo.id == action.payload.id) {
            return { ...todo, status: true };
          } else {
            return todo;
          }
        });
      case "CLEARALL":
        return [];
    }
  }

  //   let obj = {a:"a", b :"b",c :"c" ,c : "d"}

  const [todos, dispatch] = useReducer(reducer, []);

  const [title, setTitle] = useState("");

  //   console.log("current state of todos : ", todos);

  function createTodo(e) {
    e.preventDefault();

    // {id : unique , taskName : , status :false}

    let todo = { id: Date.now(), taskName: title, status: false };

    dispatch({ type: "ADDTODO", payload: todo });
  }
  return (
    <>
      <div className="container">
        <div className="row justify-content-center ">
          <div className="col-md-10">
            <h1 className="text-center">Todo React</h1>
            <div className="card p-5">
              <button
                className="btn btn-danger w-100 my-2"
                onClick={() => {
                  dispatch({ type: "CLEARALL" });
                }}
              >
                Clear Todo
              </button>
              <form
                onSubmit={(e) => {
                  createTodo(e);
                }}
              >
                <input
                  className="my-2 form-control"
                  type="'text"
                  placeholder="Enter Task"
                  onChange={(e) => {
                    setTitle(e.target.value);
                  }}
                />
                <input
                  type="submit"
                  value="Create Task"
                  className="btn btn-success w-100"
                />
              </form>
            </div>
            <div className="card my-2">
              <h1 className="text-center">Task List</h1>
              <ul className="list-group">
                {todos.map((todo) =>
                  todo.status ? (
                    <li className="list-group-item bg-success text-decoration-linethrough" key={todo.id}>
                      {todo.taskName}
                      <button
                        className="btn btn-danger float-end mx-2"
                        onClick={() => {
                          dispatch({
                            type: "REMOVETODO",
                            payload: { id: todo.id },
                          });
                        }}
                      >
                        Remove Task
                      </button>
                     
                    </li>
                  ) : (
                    <li className="list-group-item" key={todo.id}>
                      {todo.taskName}
                      <button
                        className="btn btn-danger float-end mx-2"
                        onClick={() => {
                          dispatch({
                            type: "REMOVETODO",
                            payload: { id: todo.id },
                          });
                        }}
                      >
                        Remove Task
                      </button>
                      <button
                        className="btn btn-primary float-end "
                        onClick={() => {
                          dispatch({
                            type: "CHANGESTATUS",
                            payload: { id: todo.id },
                          });
                        }}
                      >
                        Mark Completed
                      </button>
                    </li>
                  ),
                )}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

{
  /* {todos.map(function(todo){

                    return (
                        <li>
                            {todo.taskName}
                            <button onClick={()=>{dispatch({type:"REMOVETODO" ,payload:{id:todo.id}})}}>Remove Task</button>
                            <button>Mark Completed</button>
                        </li>

                    )

                } )} */
}
