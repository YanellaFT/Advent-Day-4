import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say}) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Welcome <@${event.user}>! This is a channel for Hack Clubbers in South Florida. We are super cool people. Feel free to introduce yourself`)
        }
    });

    app.message('hot', async ({ message, say }) => {
        if (
            message.subtype === undefined ||
            message.subtype === 'bot_message' ||
            message.subtype === 'file_share' ||
            message.subtype === 'thread_broadcast'
        ) {
            await say(`Yes, ofc it's hot. Its Florida what do you expect? :sunglasses_+1:`)
        }
    });

    app.command('/welcome-to-miami', async ({ command, ack, respond }) => {
        await ack();
    
        await respond({
            response_type: "in_channel",
            text: 'https://www.youtube.com/watch?v=IwBS6QGsH_4',
        });
    });

    app.command('/new-project', async ({ command, ack, respond }) => {
        await ack();
    
        await respond({
            response_type: "in_channel",
            text: ':siren1: SUPER COOL NEW PROJECT ALERT!!! :siren1:',
        });
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();
