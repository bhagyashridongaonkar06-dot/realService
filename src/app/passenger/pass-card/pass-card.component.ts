import { Component, ElementRef, EventEmitter, Input, OnInit, Output, ViewChild } from '@angular/core';
import { _MatDialogBase, MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { Ipassenger } from 'src/app/model/interface';
import { PassengerService } from 'src/app/passenger.service';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';
import { SnackbarService } from 'src/app/snackbar.service';

@Component({
  selector: 'app-pass-card',
  templateUrl: './pass-card.component.html',
  styleUrls: ['./pass-card.component.scss']
})
export class PassCardComponent implements OnInit {

  @Input() passengerObj !: Ipassenger
  @ViewChild('fullname') fullname !: ElementRef
  @Output() removeId: EventEmitter<boolean> = new EventEmitter<boolean>()
  isInEditMode: boolean = false
  constructor(private _service: PassengerService,
    private _matDialog: MatDialog,
    private _snackbar: SnackbarService
  ) { }

  ngOnInit(): void {
  }

  onUpdate() {
    let updateObj: Ipassenger = {
      ...this.passengerObj,
      fullname: this.fullname.nativeElement.value
    }
    this._service.onUpdatepasseger(updateObj)
    this.isInEditMode = false
  }

  onRemove(id: number) {
    let config = new MatDialogConfig()
    config.width = '300px',
      config.disableClose = true
    config.data = `Are you sure ? you want to remove this passenger with id ${this.passengerObj.id}`

    let matref = this._matDialog.open(GetConfirmComponent, config)
    matref.afterClosed().subscribe(res => {
      if (res) {
        this._snackbar.errorMsg('remove functioality is pending')
        this._service.onRemovePassenger(id)
        this.removeId.emit(true)

      } else {
        this._snackbar.errorMsg(`unable to remove passsenger with id ${id}`)

      }
    })
  }

}
