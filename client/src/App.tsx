import { useCallback, useEffect, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import LoginForm from './components/LoginForm';
import StudentForm from './components/StudentForm';
import StudentList from './components/StudentList';
import type { LoginResponse } from './services/api';
import { deleteStudent, getStudents, registerStudent, updateStudent } from './services/api';
import type { Student, StudentFormValues } from './types/student';
import { decryptData, encryptData } from './utils/crypto';

const App = () => {
  const [students, setStudents] = useState<Student[]>([]);
  const [editingStudent, setEditingStudent] = useState<Student | null>(null);
  const [loggedInUser, setLoggedInUser] = useState<LoginResponse['user'] | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const loadStudents = useCallback(async () => {
    setIsLoading(true);
    try {
      const encryptedStudents = await getStudents();
      const decryptedStudents = encryptedStudents.map((item) => ({
        ...decryptData<StudentFormValues>(item.encryptedData),
        _id: item._id,
        createdAt: '',
        updatedAt: '',
      }));
      setStudents(decryptedStudents);
    } catch (error) {
      console.error(error);
      toast.error('Unable to load student records.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadStudents();
  }, [loadStudents]);

  const handleSubmitStudent = async (values: StudentFormValues) => {
    setIsSubmitting(true);
    try {
      const encryptedData = encryptData(values);

      if (editingStudent) {
        await updateStudent(editingStudent._id, encryptedData);
        toast.success('Student updated successfully.');
      } else {
        await registerStudent(encryptedData);
        toast.success('Student registered successfully.');
      }

      setEditingStudent(null);
      await loadStudents();
    } catch (error) {
      console.error(error);
      if (
        typeof error === 'object' &&
        error !== null &&
        'response' in error &&
        typeof error.response === 'object' &&
        error.response !== null &&
        'data' in error.response &&
        typeof error.response.data === 'object' &&
        error.response.data !== null &&
        'message' in error.response.data &&
        typeof error.response.data.message === 'string'
      ) {
        toast.error(error.response.data.message);
      } else {
        toast.error('Unable to save student record.');
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    const shouldDelete = window.confirm('Delete this encrypted student record?');
    if (!shouldDelete) return;

    try {
      await deleteStudent(id);
      toast.success('Student deleted successfully.');
      await loadStudents();
    } catch (error) {
      console.error(error);
      toast.error('Unable to delete student record.');
    }
  };

  return (
    <main className="min-h-screen bg-slate-100 text-slate-900">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 lg:px-8">
        <header className="rounded-lg bg-slate-950 p-6 text-white shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-wide text-emerald-300">Secure Student Portal</p>
          <div className="mt-2 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <h1 className="text-3xl font-bold sm:text-4xl">Double AES encrypted student management</h1>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300">
                Register, edit, and manage student records while keeping MongoDB data encrypted at rest.
              </p>
            </div>
            <div className="rounded-md border border-slate-700 px-4 py-3 text-sm text-slate-300">
              Frontend AES + Backend AES
            </div>
          </div>
        </header>

        <div className="grid gap-6 lg:grid-cols-[380px_1fr]">
          <div className="space-y-6">
            <LoginForm onLoginSuccess={setLoggedInUser} />
            {loggedInUser && (
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                Logged in as <span className="font-semibold">{loggedInUser.email}</span> ({loggedInUser.role})
              </div>
            )}
            <StudentForm
              editingStudent={editingStudent}
              isSubmitting={isSubmitting}
              onCancelEdit={() => setEditingStudent(null)}
              onSubmitStudent={handleSubmitStudent}
            />
          </div>
          <StudentList isLoading={isLoading} students={students} onEdit={setEditingStudent} onDelete={handleDelete} />
        </div>
      </div>
      <ToastContainer position="top-right" autoClose={2500} theme="colored" />
    </main>
  );
};

export default App;
