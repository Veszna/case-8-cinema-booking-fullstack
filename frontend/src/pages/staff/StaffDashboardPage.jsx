import { useAuth } from '../../context/AuthContext';

function StaffDashboardPage() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-stone-950 px-4 py-12 text-stone-100">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-4 font-serif text-3xl text-amber-200">
          Staff Dashboard
        </h1>

        <p className="text-stone-300">
          Welcome, {user.username}!
        </p>

        <p className="mt-2 text-stone-400">
          Your role: {user.role}
        </p>
      </div>
    </div>
  );
}

export default StaffDashboardPage;