import { Component, input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { DayModel } from './DayModel';

@Component({
  selector: 'app-day',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './day.html',
  styleUrl: './day.css',
})
export class Day {
  day = input.required<DayModel>();
  mode = input.required<String>();
}

