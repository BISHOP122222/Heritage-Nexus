const fs = require('fs');
const path = require('path');

const dbPath = path.resolve(__dirname, 'prisma', 'waste.db').replace(/\\/g, '/');
const envContent = `PORT=5000
NODE_ENV=development
DATABASE_URL="file:${dbPath}"
JWT_SECRET="dev_secret"

EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_SECURE=false
EMAIL_USER=milanjohnso09@gmail.com
EMAIL_PASSWORD="uaee xwwz udnt rmji"
EMAIL_FROM="EcoWaste <milanjohnso09@gmail.com>"
FRONTEND_URL=http://localhost:5173
`;

fs.writeFileSync(path.join(__dirname, '.env'), envContent);
console.log('.env file written successfully with path:', dbPath);
