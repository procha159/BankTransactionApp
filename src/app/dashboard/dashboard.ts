import { TitleCasePipe } from '@angular/common';
import { Component, inject } from '@angular/core';
import { Session } from '../session/session';

@Component({
  imports: [TitleCasePipe],
  selector: 'app-dashboard',
  styleUrl: './dashboard.css',
  templateUrl: './dashboard.html',
})
export class Dashboard {
  protected readonly user = inject(Session).user;
}
