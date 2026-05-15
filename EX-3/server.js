// server.js
const http = require('http');
const fs = require('fs');
const { decode } = require('punycode');

const server = http.createServer((req, res) => {
    const url = req.url;
    const method = req.method;

    console.log(`Received ${method} request for ${url}`);

    if (url === '/' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        return res.end('Welcome to the Home Page');
    }

    if (url === '/contact' && method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
          <form method="POST" action="/contact">
            <input type="text" name="name" placeholder="Your name" />
            <button type="submit">Submit</button>
          </form>
        `);
        return;
    }

    if (url === '/contact' && method === 'POST') {
        // Implement form submission handling 
        let body = '';
        //read data from the request
        req.on('data', (chunk) => {
            body += chunk.toString();
        });

        req.on('end', () => {
            //split the body to get the name value
            const parts = body.split('=');
            //decode the name value to handle URL encoding
            const name = decodeURIComponent(parts[1]);
            //New name will be on the next new line in the file
            const content = name + '\n';
            //append the name to the submissions.txt file
            fs.appendFile('submissions.txt', content, (err) => {
                if (err) {
                    console.error('Error writing to file:', err);
                    res.writeHead(500, { 'Content-Type': 'text/plain' });
                    return res.end('Internal Server Error');
                }
                res.writeHead(200, { 'Content-Type': 'text/plain' });
                return res.end(`Thank you, ${name}, for contacting us!`);
        });
        });
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('404 Not Found');
    }
});

server.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});
