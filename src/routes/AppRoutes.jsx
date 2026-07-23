import { BrowserRouter, Routes, Route }
from "react-router-dom";

import Login from "../pages/Login";
import Register from "../pages/Register";
import Dashboard from "../pages/Dashboard";
import Problems from "../pages/Problems";
import AddProblem from "../pages/Addproblem";
import ProblemDetails from "../pages/ProblemDetails";
import EditProblem from "../pages/EditProblem";
import AttachmentViewer from "../pages/AttachmentViewer";
import ProtectedRoute from "../components/ProtectedRoute";
import Home from "../pages/Home";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={
          <ProtectedRoute>
              <Dashboard />
          </ProtectedRoute>
        }
        />
        <Route path="/problems" element={
          <ProtectedRoute>
              <Problems />
          </ProtectedRoute>
        }
        />
        <Route path="/add-problem" element={
          <ProtectedRoute>
              <AddProblem />
          </ProtectedRoute>
        }
        />
        <Route path="/problems/:id" element={<ProblemDetails />} />
        <Route path="/problems/edit/:id" element={<EditProblem />} />
        <Route path="/attachments/:attachmentId" element={
          <ProtectedRoute>
              <AttachmentViewer />
          </ProtectedRoute>
        }
        />
        <Route path="/" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;