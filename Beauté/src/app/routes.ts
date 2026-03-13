import { createBrowserRouter } from "react-router";
import { LoginPage } from "./pages/LoginPage";
import { RegistrationPage } from "./pages/RegistrationPage";
import { HomePage } from "./pages/HomePage";
import { SalonDetailPage } from "./pages/SalonDetailPage";
import { BookingPage } from "./pages/BookingPage";
import { PaymentPage } from "./pages/PaymentPage";
import { ProfilePage } from "./pages/ProfilePage";
import { NotFoundPage } from "./pages/NotFoundPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: LoginPage,
  },
  {
    path: "/register",
    Component: RegistrationPage,
  },
  {
    path: "/home",
    Component: HomePage,
  },
  {
    path: "/salon/:id",
    Component: SalonDetailPage,
  },
  {
    path: "/booking/:id",
    Component: BookingPage,
  },
  {
    path: "/payment",
    Component: PaymentPage,
  },
  {
    path: "/profile",
    Component: ProfilePage,
  },
  {
    path: "*",
    Component: NotFoundPage,
  },
]);