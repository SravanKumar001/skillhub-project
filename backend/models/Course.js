const mongoose = require("mongoose");

const courseSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  students: {
    type: Number,
    required: true,
    default: 0
  },
  description: {
    type: String,
    default: ""
  },
  instructor: {
    type: String,
    default: "TBD"
  },
  duration: {
    type: String,
    default: "4 Weeks"
  },
  category: {
    type: String,
    default: "General"
  },
  lessons: {
    type: Number,
    default: 10
  }
},
{
  timestamps: true
});

module.exports = mongoose.model("Course", courseSchema);
