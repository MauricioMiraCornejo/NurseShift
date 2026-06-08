import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: false,
})
export class PerfilPage implements OnInit {
  // Datos del perfil 
  nombre: string = 'Josefina Mira';
  email: string = 'josefina.mira@hospital.cl';
  telefono: string = '+56 9 1234 5678';
  rol: string = 'Enfermera Jefe';
  notificaciones: boolean = true;

  constructor() { }

  ngOnInit() { }

  guardarCambios() {
    console.log('Guardando cambios del perfil');
  }
}