const { createServer } = require('node:http');

const server = createServer((request, response) => {
  response.setHeader('Content-Type', 'application/json');

  switch (request.url) {
    case '/':
      response.end(JSON.stringify({ message: 'Node.js server is running' }));
      break;
    case '/health':
      response.end(JSON.stringify({ status: 'ok' }));
      break;
    default:
      response.statusCode = 404;
      response.end(JSON.stringify({ error: 'Not found' }));
  }
});

if (require.main === module) {
  server.listen(Number(process.env.PORT ?? 3000), '0.0.0.0');
}

module.exports = server;
