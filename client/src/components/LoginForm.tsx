import { useForm } from 'react-hook-form';
import { FaLock, FaSignInAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';

interface LoginValues {
  email: string;
  password: string;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const LoginForm = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<LoginValues>();

  const onSubmit = (values: LoginValues) => {
    toast.success(`Welcome, ${values.email}`);
    reset();
  };

  return (
    <section className="rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
      <div className="mb-5 flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-md bg-emerald-100 text-emerald-700">
          <FaLock />
        </div>
        <div>
          <h2 className="text-xl font-semibold text-slate-950">Portal Login</h2>
          <p className="text-sm text-slate-500">Validate user credentials before portal access.</p>
        </div>
      </div>

      <form className="space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label className="form-label" htmlFor="login-email">
            Email
          </label>
          <input
            id="login-email"
            className="form-input"
            type="email"
            placeholder="admin@example.com"
            {...register('email', {
              required: 'Email is required',
              pattern: { value: emailPattern, message: 'Enter a valid email address' },
            })}
          />
          {errors.email && <p className="form-error">{errors.email.message}</p>}
        </div>

        <div>
          <label className="form-label" htmlFor="login-password">
            Password
          </label>
          <input
            id="login-password"
            className="form-input"
            type="password"
            placeholder="Minimum 6 characters"
            {...register('password', {
              required: 'Password is required',
              minLength: { value: 6, message: 'Password must be at least 6 characters' },
            })}
          />
          {errors.password && <p className="form-error">{errors.password.message}</p>}
        </div>

        <button className="primary-button w-full" type="submit">
          <FaSignInAlt />
          Login
        </button>
      </form>
    </section>
  );
};

export default LoginForm;
