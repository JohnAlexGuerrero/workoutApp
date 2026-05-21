import { Component, inject, OnInit, signal } from '@angular/core';
import { ExerciseList } from "../../components/exercise-list/exercise-list";
import { ExerciseServices } from '../../../../core/services/exercise-services';
import { Iexercises } from '../../../../core/models/iexercises';

@Component({
  selector: 'app-catalog',
  imports: [ExerciseList],
  templateUrl: './catalog.html',
  styles: ``,
})
export class Catalog {
  exercises = signal<Iexercises[]>([]);

  exerciseServices = inject(ExerciseServices);

  ngOnInit() {
    this.setExercises();
  }
  
  setExercises = () => {
    var db = this.exerciseServices.getAllExercises();
    this.exercises.set(db);
  }

  onClickDifficulty = (difficultyString: string) => {
    var data = this.exerciseServices.filterExercisesByDifficulty(difficultyString);
    this.exercises.set(data);
    // console.log(this.exercises());
  }

}
