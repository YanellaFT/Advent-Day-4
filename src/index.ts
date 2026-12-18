import { App } from "@slack/bolt";
import { config } from "dotenv";

config();
console.log("Loaded Secret:", process.env.SLACK_SIGNING_SECRET ? "Found!" : "MISSING");


const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();
