const Ajv = require("ajv");
const ajv = new Ajv();
const addFormats = require("ajv-formats");
addFormats(ajv);

const trainingDao = require("../../dao/training-dao.js");

const schema = {
  type: "object",
  properties: {
    name: { type: "string", minLength: 1 },
    date: { type: "string", format: "date-time" },
    note: { type: "string" },
  },
  required: ["name", "date"],
  additionalProperties: false,
};

async function CreateAbl(req, res) {
  try {
    let training = req.body;

    const valid = ajv.validate(schema, training);
    if (!valid) {
      return res.status(400).json({
        code: "dtoInIsNotValid",
        message: "dtoIn is not valid",
        validationError: ajv.errors,
      });
    }

    try {
      training = trainingDao.create(training);

      res.json(training);
    } catch (e) {
      res.status(400).json({ ...e });
    }
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}

module.exports = CreateAbl;
