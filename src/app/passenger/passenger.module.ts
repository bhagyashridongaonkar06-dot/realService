import { NgModule } from "@angular/core";
import { PassDashboardComponent } from './pass-dashboard/pass-dashboard.component';

import { PassCountComponent } from './pass-count/pass-count.component';
import { MaterialModules } from "../module/MaterialModules";
import { PassCardComponent } from './pass-card/pass-card.component';
import { CommonModule } from "@angular/common";
import { GetConfirmComponent } from './get-confirm/get-confirm.component';

@NgModule({
  declarations: [
    PassDashboardComponent,
    PassCountComponent,
    PassCardComponent,
    GetConfirmComponent
  ],
  imports : [MaterialModules,
    CommonModule
  ],

  exports : [PassDashboardComponent],

  providers : [],
})

export class passengerModule{}