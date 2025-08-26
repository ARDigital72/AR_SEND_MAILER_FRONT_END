import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth/auth.service';

@Component({
  selector: 'app-registration',
  templateUrl: './registration.component.html',
  styleUrls: ['./registration.component.scss']
})
export class RegistrationComponent {
  registerForm: FormGroup;

  constructor(private fb: FormBuilder, private router: Router, private authService: AuthService) {
    this.registerForm = this.fb.group({
      username: ['', Validators.required],
      email_id: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required],
      confirmPassword: ['', Validators.required]
    });
  }

  onRegister() {
    if (this.registerForm.valid) {
      if (this.registerForm.value.password !== this.registerForm.value.confirmPassword) {
        alert("Password and Confirm Password do not match!");
        return;
      }

      this.authService.registration(this.registerForm.value).subscribe({
        next: (result: any) => {
          if (result) {
            this.router.navigate(['/']);
          } else {
            console.log(result.message);
          }
        },
        error: (err) => {
          console.log("Error Response 👉", err);
          if (err.error && err.error.message) {
            alert(err.error.message);
          } else {
            alert("Something went wrong, please try again!");
          }
        }
      });
      this.registerForm.reset()
    }
  }

}
