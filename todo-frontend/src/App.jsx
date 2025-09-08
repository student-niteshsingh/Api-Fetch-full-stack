import Addcompo from "./components/Addcompo";
import AppName from "./components/AppName";
import TodoItems from "./components/TodoItems";
import Message from "./components/Message";
import "./App.css";
import { useState } from "react";

import {
  addItemtoServer,
  getItemfromServer,
  deleteTodoItemfromServer,
} from "./services/itemService";
import { useEffect } from "react";

function App() {
  let [todoItems, setTodoItems] = useState([]);

  useEffect(() => {
    getItemfromServer().then((InitialItems) => {
      setTodoItems(InitialItems);
    });
  }, []);

  const handleNewItems = async (itemName, itemDate) => {
    const serverItem = await addItemtoServer(itemName, itemDate);
    let newTodoItem = [...todoItems, serverItem];

    setTodoItems(newTodoItem);
  };

  const handleDeleteItems = async (id) => {
    const deletId = await deleteTodoItemfromServer(id);
    const newItem = todoItems.filter((item) => item.id !== deletId);
    setTodoItems(newItem);
  };

  return (
    <center>
      <AppName></AppName>
      <Addcompo onNewItem={handleNewItems}></Addcompo>
      <Message todolen={todoItems}></Message>
      <TodoItems
        todoItems={todoItems}
        handleItemDelete={handleDeleteItems}
      ></TodoItems>
    </center>
  );
}

export default App;
