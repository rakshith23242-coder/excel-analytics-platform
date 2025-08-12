#!/bin/bash
# Usage: bash push.sh <your_github_token>
if [ -z "$1" ]; then
  echo "Usage: bash push.sh <your_github_token>"
  exit 1
fi
TOKEN=$1
REPO_URL="https://$TOKEN@github.com/rakshith23242-coder/excel-analytics-platform.git"
git init
git branch -M main
git remote add origin $REPO_URL
git add .
git commit -m "Week1+Week2: auth + upload + excel parsing + styled preview"
git push -u origin main
