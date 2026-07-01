const mineflayer = require('mineflayer');

function createBot() {
    const bot = mineflayer.createBot({
        host: 'Botcahn106-2zz6.aternos.me',
        port: 22756,
        username: 'BotName',
        // version: '1.20' // আপনার সার্ভারের ভার্সন অনুযায়ী এটি পরিবর্তন করতে পারেন
    });

    bot.on('login', () => {
        console.log('বট সার্ভারে লগইন করেছে!');
    });

    // কিক মারলে পুনরায় জয়েন করার জন্য
    bot.on('kicked', (reason) => {
        console.log(`কিক করা হয়েছে: ${reason}`);
        setTimeout(createBot, 5000); // ৫ সেকেন্ড পর পুনরায় জয়েন করবে
    });

    // জাম্প করার জন্য
    setInterval(() => {
        if (bot.entity) {
            bot.setControlState('jump', true);
            setTimeout(() => bot.setControlState('jump', false), 500); // জাম্প করে আবার বন্ধ করে দেওয়া
        }
    }, 5000); // প্রতি ৫ সেকেন্ড পর পর জাম্প করবে

    let targetPlayer = null;

    // চ্যাট বার্তা শোনার জন্য
    bot.on('chat', (username, message) => {
        if (message === 'follow') {
            const player = bot.players[username]?.entity;
            if (player) {
                targetPlayer = player;
                bot.chat(`আমি এখন আপনাকে ফলো করছি, ${username}`);
                startFollowing();
            }
        }
    });

    function startFollowing() {
        if (!targetPlayer) return;

        bot.lookAt(targetPlayer.position.offset(0, targetPlayer.height, 0));
        bot.setControlState('forward', true);

        // ফলো করা অব্যাহত রাখার জন্য
        setTimeout(startFollowing, 500);
    }
}

createBot();
