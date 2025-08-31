// Import required modules
const express = require('express');
const path = require('path');

// Initialize the express app
const app = express();
const PORT = 3000;

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Serve static files (CSS, client-side JS) from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// Middleware to parse form data
app.use(express.urlencoded({ extended: true }));

// --- ROUTES ---

// GET route: Display the form on the main page
app.get('/', (req, res) => {
    // Render the page without any result or error data initially
    res.render('recommend', { 
        result: null, 
        error: null, 
        inputData: null 
    });
});

// POST route: Handle form submission
app.post('/recommend', (req, res) => {
    // In a real application, you would use a machine learning model here.
    // For this example, we will simulate a successful recommendation.
    const { nitrogen, phosphorous, potassium, temperature, humidity, ph, rainfall } = req.body;

    // Basic validation
    if (!nitrogen || !temperature || !humidity || !ph || !rainfall) {
        return res.render('recommend', {
            result: null,
            error: "Please fill in all the required fields.",
            inputData: req.body // Send back the user's data to re-fill the form
        });
    }
    
    // --- SIMULATED MODEL PREDICTION ---
    // Replace this with your actual prediction logic.
    const recommendedCrop = 'Tomato'; // Example result
    // --- END SIMULATION ---

    // Render the page again, but this time with the result data
    res.render('recommend', {
        result: {
            crop: recommendedCrop
        },
        error: null,
        inputData: req.body // Send back data to show what was entered
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});