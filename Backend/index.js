//cors and express import
const cors = require('cors');
const express = require('express');
//backend port assign
const port = process.env.PORT || 8000;

// import db.js file

const sequelize = require('./Config/db');

const userRouter = require('./Routes/UserRoutes');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/user', userRouter);

// routes final --> backend ka code+api+user

sequelize.sync({ alter: true }).then(() => {
    console.log('Database synced...');
    app.listen(port, () => {
        console.log(`Server running on ${port}`);
    });




}).catch((err) => {
    console.error('Error:', err);
});
