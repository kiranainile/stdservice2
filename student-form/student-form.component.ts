import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Istudent } from 'src/app/module/std.';
// import { Istudent } from 'src/app/module/std';
import { SnackbarService } from 'src/app/service/snackbar.service';
import { Studentservice } from 'src/app/service/student.service';
// import { Studentservice } from 'src/app/service/std.service';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.css']
})
export class StudentFormComponent implements OnInit {

  isInEditMode:boolean =false;
  @ViewChild('stdForm')stdForm!:NgForm
  editStd !:Istudent

  constructor(
     private _studentService: Studentservice,
  private _snackBar: SnackbarService
  ) { }

  ngOnInit(): void {
    this.patchStdInfo()
  }
  patchStdInfo(){
    this._studentService.editStdObs$
    .subscribe(std=>{
      console.log(std)
      this.isInEditMode=true
      this.editStd=std;
      this.stdForm.form.patchValue(std);
      
      
    })
  }

  onStudentSubmit(){
    if(this.stdForm.valid){
      let stdOBj:Istudent={
        ...this.stdForm.value,
        stdId:Date.now().toString()
      }
      this._studentService.createStudent(stdOBj)
      .subscribe({
        next:res=>{
          this._snackBar.openSnackBar(res.msg)        },
        error :err =>{
          this._snackBar.openSnackBar(err.msg)
          this.stdForm.reset()


        }
        
      })
    }
  
  }
  onUpdate() {
  if (this.stdForm.valid) {

    let UPDATED_STD: Istudent = {
      ...this.stdForm.value,
      stdId: this.editStd.stdId
    };

    console.log(UPDATED_STD);

    this._studentService.updateStd(UPDATED_STD)
      .subscribe({
        next: (res: any) => {
          this._snackBar.openSnackBar(res.msg);
          this.stdForm.reset();
          this.isInEditMode = false;
        },
        error: (err: any) => {
          this._snackBar.openSnackBar(err.error);
        }
      });
  }
}
}



