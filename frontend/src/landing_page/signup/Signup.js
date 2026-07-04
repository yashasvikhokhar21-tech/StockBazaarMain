import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:3002';

function Signup() {
    const [formData, setFormData] = useState({ email: '', username: '', password: '' });
    const [message, setMessage] = useState('');
    const [messageType, setMessageType] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        setMessageType('');
        setLoading(true);

        try {
            const response = await fetch(`${API_URL}/api/auth/signup`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (response.status === 409) {
                setMessageType('warning');
                setMessage('Account already exists! Redirecting to login...');
                setTimeout(() => navigate('/login'), 2000);
                setLoading(false);
                return;
            }

            if (!response.ok) {
                setMessageType('danger');
                setMessage(data.message || 'Signup failed.');
                setLoading(false);
                return;
            }

            setMessageType('success');
            setMessage('Signup successful! Redirecting to home...');
            setTimeout(() => navigate('/'), 2000);
        } catch (err) {
            setMessageType('danger');
            setMessage('Unable to connect to the server right now.');
            setLoading(false);
        }
    };

    return (
        <div className='container py-5'>
            <div className='row justify-content-center'>
                <div className='col-md-6 col-lg-5'>
                    <div className='card shadow-sm border-0'>
                        <div className='card-body p-4 p-md-5'>
                            <h2 className='text-center mb-4'>Create Account</h2>
                            <p className='text-muted text-center mb-4'>Start your investment journey</p>

                            {message ? (
                                <div className={`alert alert-${messageType}`} role='alert'>
                                    {message}
                                </div>
                            ) : null}

                            <form onSubmit={handleSubmit}>
                                <div className='mb-3'>
                                    <label className='form-label'>Email</label>
                                    <input
                                        type='email'
                                        name='email'
                                        className='form-control'
                                        required
                                        value={formData.email}
                                        onChange={handleChange}
                                    />
                                </div>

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
                                    {loading ? 'Creating account...' : 'Sign Up'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Signup;