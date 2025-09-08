import { useState, useRef } from "react";
import { MdAdd } from "react-icons/md";
function Addcompo({ onNewItem }) {
  let todoNameref = useRef();
  let todoDateref = useRef();

  const addButtonClicked = (event) => {
    event.preventDefault();
    const todoName = todoNameref.current.value;
    const todoDate = todoDateref.current.value;
    todoNameref.current.value = "";
    todoDateref.current.value = "";
    onNewItem(todoName, todoDate);
  };

  return (
    <div className="container">
      <form onSubmit={addButtonClicked}>
        <div className="row">
          <div className="col-6">
            <input
              type="text"
              placeholder="Enter Todo here"
              ref={todoNameref}
            />
          </div>
          <div className="col-4">
            <input type="date" ref={todoDateref} />
          </div>
          <div className="col-2">
            <button
              type="submit"
              className="btn btn-success item-btn"
              // onClick={addButtonClicked}
            >
              <MdAdd />
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default Addcompo;
