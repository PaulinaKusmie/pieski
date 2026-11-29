import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Day } from './day/day';
import { Firestore, doc, setDoc } from '@angular/fire/firestore';
import {MatTabsModule} from '@angular/material/tabs';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ FormsModule, Day, MatTabsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})

export class App {
 title = "PLAN TYGODNIA";
 subtitle = "Dyżury pracowników";

private db = inject(Firestore);

    today = new Date()
    nextWeekDate = new Date()

    todayDate! :Date
    nextWeekMondayDate!: Date;

    



 days = [ {  id: 1, name:"Poniedziałek", morning:"", evening:""},
  { id: 2, name:"Wtorek", morning:"", evening:""},
  { id: 3, name:"Środa", morning:"", evening:""},
  { id: 4, name:"Czwartek", morning:"", evening:""},
  { id: 5, name:"Piątek", morning:"", evening:""},
  { id: 6, name:"Sobota", morning:"", evening:""},
  { id: 7, name:"Niedziela", morning:"", evening:""}];



  ngOnInit(): void {
     this.todayDate = this.findMonday(this.today)

     console.log(this.todayDate.getDate())
    this.nextWeekDate.setDate(this.today.getDate() + 7)
    this.nextWeekMondayDate = this.findMonday(this.nextWeekDate)
      console.log(this.nextWeekMondayDate)
  }

 async save(){
  await setDoc(doc(this.db, "plans", "test"), { days: this.days });
 }


 findMonday(date : Date) : Date{
  const number = date.getDay();
  const dayNumber = number === 0 ? 7 : number
  const currentMonday = dayNumber === 1 ? 0 : dayNumber - (dayNumber - 1) 
  date.setDate(date.getDate() - currentMonday)
  return date
 }
 
}
