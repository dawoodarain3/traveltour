import { useState } from "react";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Agent from "./pages/Agent";
import Signup from "./pages/Signup";
import Agentedit from "./components/Agentedit";

function App() {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/view-agent" element={<Agent />} />
          <Route path="/create-agent" element={<Signup/>}/>
          <Route path="/edit-agent" element={<Agentedit/>}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
