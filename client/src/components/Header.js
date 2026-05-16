import { useEffect, useState } from "react";
import { useSearchParams, useNavigate, useLocation } from "react-router-dom";
import { Home, Plus } from "lucide-react";
import TrainingItemForm from "./TrainingItemForm";

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchParams] = useSearchParams();
  const trainingId = searchParams.get("id");
  const [title, setTitle] = useState("Dashboard");
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    if (location.pathname.includes("trainingDetail") && trainingId) {
      fetch(`/training/get?id=${trainingId}`)
        .then((res) => res.json())
        .then((data) => {
          if (data && data.name) {
            const d = new Date(data.date);
            const dateStr = d.toLocaleDateString("cs-CZ");
            setTitle(`${data.name} – ${dateStr}`);
          }
        })
        .catch(() => setTitle("Workout Detail"));
    } else {
      setTitle("Dashboard");
    }
  }, [location.pathname, trainingId]);

  return (
    <>
      <div
        className="w-100 py-3 px-4 d-flex justify-content-between align-items-center text-white shadow mb-4"
        style={{ backgroundColor: "#2a0a4d" }}
      >
        <div style={{ width: "25%", textAlign: "left" }}>
          <h4
            className="m-0 fw-bold"
            style={{ cursor: "pointer" }}
            onClick={() => navigate("/")}
          >
            FitLog
          </h4>
        </div>
        <div className="text-center flex-grow-1">
          <h5 className="m-0 fw-normal text-capitalize">{title}</h5>
        </div>
        <div style={{ width: "25%", textAlign: "right" }}>
          {location.pathname === "/" ? (
            <button
              className="btn rounded-circle d-inline-flex align-items-center justify-content-center p-0"
              style={{
                width: "35px",
                height: "35px",
                backgroundColor: "#7b2cbf",
                border: "none",
                color: "white",
              }}
              onClick={() => setShowModal(true)}
            >
              <Plus size={20} />
            </button>
          ) : (
            <button
              className="btn btn-link text-white p-0 border-0 shadow-none"
              onClick={() => navigate("/")}
            >
              <Home size={24} />
            </button>
          )}
        </div>
      </div>
      <TrainingItemForm
        show={showModal}
        onClose={() => setShowModal(false)}
        initialDate={new Date()}
      />
    </>
  );
}
