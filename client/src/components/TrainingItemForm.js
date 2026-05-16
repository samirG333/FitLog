import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { CalendarDays, X } from "lucide-react";

export default function TrainingItemForm({ show, onClose, initialDate }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [isCreating, setIsCreating] = useState(false);

  useEffect(() => {
    if (show) {
      const d = initialDate ? new Date(initialDate) : new Date();
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, "0");
      const dd = String(d.getDate()).padStart(2, "0");

      setSelectedDate(`${yyyy}-${mm}-${dd}`);
      setName("");
      setIsCreating(false);
    }
  }, [show, initialDate]);

  if (!show) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsCreating(true);

    const payload = {
      name: name,
      date: new Date(selectedDate + "T12:00:00").toISOString(),
      note: "",
    };

    try {
      const response = await fetch("/training/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        const newTraining = await response.json();
        onClose();

        navigate(`/trainingDetail?id=${newTraining.id}`);
      } else {
        alert("Failed to create workout.");
      }
    } catch (err) {
      alert("Network error.");
    } finally {
      setIsCreating(false);
    }
  };

  return (
    <div
      className="modal d-block d-flex align-items-center justify-content-center"
      style={{
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        zIndex: 1050,
        backdropFilter: "blur(4px)",
      }}
    >
      <style>{`
        .close-btn { transition: all 0.3s ease; opacity: 0.7; cursor: pointer; }
        .close-btn:hover { opacity: 1; transform: rotate(90deg) scale(1.1); }
        .date-row:hover { background-color: #f8f6ff !important; border-radius: 8px; }
      `}</style>

      <div
        className="modal-dialog w-100 border-0 shadow-lg"
        style={{ maxWidth: "400px" }}
      >
        <div className="modal-content border-0 rounded-4 overflow-hidden">
          <div
            className="modal-header border-0 text-white py-3 px-4 d-flex align-items-center justify-content-between"
            style={{ backgroundColor: "#2a0a4d" }}
          >
            <h5 className="modal-title fs-5 fw-bold m-0 text-uppercase tracking-wider">
              New Workout
            </h5>
            <div className="close-btn" onClick={onClose}>
              <X size={24} />
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="modal-body py-4 px-4 bg-white text-start d-flex flex-column gap-3">
              <div className="date-row d-flex align-items-center gap-3 p-2 border-bottom">
                <div
                  className="p-2 rounded-circle"
                  style={{ backgroundColor: "#f3f0ff", color: "#7b2cbf" }}
                >
                  <CalendarDays size={20} />
                </div>
                <div className="flex-grow-1">
                  <label
                    className="form-label small fw-bold text-uppercase text-secondary mb-0"
                    style={{ fontSize: "0.65rem" }}
                  >
                    Workout Date
                  </label>
                  <input
                    type="date"
                    className="form-control border-0 p-0 fw-bold fs-6 bg-transparent shadow-none"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="form-label small fw-bold text-uppercase text-secondary mb-1">
                  Workout Name
                </label>
                <input
                  type="text"
                  className="form-control border-2 bg-light rounded-3 py-2 px-3 fw-bold"
                  placeholder="e.g. Chest Day"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="modal-footer border-0 py-3 px-4 bg-light d-flex justify-content-end gap-2">
              <button
                type="button"
                className="btn fw-semibold text-secondary"
                onClick={onClose}
              >
                Cancel
              </button>
              {}
              <button
                type="submit"
                className="btn text-white fw-bold px-4 py-2"
                style={{ backgroundColor: "#7b2cbf", borderRadius: "8px" }}
                disabled={isCreating || !name.trim()}
              >
                {isCreating ? "Creating..." : "Create Workout"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
