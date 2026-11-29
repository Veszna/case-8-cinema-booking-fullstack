
import { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import StaffLayout from '../../components/staff/StaffLayout';

function StaffUsersPage() {
    const { user } = useAuth();

    const [users, setUsers] = useState([]);
    const [error, setError] = useState('');
    const [formError, setFormError] = useState('');
    const [loading, setLoading] = useState(true);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('cashier');

    useEffect(() => {
        async function fetchUsers() {
            try {
                const response = await fetch('http://localhost:3000/api/users', {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                });

                if (!response.ok) {
                    throw new Error('Could not retrieve staff.');
                }

                const data = await response.json();
                setUsers(data);

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        }

        fetchUsers();
    }, [user.token]);

    async function handleCreateUser(event) {
        event.preventDefault();
        setFormError('');

        try {
            const response = await fetch('http://localhost:3000/api/users', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
                body: JSON.stringify({
                    username,
                    password,
                    role,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Could not create user.');
            }

            setUsers((previousUsers) => [...previousUsers, data]);

            setUsername('');
            setPassword('');
            setRole('cashier');

        } catch (error) {
            setFormError(error.message);
        }
    }

    async function handleDeleteUser(userId) {
        const confirmed = window.confirm('Are you sure you want to delete this staff member?');

        if (!confirmed) return;

        try {
            const response = await fetch(`http://localhost:3000/api/users/${userId}`, {
                method: 'DELETE',
                headers: {
                    Authorization: `Bearer ${user.token}`,
                },
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || 'Could not delete user.');
            }

            setUsers((previousUsers) =>
                previousUsers.filter((staffUser) => staffUser._id !== userId)
            );

        } catch (error) {
            setFormError(error.message);
        }
    }

    if (loading) {
        return <StaffLayout><p>Loading staff...</p></StaffLayout>;
    }

    if (error) {
        return <StaffLayout><p>{error}</p></StaffLayout>;
    }

    return (
        <StaffLayout>
            <h2 className="mb-6 font-serif text-3xl text-amber-200">
                Manage Staff
            </h2>


            <form onSubmit={handleCreateUser} className="mb-10 max-w-xl border border-stone-800 bg-stone-900 p-6">
                <h3 className="mb-5 font-serif text-xl text-amber-200">
                    Add Staff Member
                </h3>

                <div className="mb-4">
                    <label className="mb-2 block text-sm text-stone-300">
                        Username
                    </label>
                    <input
                        type="text"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100 outline-none focus:border-amber-200"
                    />
                </div>

                <div className="mb-4">
                    <label className="mb-2 block text-sm text-stone-300">
                        Password
                    </label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        className="w-full border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100 outline-none focus:border-amber-200"
                    />
                </div>

                <div className="mb-6">
                    <label className="mb-2 block text-sm text-stone-300">
                        Role
                    </label>
                    <select
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full border border-stone-700 bg-stone-950 px-3 py-2 text-stone-100 outline-none focus:border-amber-200"
                    >
                        <option value="cashier">Cashier</option>
                        <option value="admin">Admin</option>
                    </select>
                </div>

                {formError && (
                    <p className="mb-4 text-sm text-red-400">
                        {formError}
                    </p>
                )}

                <button
                    type="submit"
                    className="border border-amber-800 px-5 py-2 text-sm text-amber-200 transition hover:border-amber-400"
                >
                    Add Staff Member
                </button>
            </form>


            <p className="mb-4 text-sm text-stone-400">
                Number of staff members: {users.length}
            </p>

            <div className="space-y-4">
                {users.map((staffUser) => (
                    <article
                        key={staffUser._id}
                        className="border border-stone-800 bg-stone-900 p-5"
                    >
                        <h3 className="font-serif text-xl text-amber-200">
                            {staffUser.username}
                        </h3>

                        <p className="mt-1 text-sm text-stone-400">
                            Role: {staffUser.role}
                        </p>
                        {staffUser.username !== user.username && (
                            <button
                                type="button"
                                onClick={() => handleDeleteUser(staffUser._id)}
                                className="mt-4 border border-red-900 px-4 py-2 text-sm text-red-400 hover:bg-red-950"
                            >
                                Delete
                            </button>
                        )}
                    </article>
                ))}
            </div>
        </StaffLayout>
    );
}

export default StaffUsersPage;