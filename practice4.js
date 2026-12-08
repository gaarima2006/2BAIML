const http = require('http');

// Create HTTP server
const server = http.createServer((req, res) => {

    // Route 1: Home
    if (req.url === '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Welcome to/ College');
    }

    // Route 2: About
    else if (req.url === '/about') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('About College');
    }

    // Route 3: Contact
    else if (req.url === '/contact') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Contact Information');
    }

    // Route 4: Students
    else if (req.url === '/students') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end('Student Details');
    }

    // Invalid route
    else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('404 Page Not Found');
    }
});
