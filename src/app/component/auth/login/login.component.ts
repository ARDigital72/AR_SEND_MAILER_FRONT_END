import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../../services/auth/auth.service';
import { Router } from '@angular/router';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  loginForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router, private authService: AuthService) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.loginForm.valid) {
      this.authService.login(this.loginForm.value).subscribe({
        next: (result: any) => {
          if (result.token) {
            localStorage.setItem('AESendToken', result.token);
            window.location.reload(); 
          }
        },
        error: (err) => {
          console.log("Error Response 👉", err);
          if (err.error && err.error.message) {
            alert(err.error.message);
          } else {
            alert("Login failed, please try again!");
          }
        }
      });
      this.loginForm.reset()
    }
  }
}
