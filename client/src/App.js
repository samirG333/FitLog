import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Dashboard from "./routes/dashboard";
import TrainingDetail from "./routes/training-detail";
import Header from "./components/Header";

function App() {
  return (
    <Router>
      <div className="App">
        {}
        <Header />

        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/trainingDetail" element={<TrainingDetail />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
