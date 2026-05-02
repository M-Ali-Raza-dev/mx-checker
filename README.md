# mx-checker

Look up MX records for each email address domain and mark valid / invalid.

## Install

```bash
npm install
```

## Usage

```bash
node index.js input.csv output.csv [emailCol=email]
```

Adds `mx_record` (top priority MX host) and `mx_valid` columns.

## License

MIT