import { Component, OnInit } from '@angular/core';
import { TaskService } from '../services/task.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-task-list',
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css'],
  imports: [CommonModule, FormsModule],
})
export class TaskListComponent implements OnInit {
  tasks: any[] = [];  
  tasksRemaining: number = 0;
  completedTasks: number = 0;

  constructor(private service: TaskService) {}

  ngOnInit() {
    this.tasks = this.service.List || [];
    this.updateTaskStats(); 
  }

  updateTaskStats() {
    this.tasksRemaining = this.tasks.filter(task => !task.status).length;
    this.completedTasks = this.tasks.filter(task => task.status).length;
  }

  toggleComplete(task: any) {
    task.status = !task.status;  
    this.updateTaskStats();
  }
}
