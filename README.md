
# ipgrabber

A lightweight IP logging and redirect application built with Node.js and Express.

Visitors accessing the website are automatically redirected to the official Discord login page. The server records the visitor's IP address and visit timestamp in Railway application logs.

## Live Website

https://dlscord.up.railway.app/

## Features

- Visitor public IP detection
- IP address logging
- Visit timestamp tracking
- Automatic Discord redirection
- Lightweight Express.js backend
- Railway deployment

## Tech Stack

- Node.js
- Express.js
- HTML
- CSS
- JavaScript
- Railway

## How It Works

1. A visitor opens the website.
2. The website sends a request to the Express server.
3. The server records the request IP address and timestamp.
4. The visitor is redirected to Discord.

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
git clone https://github.com/abilesh-yvl/ipgrabber.git
cd ipgrabber
```

Install dependencies:

```bash
npm install
```

Start the application:

```bash
npm start
```

Access locally:

http://localhost:3000

## Deployment

Hosted on [Railway](https://railway.com/).

**Live URL:** https://dlscord.up.railway.app/

Visitor IP addresses and timestamps are available in Railway Deploy Logs.

## Redirect Destination

https://discord.com/login

## Privacy

This application processes visitor IP addresses, which may constitute personal data. Visitors should be clearly informed before collection. Access to logs should be restricted and retention limited.

## License

MIT License
