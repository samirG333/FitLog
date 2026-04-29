const Ajv = require("ajv");
const ajv = new Ajv();
const trainingDao = require("../../dao/training-dao.js");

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
        message: "dtoIn is not valid",
        validationError: ajv.errors,
      });
    }

    const training = trainingDao.get(dtoIn.id);
    if (!training) {
      return res.status(404).json({
        code: "trainingNotFound",
        message: `Training with id ${dtoIn.id} not found`,
      });
    }

    res.json(training);
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}

module.exports = GetAbl;
