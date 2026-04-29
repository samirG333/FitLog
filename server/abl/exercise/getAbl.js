const Ajv = require("ajv");
const ajv = new Ajv();
const exerciseDao = require("../../dao/exercise-dao.js");

const schema = {
  type: "object",
  properties: {
    id: { type: "string" },
  },
  required: ["id"],
  additionalProperties: false,
};

async function GetAbl(req, res) {
  try {
    const dtoIn = req.query;

    const valid = ajv.validate(schema, dtoIn);
    if (!valid) {
      return res.status(400).json({
        code: "dtoInIsNotValid",
        validationError: ajv.errors,
      });
    }

    const exercise = exerciseDao.get(dtoIn.id);
    if (!exercise) {
      return res.status(404).json({
        code: "exerciseNotFound",
        message: `Exercise with id ${dtoIn.id} not found`,
      });
    }

    res.json(exercise);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}

module.exports = GetAbl;
