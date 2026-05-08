import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { FaSave, FaTimes } from 'react-icons/fa';
import type { Student, StudentFormValues } from '../types/student';

interface StudentFormProps {
  editingStudent: Student | null;
  isSubmitting: boolean;
  onCancelEdit: () => void;
  onSubmitStudent: (values: StudentFormValues) => Promise<void>;
}

const defaultValues: StudentFormValues = {
  fullName: '',
  email: '',
  phoneNumber: '',
  dateOfBirth: '',
  gender: 'Male',
  address: '',
  courseEnrolled: '',
  password: '',
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[0-9+\-\s()]{7,20}$/;

const StudentForm = ({ editingStudent, isSubmitting, onCancelEdit, onSubmitStudent }: StudentFormProps) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<StudentFormValues>({ defaultValues });

  useEffect(() => {
    reset(editingStudent ?? defaultValues);
  }, [editingStudent, reset]);

  const handleValidSubmit = async (values: StudentFormValues) => {
    await onSubmitStudent(values);
    reset(defaultValues);
  };

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-slate-950">
          {editingStudent ? 'Edit Student' : 'Register Student'}
        </h2>
        <p className="text-sm text-slate-500">Student records are encrypted before leaving the browser.</p>
      </div>

      <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit(handleValidSubmit)}>
        <div>
          <label className="form-label" htmlFor="fullName">
            Full Name
          </label>
          <input id="fullName" className="form-input" {...register('fullName', { required: 'Full name is required' })} />
          {errors.fullName && <p className="form-error">{errors.fullName.message}</p>}
        </div>

        <div>
          <label className="form-label" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            className="form-input"
            type="email"
            {...register('email', {
              required: 'Email is required',
              pattern: { value: emailPattern, message: 'Enter a valid email address' },
            })}
          />
          {errors.email && <p className="form-error">{errors.email.message}</p>}
        </div>

        <div>
          <label className="form-label" htmlFor="phoneNumber">
            Phone Number
          </label>
          <input
            id="phoneNumber"
            className="form-input"
            {...register('phoneNumber', {
              required: 'Phone number is required',
              pattern: { value: phonePattern, message: 'Enter a valid phone number' },
            })}
          />
          {errors.phoneNumber && <p className="form-error">{errors.phoneNumber.message}</p>}
        </div>

        <div>
          <label className="form-label" htmlFor="dateOfBirth">
            Date of Birth
          </label>
          <input
            id="dateOfBirth"
            className="form-input"
            type="date"
            {...register('dateOfBirth', { required: 'Date of birth is required' })}
          />
          {errors.dateOfBirth && <p className="form-error">{errors.dateOfBirth.message}</p>}
        </div>

        <div>
          <label className="form-label" htmlFor="gender">
            Gender
          </label>
          <select id="gender" className="form-input" {...register('gender', { required: 'Gender is required' })}>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          {errors.gender && <p className="form-error">{errors.gender.message}</p>}
        </div>

        <div>
          <label className="form-label" htmlFor="courseEnrolled">
            Course Enrolled
          </label>
          <input
            id="courseEnrolled"
            className="form-input"
            {...register('courseEnrolled', { required: 'Course enrolled is required' })}
          />
          {errors.courseEnrolled && <p className="form-error">{errors.courseEnrolled.message}</p>}
        </div>

        <div className="md:col-span-2">
          <label className="form-label" htmlFor="address">
            Address
          </label>
          <textarea
            id="address"
            className="form-input min-h-24 resize-y"
            {...register('address', { required: 'Address is required' })}
          />
          {errors.address && <p className="form-error">{errors.address.message}</p>}
        </div>

        <div className="md:col-span-2">
          <label className="form-label" htmlFor="password">
            Password
          </label>
          <input
            id="password"
            className="form-input"
            type="password"
            {...register('password', {
              required: 'Password is required',
              minLength: { value: 6, message: 'Password must be at least 6 characters' },
            })}
          />
          {errors.password && <p className="form-error">{errors.password.message}</p>}
        </div>

        <div className="flex flex-col gap-3 md:col-span-2 sm:flex-row">
          <button className="primary-button" type="submit" disabled={isSubmitting}>
            <FaSave />
            {isSubmitting ? 'Saving...' : editingStudent ? 'Update Student' : 'Create Student'}
          </button>
          {editingStudent && (
            <button className="secondary-button" type="button" onClick={onCancelEdit}>
              <FaTimes />
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
};

export default StudentForm;
