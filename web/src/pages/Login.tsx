import { useState, type ChangeEvent } from 'react';
import { login, register } from '../api/auth';

interface FormData {
  name?: string;
  email?: string;
  password?: string;
}

function Login() {
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
  });

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  async function handleSubmit(e: React.SubmitEvent) {
    e.preventDefault();
    try {
      if (mode === 'login') {
        if (
          typeof formData.email === 'string' &&
          typeof formData.password === 'string'
        ) {
          await login(formData.email, formData.password);
        }
      } else if (mode === 'register') {
        if (
          typeof formData.name === 'string' &&
          typeof formData.email === 'string' &&
          typeof formData.password === 'string'
        ) {
          await register(formData.name, formData.email, formData.password);
        }
      }
    } catch (e) {
      console.error(e);
    }
  }

  const inputStyle = `border border-black`;

  return (
    <div>
      <form className='w-150 m-auto' onSubmit={handleSubmit}>
        {mode === 'register' && (
          <div className='flex flex-col'>
            <label>Name</label>
            <input
              type='text'
              name='name'
              value={formData.name}
              onChange={handleChange}
              className={inputStyle}
            />
          </div>
        )}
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
        {mode === 'login' ? (
          <div>
            <p>
              No account?{' '}
              <button
                type='button'
                onClick={() => setMode('register')}
                className='underline'
              >
                Create one!
              </button>
            </p>
          </div>
        ) : (
          <div>
            <p>
              Already have an account?{' '}
              <button
                type='button'
                onClick={() => setMode('login')}
                className='underline'
              >
                Log in here
              </button>
            </p>
          </div>
        )}
      </form>
    </div>
  );
}

export default Login;
