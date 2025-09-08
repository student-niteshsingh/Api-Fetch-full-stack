import { MdDelete } from "react-icons/md";

function TodoItem({ id, todoName, todoDate, handleItemDelete }) {
  return (
    <div className="row itm-row">
      <div className="col-6">{todoName}</div>
      <div className="col-4">{todoDate}</div>
      <div className="col-2">
        <button
          type="button"
          className="btn btn-danger item-btn"
          onClick={() => {
            handleItemDelete(id);
          }}
        >
          <MdDelete />
        </button>
      </div>
    </div>
  );
}
export default TodoItem;
