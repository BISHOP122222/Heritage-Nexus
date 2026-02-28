# TRUST Apex POS - Reorganized Architecture

This project has been reorganized into a clean modern structure for better development workflow and orchestration.

## New Directory Structure
- `/frontend`: The React-based user interface (previously `client`).
- `/backend`: The TypeScript/Prisma server (previously `server`).

## Quick Start
You can now control the entire system from the root directory using the following commands:

### Development Mode
Runs both the frontend and backend simultaneously:
```bash
npm run dev
```

### Build Everything
Builds both projects for production:
```bash
npm run build
```

### Individual Controls
- `npm run frontend`: Start only the frontend dev server.
- `npm run backend`: Start only the backend dev server.

## Reorganization Benefits
- **Orchestration**: No more navigating into separate folders to start servers.
- **Clarity**: Standard naming (`frontend` / `backend`) makes the project structure intuitive.
- **Independence**: Both parts remain independent projects but are now linked via root scripts.
