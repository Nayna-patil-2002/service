import { Injectable } from '@angular/core';
import { Itodo } from '../model/todoarr';

@Injectable({
  providedIn: 'root'
})
export class TodoserviceService {

    todoArr:Array<Itodo>=[
     {
      todoItem:"js",
      todoId:"123"
     },
      {
      todoItem:"html",
       todoId:"124"
     },
      {
      todoItem:"css",
       todoId:"125"
     },
      {
      todoItem:"flex",
       todoId:"126"
     },
    ]
     
    
    

  constructor() { }

   fetchTodo(){
     return this.todoArr
   }

   createTodo(todo:Itodo){
    this.todoArr.push(todo)
   }

   removetodo(Id:string){
     let getIndex=this.todoArr.findIndex(todo=>todo.todoId===Id)
     console.log(getIndex)
     this.todoArr.splice(getIndex, 1)
   }


}
