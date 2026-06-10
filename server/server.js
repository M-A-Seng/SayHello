const http = require('http');
const { port } = require('./config/config.js');
const { connectDB, getDB } = require('./config/db.js');

async function startServer() {
    try {
        // Connecte MongoDB
        await connectDB();

        // Crée le serveur HTTP
        const server = http.createServer(async (req, res) => {
            
        });

        server.listen(port, () => {
            console.log(`Server running on port ${port}`);
        });

    } catch (err) {
        console.error('Error starting server:', err);
        process.exit(1);
    }
}

module.exports = {
    startServer
};