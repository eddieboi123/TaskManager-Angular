import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private task: {name: string, status: boolean}[] = [];

  addTask(Taskname: string){
    this.task.push({name: Taskname, status: false});
  }

  get List(){
    return [...this.task];
  }

}
