import nodemailer from "nodemailer";

// Interface pour typer les données du formulaire
interface ContactEmailData {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

// Création du transporteur (configuré avec Gmail)
const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// Fonction pour envoyer l'email
export const sendContactEmail = async (
  data: ContactEmailData
): Promise<void> => {
  const { name, email, subject, message } = data;

  // Configuration de l'email à envoyer
  const mailOptions = {
    from: process.env.EMAIL_USER, // Ton email Gmail
    to: process.env.EMAIL_TO, // L'email qui reçoit les messages
    subject: subject || `Nouveau message de ${name} - GreenRoots`,
    replyTo: email, // Pour pouvoir répondre directement au client
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <div style="background-color: #10b981; padding: 20px; text-align: center;">
          <h1 style="color: white; margin: 0;">🌳 GreenRoots</h1>
        </div>
        
        <div style="padding: 30px; background-color: #f9fafb;">
          <h2 style="color: #1f2937;">Nouveau message de contact</h2>
          
          <div style="background-color: white; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>👤 Nom :</strong> ${name}</p>
            <p><strong>📧 Email :</strong> <a href="mailto:${email}">${email}</a></p>
            ${subject ? `<p><strong>📌 Sujet :</strong> ${subject}</p>` : ""}
          </div>
          
          <div style="background-color: white; padding: 20px; border-radius: 8px;">
            <p><strong>💬 Message :</strong></p>
            <p style="line-height: 1.6; color: #374151;">${message.replace(
              /\n/g,
              "<br>"
            )}</p>
          </div>
        </div>
        
        <div style="background-color: #1f2937; padding: 15px; text-align: center; color: #9ca3af; font-size: 12px;">
          <p>Ce message a été envoyé depuis le formulaire de contact de GreenRoots</p>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Email envoyé avec succès à", process.env.EMAIL_TO);
  } catch (error) {
    console.error("Erreur lors de l'envoi de l'email:", error);
    throw new Error("Échec de l'envoi de l'email");
  }
};
