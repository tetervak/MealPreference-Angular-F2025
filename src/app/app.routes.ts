import { Routes } from '@angular/router';
import {InputPage} from './input-page/input-page';
import {OutputPage} from './output-page/output-page';

export const routes: Routes = [
  {path: "input", component: InputPage},
  {path: "output", component: OutputPage},
  {path: "", redirectTo: "input", pathMatch: "full"},
  {path: "**", redirectTo: "input"}
];
