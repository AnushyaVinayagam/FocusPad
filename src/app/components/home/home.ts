import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { trigger, transition, style, animate, state } from '@angular/animations';

@Component({
  selector: 'app-home',
  imports: [RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
  animations: [
    trigger('fadeInContainer', [
      transition(':enter', [
        style({ opacity: 0, transform: 'translateY(-20px)' }),
        animate('800ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
      ])
    ]),
    trigger('bounceButton', [
      state('normal', style({ transform: 'scale(1)' })),
      state('hover', style({ transform: 'scale(1.15)' })),
      transition('normal <=> hover', animate('200ms ease-in-out')),
      transition(':enter', [
        style({ transform: 'scale(0.5)', opacity: 0 }),
        animate('500ms cubic-bezier(.68,-0.55,.27,1.55)', style({ transform: 'scale(1)', opacity: 1 }))
      ])
    ])
  ]
})
export class HomeComponent {
  addTaskState='normal';
  viewTaskState='normal';

  onMouseEnter(button:'add'|'view'){
    if(button=='add') this.addTaskState='hover';
    else this.viewTaskState='hover';
  }

  onMouseLeave(button:'add'|'view'){
    if(button=='add') this.addTaskState='normal';
    else this.viewTaskState='normal';
  }
}
