import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskCardComponent } from '../task-card/task-card';
import { FormsModule } from '@angular/forms';
import { trigger, transition, style, animate, state } from '@angular/animations';

@Component({
  selector: 'app-task-list',
  imports: [CommonModule, FormsModule,TaskCardComponent],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css',
  animations:[
  trigger('successFade', [
      transition(':enter', [
        style({ opacity: 0, transform: 'scale(0.9)' }),
        animate('400ms ease-out', style({ opacity: 1, transform: 'scale(1)' }))
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ opacity: 0, transform: 'scale(0.9)' }))
      ])
    ])
  ]
})
export class TaskListComponent implements OnInit {
  tasks: any[] = [];
  message:string='';
  filter:string='all';
  successMsg:string|null=null;

  ngOnInit(): void {
    const storedTasks = localStorage.getItem('tasks');
    this.tasks = storedTasks ? JSON.parse(storedTasks) : [];
  }

  get filteredTasks(){
    if(this.filter==='finished'){
      return this.tasks.filter(task=>task.completed);
    }else if(this.filter==='unfinished'){
      return this.tasks.filter(task=>!task.completed);
    }
    return this.tasks;
  }

  handleMarkDone(taskId: number): void {
    const index = this.tasks.findIndex(task => task.id === taskId);
    if (index !== -1) {
      this.tasks[index].completed = true;
      localStorage.setItem('tasks', JSON.stringify(this.tasks));
    }
    this.showMessage("Task marked as done successfully");
  }

  handleDelete(taskId:number):void{
    this.tasks=this.tasks.filter(task=>task.id!==taskId);
    localStorage.setItem('tasks',JSON.stringify(this.tasks));
    this.showMessage("Task deleted successfully");
  }

  showMessage(msg:string){
    this.successMsg=msg;
    setTimeout(()=>{
      this.successMsg=null;
    },3000);
  }

}