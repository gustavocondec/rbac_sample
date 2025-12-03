export interface AuthResponse {
  token: string;
  expiresAt: string;
  userId: number;
  email: string;
  fullName: string;
  roles: string[];
  permissions: string[];
}
