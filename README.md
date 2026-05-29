Portfolio (React frontend + Spring Boot backend)

Structure:
- frontend/  (React app)
- backend/   (Spring Boot app)
- db/schema.sql  (MySQL schema and seed)

Local run (frontend):

1. cd frontend
2. npm install
3. npm start

Local run (backend):

1. Ensure MySQL running and create `portfolio_db` (or run db/schema.sql)
2. Update `backend/src/main/resources/application.properties` with your MySQL username/password
3. cd backend
4. mvn spring-boot:run

API endpoints (backend):
- GET /api/projects
- POST /api/projects  (JSON body: title, description, technologies, github, demo)
- DELETE /api/projects/{id}

Deployment notes:
- Frontend: Deploy `frontend` to Vercel (select build command `npm run build` and output `build`)
- Backend: Deploy `backend` to Render (set Java 17 environment, add MySQL add-on and configure DATABASE_URL / properties)

Dev tips:
- Dark mode toggle implemented with `data-theme` attribute.
- Resume: place `resume.pdf` in `frontend/public` (Vercel will serve it).

If you want, I can:
- Add CI/CD configuration for Vercel and Render
- Implement auth for the backend
- Add unit tests
