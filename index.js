const url = require('node:url');
const fs = require('fs');
const http = require('node:http');
const { readFile } = require('node:fs');
const { log } = require('node:console');

const server = http.createServer((req, res) => {
  let path = './';
  switch(req.url) {
    case '/':
      path += 'index.html';
      break;
    case '/about':
      path += 'about.html';
      break;
    case '/contact-me':
      path += 'contact-me.html';
      break;
    default:
      path += '404.html';
      break;
  }

  fs.readFile(path, function(error, data) {
    if (error) {
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.write('Error: File Not Found')
    } else {
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.write(data)
    }
    res.end()
  })
});

server.listen(8080, function (error) {
  if (error) {
    console.log("Something went wrong", error);
  } else {
    console.log("Server is listening on port " + 8080);
  }
});