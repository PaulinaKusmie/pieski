import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Day } from './day/day';
import { Firestore, doc, setDoc, getDoc } from '@angular/fire/firestore';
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

    mondayDate! :Date
    nextWeekMondayDate!: Date;

    



 days = [ {  id: 1, name:"Poniedziałek", morning:"", evening:""},
  { id: 2, name:"Wtorek", morning:"", evening:""},
  { id: 3, name:"Środa", morning:"", evening:""},
  { id: 4, name:"Czwartek", morning:"", evening:""},
  { id: 5, name:"Piątek", morning:"", evening:""},
  { id: 6, name:"Sobota", morning:"", evening:""},
  { id: 7, name:"Niedziela", morning:"", evening:""}];



  ngOnInit(): void {
     this.mondayDate = this.findMonday(this.today)

    this.nextWeekDate.setDate(this.today.getDate() + 7)
    this.nextWeekMondayDate = this.findMonday(this.nextWeekDate)


  }

 async save(){
  await setDoc(doc(this.db, "plans", this.fortmatDateKey(this.nextWeekMondayDate) ), { days: this.days });
 }


 findMonday(date : Date) : Date{
  const number = date.getDay();
  const dayNumber = number === 0 ? 7 : number
  const currentMonday = dayNumber === 1 ? 0 : dayNumber - (dayNumber - 1) 
  date.setDate(date.getDate() - currentMonday)
  return date
 }

 private fortmatDateKey(date : Date) : string{ /// DD-MM-YYYY
   const year = date.getFullYear();
   const month = date.getMonth();
   const day = date.getDate();

   return `${day}-${month}-${year}`

 }

 async loadWeek(weekMonday : Date){
  const dateKey = this.fortmatDateKey(weekMonday)
  const docRef = doc(this.db, 'plans',dateKey)

 }
 
}
