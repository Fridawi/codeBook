import { Navigate } from "react-router-dom";
import { useUser } from "../context";

export default function ProtectedRoute({ children }) {
  const { token, loadingUser } = useUser();

  if (loadingUser) {
    return (
      <main className="flex justify-center items-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-blue-500 border-solid"></div>
      </main>
    );
  }

  return token ? children : <Navigate to="/login" />;
}
