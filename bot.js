const { TelegramClient } = require("telegram");
const { StringSession } = require("telegram/sessions");
const input = require("input");

const apiId = 25922161; // Ganti dengan API ID dari https://my.telegram.org
const apiHash = "1ac23eeec768f729c4e8fe81c9a29d80"; // Ganti dengan API Hash
const stringSession = new StringSession(
  "1BQANOTEuMTA4LjU2LjIwMAG7bFB6hSvuSBYSJueMtjSUz5EqDuu3xTN6qSVPt589DIp52g0Hi5KXIbIEKBPbVImbK1agTg33k6s43AV+7RpJS9I+HCG/ZrJ7Xkjvnh9Nu1hZJVIoNE2XCb2gWk6V8hyuYXyIM6VkfTC0BJlmDaU0TcJYD8+27x9oepQS62PYOJUrflaruw4o4e0u9f+Ta7/KNLUAg5y6vK4jYW4nriwJCkmiE3otlL0uTJmpjwpINUBtd/XTWJA9EghQcIylbPMgxmgHvlmC5WBg7fTSEEnlKjDK1M57eJhem3mu9Plt3NWtAYGxnS5m97oFXO0KIwSQXzn7rGmUJ6JvHlNoRF3UXg=="
);

// Daftar username grup (tanpa @)
const groupUsernames = [
  "lpm_seme_uke",
  "LpmSemeUkeRpA",
  "namagrup3",
];

// Pesan yang ingin dikirim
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
    password: async () => await input.text("Masukkan password 2FA (jika ada): "),
    phoneCode: async () => await input.text("Masukkan kode OTP yang dikirim: "),
    onError: (err) => console.error("❌ Error saat login:", err),
  });

  console.log("✅ Login berhasil!");
  console.log("🔑 String session kamu:", client.session.save());

  // Fungsi untuk kirim pesan ke semua grup
  async function kirimPesan() {
    for (const username of groupUsernames) {
      try {
        const entity = await client.getEntity(username);
        await client.sendMessage(entity, { message: messageToSend });
        console.log(`✅ Pesan terkirim ke @${username}`);
      } catch (error) {
        console.error(`❌ Gagal kirim ke @${username}:`, error.message);
      }
    }
  }

  // Kirim pesan jika waktu sekarang adalah menit ke-25 atau ke-45
  async function jadwalKirimPesan() {
    const now = new Date();
    const minutes = now.getMinutes();

    if (minutes === 25 || minutes === 45) {
      console.log(`🕒 ${minutes} menit: Mengirim pesan...`);
      await kirimPesan();
    }

    // Jadwalkan ulang pemeriksaan dalam 1 menit
    setTimeout(jadwalKirimPesan, 60 * 1000);
  }

  // Mulai pemantauan waktu
  jadwalKirimPesan();
})();
