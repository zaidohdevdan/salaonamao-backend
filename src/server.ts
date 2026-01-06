import express from 'express';
import { router } from './routes';


// Create an instance of the Express application
const app = express();
// Set the port from environment variable or default to 3333
const PORT = process.env.PORT || 3333;

// Middleware to parse JSON requests
app.use(express.json());

// Register application routes
app.use('/api', router);

// Register the error handling middleware


// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});