import { createApp } from './app.js';
import { config } from './config.js';
import { connectDatabase } from './db.js';

await connectDatabase();

const app = createApp();
app.listen(config.port, () => {
  console.log(`Salary management API listening on http://localhost:${config.port}`);
});
