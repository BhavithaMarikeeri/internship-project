const { exec } = require('child_process');
const path = require('path');
const fs = require('fs');

console.log('🚀 Starting deployment process...');

// Set NODE_ENV to production
process.env.NODE_ENV = 'production';

// Build the frontend
console.log('🔨 Building frontend...');
exec('cd internship-frontend && npm install && npm run build', (error, stdout, stderr) => {
  if (error) {
    console.error(`❌ Frontend build failed: ${error.message}`);
    return;
  }
  if (stderr) {
    console.log(`Frontend build stderr: ${stderr}`);
  }
  console.log('✅ Frontend built successfully!');
  
  // Install backend dependencies
  console.log('📦 Installing backend dependencies...');
  exec('cd internship-backend && npm install', (error, stdout, stderr) => {
    if (error) {
      console.error(`❌ Backend dependencies installation failed: ${error.message}`);
      return;
    }
    if (stderr) {
      console.log(`Backend installation stderr: ${stderr}`);
    }
    console.log('✅ Backend dependencies installed successfully!');
    
    // Start the server
    console.log('🚀 Starting the server...');
    const server = exec('cd internship-backend && node server.js', (error, stdout, stderr) => {
      if (error) {
        console.error(`❌ Server failed to start: ${error.message}`);
        return;
      }
    });
    
    server.stdout.on('data', (data) => {
      console.log(`Server: ${data}`);
    });
    
    server.stderr.on('data', (data) => {
      console.error(`Server Error: ${data}`);
    });
  });
});
