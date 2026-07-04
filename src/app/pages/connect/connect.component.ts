import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-connect',
  templateUrl: './connect.component.html',
  styleUrls: ['./connect.component.scss']
})
export class ConnectComponent {
  connectForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.connectForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      contact: ['', [Validators.required, Validators.pattern(/^\+?[0-9\s\-()]{7,15}$/)]],
      message: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  get f() {
    return this.connectForm.controls;
  }

  submitted = false;
  successVisible = false;

  onSubmit() {
    this.submitted = true;

    if (this.connectForm.invalid) {
      this.connectForm.markAllAsTouched();
      return;
    }

    console.log('Form submitted:', this.connectForm.value);
    this.successVisible = true;

    this.connectForm.reset();
    this.submitted = false;
  }

  closeSuccess() {
    this.successVisible = false;
  }

  clear() {
    this.connectForm.reset();
    this.submitted = false;
  }
}
