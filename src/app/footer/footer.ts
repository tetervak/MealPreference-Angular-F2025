import {Component, Input} from '@angular/core';
import {MatToolbarModule} from '@angular/material/toolbar';
import {MatIconModule} from '@angular/material/icon';
import {DatePipe} from '@angular/common';

@Component({
  selector: 'app-footer',
  imports: [MatToolbarModule, MatIconModule, DatePipe],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {

  @Input() name: string = "Sheridan College"
  today: Date = new Date();
}
