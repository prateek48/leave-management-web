import { Route, Routes } from "react-router-dom";
import { AsyncBoundary } from "./components/AsyncBoundary";
import { GuestOnly } from "./components/GuestOnly";
import { RequireAuth } from "./components/RequireAuth";
import { DashboardPage } from "./pages/DashboardPage/DashboardPage";
import { LogInPage } from "./pages/LogInPage/LogInPage";
import { NotFoundPage } from "./pages/NotFoundPage/NotFoundPage";
import { SignUpPage } from "./pages/SignUpPage/SignUpPage";

export default function App() {
  return (
    <Routes>
      <Route
        path="/signup"
        element={
          <GuestOnly>
            <AsyncBoundary>
              <SignUpPage />
            </AsyncBoundary>
          </GuestOnly>
        }
      />
      <Route
        path="/login"
        element={
          <GuestOnly>
            <AsyncBoundary>
              <LogInPage />
            </AsyncBoundary>
          </GuestOnly>
        }
      />
      <Route
        path="/"
        element={
          <RequireAuth>
            <AsyncBoundary>
              <DashboardPage />
            </AsyncBoundary>
          </RequireAuth>
        }
      />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
