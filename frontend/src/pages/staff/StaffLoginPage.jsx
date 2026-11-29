import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';

function StaffLoginPage() {

    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const { setUser } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async (event) => {
        event.preventDefault();

        try {
            const response = await fetch('http://localhost:3000/api/users/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    username,
                    password,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Login failed.');
            }

            setUser({
                username: data.username,
                role: data.role,
                token: data.token,
            });

            navigate('/staff');

        } catch (error) {
            console.error('Login error:', error.message);
        }
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center bg-stone-950 px-4">
            <div className="w-full max-w-md border border-stone-700 bg-stone-900 p-8">
                <h1 className="mb-2 text-center font-serif text-3xl text-amber-200">
                    Staff login
                </h1>

                <p className="mb-8 text-center text-stone-400">
                    Sign in to manage the cinema
                </p>

                <form onSubmit={handleLogin} className="flex flex-col gap-5">
                    <div className="flex flex-col gap-2">
                        <label htmlFor="username" className="text-sm text-stone-300">
                            Username
                        </label>
                        <input
                            id="username"
                            name="username"
                            type="text"
                            autoComplete="username"
                            value={username}
                            onChange={(event) => setUsername(event.target.value)}
                            className="border border-stone-700 bg-stone-950 px-4 py-3 text-stone-100 outline-none focus:border-amber-200"
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label htmlFor="password" className="text-sm text-stone-300">
                            Password
                        </label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            className="border border-stone-700 bg-stone-950 px-4 py-3 text-stone-100 outline-none focus:border-amber-200"
                        />
                    </div>

                    <button
                        type="submit"
                        className="mt-3 bg-amber-200 px-4 py-3 font-medium text-stone-950 transition hover:bg-amber-100"
                    >
                        Log in
                    </button>
                </form>

                <p className="mt-8 text-center text-sm text-stone-500">
                    Cinema Booking – Staff Area
                </p>
            </div>

            <Link
                to="/"
                className="mt-6 text-sm text-stone-400 transition hover:text-amber-200"
            >
                ← Back to cinema
            </Link>

        </div>
    );
}

export default StaffLoginPage;