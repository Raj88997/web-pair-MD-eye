const pluginConfig = {
    name: 'close',
    alias: ['tutup', 'closegroup', 'tutupgroup'],
    category: 'group',
    description: 'Menutup grup agar hanya admin yang bisa chat',
    usage: '.close',
    example: '.close',
    isOwner: false,
    isPremium: false,
    isGroup: true,
    isPrivate: false,
    cooldown: 10,
    energi: 0,
    isEnabled: true,
    isAdmin: true,
    isBotAdmin: true
};

async function handler(m, { sock }) {
    try {
        const groupMeta = m.groupMetadata;
        
        if (groupMeta.announce) {
            await m.reply(
                `⚠️ *ᴠᴀʟɪᴅᴀsɪ ɢᴀɢᴀʟ*\n\n` +
                `> Grup sudah dalam keadaan \`tertutup\`.\n` +
                `> Hanya admin yang bisa mengirim pesan.`
            );
            return;
        }
        
        await sock.groupSettingUpdate(m.chat, 'announcement');
        
        const senderNum = m.sender.split('@')[0];
        
        const successMsg = `✅ @${senderNum} ╭─────────────────╮
│	✮͢⃟≛⃝≛⃝𝐆𝐨𝐨𝐝 𝐧𝐢𝐠𝐡𝐭 𝐢𝐧𝐭𝐫𝐨⃟≛⃝ ⃟≛⃝✮
│╭─────── ♡ ───────
││♡ ➤ *কুত্তার চোখে জ্বল* 🐕💦
││
││♡ ➤ *𝙶𝚘𝚘𝚍 𝚗𝚒𝚐𝚑𝚝 𝚊𝚕𝚕* 😴
││
││♡ ➤ *বউ থাকলে চুমাও*😘
││
││♡ ➤ *𝙽𝚊 𝚝𝚑𝚊𝚔𝚕𝚎 𝚐𝚑𝚞𝚖𝚊𝚠* 😴
││
││♡ ➤ *জামাই থাকলে চুমাও* 💋
││
││♡ ➤ *𝙽𝚊 𝚝𝚑𝚊𝚔𝚕𝚎 𝚐𝚑𝚞𝚖𝚊𝚠*😂
││
││♡ ➤ *গাইস বউ নাই কপালে*🤦‍♂️
││
││♡ ➤ *𝚔𝚘𝚝𝚑𝚊 𝚑𝚘𝚋𝚎 𝚜𝚘𝚔𝚊𝚕𝚎*🥰
│╰────────────────
│╰➤𝐆𝐨𝐨𝐝 𝐧𝐢𝐠𝐡𝐭 𝐄𝐯𝐞𝐫𝐲𝐨𝐧𝐞 🥰
│╰➤𝐆𝐫𝐨𝐮𝐩 *:* 𝐎𝐟𝐟 ✅
│╰➤𝐆𝐫𝐨𝐮𝐩 *:* 𝐎𝐧 ❌
│╰➤𝐎𝐩𝐞𝐧 𝐓𝐢𝐦𝐞 *:* 𝐀𝐝𝐦𝐢𝐧 𝐚𝐬𝐥𝐞
│		
│🥰𝐓𝐡𝐚𝐧𝐤𝐬 𝐲𝐨𝐮 𝐞𝐯𝐞𝐫𝐲𝐨𝐧𝐞🥰
♡─────────────────♡`;
        
        await m.reply(successMsg, {mentions: [m.sender]})
        
    } catch (error) {
        await m.reply(
            `❌ *ᴇʀʀᴏʀ*\n\n` +
            `> Gagal menutup grup.\n` +
            `> _${error.message}_`
        );
    }
}

export { pluginConfig as config, handler }