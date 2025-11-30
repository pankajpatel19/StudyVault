import {
  createBrowserRouter,
  createRoutesFromElements,
  Route,
} from "react-router-dom";
import Home from "../pages/Home";
import Register from "../pages/Register";
import Login from "../pages/Login";
import NotFound from "../pages/NotFound";
import Unauthorized from "../uAuthorized/Unauthorized";
import AppLayout from "../Layout/AppLayout";
import NoteDetail from "../pages/Notes/NoteDetails";
import Notes from "../pages/Notes/Notes";
import Profile from "../pages/Profile";
import UploadNotes from "../pages/Notes/UploadNotes";
import PrivateRoutes from "../privateRoutes/PrivateRoutes";
import MyPurchases from "../pages/Notes/MyPurchases";
import Subject from "../pages/Notes/Subject";
import AdminLogin from "../pages/Admin/AdminLogin";
import AdminProtectedRoute from "../privateRoutes/AdminProtectedRoute";
import AdminDashboard from "../pages/Admin/AdminDashboard";
import AdminLayout from "../Layout/AdminLayout";
import Users from "../pages/Admin/Users";
import AdminNotes from "../pages/Admin/AdminNotes";
import AdminNoteDetails from "../pages/Admin/AdminNoteDetails";
import AdminSubject from "../pages/Admin/AdminSubject";
import Analytics from "../pages/Admin/Analytics";
import QuizPage from "../pages/Quiz/QuizPage";

const router = createBrowserRouter(
  createRoutesFromElements(
    <>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Home />} />
        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} />
        <Route element={<PrivateRoutes />}>
          <Route path="notes" element={<Notes />} />
          <Route path="notes/:id" element={<NoteDetail />} />
          <Route path="notes/subject/:subject" element={<Subject />} />
          <Route path="my-purchases" element={<MyPurchases />} />
          <Route path="profile" element={<Profile />} />
          <Route path="quiz" element={<QuizPage />} />
        </Route>
      </Route>

      <Route path="/admin" element={<AdminLayout />}>
        <Route path="login" element={<AdminLogin />} />

        <Route element={<AdminProtectedRoute />}>
          <Route path="uploadNote" element={<UploadNotes />} />
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="users" element={<Users />} />
          <Route path="stats" element={<Analytics />} />

          <Route path="notes" element={<AdminNotes />} />
          <Route path="notes/subject/:subject" element={<AdminSubject />} />
          <Route path="notes/:id" element={<AdminNoteDetails />} />
        </Route>
      </Route>

      <Route path="*" element={<NotFound />} />
      <Route path="/unauthorized" element={<Unauthorized />} />
    </>
  )
);

export default router;
