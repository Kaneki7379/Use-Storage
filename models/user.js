const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/testapp1');

const userSchema = mongoose.Schema({
    imageurl: String,   // ✅ must match your form & EJS
    email: String,
    name: String
});

module.exports = mongoose.model('user', userSchema);
