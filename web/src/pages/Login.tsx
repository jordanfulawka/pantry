import { useEffect, useState, type ChangeEvent } from 'react';

interface FormData {
  name?: string;
  email?: string;
  password?: string;
}

function Login() {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    password: '',
  });

  useEffect(() => {
    console.log(formData);
  }, [formData]);

  function handleChange(e: ChangeEvent<HTMLInputElement>) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  }

  return (
    <div>
      <form>
        <input
          type='text'
          name='name'
          value={formData.name}
          onChange={handleChange}
        />
        <input
          type='text'
          name='email'
          value={formData.email}
          onChange={handleChange}
        />
        <input
          type='password'
          name='password'
          value={formData.password}
          onChange={handleChange}
        />
      </form>
    </div>
  );
}

export default Login;
