import { Component } from '@angular/core';
import { FormsModule }  from '@angular/forms';
import { TaskService } from '../services/task.service';

@Component({
  selector: 'app-task-form',
  imports: [FormsModule],
  templateUrl: './task-form.component.html',
  styleUrl: './task-form.component.css'
})
export class TaskFormComponent {
  taskInput: string='';

  constructor(private service: TaskService){}

  addTask(taskInput: string){
    if(this.taskInput.trim()){
      this.service.addTask(this.taskInput);
      this.taskInput='';
    }
  }
}
