import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { TodoserviceService } from '../../service/todoservice.service';
import { Itodo } from '../../model/todoarr';
import { UuidService } from '../../service/uuid.service';
import { SnackabrService } from '../../service/snackabr.service';

@Component({
  selector: 'app-todo-form',
  templateUrl: './todo-form.component.html',
  styleUrls: ['./todo-form.component.scss']
})
export class TodoFormComponent implements OnInit {
   todoForm!:FormGroup
  constructor(
    private _todoservice:TodoserviceService,
    private _uuid:UuidService,
    private _snackbar:SnackabrService
  ) { }

  ngOnInit(): void {
    this.createForm()
  }

  createForm(){
    this.todoForm=new FormGroup({
      todoItem:new FormControl(null, [Validators.required])
    })
  }

  ontodoadd(){
   if(this.todoForm.valid){
    let todoObj:Itodo=this.todoForm.value;
     todoObj.todoId=this._uuid.generateUuid()
    console.log(todoObj)
     this._todoservice.createTodo(todoObj)

       this.todoForm.reset()
       this._snackbar.openSnackbar(`This todo with ${todoObj.todoId} added succesfully. `)
   }
  }

}
