# Women Support & Awareness Portal (MERN)

A beginner-friendly MERN stack project with public resource browsing and an admin-only dashboard.

## Features
- Public home page, searchable/filterable resources list, and resource details
- Admin login with bcrypt password hashing and JWT authentication
- Admin dashboard to create, edit, and delete resources
- Mongoose validation and protected Express routes
- Eight starter resources (two in each category)
- React Router, Fetch API, Vite, Express, MongoDB Atlas support

## Requirements
- Node.js 18+
- MongoDB local installation or MongoDB Atlas account

## 1. Install dependencies

Open two terminals.

**Terminal 1 — backend**
```bash
cd server
npm install
cp .env.example .env
```
Edit `server/.env` and set `MONGODB_URI`, `JWT_SECRET`, and admin credentials.

**Terminal 2 — frontend**
```bash
cd client
npm install
cp .env.example .env
```

## 2. Create the first admin and insert sample resources

From the `server` folder:
```bash
npm run seed
```
This creates the admin account only if it does not already exist, and inserts the sample resources if the resources collection is empty.

Default local admin:
- Email: `admin@example.com`
- Password: `ChangeMe123!`

Change these values in `.env` before running the seed script. Never use the sample password in a deployed application.

## 3. Run the application

Backend:
```bash
cd server
npm run dev
```
Frontend:
```bash
cd client
npm run dev
```
Open the Vite URL shown in the terminal (usually http://localhost:5173).

## API endpoints

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/api/auth/login` | Public | Admin login |
| GET | `/api/resources` | Public | List/search/filter resources |
| GET | `/api/resources/:id` | Public | Resource details |
| POST | `/api/resources` | Admin | Add resource |
| PUT | `/api/resources/:id` | Admin | Update resource |
| DELETE | `/api/resources/:id` | Admin | Delete resource |

Optional query parameters for `GET /api/resources`:
- `search` — matches title
- `category` — exact category

## Postman examples

Login:
```json
POST http://localhost:5000/api/auth/login
{ "email": "admin@example.com", "password": "ChangeMe123!" }
```
Copy the returned token and use this header for admin endpoints:
```text
Authorization: Bearer YOUR_TOKEN
```

Create resource:
```json
POST http://localhost:5000/api/resources
{
  "title": "Example resource",
  "category": "Women's Rights",
  "description": "A sample description with at least twenty characters.",
  "contactNumber": "",
  "websiteLink": "https://example.org"
}
```

## Deployment outline
1. Create a MongoDB Atlas cluster and database user. Add your hosting provider's IP access as appropriate.
2. Deploy `server` to Render or another Node hosting service. Set `MONGODB_URI`, `JWT_SECRET`, `CLIENT_URL`, `ADMIN_NAME`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` as environment variables.
3. Deploy `client` to Vercel or Netlify. Set `VITE_API_URL` to the deployed backend URL plus `/api`.
4. Set the backend `CLIENT_URL` to the deployed frontend origin.
5. Run the seed command once in the backend environment, or create the admin through a secure one-time setup process.

## AI-assisted development record (customize before submission)
This project can be used to document three AI-assisted tasks. Example prompts:
1. "Generate a Mongoose schema for a resource directory with category and URL validation."
2. "Review this Express JWT middleware for missing authorization and error-handling cases."
3. "Draft a README with setup steps and API endpoint documentation."

Verification performed:
- Read generated code and checked that routes match the frontend calls.
- Run `npm run seed`, start both servers, and test login and CRUD routes in Postman.
- Test invalid URLs, short descriptions, missing fields, and requests without a token.
- Replace this section with the actual prompts and checks you personally completed.

## Important content note
Starter entries are examples for a student project, not legal advice or a guarantee that a service is currently available. Verify every phone number, eligibility rule, scheme detail, and URL from the relevant official source before publishing. In an emergency in India, use the official emergency response number 112.
