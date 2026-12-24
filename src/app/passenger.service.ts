import { Injectable } from '@angular/core';
import { Ipassenger } from './model/interface';
import { SnackbarService } from './snackbar.service';

@Injectable({
  providedIn: 'root'
})
export class PassengerService {

  constructor(private _snackbar : SnackbarService) { }

  passengerArr : Ipassenger[]= [
    {
      id: 1,
      fullname: 'fungusuk wangdu',
      checkedIn: true,
      checkInDate: 14890742000000,
      children: null
    },
    {
      id: 2,
      fullname: 'Raju Rastogi',
      checkedIn: false,
      checkInDate: null,
      children: [
        {
          name: 'preRaju Nitration',
          age: 10
        },
        {
          name: 'postRajuLization',
          age: 10
        }
      ]
    },
    {
      id: 3,
      fullname: 'Farhan Khan',
      checkedIn: true,
      checkInDate: 14890742000000,
      children: [
        {
          name: 'FarhanNitrate',
          age: 7
        }
      ]
    },
    {
      id: 4,
      fullname: 'Stephen',
      checkedIn: true,
      checkInDate: 1490742000000,
      children: null
    },
    {
      id: 5,
      fullname: 'Rose',
      checkedIn: false,
      checkInDate: null,
      children: [
        { name: 'Ted', age: 12 },
        { name: 'Chloe', age: 7 }
      ]
    },
    {
      id: 6,
      fullname: 'James',
      checkedIn: true,
      checkInDate: 1491606000000,
      children: null
    },
    {
      id: 7,
      fullname: 'Louise',
      checkedIn: true,
      checkInDate: 1488412800000,
      children: [{ name: 'Jessica', age: 1 }]
    },
    {
      id: 8,
      fullname: 'Tina',
      checkedIn: false,
      checkInDate: null,
      children: null
    }
  ]
  

  getPassengerArr(){
    return this.passengerArr
  }

  onUpdatepasseger(updateObj : Ipassenger){
    let index = this.passengerArr.findIndex(e => e.id === updateObj.id)
    this.passengerArr[index] = updateObj
    this._snackbar.successMsg(`passenger with name ${updateObj.fullname} updated successfully`)
  }

  onRemovePassenger(removeId : number){
    let removeIdx = this.passengerArr.findIndex(e => e.id === removeId)
    this.passengerArr.splice(removeIdx, 1)
    this._snackbar.successMsg(`passenger with id ${removeId} removed successfully`)

  }
}
