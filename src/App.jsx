import { BrowserRouter, Routes, Route, NavLink } from "react-router-dom";
import PLCPipelineRedesign from "./HFPipeline";
import RulesAnalysis from "./RulesAnalysis";
import OriginalPipeline from "./OriginalPipeline";

const navStyle = {
  display: "flex",
  gap: "8px",
  padding: "10px 20px",
  background: "#060D1A",
  borderBottom: "1px solid #1E3A5F",
};

const linkStyle = ({ isActive }) => ({
  padding: "6px 16px",
  borderRadius: "6px",
  fontSize: "12px",
  fontWeight: 600,
  textDecoration: "none",
  border: isActive ? "1px solid #64B5F6" : "1px solid #1E3A5F",
  background: isActive ? "#1E3A5F" : "transparent",
  color: isActive ? "#64B5F6" : "#94A3B8",
});

function App() {
  return (
    <BrowserRouter>
      <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", background: "#0B1120", minHeight: "100vh" }}>
        <nav style={navStyle}>
          <NavLink to="/" end style={linkStyle}>Pipeline View</NavLink>
          <NavLink to="/rules" style={linkStyle}>Rules Analysis</NavLink>
          <NavLink to="/original" style={linkStyle}>Original Pipeline</NavLink>
        </nav>
        <Routes>
          <Route path="/" element={<PLCPipelineRedesign />} />
          <Route path="/rules" element={<RulesAnalysis />} />
          <Route path="/original" element={<OriginalPipeline />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
