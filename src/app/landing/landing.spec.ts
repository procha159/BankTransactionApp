import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { Session } from '../session/session';
import { USERS } from '../session/user';
import { Landing } from './landing';

describe('Landing', () => {
  let fixture: ComponentFixture<Landing>;
  let page: HTMLElement;
  let select: HTMLSelectElement;
  let navigate: ReturnType<typeof vi.spyOn>;

  beforeEach(async () => {
    navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    fixture = TestBed.createComponent(Landing);
    await fixture.whenStable();
    page = fixture.nativeElement;
    select = page.querySelector('select')!;
  });

  async function pressLogin(): Promise<void> {
    page.querySelector('button')!.click();
    await fixture.whenStable();
  }

  it('should welcome the user and explain the application', () => {
    expect(page.querySelector('h1')?.textContent).toContain('Welcome');
    expect(page.querySelector('p')?.textContent).toContain('Submit and approve');
  });

  it('should offer both users with neither selected', () => {
    const options = Array.from(select.options, (option) => option.textContent);

    expect(options).toEqual(['Select a user', 'User Submitter', 'User Approver']);
    expect(select.value).toBe('');
  });

  it('should ask for a user when login is pressed without one', async () => {
    await pressLogin();

    expect(page.querySelector('[role="alert"]')?.textContent).toContain('Select a user to log in.');
    expect(TestBed.inject(Session).user()).toBeNull();
    expect(navigate).not.toHaveBeenCalled();
  });

  it.each(USERS)('should log in as $name and open the dashboard', async (user) => {
    select.value = user.role;
    select.dispatchEvent(new Event('input', { bubbles: true }));
    select.dispatchEvent(new Event('change', { bubbles: true }));

    await pressLogin();

    expect(TestBed.inject(Session).user()).toEqual(user);
    expect(navigate).toHaveBeenCalledWith(['/dashboard']);
  });
});
