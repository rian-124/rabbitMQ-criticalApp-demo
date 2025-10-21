const amqp = require("amqplib");

const init = async () => {
  const connection = await amqp.connect("amqp://localhost");
  const channel = await connection.createChannel();

  const queue = "get:critical_queue";
  const index = 0;
  const message = {
    id: Date.now(),
    nama: `Pasien Baru ${index + 1}`,
    pemeriksaan: "Tes Simulasi",
    flag: "Normal",
    nilai: "115",
    normalValue: "100 - 130",
    status: false,
  };

  await channel.assertQueue(queue, {
    durable: true,
  });

  channel.sendToQueue(queue, Buffer.from(JSON.stringify(message)));
  console.log("pesan berhasil terkirim!");

  setTimeout(() => {
    connection.close();
  }, 1000);
};

init();
