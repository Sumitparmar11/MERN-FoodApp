import express from 'express';
import cors from 'cors';
import mongoDB from './db.js';
import CreateUserRoute from './Routes/CreateUser.js';
import DisplayData from './Routes/DisplayData.js'
import OrderData from './Routes/OrderData.js'

const app = express();

app.use(cors({
  origin: "http://localhost:3000",
  methods: ["GET", "POST", "PUT", "DELETE"],
  credentials: true
}));

app.use(express.json());

mongoDB();

app.get('/', (req, res) => {
  res.send("hello backend");
});

app.use('/api', CreateUserRoute);
app.use('/api', DisplayData);
app.use('/api/auth', OrderData);

app.listen(5000, () => {
  console.log("server is running on port 5000");
});
