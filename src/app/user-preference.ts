import {MealChoice} from './meal-choice';
import {PortionSize} from './portion-size';

export class UserPreference {
  userName: String = "";
  mealChoice: MealChoice = MealChoice.FISH;
  notSpicy: boolean = false;
  portionSize: PortionSize = PortionSize.MEDIUM;

  constructor(
    userName: string = "",
    mealChoice: MealChoice = MealChoice.FISH,
    notSpicy: boolean = false,
    portionSize: PortionSize = PortionSize.MEDIUM
  ){
    this.userName = userName;
    this.mealChoice = mealChoice;
    this.notSpicy = notSpicy;
    this.portionSize = portionSize;
  }
}
