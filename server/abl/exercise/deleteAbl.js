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

async function DeleteAbl(req, res) {
  try {
    const dtoIn = req.body;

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
        message: `Exercise with id ${dtoIn.id} not found.`,
      });
    }

    exerciseDao.remove(dtoIn.id);

    res.json({});
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}

module.exports = DeleteAbl;
