import { Component } from '@angular/core';
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from '@angular/forms';
import {MealData} from '../meal-data';
import {MealChoice} from '../meal-choice';
import {PortionSize} from '../portion-size';
import {UserPreference} from '../user-preference';
import {Router} from '@angular/router';

@Component({
  selector: 'app-input-page',
  imports: [
    ReactiveFormsModule
  ],
  templateUrl: './input-page.html',
  styleUrl: './input-page.css'
})
export class InputPage {

  form: FormGroup;

  constructor(private mealData: MealData, private router: Router) {
    this.form = new FormGroup({
      userName: new FormControl<string>('', Validators.required),
      mealChoice: new FormControl<MealChoice>(MealChoice.FISH),
      notSpicy: new FormControl<boolean>(false),
      portionSize: new FormControl<PortionSize>(PortionSize.MEDIUM)
    })
  }

  onSubmit(): void {
    this.mealData.submit(
      new UserPreference(
        this.form.value.userName,
        this.form.value.mealChoice,
        this.form.value.notSpicy,
        this.form.value.portionSize
      )
    );
    this.router.navigate(['/output']);
  }

  protected readonly MealChoice = MealChoice;
  protected readonly PortionSize = PortionSize;
}
