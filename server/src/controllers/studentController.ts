import type { Request, Response } from 'express';
import dotenv from 'dotenv';
import Student from '../models/Student';
import { decryptData, decryptFrontendData, encryptData } from '../utils/crypto';

dotenv.config();

interface EncryptedRequestBody {
  encryptedData?: string;
}

interface StudentPayload {
  fullName: string;
  email: string;
  phoneNumber: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  courseEnrolled: string;
  password: string;
}

interface LoginRequestBody {
  email?: string;
  password?: string;
}

const normalizeEmail = (email: string) => email.trim().toLowerCase();
const getDemoAdminEmail = () => process.env.DEMO_ADMIN_EMAIL ?? 'admin@example.com';
const getDemoAdminPassword = () => process.env.DEMO_ADMIN_PASSWORD ?? 'admin123';

const decryptStoredStudent = (encryptedData: string): StudentPayload => {
  const frontendEncryptedData = decryptData(encryptedData);
  return decryptFrontendData<StudentPayload>(frontendEncryptedData);
};

const findStudentByEmail = async (email: string, excludedStudentId?: string) => {
  const normalizedEmail = normalizeEmail(email);
  const students = await Student.find();

  return students.find((student) => {
    if (excludedStudentId && student._id.toString() === excludedStudentId) {
      return false;
    }

    const decryptedStudent = decryptStoredStudent(student.encryptedData);
    return normalizeEmail(decryptedStudent.email) === normalizedEmail;
  });
};

export const registerStudent = async (req: Request<unknown, unknown, EncryptedRequestBody>, res: Response) => {
  try {
    const { encryptedData } = req.body;

    if (!encryptedData) {
      return res.status(400).json({ message: 'encryptedData is required' });
    }

    const incomingStudent = decryptFrontendData<StudentPayload>(encryptedData);
    const existingStudent = await findStudentByEmail(incomingStudent.email);

    if (existingStudent) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    const doubleEncryptedData = encryptData(encryptedData);
    const student = await Student.create({ encryptedData: doubleEncryptedData });

    return res.status(201).json({ message: 'Student registered successfully', id: student._id });
  } catch (error) {
    console.error('Register student failed:', error);
    return res.status(500).json({ message: 'Failed to register student' });
  }
};

export const getStudents = async (_req: Request, res: Response) => {
  try {
    const students = await Student.find().sort({ createdAt: -1 });
    const singleEncryptedStudents = students.map((student) => ({
      _id: student._id,
      encryptedData: decryptData(student.encryptedData),
    }));

    return res.status(200).json(singleEncryptedStudents);
  } catch (error) {
    console.error('Fetch students failed:', error);
    return res.status(500).json({ message: 'Failed to fetch students' });
  }
};

export const updateStudent = async (
  req: Request<{ id: string }, unknown, EncryptedRequestBody>,
  res: Response,
) => {
  try {
    const { encryptedData } = req.body;

    if (!encryptedData) {
      return res.status(400).json({ message: 'encryptedData is required' });
    }

    const incomingStudent = decryptFrontendData<StudentPayload>(encryptedData);
    const existingStudent = await findStudentByEmail(incomingStudent.email, req.params.id);

    if (existingStudent) {
      return res.status(409).json({ message: 'Email already registered' });
    }

    const student = await Student.findByIdAndUpdate(
      req.params.id,
      { encryptedData: encryptData(encryptedData) },
      { new: true, runValidators: true },
    );

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    return res.status(200).json({ message: 'Student updated successfully' });
  } catch (error) {
    console.error('Update student failed:', error);
    return res.status(500).json({ message: 'Failed to update student' });
  }
};

export const login = async (req: Request<unknown, unknown, LoginRequestBody>, res: Response) => {
  try {
    const email = req.body.email?.trim();
    const password = req.body.password;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const demoAdminEmail = getDemoAdminEmail();
    const demoAdminPassword = getDemoAdminPassword();

    if (normalizeEmail(email) === normalizeEmail(demoAdminEmail) && password === demoAdminPassword) {
      return res.status(200).json({
        message: 'Login successful',
        user: { email: demoAdminEmail, role: 'admin' },
      });
    }

    const students = await Student.find();
    const matchingStudent = students.find((student) => {
      const decryptedStudent = decryptStoredStudent(student.encryptedData);
      return normalizeEmail(decryptedStudent.email) === normalizeEmail(email) && decryptedStudent.password === password;
    });

    if (!matchingStudent) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    return res.status(200).json({
      message: 'Login successful',
      user: { email, role: 'student' },
    });
  } catch (error) {
    console.error('Login failed:', error);
    return res.status(500).json({ message: 'Failed to login' });
  }
};

export const deleteStudent = async (req: Request<{ id: string }>, res: Response) => {
  try {
    const student = await Student.findByIdAndDelete(req.params.id);

    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }

    return res.status(200).json({ message: 'Student deleted successfully' });
  } catch (error) {
    console.error('Delete student failed:', error);
    return res.status(500).json({ message: 'Failed to delete student' });
  }
};
