import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { StdserviceService } from '../../service/stdservice.service';
import { UuidService } from '../../service/uuid.service';
import { SnackabrService } from '../../service/snackabr.service';
import { Istudent } from '../../model/stdarr';

@Component({
  selector: 'app-stdform',
  templateUrl: './stdform.component.html',
  styleUrls: ['./stdform.component.scss']
})
export class StdformComponent implements OnInit {
   stdForm!:FormGroup
  constructor(
    private _stdservice:StdserviceService,
    private _uuid:UuidService,
    private sanckbar:SnackabrService
  ) { }

  ngOnInit(): void {
    this.createForm()
  }

  createForm(){
    this.stdForm=new FormGroup({
      id:new FormControl(null, [Validators.required]),
      name:new FormControl(null, [Validators.required]),
      age:new FormControl(null, [Validators.required]),
      grade:new FormControl(null, [Validators.required]),
      marks:new FormControl(null, [Validators.required]),
    })
  }

  onStdAdd(){
    if(this.stdForm.valid){
      let stdObj=this.stdForm.value;
      stdObj.id=this._uuid.generateUuid()
      console.log(stdObj);
      this.stdForm.reset()
      this._stdservice.createTodo(stdObj)
      this.sanckbar.openSnackbar(`This student with ${stdObj.id} added  succesfully.`)
    }
  }

}
