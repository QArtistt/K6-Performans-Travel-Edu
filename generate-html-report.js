#!/usr/bin/env node

const reporter = require('k6-html-reporter');
const path = require('path');

// Get arguments
const jsonFile = process.argv[2];
const outputFile = process.argv[3];

if (!jsonFile) {
  console.error('Error: JSON file path required');
  console.error('Usage: node generate-html-report.js <json-file> [output-file]');
  process.exit(1);
}

// Determine output file
const output = outputFile || jsonFile.replace('.json', '.html');

const options = {
  jsonFile: jsonFile,
  output: output,
};

try {
  reporter.generateSummaryReport(options);
  console.log(`✓ HTML report generated: ${output}`);
} catch (error) {
  console.error('Error generating HTML report:', error.message);
  process.exit(1);
}
