// app/routes/AppRoutes.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { LoginPage } from "../../features/auth/pages/LoginPage";

export const AppRoutes = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
      </Routes>
    </BrowserRouter>
  );
};