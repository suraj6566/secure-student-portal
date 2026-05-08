import { Schema, model } from 'mongoose';

export interface StudentDocument {
  encryptedData: string;
  createdAt: Date;
  updatedAt: Date;
}

const studentSchema = new Schema<StudentDocument>(
  {
    encryptedData: {
      type: String,
      required: true,
    },
  },
  { timestamps: true },
);

export default model<StudentDocument>('Student', studentSchema);
