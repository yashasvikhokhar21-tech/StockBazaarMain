import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3002';

function Login() {
    const [formData, setFormData] = useState({ username: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/api/auth/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (!response.ok) {
                setError(data.message || 'Wrong username or password. Try again.');
                setLoading(false);
                return;
            }

            localStorage.setItem('zerodha_token', data.token);
            localStorage.setItem('zerodha_user', data.username);
            navigate('/');
        } catch (err) {
            setError('Unable to connect to the server right now.');
            setLoading(false);
        }
    };

    return (
        <div className='container py-5'>
            <div className='row justify-content-center'>
                <div className='col-md-6 col-lg-5'>
                    <div className='card shadow-sm border-0'>
                        <div className='card-body p-4 p-md-5'>
                            <h2 className='text-center mb-4'>Login</h2>
                            <p className='text-muted text-center mb-4'>Continue to your Zerodha account</p>

                            {error ? (
                                <div className='alert alert-danger' role='alert'>
                                    {error}
                                </div>
                            ) : null}

                            <form onSubmit={handleSubmit}>
                                <div className='mb-3'>
                                    <label className='form-label'>Username</label>
                                    <input
                                        type='text'
                                        name='username'
                                        className='form-control'
                                        required
                                        value={formData.username}
                                        onChange={handleChange}
                                    />
                                </div>

                                <div className='mb-4'>
                                    <label className='form-label'>Password</label>
                                    <input
                                        type='password'
                                        name='password'
                                        className='form-control'
                                        required
                                        value={formData.password}
                                        onChange={handleChange}
                                    />
                                </div>

                                <button className='btn btn-primary w-100' type='submit' disabled={loading}>
                                    {loading ? 'Logging in...' : 'Login'}
                                </button>
                            </form>

                            <p className='text-center mt-3 mb-0'>
                                <Link to='/signup'>Don't have an account? Sign Up</Link>
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Login;
