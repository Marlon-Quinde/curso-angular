import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'button-bootcamp',
  standalone: true,
  imports: [],
  templateUrl: './button-bootcamp.html',
  styleUrl: './button-bootcamp.css',
})
export class ButtonBootcamp {

  @Input() label: string = 'Button';
  @Output() onClick: EventEmitter<string> = new EventEmitter<string>();

  handleClick() {
    console.log('Holaaaaaa')
    this.onClick.emit('Hola desde el boton');
  }
}
