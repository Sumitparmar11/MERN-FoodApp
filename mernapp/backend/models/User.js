import mongoose from 'mongoose';
const { Schema } = mongoose

const useSchema = new mongoose.Schema({
    name: {
        type: String,
        require: true
    },
    location: {
        type: String,
        require: true
    },
    email: {
        type: String,
        require: true
    },
    password: {
        type: String,
        require: true
    },
    date:{
        type:Date,
        default:Date.now
    }
});

export default mongoose.model('user',useSchema)