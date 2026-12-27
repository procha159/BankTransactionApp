export type Role = 'submitter' | 'approver';

export interface User {
  readonly name: string;
  readonly role: Role;
}

export const USERS: readonly User[] = [
  { name: 'User Submitter', role: 'submitter' },
  { name: 'User Approver', role: 'approver' },
];
