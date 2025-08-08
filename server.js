const http = require('http'); // HTTP module to create server
const fs = require('fs'); // File system module to read files
const path = require('path'); // Path module to handle file paths

const port = 3000; // Server will listen on port 3000

const server = http.createServer((req, res) => {
    let filePath = '';
    let contentType = 'text/html'; // Default content type is HTML

    // Serve CSS file when requested
    if (req.url === '/style.css') {
        res.writeHead(200, { 'Content-Type': 'text/css' });
        fs.readFile(path.join(__dirname, 'style.css'), (err, content) => {
            if (err) {
                res.writeHead(500);
                res.end('Error loading CSS');
            } else {
                res.end(content); // Send CSS content
            }
        });
        return; 
    }

    // Define routes for different URLs
    if (req.url === '/home' || req.url === '/') {
        filePath = path.join(__dirname, 'home.html'); // Serve home.html for /home or /
    } else if (req.url === '/about') {
        filePath = path.join(__dirname, 'about.html'); // Serve about.html for /about
    } else if (req.url === '/contact') {
        filePath = path.join(__dirname, 'contact.html'); // Serve contact.html for /contact
    } else {
        filePath = path.join(__dirname, '404.html'); // Serve 404.html for unknown routes
        res.statusCode = 404; // Set status code to 404 Not Found
    }

    // Read the HTML file from disk
    fs.readFile(filePath, (err, content) => {
        if (err) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Internal Server Error'); // Handle file read errors
        } else {
            res.writeHead(res.statusCode || 200, { 'Content-Type': contentType });
            res.end(content); // Send the HTML content
        }
    });
});

// Start the server and listen on the specified port
server.listen(port, () => {
    console.log(`Server running at http://localhost:${port}/`);
});
