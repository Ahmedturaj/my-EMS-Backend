export interface IUser {
  firstName: string;
  lastName?: string;
  userId?:string;
  email: string;
  password: string;
  role: 'superAdmin' | 'guest' | 'student' | 'teacher' | 'admin';
  profileImage?: string;
  bio?: string;
  phone?: string;
  location?: string;
  otp?: string;
  otpExpiry?: Date;
  verified?: boolean;
  stripeAccountId?: string;
}
