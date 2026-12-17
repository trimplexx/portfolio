---
name: "Web Signature"
context: "University team project"
category: "study"
order: 1
year: "2023–2024"
team: "5 people"
role: "Registration and sign-in, account editing, AES encryption and RSA key generation, in the front end and the API"
tech:
  - "React"
  - "ASP.NET Core"
  - "SQL Server"
  - "JWT"
  - "RSA"
  - "AES"
  - "Tailwind CSS"
summary:
  - "Team project: an app for digitally signing documents and checking that nobody changed them afterwards."
links:
  code:
    - "https://github.com/trimplexx/web-signature-ui"
    - "https://github.com/trimplexx/web-signature-web-api"
gallery:
  - src: "./screenshots/home.webp"
    alt: "Home page"
  - src: "./screenshots/login.webp"
    alt: "Sign-in"
  - src: "./screenshots/register.webp"
    alt: "Registration"
  - src: "./screenshots/navigation.webp"
    alt: "Navigation after sign-in"
  - src: "./screenshots/account.webp"
    alt: "Editing account details"
  - src: "./screenshots/password.webp"
    alt: "Changing the password"
  - src: "./screenshots/keys.webp"
    alt: "Generating RSA keys"
  - src: "./screenshots/aes.webp"
    alt: "Encrypting a file with AES"
  - src: "./screenshots/sign.webp"
    alt: "Creating a digital signature"
  - src: "./screenshots/verify.webp"
    alt: "Verifying a signature"
---

## What it does

- Generates an RSA key pair for the user.
- Signs PDF, DOCX and TXT files with the private key and verifies the signature with the public key. Verification shows whether the file changed after signing.
- Encrypts and decrypts files with AES.

## How it is built

- A React front end with Tailwind CSS, an ASP.NET Core API and SQL Server.
- A signature is the document hash encrypted with the RSA private key; verification compares it with the file's hash.
- JWT authentication, sensitive data in the database encrypted with AES, traffic over HTTPS.
