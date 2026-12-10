import { Component } from '@angular/core';
import { ButtonBootcamp } from '../../../shared/components/button-bootcamp/button-bootcamp';

@Component({
  selector: 'app-login',
  imports: [ButtonBootcamp],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  handleClick(event: string) {
    console.log(event);
  }
}
