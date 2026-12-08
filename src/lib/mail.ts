const RESEND_ENDPOINT = "https://api.resend.com/emails";
const DEFAULT_FROM = "NØVIX DIGITAL STORE <no-reply@novix.store>";

export type MailResult = { sent: boolean; error?: string };

/** Resend es el único proveedor: una API key y HTTPS, sin dependencias. */
export function mailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

export async function sendMail(message: {
  to: string;
  subject: string;
  text: string;
  html: string;
}): Promise<MailResult> {
  if (!mailConfigured()) return { sent: false, error: "mail_not_configured" };

  try {
    const response = await fetch(RESEND_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.RESEND_API_KEY?.trim()}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.MAIL_FROM?.trim() || DEFAULT_FROM,
        to: [message.to],
        subject: message.subject,
        text: message.text,
        html: message.html,
      }),
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) {
      const detail = await response.text().catch(() => "");
      return { sent: false, error: `resend_${response.status}: ${detail.slice(0, 160)}` };
    }
    return { sent: true };
  } catch (error) {
    return {
      sent: false,
      error: error instanceof Error ? error.message.slice(0, 160) : "network_error",
    };
  }
}

export function passwordResetEmail(code: string, minutes: number): {
  subject: string;
  text: string;
  html: string;
} {
  const spaced = code.split("").join(" ");
  return {
    subject: `Tu código de acceso: ${code}`,
    text: [
      "Código para restablecer la contraseña del panel NØVIX",
      "",
      `    ${spaced}`,
      "",
      `Vence en ${minutes} minutos y sirve una sola vez.`,
      "Si no fuiste tú, alguien conoce tu correo: cambia la contraseña desde el panel",
      "y avisa al propietario de la tienda.",
    ].join("\n"),
    html: `<!doctype html>
<html lang="es">
  <body style="margin:0;padding:32px 16px;background:#07060B;font-family:Helvetica,Arial,sans-serif;color:#F4F1EA;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" style="max-width:440px;border:1px solid #241E33;background:#0A0810;">
            <tr>
              <td style="padding:28px 28px 8px;">
                <p style="margin:0;font-size:11px;letter-spacing:3px;text-transform:uppercase;color:#A855F7;">NØVIX DIGITAL STORE</p>
                <h1 style="margin:14px 0 6px;font-size:22px;line-height:1.2;color:#F4F1EA;">Restablece tu contraseña</h1>
                <p style="margin:0;font-size:13px;line-height:1.6;color:#9C93AD;">Escribe este código en la pantalla de recuperación del panel administrativo.</p>
              </td>
            </tr>
            <tr>
              <td style="padding:20px 28px;">
                <div style="border:1px dashed #C8FF2E;background:#0F0D18;padding:18px;text-align:center;font-family:'Courier New',monospace;font-size:32px;letter-spacing:8px;color:#C8FF2E;">${code}</div>
              </td>
            </tr>
            <tr>
              <td style="padding:0 28px 28px;">
                <p style="margin:0 0 10px;font-size:12px;line-height:1.6;color:#9C93AD;">Vence en ${minutes} minutos y sirve una sola vez.</p>
                <p style="margin:0;font-size:12px;line-height:1.6;color:#6F6883;">Si no pediste este código, ignora el correo: nadie puede entrar sin él.</p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`,
  };
}
