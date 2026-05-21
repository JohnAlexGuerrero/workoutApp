import { inject, Injectable, signal } from '@angular/core';
import dbExercises from '../db/excercises/dbExercises';
import { Iexercises } from '../models/iexercises';

@Injectable({
  providedIn: 'root',
})
export class ExerciseServices {
  data: Iexercises[] = [];
  
  getAllExercises(): Iexercises[]{
    this.data = [];
    dbExercises.forEach(el => this.setExercise(el));
    return this.data;
  }
  
  filterExercisesByDifficulty(difficulty: string): Iexercises[] {
    this.data = [];
    const exercises = dbExercises.filter(el => el.difficulty == difficulty);
    exercises.forEach(el => this.setExercise(el));
    return this.data;
  }
  
  setExercise(el: any) {
    this.data.push({
      "id": el.id, "name": el.name, "difficulty": el.difficulty, "equipment": el.equipment, "body_part": el.bodyPart
    });
  }
}
