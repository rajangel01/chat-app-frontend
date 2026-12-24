import Home from "./pages/Home";
import Chat from "./pages/Chat";
import Login from "./pages/Login";
import Register from "./pages/Register";

// Routes ke andar:
<Routes>
  <Route path="/" element={<Home />} />
  <Route path="/chat" element={user ? <Chat /> : <Navigate to="/login" />} />
  <Route path="/login" element={!user ? <Login /> : <Navigate to="/chat" />} />
  <Route path="/register" element={!user ? <Register /> : <Navigate to="/chat" />} />
  <Route path="*" element={<Navigate to="/" />} />
</Routes>