import express from 'express';
import Order from '../models/Orders.js';

const router = express.Router();

// SAVE ORDER
router.post('/orderData', async (req, res) => {
    try {
        let data = req.body.order_data;
        data.splice(0, 0, { Order_date: req.body.order_date });

        let eId = await Order.findOne({ email: req.body.email });

        if (!eId) {
            await Order.create({
                email: req.body.email,
                order_data: [data]
            });
        } else {
            await Order.findOneAndUpdate(
                { email: req.body.email },
                { $push: { order_data: data } }
            );
        }

        res.json({ success: true });
    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error");
    }
});

// FETCH ORDERS
router.post('/myOrderData', async (req, res) => {
    try {
        const myData = await Order.findOne({ email: req.body.email });
        res.json({ success: true, orderData: myData });
    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error");
    }
});

export default router;
