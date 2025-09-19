import { Component, OnInit } from '@angular/core';
import { StdserviceService } from '../../service/stdservice.service';
import { Istudent } from '../../model/stdarr';
import { SnackabrService } from '../../service/snackabr.service';

@Component({
  selector: 'app-stdtabel',
  templateUrl: './stdtabel.component.html',
  styleUrls: ['./stdtabel.component.scss']
})
export class StdtabelComponent implements OnInit {
  stdObj:Array<Istudent>=[]
  constructor(
    private _stdService:StdserviceService,
    private _snackabr:SnackabrService
  ) { }

  ngOnInit(): void {
    this.createTodo()
  }

  createTodo(){
     this.stdObj=this._stdService.fetchStd()
    
    console.log(this.stdObj)
  }

  onRemove(Id:string){
    console.log(Id)
    let getConfirm=confirm("are you sure you want to remove this student")

    if(getConfirm){
      this._stdService.removeTod(Id)

      this._snackabr.openSnackbar("This student is removed successfully.")
    }

  }

}
