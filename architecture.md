# System Architecture

- Frontend (React):
  - Citizen dashboard
  - Hospital dashboard
  - Shared map view and reports feed

- Backend (Node/Express):
  - AQI service – connects to live AQI API
  - AI agent service – calls OpenAI for:
    - Citizen alert copy
    - Hospital surge planning
  - Alert service – sends email, posts tweet, stores report
  - MongoDB collections:
    - citizens
    - hospitals
    - reports
