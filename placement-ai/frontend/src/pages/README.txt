PLACEMENT 360 — LOGIN PAGE REDESIGN

This login redesign follows the approved permanent Placement 360 theme:
- Light neutral background and white card surfaces
- The same indigo / violet accent palette as the redesigned landing page
- Matching brand mark, typography, rounded corners, subtle borders and button treatment

FILES TO REPLACE
1. placement-ai/frontend/src/pages/Login.jsx
2. placement-ai/frontend/src/pages/Login.css

APPLY LOCALLY
1. Open your Placement-360-main project in VS Code.
2. Navigate to placement-ai/frontend/src/pages/.
3. Replace Login.jsx and Login.css with the files in this package.
4. Do not modify App.jsx, API services, route definitions, backend files, or ML-service files for this task.
5. From placement-ai/frontend, run:
     npm run build
     npm run dev
6. Test Student, Faculty and Placement Officer login flows with valid accounts.

AUTHENTICATION PRESERVED
- POST /auth/login with { email, password }
- Role validation against the selected role
- localStorage keys: token and user
- Faculty -> /faculty-dashboard
- Placement Officer / admin -> /placement-dashboard
- Student -> /dashboard
- Loading and error handling retained
- Password visibility control added

The UI uses the existing react-router-dom and lucide-react dependencies. No new dependency is required.

GIT WORKFLOW
Keep using the existing main branch. Do not create a new branch.
