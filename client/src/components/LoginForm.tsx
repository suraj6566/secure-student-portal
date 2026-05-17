import { useForm } from 'react-hook-form';
import { FaLock, FaSignInAlt } from 'react-icons/fa';
import { toast } from 'react-toastify';
import { loginUser, type LoginResponse } from '../services/api';

interface LoginValues {
  email: string;
  password: string;
}

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

interface LoginFormProps {
  onLoginSuccess: (user: LoginResponse['user']) => void;
}

const getErrorMessage = (error: unknown) => {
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
    return error.response.data.message;
  }

  return 'Unable to login. Please try again.';
};

const LoginForm = ({ onLoginSuccess }: LoginFormProps) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
    setValue,
  } = useForm<LoginValues>();

  const fillDemoLogin = () => {
    setValue('email', 'admin@example.com', { shouldValidate: true });
    setValue('password', 'admin123', { shouldValidate: true });
  };

  const onSubmit = async (values: LoginValues) => {
    try {
      const response = await loginUser(values);
      toast.success(response.message);
      onLoginSuccess(response.user);
      reset();
    } catch (error) {
      toast.error(getErrorMessage(error));
    }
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

      <div className="mb-5 rounded-md border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
        <div className="font-semibold">Demo login</div>
        <div className="mt-2 space-y-1">
          <p>
            Email:{' '}
            <a className="font-medium underline" href="mailto:admin@example.com">
              admin@example.com
            </a>
          </p>
          <p>
            Password: <span className="font-medium">admin123</span>
          </p>
        </div>
        <button className="secondary-button mt-3 w-full border-emerald-300 bg-white text-emerald-800 hover:bg-emerald-100" type="button" onClick={fillDemoLogin}>
          Use Demo Login
        </button>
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

        <button className="primary-button w-full" type="submit" disabled={isSubmitting}>
          <FaSignInAlt />
          {isSubmitting ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </section>
  );
};

export default LoginForm;
