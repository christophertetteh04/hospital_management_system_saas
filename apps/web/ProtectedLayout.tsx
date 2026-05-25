import { Outlet, Navigate } from "react-router-dom";
import { useAuthStore } from "@/lib/store/auth.store";
import Layout from "@/components/layout/Layout"; // REUSED

// NEW: Layout wrapper for authenticated dashboard areas
export const ProtectedLayout = () => {
  const { isAuthenticated, isLoading } = useAuthStore();

  if (isLoading) return <div>Loading HMS...</div>;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Layout>
      {/* CHANGED: Outlet renders the child route component */}
      <Outlet />
    </Layout>
  );
};
