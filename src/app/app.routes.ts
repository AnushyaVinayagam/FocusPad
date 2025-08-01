import { Routes } from '@angular/router';
import {HomeComponent} from './components/home/home';
import {AddTaskComponent} from './components/add-task/add-task';
import {TaskListComponent} from './components/task-list/task-list';
import { TaskCardComponent } from './components/task-card/task-card';

export const routes: Routes = [
    {path:'',component:HomeComponent},
    {path:'add-task',component:AddTaskComponent},
    {path:'all-tasks',component:TaskListComponent},
    {path:'task-card',component:TaskCardComponent},
    {path:'**',redirectTo:''}
];
 