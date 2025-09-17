import cron from "node-cron";
import { fetchExternalBooks } from "../services/book.services.ts";
import { sendEmail } from "../services/email.services.ts";
import logger from "../utils/logger.ts";

const ENABLED = process.env.CRON_ENABLED === "true";
const SCHEDULE = process.env.CRON_SCHEDULE || "*/1 * * * *"; // cada minuto
const RECEIVER = process.env.NOTIFY_EMAIL || "mi@correo.com";

if (ENABLED) {
  logger.info(`Scheduling cron job: '${SCHEDULE}'`);
  cron.schedule(SCHEDULE, async () => {
    logger.info("Cron job started");
    try {
      const books = await fetchExternalBooks();
      await sendEmail(RECEIVER, "Books from API", JSON.stringify(books, null, 2));
      logger.info("Cron job finished successfully");
    } catch (err: any) {
      logger.error(`Cron job error: ${err.message}`);
    }
  });
} else {
  logger.info("Cron job is disabled. Set CRON_ENABLED=true to enable it.");
}
