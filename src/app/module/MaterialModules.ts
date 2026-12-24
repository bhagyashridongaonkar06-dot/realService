import { NgModule } from "@angular/core";
import {MatButtonModule} from '@angular/material/button'
import {MatIconModule} from '@angular/material/icon'
import {MatCardModule} from '@angular/material/card'
import {MatDividerModule} from '@angular/material/divider'
import {MatSnackBarModule} from '@angular/material/snack-bar'
import {MatDialogModule} from '@angular/material/dialog'
import {MatInputModule} from '@angular/material/input'
import {MatSelectModule} from '@angular/material/select'

 const arrayofModules = [
     MatButtonModule,
        MatIconModule,
        MatCardModule,
        MatDividerModule,
        MatSnackBarModule,
        MatDialogModule,
        MatInputModule,
        MatSelectModule
]


@NgModule({
    imports : [
        ...arrayofModules
    ],
    exports : [
        ...arrayofModules
    ]
})



export class MaterialModules{
    

}