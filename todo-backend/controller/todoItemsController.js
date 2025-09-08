const TodoItem = require('../model/todoItems');

exports.createTodoItem = async(req, res, next)=>{
   const{task, date} = req.body;
   const todoItem = new TodoItem({task, date});
    await todoItem.save();
    res.status(201).json(todoItem);

}


exports.getTodoItems = async(req, res, next)=>{

  const allTodoItem = await TodoItem.find();
   
    res.json(allTodoItem);
}


exports.getDeleteTodoItem = async(req,res,next)=>{
    const itemId = req.params.id;
    await TodoItem.findByIdAndDelete(itemId);
    res.status(204).json({_id:itemId});

}