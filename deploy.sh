#!/bin/bash
# deploy.sh - Deployment script for GitHub Pages

# Exit on any error
set -e

echo "Starting deployment to GitHub Pages..."

# Navigate to docs directory
cd docs

# Install dependencies
echo "Installing dependencies..."
npm install

# Build the site
echo "Building the site..."
npm run build

# Navigate back to main directory
cd ..

# Configure git user
git config --global user.name "github-actions[bot]"
git config --global user.email "github-actions[bot]@users.noreply.github.com"

# Deploy using docusaurus command
npx docusaurus deploy

echo "Deployment completed successfully!"