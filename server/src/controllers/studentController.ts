import type { Request, Response } from 'express';
import Student from '../models/Student';
import { decryptData, encryptData } from '../utils/crypto';

interface EncryptedRequestBody {
  encryptedData?: string;
}

export const registerStudent = async (req: Request<unknown, unknown, EncryptedRequestBody>, res: Response) => {
  try {
    const { encryptedData } = req.body;

    if (!encryptedData) {
      return res.status(400).json({ message: 'encryptedData is required' });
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
