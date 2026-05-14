const mongoose = require('mongoose');

mongoose.connect(`mongodb://127.0.0.1:27017/SelfCRUD`);

const userSchema = mongoose.Schema({
    name : String,
    username : String,
    email : String,
})

const User = mongoose.model("User", userSchema);
module.exports = User;

