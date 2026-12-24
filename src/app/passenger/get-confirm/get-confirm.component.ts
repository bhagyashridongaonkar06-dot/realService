import { Component, Inject, inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-get-confirm',
  templateUrl: './get-confirm.component.html',
  styleUrls: ['./get-confirm.component.scss']
})
export class GetConfirmComponent implements OnInit {
  msgForDialogBox !: string
  @Inject(MAT_DIALOG_DATA) data !: string

  constructor(private _matRef : MatDialogRef<GetConfirmComponent>) { }

  ngOnInit(): void {
    this.msgForDialogBox = this.data
  }

  onClose(isConfirm : boolean ){
    this._matRef.close(isConfirm)
  }

}
