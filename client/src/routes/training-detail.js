import { useEffect, useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";
import {
  Trash2,
  CheckCircle,
  FileText,
  ArrowLeft,
  Clock,
  Unlock,
} from "lucide-react";
import ExerciseItemForm from "../components/ExerciseItemForm";
import ConfirmModal from "../components/ConfirmModal";

export default function TrainingDetail() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const trainingId = searchParams.get("id");

  const [training, setTraining] = useState(null);
  const [exercises, setExercises] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showExerciseModal, setShowExerciseModal] = useState(false);
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [showDeleteTrainingModal, setShowDeleteTrainingModal] = useState(false);
  const [exerciseToDelete, setExerciseToDelete] = useState(null);
  const [tempNote, setTempNote] = useState("");

  const completedTrainings = JSON.parse(
    localStorage.getItem("completedTrainings") || "[]",
  );
  const isCompleted = completedTrainings.includes(trainingId);

  useEffect(() => {
    if (!trainingId) return;

    setLoading(true);
    setExercises([]);
    setTraining(null);

    Promise.all([
      fetch(`/training/get?id=${trainingId}`).then((res) => res.json()),
      fetch(`/exercise/list?trainingId=${trainingId}`).then((res) =>
        res.json(),
      ),
    ])
      .then(([trainingData, exerciseData]) => {
        setTraining(trainingData);
        setTempNote(trainingData.note || "");

        const rawList =
          exerciseData.itemList ||
          (Array.isArray(exerciseData) ? exerciseData : []);

        const filtered = rawList.filter(
          (item) => item.trainingId === trainingId,
        );

        setExercises(filtered);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [trainingId]);

  const handleToggleComplete = () => {
    const completed = JSON.parse(
      localStorage.getItem("completedTrainings") || "[]",
    );
    const newCompleted = isCompleted
      ? completed.filter((id) => id !== trainingId)
      : [...completed, trainingId];
    localStorage.setItem("completedTrainings", JSON.stringify(newCompleted));
    window.location.reload();
  };

  if (loading)
    return <div className="text-center py-5 fw-bold">Načítání tréninku...</div>;
  if (!training)
    return (
      <div className="text-center py-5 text-danger">Trénink nenalezen!</div>
    );

  return (
    <div
      className="container py-2"
      key={trainingId}
      style={{ maxWidth: "800px" }}
    >
      <div className="bg-white border rounded-4 shadow-sm p-3 mb-4 d-flex justify-content-between align-items-center mt-2">
        <div className="d-flex align-items-center gap-3 text-start">
          <button
            className="btn btn-light border rounded-circle d-flex align-items-center justify-content-center p-0 shadow-sm"
            style={{ width: "40px", height: "40px" }}
            onClick={() => navigate("/")}
          >
            <ArrowLeft size={20} className="text-secondary" />
          </button>
          <div
            className={`rounded-circle d-flex align-items-center justify-content-center shadow-sm ${isCompleted ? "bg-success" : "bg-warning"}`}
            style={{ width: "40px", height: "40px" }}
          >
            {isCompleted ? (
              <CheckCircle size={22} color="white" />
            ) : (
              <Clock size={22} color="#2a0a4d" />
            )}
          </div>
        </div>
        <div className="d-flex gap-2">
          <button
            className={`btn btn-sm d-flex align-items-center gap-2 fw-bold px-3 py-2 rounded-3 shadow-sm ${isCompleted ? "btn-outline-secondary" : "btn-success"}`}
            onClick={handleToggleComplete}
          >
            {isCompleted ? (
              <>
                <Unlock size={16} /> Upravit
              </>
            ) : (
              <>
                <CheckCircle size={16} /> Hotovo
              </>
            )}
          </button>
          <button
            className="btn btn-sm btn-outline-danger p-2 rounded-3 shadow-sm"
            onClick={() => setShowDeleteTrainingModal(true)}
          >
            <Trash2 size={18} />
          </button>
        </div>
      </div>

      <div className="bg-white border rounded-4 shadow-sm overflow-hidden mb-4 text-start">
        <table className="table table-hover align-middle m-0">
          <thead className="table-light">
            <tr className="text-secondary small text-uppercase">
              <th className="ps-4 py-3">Cvik</th>
              <th className="text-center">Série</th>
              <th className="text-center">Opakování</th>
              <th className="text-center">Váha</th>
              {!isCompleted && <th className="text-end pe-4">Akce</th>}
            </tr>
          </thead>
          <tbody>
            {exercises.map((item) => (
              <tr
                key={item.id}
                style={{ cursor: isCompleted ? "default" : "pointer" }}
                onClick={() =>
                  !isCompleted &&
                  (setSelectedExercise(item), setShowExerciseModal(true))
                }
              >
                <td className="fw-bold ps-4 text-dark text-capitalize">
                  {item.name}
                </td>
                <td className="text-center fw-bold text-primary">
                  {item.series || item.sets}
                </td>
                <td className="text-center">{item.reps}</td>
                <td className="text-center fw-semibold">{item.weight} kg</td>
                {!isCompleted && (
                  <td className="text-end pe-4">
                    <button
                      className="btn btn-sm btn-link text-danger p-0 border-0 shadow-none"
                      onClick={(e) => {
                        e.stopPropagation();
                        setExerciseToDelete(item.id);
                      }}
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                )}
              </tr>
            ))}
            {!isCompleted && (
              <tr
                onClick={() => {
                  setSelectedExercise(null);
                  setShowExerciseModal(true);
                }}
                style={{ cursor: "pointer" }}
                className="table-light"
              >
                <td
                  colSpan="5"
                  className="text-center text-muted small fw-bold py-3"
                  style={{ color: "#7b2cbf" }}
                >
                  + Přidat cvik
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="bg-white border rounded-4 shadow-sm p-4 text-start mb-5">
        <div className="d-flex align-items-center gap-2 text-secondary mb-3 text-start">
          <FileText size={18} />
          <span className="fw-bold text-uppercase small">
            Poznámka k tréninku
          </span>
        </div>
        <textarea
          className="form-control border-0 p-3 rounded-3 bg-light shadow-inner"
          rows="3"
          style={{ resize: "none" }}
          placeholder="Jak to šlo?"
          value={tempNote}
          onChange={(e) => setTempNote(e.target.value)}
          onBlur={() =>
            fetch("/training/update", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ ...training, note: tempNote }),
            })
          }
          disabled={isCompleted}
        />
      </div>

      <ExerciseItemForm
        show={showExerciseModal}
        onClose={() => {
          setShowExerciseModal(false);
          setSelectedExercise(null);
          window.location.reload();
        }}
        trainingId={trainingId}
        exerciseData={selectedExercise}
      />
      <ConfirmModal
        show={showDeleteTrainingModal}
        onClose={() => setShowDeleteTrainingModal(false)}
        onConfirm={() =>
          fetch(`/training/delete`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: trainingId }),
          }).then(() => navigate("/"))
        }
        title="Smazat trénink?"
        message="Opravdu chcete smazat celý trénink?"
      />
      <ConfirmModal
        show={!!exerciseToDelete}
        onClose={() => setExerciseToDelete(null)}
        onConfirm={() =>
          fetch("/exercise/delete", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id: exerciseToDelete }),
          }).then(() => window.location.reload())
        }
        title="Smazat cvik?"
        message="Opravdu chcete smazat tento cvik?"
      />
    </div>
  );
}
