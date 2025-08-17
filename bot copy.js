const { TelegramClient } = require("gramjs");
const { StringSession } = require("gramjs/sessions");
const { Api } = require("gramjs");
const input = require("input"); // untuk input login

const apiId = 25922161; // Ganti dengan API ID dari https://my.telegram.org
const apiHash = "1ac23eeec768f729c4e8fe81c9a29d80"; // Ganti dengan API Hash
const stringSession = new StringSession(""); // Kosong dulu untuk login awal

const groupUsernames = [
  "lpm_seme_uke", // tanpa @
  "namagrup2",
  "namagrup3",
];


const messageToSend = `
ch b0k*p bxb https://t.me/+GDXb7qYaLytkNDA1

ch b0k*p bxb https://t.me/+GDXb7qYaLytkNDA1

ch b0k*p bxb https://t.me/+GDXb7qYaLytkNDA1

ch b0k*p bxb https://t.me/+GDXb7qYaLytkNDA1

ch b0k*p bxb https://t.me/+GDXb7qYaLytkNDA1
#seme #uke #area
`.trim();

(async () => {
  console.log("⌛ Login...");
  const client = new TelegramClient(stringSession, apiId, apiHash, {
    connectionRetries: 5,
  });

  await client.start({
    phoneNumber: async () => await input.text("Masukkan nomor HP kamu: "),
    password: async () => await input.text("Masukkan 2FA password (jika ada): "),
    phoneCode: async () => await input.text("Masukkan kode OTP yang dikirim: "),
    onError: (err) => console.log(err),
  });

  console.log("✅ Login berhasil!");
  console.log("🔑 String session kamu:", client.session.save());

  // Fungsi untuk kirim pesan ke semua grup
  async function kirimPesan() {
    for (const username of groupUsernames) {
      try {
        const entity = await client.getEntity(username);
        await client.sendMessage(entity, { message: pesan });
        console.log(`✅ Pesan terkirim ke @${username}`);
      } catch (error) {
        console.error(`❌ Gagal kirim ke @${username}:`, error.message);
      }
    }
  }

  // Kirim pesan sekarang, lalu setiap 25 menit
  await kirimPesan();
  setInterval(kirimPesan, 25 * 60 * 1000); // 25 menit
})();
