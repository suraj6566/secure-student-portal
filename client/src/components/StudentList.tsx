import { FaEdit, FaTrash } from 'react-icons/fa';
import type { Student } from '../types/student';

interface StudentListProps {
  isLoading: boolean;
  students: Student[];
  onEdit: (student: Student) => void;
  onDelete: (id: string) => Promise<void>;
}

const StudentList = ({ isLoading, students, onEdit, onDelete }: StudentListProps) => {
  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-xl font-semibold text-slate-950">Student Directory</h2>
          <p className="text-sm text-slate-500">Fetched records are decrypted in the browser for display.</p>
        </div>
        <span className="text-sm font-medium text-slate-600">{students.length} records</span>
      </div>

      {isLoading ? (
        <div className="rounded-md border border-dashed border-slate-300 p-8 text-center text-slate-500">
          Loading encrypted records...
        </div>
      ) : students.length === 0 ? (
        <div className="rounded-md border border-dashed border-slate-300 p-8 text-center text-slate-500">
          No students registered yet.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
              <tr>
                <th className="px-4 py-3">Student</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Course</th>
                <th className="px-4 py-3">Gender</th>
                <th className="px-4 py-3">DOB</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {students.map((student) => (
                <tr className="align-top" key={student._id}>
                  <td className="px-4 py-4">
                    <div className="font-semibold text-slate-950">{student.fullName}</div>
                    <div className="text-slate-500">{student.email}</div>
                    <div className="mt-1 max-w-xs text-slate-500">{student.address}</div>
                  </td>
                  <td className="px-4 py-4 text-slate-700">{student.phoneNumber}</td>
                  <td className="px-4 py-4 text-slate-700">{student.courseEnrolled}</td>
                  <td className="px-4 py-4 text-slate-700">{student.gender}</td>
                  <td className="px-4 py-4 text-slate-700">{student.dateOfBirth}</td>
                  <td className="px-4 py-4">
                    <div className="flex justify-end gap-2">
                      <button
                        aria-label="Edit student"
                        className="icon-button text-sky-700"
                        type="button"
                        onClick={() => onEdit(student)}
                      >
                        <FaEdit />
                      </button>
                      <button
                        aria-label="Delete student"
                        className="icon-button text-rose-700"
                        type="button"
                        onClick={() => onDelete(student._id)}
                      >
                        <FaTrash />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default StudentList;
