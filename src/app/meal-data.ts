import { Injectable } from '@angular/core';
import {UserPreference} from './user-preference';

@Injectable({
  providedIn: 'root'
})
export class MealData {

  userPreference: UserPreference = new UserPreference();

  submit(userPreference: UserPreference): void {
    this.userPreference = userPreference;
  }

  reset(): void{
    this.userPreference = new UserPreference();
  }

}
