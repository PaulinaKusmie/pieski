import { Component, signal } from '@angular/core';
import { AnimalCardComponent  } from '../../src/app/core/animals/animals'
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
 title = "PLAN TYGODNIA";
 subtitle = "Dyżury pracowników";
 name = "";

 days = [ {  id: 1, name:"Poniedziałek", morning:"", eveninig:""},
  { id: 2, name:"Wtorek", morning:"", eveninig:""},
  { id: 3, name:"Środa", morning:"", eveninig:""}]


 save(){
  console.log(this.days);
 }

 
}
