const trainingDao = require("../../dao/training-dao.js");

async function ListAbl(req, res) {
  try {
    const trainingList = trainingDao.list();

    res.json({
      itemList: trainingList,
    });
  } catch (e) {
    res.status(500).json({
      message: e.message,
    });
  }
}

module.exports = ListAbl;
