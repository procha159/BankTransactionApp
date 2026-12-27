import { Service, signal } from '@angular/core';
import { User } from './user';

/** Remembers the selected user in memory only, so a page refresh clears it. */
@Service()
export class Session {
  private readonly selectedUser = signal<User | null>(null);

  readonly user = this.selectedUser.asReadonly();

  login(user: User): void {
    this.selectedUser.set(user);
  }

  logout(): void {
    this.selectedUser.set(null);
  }
}
