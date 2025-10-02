import { Routes } from '@angular/router';
import { TaskFormComponent } from './task-form/task-form.component';
import { TaskListComponent } from './task-list/task-list.component';


export const routes: Routes = [
    {path: '', component: TaskFormComponent},
    {path: 'list', component: TaskListComponent}
];
