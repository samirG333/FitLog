import { useState, useEffect } from "react";

export default function ExerciseItemForm({
  show,
  onClose,
  trainingId,
  exerciseData,
}) {
  const [name, setName] = useState("");
  const [series, setSeries] = useState("");
  const [reps, setReps] = useState("");
  const [weight, setWeight] = useState("");

  useEffect(() => {
    if (show) {
      if (exerciseData) {
        setName(exerciseData.name || "");
        setSeries(exerciseData.series || exerciseData.sets || "");
        setReps(exerciseData.reps || "");
        setWeight(exerciseData.weight || "");
      } else {
        setName("");
        setSeries("");
        setReps("");
        setWeight("");
      }
    }
  }, [show, exerciseData]);

  if (!show) return null;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      parseInt(series) <= 0 ||
      parseInt(reps) <= 0 ||
      parseFloat(weight) < 0
    ) {
      alert("Please enter valid positive numbers.");
      return;
    }

    const data = {
      id: exerciseData?.id,
      trainingId: trainingId,
      name: name,
      series: parseInt(series, 10),
      reps: parseInt(reps, 10),
      weight: parseFloat(weight),
    };

    const endpoint = exerciseData ? "/exercise/update" : "/exercise/create";

    fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    }).then(() => {
      onClose();
      window.location.reload();
    });
  };

  return (
    <div
      className="modal d-block d-flex align-items-center justify-content-center"
      style={{ backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 1050 }}
    >
      <div
        className="modal-dialog w-100 border-0 shadow-lg"
        style={{ maxWidth: "420px" }}
      >
        <div className="modal-content border-0 rounded-4 overflow-hidden">
          <div
            className="modal-header border-0 text-white py-3 px-4 d-flex align-items-center justify-content-between"
            style={{ backgroundColor: "#2a0a4d" }}
          >
            <h5 className="modal-title fs-5 fw-bold m-0 text-uppercase tracking-wider">
              {exerciseData ? "Edit Exercise" : "New Exercise"}
            </h5>
            <button
              type="button"
              className="btn-close btn-close-white opacity-75"
              onClick={onClose}
            ></button>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="modal-body py-4 px-4 d-flex flex-column gap-3 bg-white text-start">
              <div>
                <label className="form-label small fw-bold text-uppercase tracking-wider text-secondary mb-1">
                  Exercise Name
                </label>
                <input
                  type="text"
                  className="form-control border-2 bg-light rounded-3"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Bench Press"
                  required
                />
              </div>
              <div className="row g-2">
                <div className="col-4">
                  <label className="form-label small fw-bold text-uppercase tracking-wider text-secondary mb-1">
                    Sets
                  </label>
                  {}
                  <input
                    type="number"
                    min="1"
                    className="form-control border-2 bg-light rounded-3 text-center fw-bold"
                    value={series}
                    onChange={(e) => setSeries(e.target.value)}
                    required
                  />
                </div>
                <div className="col-4">
                  <label className="form-label small fw-bold text-uppercase tracking-wider text-secondary mb-1">
                    Reps
                  </label>
                  <input
                    type="number"
                    min="1"
                    className="form-control border-2 bg-light rounded-3 text-center fw-bold"
                    value={reps}
                    onChange={(e) => setReps(e.target.value)}
                    required
                  />
                </div>
                <div className="col-4">
                  <label className="form-label small fw-bold text-uppercase tracking-wider text-secondary mb-1">
                    Weight (kg)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.5"
                    className="form-control border-2 bg-light rounded-3 text-center fw-bold"
                    value={weight}
                    onChange={(e) => setWeight(e.target.value)}
                    required
                  />
                </div>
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
              <button
                type="submit"
                className="btn text-white fw-bold px-4 py-2"
                style={{ backgroundColor: "#7b2cbf", borderRadius: "8px" }}
              >
                {exerciseData ? "Save Changes" : "Add Exercise"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
