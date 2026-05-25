import { Role } from '@prisma/client';

export interface UserPayload {
  id: string;
  email: string;
  role: Role;
  firstName: string;
  lastName: string;
  // add any other fields from the JWT payload
}
