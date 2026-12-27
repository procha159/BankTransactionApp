import { Component, inject, signal } from '@angular/core';
import { form, FormField, FormRoot, required } from '@angular/forms/signals';
import { Router } from '@angular/router';
import { Session } from '../session/session';
import { Role, USERS } from '../session/user';

interface LoginModel {
  role: Role | '';
}

@Component({
  imports: [FormField, FormRoot],
  selector: 'app-landing',
  styleUrl: './landing.css',
  templateUrl: './landing.html',
})
export class Landing {
  private readonly router = inject(Router);
  private readonly session = inject(Session);

  protected readonly users = USERS;

  protected readonly loginForm = form(
    signal<LoginModel>({ role: '' }),
    (path) => {
      required(path.role, { message: 'Select a user to log in.' });
    },
    {
      submission: {
        action: () => this.login(),
        onInvalid: () => this.loginForm.role().focusBoundControl(),
      },
    },
  );

  private async login(): Promise<void> {
    const role = this.loginForm.role().value();
    const user = this.users.find((candidate) => candidate.role === role);

    if (user) {
      this.session.login(user);
      await this.router.navigate(['/dashboard']);
    }
  }
}
