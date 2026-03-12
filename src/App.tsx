import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import HomePage from "./pages/HomePage";
import LocalStoragePage from "./pages/LocalStoragePage";
import IndexedDBPage from "./pages/IndexedDBPage";
import ContextDemoPage from "./pages/ContextDemoPage";
import TodoPage from "./pages/TodoPage";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AuthProvider } from "./contexts/AuthContext";

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/localStorage" element={<LocalStoragePage />} />
              <Route path="/indexedDB" element={<IndexedDBPage />} />
              <Route path="/context" element={<ContextDemoPage />} />
              <Route path="/todo" element={<TodoPage />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
