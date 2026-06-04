import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Home from "./pages/Home";
import CreatePin from "./pages/CreatePin";
import Profile from "./pages/Profile";
import EditPin from "./pages/EditPin";



function App() {
  return (
    <Routes>
      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        } 
      />

      <Route
        path="/create-pin"
        element={
          <ProtectedRoute>
            <CreatePin />
          </ProtectedRoute>
        }
      />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      <Route
  path="/profile"
  element={
    <ProtectedRoute>
      <Profile />
    </ProtectedRoute>
  }
/>
<Route
  path="/edit-pin/:id"
  element={
    <ProtectedRoute>
      <EditPin />
    </ProtectedRoute>
  }
/>
      
    </Routes>
  );
}

export default App;