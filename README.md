# Explain CLI

Explain CLI is a command-line tool that reads a text file and uses the Google Gemini API to generate an explanation of its purpose, functionality, key features, possible improvements, and a summary.

## Requirements

- Node.js and npm
- A Google Gemini API key

## Setup

1. Install the dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file in the project directory and add your API key:

   ```env
   API_KEY=your_gemini_api_key
   ```

3. Build the CLI:

   ```bash
   npm run build
   ```

## Usage

Pass the path of a text file to explain:

```bash
node dist/index.js path/to/file
```

For example:

```bash
node dist/index.js src/index.ts
```

The path is resolved relative to the directory where you run the command. The CLI prints the generated explanation in your terminal.

To use the `explain` command directly, link the package locally once:

```bash
npm link
explain path/to/file
```

## Privacy

The file's contents are sent to the Google Gemini API to generate the explanation. Do not use the CLI with files containing information you do not want to send to that service. Keep your API key in `.env` and do not commit it.

## Development

Build the TypeScript source with:

```bash
npm run build
```
