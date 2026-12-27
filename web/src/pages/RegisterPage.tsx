import { useState, type ChangeEvent } from 'react';
import { register } from '../api/auth';
import { Link } from 'react-router';

interface FormData {
  name?: string;
  email?: string;
  password?: string;
}

function RegisterPage() {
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
      if (
        typeof formData.name === 'string' &&
        typeof formData.email === 'string' &&
        typeof formData.password === 'string'
      ) {
        await register(formData.name, formData.email, formData.password);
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
          <label>Name</label>
          <input
            type='text'
            name='name'
            value={formData.name}
            onChange={handleChange}
            className={inputStyle}
          />
        </div>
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
            Already have an account?{' '}
            <Link type='button' to='/login' className='underline'>
              Log in here
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
}

export default RegisterPage;
