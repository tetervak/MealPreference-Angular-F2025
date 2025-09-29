import { Component } from '@angular/core';
import {MealData} from '../meal-data';
import {UserPreference} from '../user-preference';
import {RouterLink} from '@angular/router';
import {PortionSize} from '../portion-size';

@Component({
  selector: 'app-output-page',
  imports: [
    RouterLink
  ],
  templateUrl: './output-page.html',
  styleUrl: './output-page.css'
})
export class OutputPage {

  userPreference: UserPreference;

  constructor(mealData: MealData) {
    this.userPreference = mealData.userPreference;
  }

  protected readonly PortionSize = PortionSize;
}
