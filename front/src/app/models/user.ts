export interface User {
  id: number;
  email: string;
  fullName: string;
  enabled: boolean;
  createdAt: string;
  roles: string[];
  permissions: string[];
}
