import { Component, inject } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { Session } from './session/session';

@Component({
  imports: [RouterOutlet],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  private readonly router = inject(Router);
  private readonly session = inject(Session);

  protected readonly user = this.session.user;

  protected async logout(): Promise<void> {
    this.session.logout();
    await this.router.navigate(['/']);
  }
}
