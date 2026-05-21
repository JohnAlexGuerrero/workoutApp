import { Component, input } from '@angular/core';
import { Iexercises } from '../../../../core/models/iexercises';

@Component({
  selector: 'app-exercise-list',
  imports: [
  ],
  templateUrl: './exercise-list.html',
  styles: ``,
})
export class ExerciseList {
  exercises = input<Iexercises[]>([]);

}

