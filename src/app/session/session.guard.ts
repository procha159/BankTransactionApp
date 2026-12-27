import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Session } from './session';

/** Allows a page only when a user is selected; otherwise goes to the landing page. */
export const sessionGuard: CanActivateFn = () =>
  inject(Session).user() !== null || inject(Router).createUrlTree(['/']);
