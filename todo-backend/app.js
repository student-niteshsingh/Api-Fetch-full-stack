// Core Module
const path = require('path');

// External Module
const express = require('express');
const cors = require('cors');

const db_PATH ='mongodb+srv://root:root@fastlearner.oapynu7.mongodb.net/todo?retryWrites=true&w=majority&appName=FastLearner';


//Local Module

const errorController = require('./controller/Errors');
 const {default:mongoose} = require('mongoose');
 const todoItemRouter = require('../todo-backend/routes/todoItemsRoute');

const app = express();
app.use(express.urlencoded());
app.use(express.json());
app.use(cors());
app.use("/api/todo",todoItemRouter);

app.use(errorController.pagenotFound);

const PORT = 3000;
mongoose.connect(db_PATH).then(()=>{
  console.log("connected to mongodb");
  app.listen(PORT, () => {
  console.log(`Server running on address http://localhost:${PORT}`);
});
})
.catch(error=>{

    console.log("error while connection to mongoodb", error);
});
