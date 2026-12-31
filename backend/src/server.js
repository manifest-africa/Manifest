import app from "./app.js"
import { connectDB } from "./config/db.js";
import { removeStalePendingFiles } from "./services/cleanup.service.js";

const PORT = process.env.PORT || 4000;

await connectDB();
app.listen(PORT, () => {
    console.log(`Server is running on port: ${PORT}`)
});

const SWEEP_EVERY_MS = 15 * 60 * 1000;

async function sweep() {
  try {
    const removed = await removeStalePendingFiles();
    if (removed > 0) console.log(`Removed ${removed} stale pending upload(s)`);
  } catch (err) {
    console.error("Cleanup failed", err);
  }
}

sweep();
setInterval(sweep, SWEEP_EVERY_MS).unref();