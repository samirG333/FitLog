const Ajv = require("ajv");
const ajv = new Ajv();
const exerciseDao = require("../../dao/exercise-dao.js");
const trainingDao = require("../../dao/training-dao.js");

const schema = {
  type: "object",
  properties: {
    trainingId: { type: "string" },
    name: { type: "string", minLength: 1 },
    series: { type: "integer", minimum: 1 },
    reps: { type: "integer", minimum: 1 },
    weight: { type: "number", minimum: 0 },
    note: { type: "string" },
  },
  required: ["trainingId", "name", "series", "reps", "weight"],
  additionalProperties: false,
};

async function CreateAbl(req, res) {
  try {
    let exercise = req.body;

    const valid = ajv.validate(schema, exercise);
    if (!valid) {
      return res.status(400).json({
        code: "dtoInIsNotValid",
        message: "dtoIn is not valid",
        validationError: ajv.errors,
      });
    }

    const trainingExists = trainingDao.get(exercise.trainingId);
    if (!trainingExists) {
      return res.status(404).json({
        code: "trainingDoesNotExist",
        message: `Training with id ${exercise.trainingId} does not exist.`,
      });
    }

    try {
      exercise = exerciseDao.create(exercise);
      res.json(exercise);
    } catch (e) {
      res.status(400).json({ ...e });
    }
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}

module.exports = CreateAbl;
