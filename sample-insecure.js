// Sample file with security issues for testing the Secure Code Review Extension

function runUserCode(code) {
    eval(code); // This should trigger a warning
}

const password = "123456"; // Hardcoded password

const apiKey = "ABC-123-SECRET"; // Hardcoded API key

const { exec } = require('child_process');
exec('rm -rf /'); // Dangerous exec usage
