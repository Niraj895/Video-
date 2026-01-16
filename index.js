import TelegramBot from "node-telegram-bot-api";
import fetch from "node-fetch";
import dotenv from "dotenv";

dotenv.config();

const bot = new TelegramBot(process.env.BOT_TOKEN, {
  polling: true,
});

console.log("Bot started...");

/**
 * Function to get direct file link
 */
async function getDirectLink(fileId) {
  const res = await fetch(
    `https://api.telegram.org/bot${process.env.BOT_TOKEN}/getFile?file_id=${fileId}`
  );
  const data = await res.json();

  if (!data.ok) throw new Error("Failed to get file path");

  return `https://api.telegram.org/file/bot${process.env.BOT_TOKEN}/${data.result.file_path}`;
}

/**
 * Handle video
 */
bot.on("video", async (msg) => {
  try {
    const chatId = msg.chat.id;
    const fileId = msg.video.file_id;

    const directLink = await getDirectLink(fileId);

    // ONLY LINK – nothing extra
    bot.sendMessage(chatId, directLink);
  } catch (err) {
    bot.sendMessage(msg.chat.id, "Error generating link");
  }
});

/**
 * Handle document / any file
 */
bot.on("document", async (msg) => {
  try {
    const chatId = msg.chat.id;
    const fileId = msg.document.file_id;

    const directLink = await getDirectLink(fileId);

    // ONLY LINK – nothing extra
    bot.sendMessage(chatId, directLink);
  } catch (err) {
    bot.sendMessage(msg.chat.id, "Error generating link");
  }
});