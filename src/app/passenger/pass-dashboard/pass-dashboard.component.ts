import { Component, OnInit } from '@angular/core';
import { log } from 'console';
import { Ipassenger } from 'src/app/model/interface';
import { PassengerService } from 'src/app/passenger.service';

@Component({
  selector: 'app-pass-dashboard',
  templateUrl: './pass-dashboard.component.html',
  styleUrls: ['./pass-dashboard.component.scss']
})
export class PassDashboardComponent implements OnInit {

  passengerData : Array<Ipassenger> = []
  checkInCount : Array<Ipassenger>=[]
  totalCount !: number

  constructor(private _apiService : PassengerService ) { }

  ngOnInit(): void {
    this.getPassengersArr()
    this.getcheckinCount()
    this.onCount(false)
  }
  getPassengersArr(){
    this.passengerData= this._apiService.getPassengerArr()
    console.log(this.passengerData);
     
  }

  getcheckinCount(){
     this.checkInCount =this.passengerData.filter(p => p.checkedIn)
  }

  onCount(eve : boolean){
    this.getcheckinCount()
  }

}
