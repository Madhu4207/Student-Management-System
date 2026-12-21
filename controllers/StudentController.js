const Student = require("../schema/Student");
const createController = require("./crudController");

module.exports = createController(Student);