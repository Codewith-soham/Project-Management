import mongoose , { Schema } from 'mongoose'
import bcrypt from 'bcrypt'
import validator from 'validator'

const userSchma = new Schema({
    avatar: {

        type: {
            url: String,
            localPath: String
        },
        default: {
            url: ``,
            localPath: null
        }
    },

    username: {
       type: String,
       required: true,
       unique: true,
       lowercase: true,
       trim: true,
       index: true 
    },

    email:{
        type: String,
        required: true,
        unique: true,
        trim:true,
        lowercase:true,
        validate: {
            validator: validator.isEmail,    //returns true or false value
            message: "Enter verified email"   //throws when validator returns false
        }
    },

    password: {
        type: String,
        required: [true, "Password is required"] //will pass custom error
    },

    fullName: {
        type: String,
        lowercase: true
    },

    isEmailVerified: {
        type: Boolean,
        default: false
    },

    forgotPasswordToken: {
        type:String
    },

    forgotPasswordExpiry: {
        type: Date
    },

    emailVerificationToken:{
        type:String
    },

    emailVerificationExpiry: {
        type: Date
    }
},{
    timestamps: true,
},
)
//prehook - methods before saving to database
userSchma.pre("save", async function(){
    if(!this.isModified("password")) return; //if password is not modified no hashing will be performed 
    this.password = await bcrypt.hash(this.password, 10)
})

userSchma.methods.isPasswordCorrect = async function(password){
    return await bcrypt.compare(password, this.password) //compares password with the passwrod in the db by hashing the password taken by user
}

export const User = mongoose.model("User", userSchma)