
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { Mail, CheckCircle, Loader2 } from 'lucide-react';

export function VerifyEmail() {
    const { currentUser, verifyEmail, logout } = useAuth();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleResend = async () => {
        try {
            setMessage('');
            setError('');
            setLoading(true);
            if (currentUser) {
                await verifyEmail(currentUser);
                setMessage('Verification email sent! Please check your inbox.');
            }
        } catch (err) {
            setError('Failed to send verification email. Please try again later.');
            console.error(err);
        }
        setLoading(false);
    };

    const handleLogout = async () => {
        try {
            await logout();
            navigate("/signin");
        } catch (err) {
            console.error("Failed to login", err);
        }
    }

    // If user verified email manually in another tab, they might need to refresh or re-login.
    // We can add a "I've verified" button that reloads the user.
    const checkVerification = async () => {
        window.location.reload();
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
            <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md border border-slate-100 text-center">
                <div className="mx-auto w-16 h-16 bg-indigo-50 rounded-full flex items-center justify-center mb-6">
                    <Mail className="w-8 h-8 text-indigo-600" />
                </div>

                <h1 className="text-2xl font-bold text-slate-900 mb-2">Verify your email</h1>
                <p className="text-slate-600 mb-8">
                    We've sent a verification email to <strong>{currentUser?.email}</strong>.<br />
                    Please verify your email address to access the dashboard.
                </p>

                {message && (
                    <div className="bg-green-50 text-green-700 p-3 rounded-lg mb-6 text-sm flex items-center justify-center gap-2">
                        <CheckCircle className="w-4 h-4" /> {message}
                    </div>
                )}

                {error && (
                    <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-6 text-sm">
                        {error}
                    </div>
                )}

                <div className="space-y-4">
                    <button
                        onClick={checkVerification}
                        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 rounded-lg transition-colors"
                    >
                        I've Verified My Email
                    </button>

                    <button
                        onClick={handleResend}
                        disabled={loading}
                        className="w-full bg-white border border-slate-200 text-slate-700 hover:bg-slate-50 font-semibold py-3 rounded-lg transition-colors flex items-center justify-center"
                    >
                        {loading ? <Loader2 className="animate-spin mr-2" size={20} /> : "Resend Verification Email"}
                    </button>

                    <button
                        onClick={handleLogout}
                        className="text-sm text-slate-500 hover:text-slate-700 underline"
                    >
                        Sign Out
                    </button>
                </div>
            </div>
        </div>
    );
}
