import { randomUUID } from 'node:crypto';

export const PASSWORD = 'Test@1234';

/** A new account for every call, so tests never see each other's tasks. */
export const newEmail = () => `tester-${randomUUID()}@example.test`;

export const AUTH_FILE = 'playwright/.auth/user.json';
