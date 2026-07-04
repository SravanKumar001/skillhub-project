const Course = require("../models/Course");

// GET ALL COURSES
const getCourses = async (req, res) => {
  try {
    const courses = await Course.find();
    res.status(200).json(courses);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// GET COURSE BY ID
const getCourseById = async (req, res) => {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.status(200).json(course);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// ADD COURSE
const addCourse = async (req, res) => {
  try {
    const course = await Course.create({
      title: req.body.title,
      students: req.body.students || 0,
      description: req.body.description || "",
      instructor: req.body.instructor || "TBD",
      duration: req.body.duration || "4 Weeks",
      category: req.body.category || "General",
      lessons: req.body.lessons || 10
    });
    res.status(201).json(course);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// ENROLL COURSE (increment students count)
const enrollCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndUpdate(
      req.params.id,
      { $inc: { students: 1 } },
      { new: true }
    );
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.status(200).json(course);
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

// DELETE COURSE
const deleteCourse = async (req, res) => {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) {
      return res.status(404).json({ message: "Course not found" });
    }
    res.status(200).json({ message: "Course deleted successfully" });
  } catch (error) {
    res.status(500).json({
      message: error.message
    });
  }
};

module.exports = {
  getCourses,
  getCourseById,
  addCourse,
  enrollCourse,
  deleteCourse
};
