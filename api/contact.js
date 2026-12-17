import nodemailer from 'nodemailer';

export default async function handler(req, res) {
  // Hanya izinkan method POST
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { name, email, message } = req.body;

  // Validasi sederhana
  if (!name || !email || !message) {
    return res.status(400).json({ message: 'Semua field harus diisi' });
  }

  try {
    // Buat transporter Nodemailer menggunakan Gmail
    const transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER, // Alamat Gmail Anda
        pass: process.env.EMAIL_PASS, // App Password (16 karakter, bukan password biasa)
      },
    });

    // Kirim email
    await transporter.sendMail({
      from: `"Portofolio Contact" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER, // Kirim ke email Anda sendiri
      replyTo: email,             // Pengunjung dapat langsung balas ke emailnya
      subject: `Pesan Baru dari Portofolio - ${name}`,
      text: `
Nama: ${name}
Email: ${email}

Pesan:
${message}
      `,
      html: `
        <h2 style="color:#2563eb;">Pesan Baru dari Portofolio</h2>
        <p><strong>Nama:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Pesan:</strong></p>
        <div style="background:#f8fafc;padding:15px;border-radius:8px;border-left:4px solid #2563eb;">
          ${message.replace(/\n/g, '<br>')}
        </div>
      `,
    });

    return res.status(200).json({ message: 'Pesan berhasil terkirim ke email Anda' });
  } catch (error) {
    console.error('Email error:', error);
    return res.status(500).json({ message: 'Gagal mengirim pesan, coba lagi nanti' });
  }
}
