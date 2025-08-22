import React, { useState, useEffect } from 'react';
import { useSignInEmailPassword, useSignUpEmailPassword } from '@nhost/react';
import { nhost } from '../config';

export function Auth() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isSignUp, setIsSignUp] = useState(false);
    const [connectionStatus, setConnectionStatus] = useState('checking');

    const { signInEmailPassword, error: signInError, loading: signInLoading } = useSignInEmailPassword();
    const { signUpEmailPassword, error: signUpError, loading: signUpLoading } = useSignUpEmailPassword();

    // Test connection on component mount
    useEffect(() => {
        const testConnection = async () => {
            try {
                const session = await nhost.auth.getSession();
                setConnectionStatus(session ? 'connected' : 'disconnected');
            } catch (error) {
                setConnectionStatus('error');
                console.error('Connection test failed:', error);
            }
        };

        testConnection();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            if (isSignUp) {
                await signUpEmailPassword(email, password);
            } else {
                await signInEmailPassword(email, password);
            }
        } catch (error) {
            console.error('Auth error:', error);
        }
    };

    const error = signInError || signUpError;
    const loading = signInLoading || signUpLoading;

    return (
        <div style={{ padding: '20px', maxWidth: '400px', margin: '0 auto' }}>
            <h2>{isSignUp ? 'Sign Up' : 'Sign In'}</h2>

            {/* Connection Status */}
            <div style={{
                padding: '10px',
                marginBottom: '15px',
                borderRadius: '4px',
                backgroundColor: connectionStatus === 'connected' ? '#d4edda' :
                    connectionStatus === 'error' ? '#f8d7da' : '#fff3cd',
                color: connectionStatus === 'connected' ? '#155724' :
                    connectionStatus === 'error' ? '#721c24' : '#856404',
                border: `1px solid ${connectionStatus === 'connected' ? '#c3e6cb' :
                    connectionStatus === 'error' ? '#f5c6cb' : '#ffeeba'}`
            }}>
                Status: {connectionStatus.toUpperCase()}
                {connectionStatus === 'error' && (
                    <div style={{ marginTop: '5px', fontSize: '14px' }}>
                        Check console (F12) for details
                    </div>
                )}
            </div>

            {error && (
                <div style={{ color: 'red', marginBottom: '15px', padding: '10px', border: '1px solid red' }}>
                    Error: {error.message}
                </div>
            )}

            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '15px' }}>
                    <label>Email:</label>
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                    />
                </div>

                <div style={{ marginBottom: '15px' }}>
                    <label>Password:</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        style={{ width: '100%', padding: '8px', marginTop: '5px' }}
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading || connectionStatus === 'error'}
                    style={{
                        width: '100%',
                        padding: '10px',
                        backgroundColor: (loading || connectionStatus === 'error') ? '#ccc' : '#007bff',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px'
                    }}
                >
                    {loading ? 'Loading...' : (isSignUp ? 'Sign Up' : 'Sign In')}
                </button>
            </form>

            <p style={{ marginTop: '15px' }}>
                {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
                <button
                    type="button"
                    onClick={() => setIsSignUp(!isSignUp)}
                    style={{ background: 'none', border: 'none', color: '#007bff', cursor: 'pointer' }}
                >
                    {isSignUp ? 'Sign In' : 'Sign Up'}
                </button>
            </p>
        </div>
    );
}