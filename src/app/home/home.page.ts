import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: false,
})
export class HomePage {
  //nombre: string = 'Jhxnny Zamxra';

  marca = '';
  anio = '';
  placa = '';  

  constructor() {}

  ngOnInit() {}

  onSubmit(formulario: NgForm) {
    console.log('submit');
    console.log(formulario);
  }
}
