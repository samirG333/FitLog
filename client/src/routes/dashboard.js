import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Trash2,
  Eye,
} from "lucide-react";
import TrainingItemForm from "../components/TrainingItemForm";
import ConfirmModal from "../components/ConfirmModal";

export default function Dashboard() {
  const navigate = useNavigate();
  const [trainings, setTrainings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentDate, setCurrentDate] = useState(new Date(2026, 4, 1));
  const [showModal, setShowModal] = useState(false);
  const [selectedFormDate, setSelectedFormDate] = useState(null);
  const [openMenuId, setOpenMenuId] = useState(null);
  const [trainingToDelete, setTrainingToDelete] = useState(null);

  const completedTrainings = JSON.parse(
    localStorage.getItem("completedTrainings") || "[]",
  );
  const today = new Date();
  const monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();
  const offset =
    new Date(currentYear, currentMonth, 1).getDay() === 0
      ? 6
      : new Date(currentYear, currentMonth, 1).getDay() - 1;

  const loadTrainings = () => {
    fetch("/training/list")
      .then((res) => res.json())
      .then((data) => {
        setTrainings(data.itemList || (Array.isArray(data) ? data : []));
        setLoading(false);
      });
  };

  useEffect(() => {
    loadTrainings();
    const closeMenu = () => setOpenMenuId(null);
    window.addEventListener("click", closeMenu);
    return () => window.removeEventListener("click", closeMenu);
  }, []);

  const confirmDelete = () => {
    fetch(`/training/delete`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id: trainingToDelete }),
    }).then(() => {
      const completed = JSON.parse(
        localStorage.getItem("completedTrainings") || "[]",
      );
      localStorage.setItem(
        "completedTrainings",
        JSON.stringify(completed.filter((id) => id !== trainingToDelete)),
      );
      setTrainingToDelete(null);
      loadTrainings();
    });
  };

  return (
    <div className="d-flex flex-column align-items-center gap-3 px-3">
      {}
      <style>{`
        .calendar-cell { transition: all 0.2s ease-in-out; border: 1px solid #eee; }
        .calendar-cell:hover { background-color: #fcf8ff !important; transform: translateY(-2px); z-index: 10; box-shadow: 0 6px 15px rgba(123, 44, 191, 0.1); }
        
        .today-cell { 
          border: 2px solid #7b2cbf !important; 
          background-color: #f3f0ff !important; 
          box-shadow: inset 0 0 10px rgba(123, 44, 191, 0.1);
        }
        .today-label {
          font-size: 0.55rem;
          padding: 2px 5px;
          border-radius: 4px;
          background-color: #7b2cbf;
          color: white;
          font-weight: 800;
          text-transform: uppercase;
        }

        /* Interaktivní prvky při najetí myší */
        .dots-btn { transition: all 0.2s ease; border-radius: 50%; width: 24px; height: 24px; display: inline-flex; align-items: center; justify-content: center; }
        .dots-btn:hover { background-color: rgba(0, 0, 0, 0.08); color: #7b2cbf !important; }
        
        .menu-item { transition: background-color 0.15s ease, color 0.15s ease; cursor: pointer; }
        .menu-item:hover { background-color: #f8f9fa; color: #7b2cbf; }
        .menu-item.text-danger:hover { background-color: #fff5f5; color: #dc3545 !important; }

        .training-badge { transition: all 0.2s ease-in-out; }
        .training-badge:hover { transform: scale(1.02); filter: brightness(0.95); }

        .nav-btn { transition: all 0.2s ease; }
        .nav-btn:hover { transform: scale(1.1); background-color: #2a0a4d !important; color: white !important; }
        
        .header-btn { transition: all 0.2s ease; }
        .header-btn:hover { background-color: #3c126d !important; transform: translateY(-1px); }
      `}</style>

      <button
        className="header-btn btn btn-sm text-white shadow-sm fw-bold px-3 py-1.5 mb-2"
        style={{ backgroundColor: "#2a0a4d", borderRadius: "8px" }}
      >
        Monthly overview
      </button>

      <div
        className="border rounded-4 shadow-sm bg-white overflow-hidden w-100"
        style={{ maxWidth: "900px" }}
      >
        <div className="d-flex border-bottom bg-light fw-bold py-2 text-secondary text-center">
          {["M", "T", "W", "T", "F", "S", "S"].map((d) => (
            <div key={d} style={{ width: "14.28%" }}>
              {d}
            </div>
          ))}
        </div>
        <div className="d-flex flex-wrap text-start">
          {Array.from({ length: offset }).map((_, i) => (
            <div
              key={i}
              className="border-end border-bottom bg-light opacity-25"
              style={{ width: "14.28%", height: "100px" }}
            ></div>
          ))}
          {Array.from({
            length: new Date(currentYear, currentMonth + 1, 0).getDate(),
          }).map((_, i) => {
            const dayNum = i + 1;
            const searchStr = `${currentYear}-${String(currentMonth + 1).padStart(2, "0")}-${String(dayNum).padStart(2, "0")}`;
            const dayTraining = trainings.find(
              (t) => t.date && t.date.startsWith(searchStr),
            );
            const isDone =
              dayTraining && completedTrainings.includes(dayTraining.id);
            const isToday =
              today.getDate() === dayNum &&
              today.getMonth() === currentMonth &&
              today.getFullYear() === currentYear;

            const isBottomRow = dayNum > 21;

            return (
              <div
                key={dayNum}
                className={`calendar-cell border-end border-bottom p-2 position-relative d-flex flex-column justify-content-between ${isToday ? "today-cell" : ""}`}
                style={{
                  width: "14.28%",
                  height: "100px",
                  cursor: "pointer",
                  backgroundColor: "white",
                }}
                onClick={() =>
                  dayTraining
                    ? navigate(`/trainingDetail?id=${dayTraining.id}`)
                    : (setSelectedFormDate(
                        new Date(currentYear, currentMonth, dayNum),
                      ),
                      setShowModal(true))
                }
              >
                <div className="d-flex justify-content-between align-items-start">
                  <div className="d-flex flex-column">
                    <small
                      className={`fw-bold ${isToday ? "text-primary fs-6" : "text-muted"}`}
                    >
                      {dayNum}
                    </small>
                    {isToday && <span className="today-label mt-1">Today</span>}
                  </div>

                  {dayTraining && (
                    <div className="position-relative">
                      <button
                        className="dots-btn btn btn-link p-0 text-secondary border-0 shadow-none"
                        onClick={(e) => {
                          e.stopPropagation();
                          setOpenMenuId(
                            openMenuId === dayTraining.id
                              ? null
                              : dayTraining.id,
                          );
                        }}
                      >
                        <MoreVertical size={16} />
                      </button>
                      {openMenuId === dayTraining.id && (
                        <div
                          className="position-absolute bg-white shadow-lg rounded border py-1"
                          style={{
                            right: 0,
                            zIndex: 100,
                            minWidth: "120px",
                            ...(isBottomRow
                              ? { bottom: "28px" }
                              : { top: "25px" }),
                          }}
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div
                            className="menu-item px-3 py-2 small d-flex align-items-center gap-2"
                            onClick={() =>
                              navigate(`/trainingDetail?id=${dayTraining.id}`)
                            }
                          >
                            <Eye size={14} /> Detail
                          </div>
                          <div
                            className="menu-item px-3 py-2 small d-flex align-items-center gap-2 text-danger"
                            onClick={() => setTrainingToDelete(dayTraining.id)}
                          >
                            <Trash2 size={14} /> Delete
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {dayTraining && (
                  <div
                    className={`training-badge badge w-100 py-1 text-truncate border ${isDone ? "bg-success text-white border-success" : "bg-light text-primary border-primary-subtle"}`}
                    style={{ fontSize: "0.65rem" }}
                  >
                    {isDone ? `✓ ${dayTraining.name}` : dayTraining.name}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      <div className="d-flex align-items-center gap-2 mt-2 mb-4">
        <button
          className="nav-btn btn btn-outline-secondary btn-sm rounded-circle shadow-sm d-flex align-items-center justify-content-center p-0"
          style={{ width: "32px", height: "32px" }}
          onClick={() =>
            setCurrentDate(new Date(currentYear, currentMonth - 1, 1))
          }
        >
          <ChevronLeft size={18} />
        </button>
        <div
          className="fw-bold px-4 py-1.5 text-white rounded-pill shadow-sm"
          style={{
            backgroundColor: "#2a0a4d",
            minWidth: "180px",
            textAlign: "center",
          }}
        >
          {monthNames[currentMonth]} {currentYear}
        </div>
        <button
          className="nav-btn btn btn-outline-secondary btn-sm rounded-circle shadow-sm d-flex align-items-center justify-content-center p-0"
          style={{ width: "32px", height: "32px" }}
          onClick={() =>
            setCurrentDate(new Date(currentYear, currentMonth + 1, 1))
          }
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <TrainingItemForm
        show={showModal}
        onClose={() => {
          setShowModal(false);
          loadTrainings();
        }}
        initialDate={selectedFormDate}
      />
      <ConfirmModal
        show={!!trainingToDelete}
        onClose={() => setTrainingToDelete(null)}
        onConfirm={confirmDelete}
        title="Delete Workout?"
        message="Are you sure you want to delete this workout?"
      />
    </div>
  );
}
