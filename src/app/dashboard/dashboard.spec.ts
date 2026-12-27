import { TestBed } from '@angular/core/testing';
import { Session } from '../session/session';
import { USERS } from '../session/user';
import { Dashboard } from './dashboard';

describe('Dashboard', () => {
  it.each([
    [USERS[0], 'Submitter'],
    [USERS[1], 'Approver'],
  ])('should show the name and role of $name', async (user, roleLabel) => {
    TestBed.inject(Session).login(user);
    const fixture = TestBed.createComponent(Dashboard);
    await fixture.whenStable();

    const details = (fixture.nativeElement as HTMLElement).querySelectorAll('dd');

    expect(Array.from(details, (detail) => detail.textContent)).toEqual([user.name, roleLabel]);
  });
});
