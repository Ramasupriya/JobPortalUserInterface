import React, { useEffect } from 'react';
import { AppBar, Box, Toolbar } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const Login = () => {
//     const [email, setEmail] = useState('');
// const [password, setPassword] = useState('');


    const navigate = useNavigate();
    useEffect(() => {
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = 'auto';
        };
    }, []);

//     const handleLogin = async () => {
//   try {
//     const res = await axios.post('http://localhost:5063/api/Auth/Login', { email, password });
//     // Save token to localStorage/sessionStorage
//     navigate('/Admin'); // or dashboard
//   } catch (err) {
//     alert('Login failed');
//   }
// };

    return (
        <>
            <AppBar position="static" style={{ backgroundColor: '#9ECAD6' }}>
                <Toolbar style={{ minHeight: 64, display: 'flex', justifyContent: 'space-between' }}>
                    {/* Logo */}
                    <Box display="flex" alignItems="center">
                        <div style={{ height: 40, display: 'flex', alignItems: 'center' }}>
                            <img
                                src="/joblogo.png"
                                alt="Job Logo"
                                style={{
                                    height: '100%',
                                    transform: 'scale(1.5)',
                                    transformOrigin: 'left center',
                                    marginRight: 10,
                                }}
                            />
                        </div>
                    </Box>
                </Toolbar>
            </AppBar>

            {/* Background + Overlay */}
            <div
                style={{
                    backgroundImage: 'url("/signupbackground.jpg")',
                    backgroundAttachment: 'fixed',
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    height: 'calc(100vh - 64px)',
                    width: '100%',
                    position: 'relative',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                }}
            >
                {/* Overlay */}
                <div
                    style={{
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        height: '100%',
                        width: '100%',
                        backgroundColor: 'rgba(0, 0, 0, 0.5)',
                        zIndex: 1,
                    }}
                />

                {/* Glassmorphism Form */}
                <div
                    style={{
                        position: 'relative',
                        zIndex: 2,
                        backdropFilter: 'blur(10px)',
                        backgroundColor: 'rgba(255, 255, 255, 0.15)',
                        borderRadius: '16px',
                        padding: '2rem',
                        color: '#fff',
                        width: '90%',
                        maxWidth: '400px',
                        boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)',
                        border: '1px solid rgba(255, 255, 255, 0.3)',
                        textAlign: 'center',
                    }}
                >
                    <h2 style={{ marginBottom: '1rem' }}>Login</h2>


                    <div style={{ position: 'relative', width: '100%' }}>
                        <input
                            type="email"
                            placeholder="Email"
                            style={{
                                width: '100%',
                                padding: '10px',
                                margin: '10px 0',
                                borderRadius: '8px',
                                border: 'none',
                                outline: 'none',
                            }}
                        />
                        <img
                            src="/emailicon.png" 
                            alt="User Icon"
                            style={{
                                position: 'absolute',
                                right: '10px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                height: '20px',
                                width: '20px',
                                pointerEvents: 'none',
                                opacity: 0.6,
                            }}
                        />
                    </div>

                    <div style={{ position: 'relative', width: '100%' }}>
                        <input
                            type="password"
                            placeholder="Password"
                            style={{
                                width: '100%',
                                padding: '10px',
                                margin: '10px 0',
                                borderRadius: '8px',
                                border: 'none',
                                outline: 'none',
                            }}
                        />
                        <img
                            src="/passwordicon.png" // your Flaticon image path
                            alt="User Icon"
                            style={{
                                position: 'absolute',
                                right: '10px',
                                top: '50%',
                                transform: 'translateY(-50%)',
                                height: '20px',
                                width: '20px',
                                pointerEvents: 'none',
                                opacity: 0.6,
                            }}
                        />
                    </div>


                    <div style={{ position: 'relative', width: '100%' }}>
                        <button
                            style={{
                                width: '100%',
                                padding: '10px',
                                marginTop: '1rem',
                                backgroundColor: '#9ECAD6',
                                border: 'none',
                                borderRadius: '8px',
                                color: '#000',
                                fontWeight: 'bold',
                                cursor: 'pointer',
                            }}
                        >
                            Login
                        </button>
                    </div>

                    <div style={{ marginTop: '1rem', color: '#fff', fontSize: '14px' }}>
                        Don't have an account?{' '}
                        <span
                            style={{
                                color: '#FFD700',
                                cursor: 'pointer',
                                textDecoration: 'underline',
                            }}
                            onClick={() => navigate('/Signup')}
                        >
                            Signup
                        </span>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Login;
