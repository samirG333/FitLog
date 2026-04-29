const exerciseDao = require("../../dao/exercise-dao.js");

async function ListAbl(req, res) {
  try {
    const exerciseList = exerciseDao.list();

    res.json({
      itemList: exerciseList,
    });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
}

module.exports = ListAbl;
