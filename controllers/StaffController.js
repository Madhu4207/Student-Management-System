const Staff = require("../schema/Staff");
const createController = require("./crudController");

module.exports = createController(Staff);