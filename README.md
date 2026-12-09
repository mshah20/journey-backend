# Journey Server

The Journey server is an Express API backed by Firebase Authentication and Cloud Firestore. The React client is maintained separately in the [Journey client repository](https://github.com/mshah20/journey).

## Requirements

- Node.js and npm.
- A Firebase project with Authentication and Cloud Firestore enabled.
- A Firebase service-account key for Firebase Admin.

## Local development

Install dependencies:

```bash
npm install
```

Create a `.env` file in this directory:

```env
PORT=3000
FIREBASE_APIKEY=your-firebase-web-api-key
FIREBASE_SERVICE_ACCOUNT_JSON='{"type":"service_account","project_id":"your-project-id","private_key_id":"replace-me","private_key":"-----BEGIN PRIVATE KEY-----\nreplace-me\n-----END PRIVATE KEY-----\n","client_email":"firebase-adminsdk-example@your-project-id.iam.gserviceaccount.com","client_id":"replace-me","token_uri":"https://oauth2.googleapis.com/token"}'
```

Replace the example service-account value with the complete JSON from your Firebase service-account key, serialized onto one line. Keep `\n` escapes in the private key. The server parses this value to initialize Firebase Admin.

Start the API in development mode:

```bash
npm run dev
```

This runs `server.js` with Nodemon. The API listens on port `3000` by default, or on the port specified by `PORT`. To run it directly without Nodemon, use:

```bash
node server.js
```

## API

Routes that require authentication expect a Firebase ID token in the `Authorization` header:

```http
Authorization: Bearer <firebase-id-token>
```

| Method | Route | Description | Authentication |
| --- | --- | --- | --- |
| `GET` | `/test` | Health-check endpoint. | No |
| `GET` | `/import?url=<job-url>` | Extract details from supported LinkedIn job-posting URLs. | No |
| `POST` | `/signup` | Create an account. | No |
| `POST` | `/login` | Sign in and return an ID token. | No |
| `POST` | `/reset-password` | Request a password-reset email. | No |
| `POST` | `/jobs` | Create a job application. | Yes |
| `GET` | `/jobs?limit=20&cursor=<id>` | Fetch an application page; page size is limited to 20. | Yes |
| `GET` | `/jobs/stats` | Fetch aggregate application counts by status. | Yes |
| `PUT` | `/jobs/:id` | Update a job application. | Yes |
| `DELETE` | `/jobs/:id` | Delete a job application. | Yes |
| `POST` | `/boards` | Create a company job-board link. | Yes |
| `GET` | `/boards` | List the authenticated user's saved job boards. | Yes |
| `PUT` | `/boards/:id` | Update a saved job board. | Yes |
| `DELETE` | `/boards/:id` | Delete a saved job board. | Yes |
