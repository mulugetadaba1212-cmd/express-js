const express = require('express');
const app = express();
const port = 3001;
app.use(express.json());

const userRouter = require('./routes/userRoutes');
app.use('/api/users', userRouter);

// 404 Error Handling Middleware
app.use((req, res, next) => {
    res.status(404).json({ 
        statusCode: 404,
        message: 'Resource not found' });
});
// Global Error Handling Middleware

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});