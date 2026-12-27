import { TestBed } from '@angular/core/testing';
import { Session } from './session';
import { USERS } from './user';

describe('Session', () => {
  it('should start with no user', () => {
    expect(TestBed.inject(Session).user()).toBeNull();
  });

  it('should offer one submitter and one approver', () => {
    expect(USERS).toEqual([
      { name: 'User Submitter', role: 'submitter' },
      { name: 'User Approver', role: 'approver' },
    ]);
  });

  it.each(USERS)('should remember $name after login', (user) => {
    const session = TestBed.inject(Session);

    session.login(user);

    expect(session.user()).toEqual(user);
  });

  it('should forget the user after logout', () => {
    const session = TestBed.inject(Session);
    session.login(USERS[0]);

    session.logout();

    expect(session.user()).toBeNull();
  });
});
