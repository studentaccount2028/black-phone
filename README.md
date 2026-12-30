# Black phone

A simulated black phone you can use in a browser: a glass home screen, real messages through your own Telegram bot, clock, calculator, notes, camera and photos.

- **Real:** the messages. They go from your browser to `api.telegram.org`, over your internet.
- **Simulated:** the phone. What happens when you cut a wire comes from the judge that checked simulated phone 2011 (`wires.js`).
- **Not here:** a radio, Android, or anything built in real life. This is the phone's own web software; the planned real phone runs Android.

## Connect Telegram
1. In Telegram, write to **@BotFather**, send `/newbot` and pick a name. It answers with a code.
2. Open the phone, press power, tap **Connect Telegram** and paste the code.
3. Send your friend the bot's link (Messages shows it). They press **Start**. You tap **Allow**.

The code is like a password. It stays in your browser and is sent only to Telegram. Never put it in this repository. If it leaks, `/revoke` in @BotFather gives you a new one. Bot chats are not end-to-end encrypted.

No build step, no libraries, no tracking: open `index.html` from any web server.
