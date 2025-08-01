import { Component, ViewChild, ElementRef } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-header',
  imports: [RouterModule],
  templateUrl: './header.html',
  styleUrl: './header.css'
})
export class HeaderComponent {
  @ViewChild('navbarMenu') navbarMenu!:ElementRef;

  toggleMenu(){
    const menu=this.navbarMenu.nativeElement;
    if(menu.classList.contains('show')){
      menu.classList.remove('show');
    }else{
      menu.classList.add('show');
    }
  }
}
