const { REST, Routes, SlashCommandBuilder } = require("discord.js");
require("dotenv").config();

const commands = [
    new SlashCommandBuilder()
        .setName("order")
        .setDescription("Buat order joki")
        .addStringOption(opt =>
            opt.setName("nama").setDescription("Nama pembeli").setRequired(true)
        )
        .addStringOption(opt =>
            opt.setName("joki").setDescription("Jenis joki").setRequired(true)
        )
        .addStringOption(opt =>
            opt.setName("harga").setDescription("Harga joki").setRequired(true)
        )
        .addIntegerOption(opt =>
            opt.setName("durasi").setDescription("Durasi hari").setRequired(true)
        )
].map(cmd => cmd.toJSON());

const rest = new REST({ version: "10" }).setToken(process.env.TOKEN);

(async () => {
    try {
        console.log("Mengirim slash command ke Discord...");
        await rest.put(
            Routes.applicationCommands(process.env.CLIENT_ID),
            { body: commands }
        );
        console.log("Command berhasil di-upload!");
    } catch (error) {
        console.error(error);
    }
})();