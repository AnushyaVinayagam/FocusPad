import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import {trigger,transition,style,animate,state} from '@angular/animations';

@Component({
  selector: 'app-add-task',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './add-task.html',
  styleUrl: './add-task.css',
  animations:[
    trigger('fadeIn', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-20px)' }),
        animate('800ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('inputFade', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateX(-15px)' }),
        animate('500ms 300ms ease-out', style({ opacity: 1, transform: 'translateX(0)' }))
      ])
    ]),
    trigger('bounceOnHover', [
      state('normal', style({ transform: 'scale(1)' })),
      state('hover', style({ transform: 'scale(1.05)' })),
      transition('normal <=> hover', animate('200ms ease-in-out'))
    ]),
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
export class AddTaskComponent {
  taskForm:FormGroup;
  successMsg:string='';
  buttonState:'normal'|'hover'='normal';

  constructor(private fb:FormBuilder){
    this.taskForm=this.fb.group({
      title:['',Validators.required],
      description:[''],
      dueDate:['',Validators.required],
      priority:['',Validators.required]
    });
  }

  onSubmit(){
    if(this.taskForm.valid){
      const newtask={...this.taskForm.value, id:Date.now(), completed:false};
      const existingTasks=JSON.parse(localStorage.getItem('tasks') || '[]');
      existingTasks.push(newtask);
      localStorage.setItem('tasks',JSON.stringify(existingTasks));
      this.taskForm.reset();
      
      this.successMsg="Task added successfully";
      setTimeout(()=>{
        this.successMsg='';
      },3000);
    }
  }

  onMouseEnter(){
    this.buttonState='hover';
  }

  onMouseLeave(){
    this.buttonState='normal';
  }
}