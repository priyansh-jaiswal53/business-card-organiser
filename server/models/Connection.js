const mongoose = require('mongoose');

const connectionSchema = new mongoose.Schema({
    companyName: { type: String, required: true },
    description: { type: String },
    email: { type: String },
    contactNumber: { type: String },
    address: { type: String },
    website: { type: String },
    contactPerson: { type: String, required: true },
    summit: { type: String, default: 'General' },
    imagePaths: [String],
}, {
    timestamps: true
});

module.exports = mongoose.model('Connection', connectionSchema);
