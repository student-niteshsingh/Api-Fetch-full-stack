const express = require('express');

const todoitemsRouter = express.Router();

const todoItemsController = require('../controller/todoItemsController');

todoitemsRouter.get("/",todoItemsController.getTodoItems);
todoitemsRouter.delete("/:id",todoItemsController.getDeleteTodoItem);
todoitemsRouter.post("/",todoItemsController.createTodoItem);


module.exports = todoitemsRouter