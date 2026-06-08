import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';  // ← SE AGREGA ESTA IMPORTACIÓN

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false,
})
export class LoginPage implements OnInit {
  email: string = '';
  password: string = '';

  errorEmail: string = '';
  errorPassword: string = '';
  errorGeneral: string = '';

  constructor(private navCtrl: NavController) { }  // ← SE AGREGA NavController

  ngOnInit() { }

  validarEmail(): boolean {
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!this.email) {
      this.errorEmail = 'El correo es obligatorio';
      return false;
    } else if (!emailRegex.test(this.email)) {
      this.errorEmail = 'Ingrese un correo válido (ej: nombre@dominio.com)';
      return false;
    } else {
      this.errorEmail = '';
      return true;
    }
  }

  validarPassword(): boolean {
    if (!this.password) {
      this.errorPassword = 'La contraseña es obligatoria';
      return false;
    } else if (this.password.length < 4) {
      this.errorPassword = 'La contraseña debe tener al menos 4 caracteres';
      return false;
    } else {
      this.errorPassword = '';
      return true;
    }
  }

  login() {
    
    this.errorGeneral = '';

    
    const emailValido = this.validarEmail();
    const passwordValido = this.validarPassword();

    
    if (!emailValido || !passwordValido) {
      this.errorGeneral = 'Por favor, corrija los errores antes de continuar';
      return;  
    }

    
    console.log('Login exitoso:', this.email);
    this.navCtrl.navigateForward('/home');  
  }
}