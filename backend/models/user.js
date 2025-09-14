const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const passportLocalMongoose = require("passport-local-mongoose")

const userSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true
    },
    // password: {
    //     type: String,
    //     required: true
    // },
    fullName: {
        type: String,
        required: true
    },
    department: {
        type: String,
        required: true
    }

});
//password hashing
// userSchema.pre("save",async function(next) {
//     if(!this.isModified("password")) return next();
//     try {
//         const salt = await bcrypt.genSalt(10);
//         this.password = await bcrypt.hash(this.password,salt);
//         next();
//     } catch (error) {
//         next(error)
//     } 
// })

// userSchema.methods.matchPassword = async function(enterpass) {
//     const isPasswordCorrect = await bcrypt.compare(enterpass,this.password);
//     return isPasswordCorrect;
// }
userSchema.plugin(passportLocalMongoose);

const User = mongoose.model("User",userSchema);

// module.exports = mongoose.model("User" , userSchema);
export default User;