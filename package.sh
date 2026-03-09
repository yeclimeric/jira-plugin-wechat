#!/bin/bash

# Get project name from current directory
PROJECT_NAME=$(basename "$PWD")

# Extract version from atlassian-plugin.xml
# Using grep and sed to extract version from <version> tag
VERSION=$(grep "<version>" atlassian-plugin.xml | head -n 1 | sed -e 's/.*<version>\(.*\)<\/version>.*/\1/')

if [ -z "$VERSION" ]; then
    echo "Error: Version not found in atlassian-plugin.xml"
    exit 1
fi

OUTPUT_DIR="pkg"
JAR_NAME="${PROJECT_NAME}-${VERSION}.jar"
JAR_PATH="${OUTPUT_DIR}/${JAR_NAME}"

echo "Packaging ${JAR_PATH} ..."

# Create output directory if it doesn't exist
mkdir -p "$OUTPUT_DIR"

# Clean up previous build if exists
if [ -f "$JAR_PATH" ]; then
    rm "$JAR_PATH"
fi

# Create JAR file
# Excludes: docs, package.sh, pkg directory, and any .jar files
# We list files/dirs in current directory, excluding specific ones
FILES=$(ls -A | grep -vE '^(docs|package\.sh|pkg|.*\.jar)$')

# Use jar command to package
jar cfM "$JAR_PATH" $FILES

if [ $? -eq 0 ]; then
    echo "Success: Created ${JAR_PATH}"
    ls -lh "$JAR_PATH"
else
    echo "Error: Failed to create JAR file"
    exit 1
fi
