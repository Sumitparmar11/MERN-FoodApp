import mongoose from 'mongoose'

const { Schema } = mongoose; 

const OrderSchema = new Schema({
    email:{
        type:String,
        require:true,
        unique:true
    },
    order_data:{
        type:Array,
        require:true
    }
})
export default mongoose.model("Order",OrderSchema)