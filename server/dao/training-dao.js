const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const trainingFolderPath = path.join(__dirname, "storage", "trainingList");

function get(trainingId) {
  try {
    const filePath = path.join(trainingFolderPath, `${trainingId}.json`);
    const fileData = fs.readFileSync(filePath, "utf8");
    return JSON.parse(fileData);
  } catch (error) {
    if (error.code === "ENOENT") return null;
    throw { code: "failedToReadTraining", message: error.message };
  }
}

function create(training) {
  try {
    if (!training.id) {
      training.id = crypto.randomBytes(16).toString("hex");
    }
    const filePath = path.join(trainingFolderPath, `${training.id}.json`);
    const fileData = JSON.stringify(training);
    fs.writeFileSync(filePath, fileData, "utf8");
    return training;
  } catch (error) {
    throw { code: "failedToCreateTraining", message: error.message };
  }
}

function update(training) {
  try {
    const currentTraining = get(training.id);
    if (!currentTraining) return null;

    const newTraining = { ...currentTraining, ...training };
    const filePath = path.join(trainingFolderPath, `${training.id}.json`);
    const fileData = JSON.stringify(newTraining);
    fs.writeFileSync(filePath, fileData, "utf8");
    return newTraining;
  } catch (error) {
    throw { code: "failedToUpdateTraining", message: error.message };
  }
}

function remove(trainingId) {
  try {
    const filePath = path.join(trainingFolderPath, `${trainingId}.json`);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
    return {};
  } catch (error) {
    throw { code: "failedToRemoveTraining", message: error.message };
  }
}

function list() {
  try {
    const files = fs.readdirSync(trainingFolderPath);
    const trainingList = [];

    files.forEach((file) => {
      if (file.startsWith(".")) return;

      const filePath = path.join(trainingFolderPath, file);
      const fileData = fs.readFileSync(filePath, "utf8");

      if (!fileData || fileData.trim() === "") {
        return;
      }

      try {
        trainingList.push(JSON.parse(fileData));
      } catch (parseError) {
        console.error(`Chyba při čtení souboru ${file}:`, parseError.message);
      }
    });

    return trainingList;
  } catch (error) {
    throw { code: "failedToListTrainings", message: error.message };
  }
}

module.exports = {
  get,
  create,
  update,
  remove,
  list,
};
