export type Gender = 'Male' | 'Female' | 'Other';

export interface StudentFormValues {
  fullName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  gender: Gender;
  address: string;
  courseEnrolled: string;
  password: string;
}

export interface Student extends StudentFormValues {
  _id: string;
  createdAt: string;
  updatedAt: string;
}

export interface EncryptedPayload {
  _id: string;
  encryptedData: string;
}
