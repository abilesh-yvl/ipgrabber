
# ipgrabber

A lightweight Node.js and Express application hosted on Railway that records visitor IP addresses with disclosure and consent, then redirects visitors to the official Discord login page.

## Features

- Public IP address detection
- Visitor timestamp logging
- Express.js backend
- Automatic redirect to Discord after consent
- Railway deployment support
- Minimal, responsive interface

## Tech Stack

- Node.js
- Express.js
- HTML
- CSS
- JavaScript
- Railway

## Project Structure

```text
ipgrabber/
├── public/
│   └── index.html
├── server.js
├── package.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/ipgrabber.git
```

Navigate into the project:

```bash
cd ipgrabber
```

Install dependencies:

```bash
npm install
```

Start the server:

```bash
npm start
```

Open:

```text
http://localhost:3000
```

## Deployment

This project can be deployed using [Railway](https://railway.com/).

1. Connect your GitHub repository.
2. Deploy the project.
3. Generate a public domain.
4. Check deployment logs for visitor IP information.

## Redirect Destination

https://discord.com/login

## Privacy

Visitors are informed that their public IP address is recorded before they consent to continue. IP logs should be access-restricted and retained only as long as necessary.

## License

MIT License
