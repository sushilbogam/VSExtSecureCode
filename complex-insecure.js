// Complex insecure code sample for Secure Code Review Extension

const fs = require('fs');
const { exec } = require('child_process');

// Hardcoded credentials
const dbUser = 'admin';
const dbPassword = 'supersecret';
const apiKey = 'sk-12345-SECRET-KEY';

// Dangerous command execution
function deleteUser(userId) {
    exec(`rm -rf /home/${userId}`); // User input in command
}

// Insecure file write
fs.writeFileSync('/tmp/data.txt', 'Sensitive data: ' + dbPassword);

// Use of eval
function runCode(code) {
    return eval(code);
}

// SQL Injection risk
function getUserData(username) {
    return db.query(`SELECT * FROM users WHERE username = '${username}'`);
}

// Insecure HTTP
const http = require('http');
http.get('http://insecure.example.com', res => {
    res.on('data', chunk => console.log(chunk));
});

