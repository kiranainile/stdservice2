import { Component, OnInit } from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
// import { Istudent } from 'src/app/module/std';
// import { SnackbarService } from 'src/app/service/snackbar.service';
// import { Studentservice } from 'src/app/service/std.service';
import { GetConfirmationComponent } from '../get-confirmation/get-confirmation.component';
import { Istudent } from 'src/app/module/std.';
import { Studentservice } from 'src/app/service/student.service';
import { SnackbarService } from 'src/app/service/snackbar.service';

@Component({
  selector: 'app-student-table',
  templateUrl: './student-table.component.html',
  styleUrls: ['./student-table.component.css']
})
export class StudentTableComponent implements OnInit {

  studentsArry: Array<Istudent> = [];

  constructor(
    private _studentService: Studentservice,
    private _snackBar: SnackbarService,
    private _matDialog: MatDialog
  ) { }

  ngOnInit(): void {
    this.getStudents();
  }

  getStudents() {
    this._studentService.fetchStudent()
      .subscribe({
        next: data => {
          this.studentsArry = data;
        },
        error: err => {
          this._snackBar.openSnackBar('Something went wrong');
          console.log(err);
        }
      });
  }

  onRemove(id: string) {

    let config = new MatDialogConfig();

    config.width = '450px';
    config.disableClose = true;

    config.data = {
      msg: `Are you sure, you want to remove student with id ${id}?`
    };

   let matRef= this._matDialog.open(GetConfirmationComponent, config);
   matRef.afterClosed()
   .subscribe(getConfirm=>{
    if(getConfirm){
      this._studentService.removeStd(id)
      .subscribe({
        next:res=>{
          this._snackBar.openSnackBar(res.msg) //res object haii 
        },
        error:err=>{
          this._snackBar.openSnackBar(err.msg)
        }

      })
    }
   })
  }
  onEdit(std:Istudent){
    this._studentService.emitEditStd(std)
  }
}