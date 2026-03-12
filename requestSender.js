const http = require('http');

function sendRequest() {
    const options = {
        hostname: 'localhost',
        port: 3000,
        path: '/api',
        method: 'GET',
    };

    const req = http.request(options, (res) => {
        let data = '';

        res.on('data', (chunk) => {
            data += chunk;
        });

        res.on('end', () => {
            console.log("Data received:", data);
        });
    });

    req.on('error', (e) => {
        console.error(`Problem with request: ${e.message}`);
    });
    req.end();
}

sendRequest();