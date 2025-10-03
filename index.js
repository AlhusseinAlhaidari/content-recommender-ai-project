const tf = require('@tensorflow/tfjs-node');
const express = require('express');

const app = express();
const port = 3000;

// Synthetic data: User-item interaction matrix
// Rows are users, columns are items. Values represent ratings (e.g., 0-5)
const userItemMatrix = tf.tensor2d([
    [5, 3, 0, 1, 4],
    [4, 0, 0, 1, 5],
    [1, 1, 0, 5, 0],
    [0, 0, 5, 4, 1],
    [1, 0, 4, 5, 0]
]);

// Simple recommendation logic (e.g., find similar users and recommend items they liked)
function recommendItems(userId, numRecommendations = 2) {
    const userVector = userItemMatrix.slice([userId, 0], [1, -1]);
    
    // For simplicity, let's just recommend items the user hasn't rated yet
    // In a real system, you'd use more sophisticated techniques like matrix factorization
    const unratedItems = userVector.arraySync()[0]
        .map((rating, index) => ({ rating, index }))
        .filter(item => item.rating === 0)
        .map(item => item.index);

    // For demonstration, if no unrated items, just pick some randomly
    if (unratedItems.length === 0) {
        return Array.from({ length: numRecommendations }, (_, i) => `Item ${i + 1}`);
    }

    // In a real scenario, you'd predict ratings for unrated items and pick the highest
    // Here, we just return the indices of unrated items
    return unratedItems.slice(0, numRecommendations).map(idx => `Item ${idx + 1}`);
}

app.get('/recommend/:userId', (req, res) => {
    const userId = parseInt(req.params.userId);
    if (isNaN(userId) || userId < 0 || userId >= userItemMatrix.shape[0]) {
        return res.status(400).send('Invalid User ID');
    }
    const recommendations = recommendItems(userId);
    res.json({ userId, recommendations });
});

app.listen(port, () => {
    console.log(`Content Recommender listening at http://localhost:${port}`);
    console.log('Try: GET /recommend/0');
    console.log('This is a simplified demonstration. For real-world use, integrate with actual data and advanced recommendation algorithms.');
});

console.log('Content Recommender project setup complete. Run `npm install` and then `node index.js` to start the server.');

