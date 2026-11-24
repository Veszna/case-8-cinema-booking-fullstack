import { useAuth } from '../../context/AuthContext';
import StaffLayout from '../../components/staff/StaffLayout';

function StaffDashboardPage() {
  const { user } = useAuth();

  return (
    <StaffLayout>
      <h2 className="mb-4 font-serif text-3xl text-amber-200">
        Staff Dashboard
      </h2>

      <p className="text-stone-300">
        Welcome to the staff area.
      </p>
    </StaffLayout>
  );
}

export default StaffDashboardPage;