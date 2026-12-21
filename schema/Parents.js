const mongoose = require("mongoose");

const parentsSchema = new mongoose.Schema({
    fatherName: {
        type: String,
        required: true
    },
    motherName: {
        type: String,
        required: true
    },
    phone: {
        type: String,
        required: true
    },
    email: {
        type: String
    },
    address: {
        type: String
    }
});

module.exports = mongoose.model("Parents", parentsSchema);