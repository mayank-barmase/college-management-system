const express = require("express");
const {
  getSubjectController,
  addSubjectController,
  deleteSubjectController,
  updateSubjectController,
  postunitsController,
  getunitsController,
} = require("../controllers/subject.controller");
const router = express.Router();
const auth = require("../middlewares/auth.middleware");
router.get("/", auth, getSubjectController);
router.post("/", auth, addSubjectController);
router.delete("/:id", auth, deleteSubjectController);
router.put("/:id", auth, updateSubjectController);
router.get("/:id/unit" ,auth ,getunitsController);
router.post('/:id/unit',auth,postunitsController);

module.exports = router;
