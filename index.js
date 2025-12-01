const { Client, GatewayIntentBits, EmbedBuilder } = require("discord.js");
const fs = require("fs");
require("dotenv").config();

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages
    ]
});

client.on("ready", () => {
    console.log(`Bot aktif sebagai ${client.user.tag}`);
});

// Simpan order
function saveOrder(data) {
    let orders = [];
    if (fs.existsSync("orders.json")) {
        orders = JSON.parse(fs.readFileSync("orders.json"));
    }
    orders.push(data);
    fs.writeFileSync("orders.json", JSON.stringify(orders, null, 2));
}

client.on("interactionCreate", async (interaction) => {
    if (!interaction.isChatInputCommand()) return;
    if (interaction.commandName !== "order") return;

    const nama = interaction.options.getString("nama");
    const joki = interaction.options.getString("joki");
    const harga = interaction.options.getString("harga");
    const durasi = interaction.options.getInteger("durasi");

    const today = new Date();
    const start = new Date(today);
    start.setDate(start.getDate() + 1);

    const end = new Date(start);
    end.setDate(end.getDate() + (durasi - 1));

    const format = (d) =>
        `${d.getDate()}/${d.getMonth() + 1}/${d.getFullYear()}`;

    saveOrder({
        nama,
        joki,
        harga,
        durasi,
        mulai: format(start),
        selesai: format(end),
        status: "Proses"
    });

    const embed = new EmbedBuilder()
        .setColor("#ffaa00")
        .setTitle("📌 Detail Order")
        .addFields(
            { name: "👤 Nama", value: nama, inline: true },
            { name: "🎮 Joki", value: joki, inline: true },
            { name: "💵 Harga", value: harga, inline: true },
            { name: "📆 Mulai", value: format(start), inline: true },
            { name: "⏳ Selesai", value: format(end), inline: true },
            { name: "📂 Status", value: "Proses", inline: true }
        )
        .setFooter({ text: "Order berhasil disimpan ✔" });

    await interaction.reply({ embeds: [embed] });
});

require("dotenv").config();
client.login(process.env.TOKEN);