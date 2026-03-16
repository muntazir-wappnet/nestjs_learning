export type CreateUserParams = {
  username: string;
  email: string;
  password: string;
  role?: UserRole;
};

export type UpdateUserParams = {
  username?: string;
  email?: string;
  password?: string;
  role?: UserRole;
};

export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
  VENDOR = 'vendor',
}
