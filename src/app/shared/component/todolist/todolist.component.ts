import { Component, OnInit } from '@angular/core';
import { TodoserviceService } from '../../service/todoservice.service';
import { Itodo } from '../../model/todoarr';
import { UuidService } from '../../service/uuid.service';
import { SnackabrService } from '../../service/snackabr.service';

@Component({
  selector: 'app-todolist',
  templateUrl: './todolist.component.html',
  styleUrls: ['./todolist.component.scss']
})
export class TodolistComponent implements OnInit {
   postArr:Array<Itodo>=[]
  constructor(
    private _todoservice:TodoserviceService,
    private _uuid:UuidService,
    private _snackbar:SnackabrService
  ) { }

  ngOnInit(): void {
  this.postArr=this._todoservice.fetchTodo()
  
  }

  onRemove(id:string){
   console.log(id)
   let getConfirm=confirm('Are you sure you want to remove this todo')
   if(getConfirm){
    this._todoservice.removetodo(id)
    this._snackbar.openSnackbar("this todoItem is removed succesfully.")
   }
  }
}
