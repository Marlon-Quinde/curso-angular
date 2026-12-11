import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-input-bootcamp',
  imports: [],
  templateUrl: './input-bootcamp.html',
  styleUrl: './input-bootcamp.css',
})
export class InputBootcamp {
  @Input() placeholder: string = 'Ingrese su texto';
}
