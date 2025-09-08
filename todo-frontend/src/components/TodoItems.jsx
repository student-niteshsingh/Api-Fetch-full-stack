import TodoItem from "./Todoitem";

const TodoItems = ({ todoItems, handleItemDelete }) => {
  return (
    <div className="container ">
      <div className="items">
        {todoItems.map((item) => (
          <TodoItem
            key={item.name}
            id={item.id}
            todoName={item.name}
            todoDate={item.date}
            handleItemDelete={handleItemDelete}
          ></TodoItem>
        ))}
      </div>
    </div>
  );
};
export default TodoItems;
