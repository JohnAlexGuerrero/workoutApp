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
  
  // filters

  filterExercisesByDifficulty(difficulty: string): Iexercises[] {
    this.data = [];
    const exercises = dbExercises.filter(el => el.difficulty == difficulty);
    exercises.forEach(el => this.setExercise(el));
    return this.data;
  }

  filterBodyPart(body: string): Iexercises[] {
    this.data = [];
    const exercises = dbExercises.filter(el => el.bodyPart == body);
    exercises.forEach(el => this.setExercise(el));
    return this.data;
  }
  
  setExercise(el: any) {
    this.data.push({
      "id": el.id, "name": el.name, "difficulty": el.difficulty, "equipment": el.equipment, "body_part": el.bodyPart
    });
  }

  getBodyPart(): Map<string, string> {
    let bodyPartMap = new Map<string, string>();

    bodyPartMap.set("waist", 'fitness_center');
    bodyPartMap.set("back", 'back_hand');
    bodyPartMap.set("chest", 'directions_run');
    bodyPartMap.set("upper legs", 'cardio_load');
    bodyPartMap.set("upper arms", 'cardio_load');
    bodyPartMap.set("shoulders", 'fitness_center');
    bodyPartMap.set("lower arms", 'fitness_center');
    bodyPartMap.set("lower legs", 'directions_run');
    bodyPartMap.set("neck", 'cardio_load');
    bodyPartMap.set("cardio",'cardio_load');

    return bodyPartMap;
  }

}
