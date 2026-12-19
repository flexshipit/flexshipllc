import "server-only";
import nodemailer from "nodemailer";

export function mailReady(connect = {}) {
  return Boolean(connect.mailHost && connect.mailUser && connect.mailPass && (connect.mailInbox || connect.mailFrom));
}

export async function sendMail(connect, { subject, text, replyTo }) {
  if (!mailReady(connect)) {
    throw new Error("Mailbox is not connected yet.");
  }
  const port = Number(connect.mailPort || (connect.mailSsl ? 465 : 587));
  const transporter = nodemailer.createTransport({
    host: connect.mailHost,
    port,
    secure: Boolean(connect.mailSsl) || port === 465,
    auth: {
      user: connect.mailUser,
      pass: connect.mailPass,
    },
  });
  await transporter.sendMail({
    from: connect.mailFrom || connect.mailUser,
    to: connect.mailInbox || connect.mailUser,
    replyTo,
    subject,
    text,
  });
}
