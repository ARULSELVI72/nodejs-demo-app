# Node.js CI/CD Pipeline using GitHub Actions and Docker

## Project Description
This project demonstrates a CI/CD pipeline for a Node.js application using GitHub Actions and Docker.

## Technologies Used
Node.js
Git and GitHub
GitHub Actions
Docker
Docker Hub

## CI/CD Workflow
1. Develop a Node.js application.
2. Push the source code to GitHub.
3. GitHub Actions automatically triggers the workflow.
4. Install dependencies and run application tests.
5. Build a Docker image.
6. Push the Docker image to Docker Hub.
7. Pull and run the Docker image as a container.

## Application Output
CI/CD Pipeline is working!

## Run the Application
```bash
docker pull arulselviml/nodejs-demo-app:latest

docker run -d -p 3001:3000 --name nodejs-demo-app arulselviml/nodejs-demo-app:latest
```

Open http://localhost:3001.

## Conclusion
Successfully implemented a CI/CD pipeline using GitHub Actions and Docker to test, build, and publish a Node.js application.
