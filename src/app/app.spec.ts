import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { Dashboard } from './dashboard/dashboard';
import { Landing } from './landing/landing';
import { Session } from './session/session';
import { USERS } from './session/user';

describe('App', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
  });

  it('should show the header above the routed page content', () => {
    const fixture = TestBed.createComponent(App);
    const root = fixture.nativeElement as HTMLElement;

    expect(root.querySelector('header')?.textContent).toContain('Bank Transactions');
    expect(root.querySelector('main router-outlet')).toBeTruthy();
  });

  it('should show the landing page at the default URL', async () => {
    const harness = await RouterTestingHarness.create();

    expect(await harness.navigateByUrl('/')).toBeInstanceOf(Landing);
  });

  it('should return to the landing page when the dashboard is opened without a user', async () => {
    const harness = await RouterTestingHarness.create();

    expect(await harness.navigateByUrl('/dashboard')).toBeInstanceOf(Landing);
    expect(TestBed.inject(Router).url).toBe('/');
  });

  it('should show the dashboard when a user is selected', async () => {
    TestBed.inject(Session).login(USERS[0]);
    const harness = await RouterTestingHarness.create();

    expect(await harness.navigateByUrl('/dashboard')).toBeInstanceOf(Dashboard);
  });

  it('should hide the logout button when no user is selected', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();

    expect((fixture.nativeElement as HTMLElement).querySelector('header button')).toBeNull();
  });

  it('should clear the user and return to the landing page on logout', async () => {
    const session = TestBed.inject(Session);
    const router = TestBed.inject(Router);
    session.login(USERS[0]);
    const fixture = TestBed.createComponent(App);
    const root = fixture.nativeElement as HTMLElement;
    await router.navigateByUrl('/dashboard');
    await fixture.whenStable();
    expect(root.querySelector('app-dashboard')).toBeTruthy();

    root.querySelector<HTMLButtonElement>('header button')!.click();

    await vi.waitFor(() => expect(root.querySelector('app-landing')).toBeTruthy());
    expect(router.url).toBe('/');
    expect(session.user()).toBeNull();
    expect(root.querySelector('header button')).toBeNull();
  });
});
