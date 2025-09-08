export const addItemtoServer = async(task,date)=>{
  
   const response = await fetch("http://localhost:3000/api/todo",{

        method:"POST",
        headers: {

            "Content-Type": "application/json",
        },
        body:JSON.stringify({task,date}),

       });
       const item = await response.json();
       console.log(item);
       return mapServeritemtoLocalitem(item); 
      

}

export const getItemfromServer = async()=>{

  const response = await fetch("http://localhost:3000/api/todo");
  const todoitems = await response.json();
  return todoitems.map(mapServeritemtoLocalitem);


}

export const deleteTodoItemfromServer = async(id)=>{
   console.log("I am redy to delte this is",id);
   const response = await fetch(`http://localhost:3000/api/todo/${id}`,{
    method: "DELETE",

   });
  
   return id;

}

const mapServeritemtoLocalitem = (serverItem)=>{
return {
  id : serverItem._id,
  name: serverItem.task,
  date: serverItem.date,
}

}