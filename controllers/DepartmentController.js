const Department = require("../schema/Department");
const createController = require("./crudController");

module.exports = createController(Department);