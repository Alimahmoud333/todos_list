import { Routes, Route } from "react-router-dom";
import "./App.css";
import Navbar from "./Navbar";
import Home from "./Home";

import TodosLayout from "./todos/TodosLayout";
import TodosList from "./todos/TodosList";

import MySnackbar from "./MySnackbar";
import { ToastProvider } from "./context/toastProvider";
import TodosProvider from "./context/todosContext";





function App() {




  return (
    <TodosProvider>
      <ToastProvider>
        {/* Navbar spans full width */}
        <Navbar />

        {/* Page content */}
        <div className="app-content">
          <Routes>
            <Route path="/" element={<Home />} />


            <Route path="/todos" element={<TodosLayout />}>
              <Route index element={<TodosList />} />
              
            </Route>
          </Routes>
        </div>
      </ToastProvider>
    </TodosProvider>
  );
}

export default App;
