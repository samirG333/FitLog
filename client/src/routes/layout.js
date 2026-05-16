import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { Plus, Home } from "lucide-react";
import TrainingItemForm from "../components/TrainingItemForm";

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [showModal, setShowModal] = useState(false);

  const isDetail = location.pathname.includes("trainingDetail");
  const title = isDetail ? "Chest day – 14. 5. 2026" : "Dashboard";

  return (
    <div
      className="vh-100 d-flex flex-column"
      style={{ backgroundColor: "#e9ecef" }}
    >
      <nav
        className="navbar navbar-dark shadow-sm py-2 position-relative"
        style={{ backgroundColor: "#2a0a4d" }}
      >
        <div className="container-fluid px-4 d-flex justify-content-between align-items-center">
          <span
            className="navbar-brand mb-0 h1 fs-4 fw-bold"
            style={{ cursor: "pointer", zIndex: 2 }}
            onClick={() => navigate("/")}
          >
            FitLog
          </span>

          <div
            className="text-white fs-5 fw-medium position-absolute start-50 translate-middle-x"
            style={{ zIndex: 1 }}
          >
            {title}
          </div>

          <div style={{ zIndex: 2 }}>
            {!isDetail ? (
              <button
                className="btn rounded-circle d-flex align-items-center justify-content-center p-0 shadow"
                style={{
                  width: "35px",
                  height: "35px",
                  backgroundColor: "#7b2cbf",
                  border: "none",
                  color: "white",
                }}
                onClick={() => setShowModal(true)}
              >
                <Plus size={24} strokeWidth={3} />
              </button>
            ) : (
              <button
                className="btn rounded-circle d-flex align-items-center justify-content-center p-0 shadow"
                style={{
                  width: "35px",
                  height: "35px",
                  backgroundColor: "#7b2cbf",
                  border: "none",
                  color: "white",
                }}
                onClick={() => navigate("/")}
              >
                <Home size={18} />
              </button>
            )}
          </div>
        </div>
      </nav>

      <main className="container mt-3 flex-grow-1">
        <div className="bg-white rounded border shadow-sm p-3 h-100 overflow-auto">
          <Outlet />
        </div>
      </main>

      <TrainingItemForm show={showModal} onClose={() => setShowModal(false)} />

      <footer className="py-2 text-center border-top mt-auto bg-white">
        <small className="text-secondary">
          &copy; 2026 FitLog - Samir Obeidat
        </small>
      </footer>
    </div>
  );
}
