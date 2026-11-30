const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        fullName: { type: String, required: true, trim: true },
        email: { type: String, required: true, unique: true, lowercase: true, trim: true },
        password: { type: String, required: true, minlength: 8, select: false },
        role: {
            type: String,
            enum: ['citizen', 'village_officer', 'local_govt'],
            default: 'citizen'
        }
    },
    { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);