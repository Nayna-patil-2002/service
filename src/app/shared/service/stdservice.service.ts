import { Injectable } from '@angular/core';
import { Istudent } from '../model/stdarr';

@Injectable({
  providedIn: 'root'
})
export class StdserviceService {
    students:Array<Istudent> = [
  { id: "1", name: "Aarav Sharma", age: 15, grade: "10th", marks: 88 },
  { id: "2", name: "Riya Patel", age: 14, grade: "9th", marks: 92 },
  { id: "3", name: "Kabir Singh", age: 16, grade: "11th", marks: 76 },
  { id: "4", name: "Sneha Nair", age: 15, grade: "10th", marks: 81 },
  { id: "5", name: "Aditya Verma", age: 17, grade: "12th", marks: 95 }
];
  constructor() { }

  fetchStd(){
   return this.students
  }

  createTodo(std:Istudent){
    this.students.push(std)
  }

  removeTod(Id:string){
    let getIndex=this.students.findIndex(std=>std.id===Id)
    console.log(getIndex);

    this.students.splice( getIndex)
    
   
  }
}
