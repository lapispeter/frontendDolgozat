import { Component, inject } from '@angular/core';
import { AuthService } from '../shared/auth.service';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  auth = inject(AuthService)
  builder=inject(FormBuilder)
  router=inject(Router)

  loginForm=this.builder.group({
    name: [''],
    password: ['']
  })

  login() {
    this.auth.login(this.loginForm.value).subscribe({
      next: (result:any) => {
        localStorage.setItem('token', result.accessToken)
        this.auth.loginSuccess()
        this.router.navigate(['/city'])
      },
      error: () => {
        console.log('hiba')
      }
    })

    console.log(this.loginForm.value);
    console.log('Belépés...')
  }


}
