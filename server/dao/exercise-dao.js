const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const exerciseFolderPath = path.join(__dirname, "storage", "exerciseList");

function get(exerciseId) {
  try {
    const filePath = path.join(exerciseFolderPath, `${exerciseId}.json`);
    const fileData = fs.readFileSync(filePath, "utf8");
    return JSON.parse(fileData);
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw { code: "failedToReadExercise", message: error.message };
  }
}

function create(exercise) {
  try {
    exercise.id = crypto.randomBytes(16).toString("hex");
    const filePath = path.join(exerciseFolderPath, `${exercise.id}.json`);
    const fileData = JSON.stringify(exercise);
    fs.writeFileSync(filePath, fileData, "utf8");
    return exercise;
  } catch (error) {
    throw { code: "failedToCreateExercise", message: error.message };
  }
}

function update(exercise) {
  try {
    const currentExercise = get(exercise.id);
    if (!currentExercise) return null;
    const newExercise = { ...currentExercise, ...exercise };
    const filePath = path.join(exerciseFolderPath, `${exercise.id}.json`);
    const fileData = JSON.stringify(newExercise);
    fs.writeFileSync(filePath, fileData, "utf8");
    return newExercise;
  } catch (error) {
    throw { code: "failedToUpdateExercise", message: error.message };
  }
}

function remove(exerciseId) {
  try {
    const filePath = path.join(exerciseFolderPath, `${exerciseId}.json`);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    return {};
  } catch (error) {
    if (error.code === "ENOENT") return {};
    throw { code: "failedToRemoveExercise", message: error.message };
  }
}

function list() {
  try {
    const files = fs.readdirSync(exerciseFolderPath);
    const exerciseList = files.map((file) => {
      const fileData = fs.readFileSync(
        path.join(exerciseFolderPath, file),
        "utf8",
      );
      return JSON.parse(fileData);
    });
    return exerciseList;
  } catch (error) {
    throw { code: "failedToListExercises", message: error.message };
  }
}

module.exports = {
  get,
  create,
  update,
  remove,
  list,
};
