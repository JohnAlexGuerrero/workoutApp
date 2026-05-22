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
  bodyParts = signal<Map<string, string> | null>(null);

  exerciseServices = inject(ExerciseServices);

  ngOnInit() {
    this.setExercises();
    this.setBodyPart();
  }
  
  setExercises = () => {
    var db = this.exerciseServices.getAllExercises();
    this.exercises.set(db);
  }

  setBodyPart() {
    const dataMap = this.exerciseServices.getBodyPart();
    console.log(dataMap);
    this.bodyParts.set(dataMap);
  }

  onClickBodyPart = (bodyPart: string) => {
    var data = this.exerciseServices.filterBodyPart(bodyPart);
    this.exercises.set(data);
  }

  onClickDifficulty = (difficultyString: string) => {
    var data = this.exerciseServices.filterExercisesByDifficulty(difficultyString);
    this.exercises.set(data);
    // console.log(this.exercises());
  }

}
