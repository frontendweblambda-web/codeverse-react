export type Login = {
  email: string;
  password: string;
};

export type Tokens = {
  accessToken: string;
  refreshToken: string;
};

export type User = {
  id: string;
  name: string;
  email: string;
  isNewUser: boolean;
  roles: { name: string; permissions: string[] }[];
};

export type AuthResponse = {
  expiresAt: number;
  user: User;
  tokens: Tokens;
};
