import 'dotenv/config';
import app from './app.js';
import connectDB from './config/db.js';
import { ensureUploadDir } from './config/upload.js';

const PORT = process.env.PORT || 5000;

ensureUploadDir();
await connectDB();

app.listen(PORT, () => {
  console.log(`[server] running on http://localhost:${PORT}`);
});
