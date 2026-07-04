const express = require("express");
const router = express.Router();
const {
  getCourses,
  getCourseById,
  addCourse,
  enrollCourse,
  deleteCourse
} = require("../controllers/courseController");

router.get("/", getCourses);
router.post("/", addCourse);
router.get("/:id", getCourseById);
router.put("/:id/enroll", enrollCourse);
router.delete("/:id", deleteCourse);

module.exports = router;
