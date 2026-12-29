import { useState, type ChangeEvent } from 'react';
import { login } from '../api/auth';
import { Link, useNavigate } from 'react-router';
import { useAuth } from '../contexts/AuthContext';

interface FormData {
  name?: string;
  email?: string;
  password?: string;
}

function LoginPage() {
  const [formData, setFormData] = useState<FormData>({
    email: '',
    password: '',
  });

  const { setSession } = useAuth();
  const navigate = useNavigate();

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault();
    try {
      if (
        typeof formData.email === 'string' &&
        typeof formData.password === 'string'
      ) {
        const token = await login(formData.email, formData.password);
        setSession(token);
        navigate('/households', { replace: true });
      }
    } catch (e) {
      console.error(e);
    }
  }

  const inputStyle = `border border-black`;

  return (
    <div>
      <form className='w-150 m-auto' onSubmit={handleSubmit}>
        <div className='flex flex-col'>
          <label>Email</label>
          <input
            type='text'
            name='email'
            value={formData.email}
            onChange={handleChange}
            className={inputStyle}
          />
        </div>
        <div className='flex flex-col'>
          <label>Password</label>
          <input
            type='password'
            name='password'
            value={formData.password}
            onChange={handleChange}
            className={inputStyle}
          />
        </div>
        <button>Submit</button>
        <div>
          <p>
            No account?{' '}
            <Link type='button' to='/register' className='underline'>
              Create one!
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}

export default LoginPage;
