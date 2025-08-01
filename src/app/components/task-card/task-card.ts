import { Component,Input,Output,EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, transition, style, animate, state } from '@angular/animations';

@Component({
  selector: 'app-task-card',
  imports: [CommonModule],
  templateUrl: './task-card.html',
  styleUrl: './task-card.css',
  animations: [
    trigger('fadeInCard', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(15px)' }),
        animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    
    trigger('hoverScale', [
      state('normal', style({ transform: 'scale(1)' })),
      state('hover', style({ transform: 'scale(1.02)' })),
      transition('normal <=> hover', animate('200ms ease-in-out'))
    ])
  ]
})
export class TaskCardComponent {
  @Input() task:any;
  @Output() markDone=new EventEmitter<number>();
  @Output() delete=new EventEmitter<number>();

  showPriority:boolean=false;
  isHovering:boolean=false;
  showWarning:boolean=false;

  get cardClass():string{
    if(this.task.completed){
      return 'border-success bg-success-subtle';
    }

    const tdy=new Date();
    const due=new Date(this.task.dueDate);
    const diff=(due.getTime()-tdy.getTime())/(1000*3600*24);

    if(diff<=1){
      return 'border-danger bg-danger-subtle';
    }else if(diff<=3){
      return 'border-warning bg-warning-subtle';
    }else{
      return 'border-secondary bg-secondary-subtle';
    }
  }


  markAsDone():void{
    this.task.completed=true;
    this.markDone.emit(this.task.id);

    const tasks=JSON.parse(localStorage.getItem('tasks') || '[]');
    const index=tasks.findIndex((t:any)=>t.id===this.task.id);
    if(index!==-1){
      tasks[index].completed=true;
      localStorage.setItem('tasks',JSON.stringify(tasks));
    }
  }

  deleteTask():void{
    if(!this.task.completed){
      this.showWarning=true;
      return;
    }
    this.delete.emit(this.task.id);
  }

  isOverDue(dueDate:string):boolean{
    const today=new Date();
    const due=new Date(dueDate);
    today.setHours(0,0,0,0);
    due.setHours(0,0,0,0);
    return due<today;
  }

  confirmDelete(ch:boolean){
    if(ch){
      this.delete.emit(this.task.id);
    }
    this.showWarning=false;
  }
}