const mongoose = require("mongoose");

const staffSchema = new mongoose.Schema({
    staffName: {
        type: String,
        required: true
    },
    staffId: {
        type: String,
        required: true,
        unique: true
    },
    email: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    designation: {
        type: String
    }
});

module.exports = mongoose.model("Staff", staffSchema);