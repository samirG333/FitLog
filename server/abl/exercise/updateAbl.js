const Ajv = require("ajv");
const ajv = new Ajv();
const exerciseDao = require("../../dao/exercise-dao.js");

const schema = {
  type: "object",
  properties: {
    id: { type: "string" },
    trainingId: { type: "string" },
    name: { type: "string", minLength: 1 },
    series: { type: "integer", minimum: 1 },
    reps: { type: "integer", minimum: 1 },
    weight: { type: "number", minimum: 0 },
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

    const original = exerciseDao.get(dtoIn.id);
    if (!original) {
      return res.status(404).json({
        code: "exerciseNotFound",
        message: `Exercise with id ${dtoIn.id} not found.`,
      });
    }

    const updated = { ...original, ...dtoIn };

    const result = exerciseDao.update(updated);

    res.json(result);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}

module.exports = UpdateAbl;
