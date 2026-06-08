import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';

@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  standalone: false,
})
export class RegistroPage implements OnInit {
  nombre: string = '';
  email: string = '';
  password: string = '';
  confirmPassword: string = '';
  rol: string = 'enfermera';

  
  errorNombre: string = '';
  errorEmail: string = '';
  errorPassword: string = '';
  errorConfirmPassword: string = '';
  errorGeneral: string = '';

  constructor(private navCtrl: NavController) { }

  ngOnInit() { }

  
  validarNombre(): boolean {
    if (!this.nombre) {
      this.errorNombre = 'El nombre completo es obligatorio';
      return false;
    } else if (this.nombre.trim().length < 3) {
      this.errorNombre = 'El nombre debe tener al menos 3 caracteres';
      return false;
    } else {
      this.errorNombre = '';
      return true;
    }
  }

  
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

  
  validarConfirmPassword(): boolean {
    if (!this.confirmPassword) {
      this.errorConfirmPassword = 'Debe confirmar su contraseña';
      return false;
    } else if (this.password !== this.confirmPassword) {
      this.errorConfirmPassword = 'Las contraseñas no coinciden';
      return false;
    } else {
      this.errorConfirmPassword = '';
      return true;
    }
  }

  
  registrar() {
    
    this.errorGeneral = '';

    
    const nombreValido = this.validarNombre();
    const emailValido = this.validarEmail();
    const passwordValido = this.validarPassword();
    const confirmValido = this.validarConfirmPassword();

    
    if (!nombreValido || !emailValido || !passwordValido || !confirmValido) {
      this.errorGeneral = 'Por favor, corrija los errores antes de continuar';
      return;
    }

    
    console.log('Registrando usuario:', this.nombre, this.email, this.rol);

    
  }
}