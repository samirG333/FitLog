const Ajv = require("ajv");
const ajv = new Ajv();
const addFormats = require("ajv-formats");
addFormats(ajv);
const trainingDao = require("../../dao/training-dao.js");

const schema = {
  type: "object",
  properties: {
    id: { type: "string" },
    name: { type: "string", minLength: 1 },
    date: { type: "string", format: "date-time" },
    note: { type: "string" },
  },
  required: ["id"],
  additionalProperties: false,
};

async function UpdateAbl(req, res) {
  try {
    let dtoIn = req.body;

    const valid = ajv.validate(schema, dtoIn);
    if (!valid) {
      return res.status(400).json({
        code: "dtoInIsNotValid",
        validationError: ajv.errors,
      });
    }

    const originalTraining = trainingDao.get(dtoIn.id);
    if (!originalTraining) {
      return res.status(404).json({
        code: "trainingNotFound",
        message: `Training with id ${dtoIn.id} not found`,
      });
    }

    const updatedTraining = { ...originalTraining, ...dtoIn };

    const result = trainingDao.update(updatedTraining);

    res.json(result);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}

module.exports = UpdateAbl;
