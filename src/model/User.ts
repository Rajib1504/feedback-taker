import mongoose, { Schema, Document } from "mongoose";


export interface Message extends Document {
      content: string;
      createdAt: Date;
}



const MessageSchema: Schema<Message> = new Schema({
      content: {
            type: String,
            required: true
      },
      createdAt: {
            type: Date,
            required: true,
            default: Date.now
      }
})


export interface User extends Document {
      name: string,
      email: string,
      password: string,
      verifyCode: string,
      verifyCodeExpiry: Date,
      isAccptingMessage: boolean,
      isVerified: boolean
      messages: Message[]
}

const userSchema: Schema<User> = new Schema({
      name: {
            types: String,
            required: [true, "Name is required"],
            trim: true,
      },
      password: {
            types: String,
            required: [true, "Password is required"],
            trim: true,
      },
      email: {
            types: String,
            match: [/^([\w\.\-_]+)?\w+@[\w-_]+(\.\w+){1,}$/igm, "Email validation fail"],
            required: [true, "email is required"],
            trim: true,
            unique: true
      },
      verifyCode: {
            types: String,
            required: [true, "code is required"],
      },
      verifyCodeExpiry: {
            types: Date,
            required: [true, "verifycode expiry is required"],
            trim: true,
      },
      isVerified: {
            types: Boolean,
            default: false,
      },
      isAccptingMessage: {
            types: Boolean,
            default: false,
      },
      messages: {
            types: [MessageSchema],

      },
})

const UserModel = (mongoose.models.User as mongoose.Model<User>) || mongoose.model<User>("User", userSchema)

export default UserModel;