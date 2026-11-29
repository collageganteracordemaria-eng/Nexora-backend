import { Injectable, Logger } from "@nestjs/common";

/**
 * Envío de correos con Resend (https://resend.com) usando fetch: sin dependencias nuevas.
 *
 * Variables (backend/.env):
 *   RESEND_API_KEY   re_xxx...  (si falta, los correos se omiten y se avisa en el log; la web sigue funcionando)
 *   MAIL_FROM        "NEXORA <no-reply@tudominio.com>"  (dominio verificado en Resend)
 *   ADMIN_EMAIL      correo que recibe las compras y los mensajes de contacto
 */
export type Lang = "ca" | "es" | "en";

interface SendArgs {
  to: string | string[];
  subject: string;
  html: string;
  text?: string;
  replyTo?: string;
}

const esc = (value: unknown) =>
  String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));

const T = {
  ca: {
    hi: (n: string) => `Hola ${n},`,
    welcomeSubject: "Benvingut/da a NEXORA 🎮",
    welcomeBody: "El teu compte ja està creat. Juga, puja al rànquing i completa missions per guanyar Nexora Coins.",
    welcomeCta: "Obrir NEXORA",
    loginSubject: "Nou inici de sessió a NEXORA",
    loginBody: "Acabem de detectar un inici de sessió al teu compte.",
    newDeviceSubject: "⚠️ Accés al teu compte des d'un dispositiu nou",
    newDeviceBody: "Algú ha entrat al teu compte des d'un dispositiu que no havíem vist abans. Si has estat tu, no cal fer res.",
    notYou: "Si no has estat tu, canvia la contrasenya ara mateix.",
    changePwd: "Canviar la contrasenya",
    when: "Data", ip: "IP", device: "Dispositiu",
    resetSubject: "Recupera la teva contrasenya de NEXORA",
    resetBody: "Hem rebut una sol·licitud per restablir la teva contrasenya. Introdueix aquest codi a la web; caduca d'aquí a 15 minuts.",
    resetCta: "Crear una contrasenya nova",
    resetIgnore: "Si no ho has demanat tu, ignora aquest correu: la teva contrasenya no canviarà.",
    changedSubject: "La teva contrasenya de NEXORA ha canviat",
    changedBody: "Acabem de canviar la contrasenya del teu compte.",
    receiptSubject: "Rebut de la teva compra a NEXORA",
    receiptBody: "Gràcies per la teva compra! Aquí tens el resum.",
    item: "Article", total: "Total", method: "Mètode",
    contactConfirmSubject: "Hem rebut el teu missatge",
    contactConfirmBody: "Gràcies per escriure'ns. Et respondrem el més aviat possible. Aquesta és una còpia del que ens has enviat:",
    footer: "Has rebut aquest correu perquè tens un compte a NEXORA.",
  },
  es: {
    hi: (n: string) => `Hola ${n},`,
    welcomeSubject: "Bienvenido/a a NEXORA 🎮",
    welcomeBody: "Tu cuenta ya está creada. Juega, sube en la clasificación y completa misiones para ganar Nexora Coins.",
    welcomeCta: "Abrir NEXORA",
    loginSubject: "Nuevo inicio de sesión en NEXORA",
    loginBody: "Acabamos de detectar un inicio de sesión en tu cuenta.",
    newDeviceSubject: "⚠️ Acceso a tu cuenta desde un dispositivo nuevo",
    newDeviceBody: "Alguien ha entrado en tu cuenta desde un dispositivo que no habíamos visto antes. Si has sido tú, no tienes que hacer nada.",
    notYou: "Si no has sido tú, cambia la contraseña ahora mismo.",
    changePwd: "Cambiar la contraseña",
    when: "Fecha", ip: "IP", device: "Dispositivo",
    resetSubject: "Recupera tu contraseña de NEXORA",
    resetBody: "Hemos recibido una solicitud para restablecer tu contraseña. Introduce este código en la web; caduca en 15 minutos.",
    resetCta: "Crear una contraseña nueva",
    resetIgnore: "Si no lo has pedido tú, ignora este correo: tu contraseña no cambiará.",
    changedSubject: "Tu contraseña de NEXORA ha cambiado",
    changedBody: "Acabamos de cambiar la contraseña de tu cuenta.",
    receiptSubject: "Recibo de tu compra en NEXORA",
    receiptBody: "¡Gracias por tu compra! Aquí tienes el resumen.",
    item: "Artículo", total: "Total", method: "Método",
    contactConfirmSubject: "Hemos recibido tu mensaje",
    contactConfirmBody: "Gracias por escribirnos. Te responderemos lo antes posible. Esta es una copia de lo que nos has enviado:",
    footer: "Recibes este correo porque tienes una cuenta en NEXORA.",
  },
  en: {
    hi: (n: string) => `Hi ${n},`,
    welcomeSubject: "Welcome to NEXORA 🎮",
    welcomeBody: "Your account is ready. Play, climb the leaderboard and complete missions to earn Nexora Coins.",
    welcomeCta: "Open NEXORA",
    loginSubject: "New sign-in to NEXORA",
    loginBody: "We just detected a sign-in to your account.",
    newDeviceSubject: "⚠️ Your account was accessed from a new device",
    newDeviceBody: "Someone signed in to your account from a device we hadn't seen before. If it was you, there is nothing to do.",
    notYou: "If it wasn't you, change your password right now.",
    changePwd: "Change password",
    when: "Date", ip: "IP", device: "Device",
    resetSubject: "Reset your NEXORA password",
    resetBody: "We received a request to reset your password. Enter this code on the site; it expires in 15 minutes.",
    resetCta: "Create a new password",
    resetIgnore: "If you didn't ask for this, ignore this email: your password will not change.",
    changedSubject: "Your NEXORA password was changed",
    changedBody: "We just changed the password of your account.",
    receiptSubject: "Your NEXORA purchase receipt",
    receiptBody: "Thanks for your purchase! Here is the summary.",
    item: "Item", total: "Total", method: "Method",
    contactConfirmSubject: "We got your message",
    contactConfirmBody: "Thanks for writing to us. We'll reply as soon as possible. Here is a copy of what you sent:",
    footer: "You are receiving this email because you have an account on NEXORA.",
  },
};

export function pickLang(language?: string): Lang {
  if (language === "es") return "es";
  if (language === "ca") return "ca";
  if (language === "en" || language === "fr" || language === "de") return "en";
  return "ca";
}

export interface LoginInfo { ip: string; device: string; isNewDevice: boolean; securityToken?: string }

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name);

  get siteUrl() {
    return (process.env.FRONTEND_URL || "http://localhost:3000").split(",")[0].trim().replace(/\/+$/, "");
  }
  get adminEmail() {
    return (process.env.ADMIN_EMAIL || "").trim();
  }
  private get from() {
    return (process.env.MAIL_FROM || "NEXORA <onboarding@resend.dev>").trim();
  }

  /** Nunca lanza: un fallo de correo no debe romper un login ni una compra. */
  async send({ to, subject, html, text, replyTo }: SendArgs): Promise<boolean> {
    const key = (process.env.RESEND_API_KEY || "").trim();
    const recipients = (Array.isArray(to) ? to : [to]).filter(Boolean);
    if (!recipients.length) return false;
    if (!key) {
      this.logger.warn(`RESEND_API_KEY no configurada: correo "${subject}" no enviado. Añádela en backend/.env`);
      return false;
    }
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ from: this.from, to: recipients, subject, html, text, ...(replyTo ? { reply_to: replyTo } : {}) }),
      });
      if (!res.ok) {
        const body = await res.text().catch(() => "");
        this.logger.error(`Resend rechazó "${subject}" (${res.status}): ${body.slice(0, 300)}`);
        return false;
      }
      return true;
    } catch (error: any) {
      this.logger.error(`No se pudo contactar con Resend: ${error?.message}`);
      return false;
    }
  }

  /**
   * Plantilla premium NEXORA.
   * Construida con tablas y estilos inline para Outlook, Gmail y clientes móviles.
   * Paleta alineada con la web: negro carbón, rojo NEXORA, oro cálido e ivory.
   */
  private layout(opts: {
    lang: Lang;
    title: string;
    intro?: string;
    rows?: [string, string][];
    cta?: { label: string; url: string };
    warning?: string;
    note?: string;
    extraHtml?: string;
  }) {
    const { lang, title, intro, rows, cta, warning, note, extraHtml } = opts;

    const rowsHtml = rows?.length
      ? `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0"
          style="width:100%;margin:26px 0 22px;border:1px solid #303036;border-radius:12px;background:#17171b;border-collapse:separate;border-spacing:0;overflow:hidden">
          ${rows.map(([k, v], index) => `
            <tr>
              <td width="42%" style="padding:14px 15px;color:#a6a3a0;font-size:12px;line-height:1.45;letter-spacing:.06em;text-transform:uppercase;border-bottom:${index === rows.length - 1 ? "0" : "1px solid #303036"}">${esc(k)}</td>
              <td style="padding:14px 15px;color:#fffaf2;font-size:14px;line-height:1.45;font-weight:700;text-align:right;word-break:break-word;border-bottom:${index === rows.length - 1 ? "0" : "1px solid #303036"}">${esc(v)}</td>
            </tr>`).join("")}
        </table>`
      : "";

    const warn = warning
      ? `<table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="width:100%;margin:22px 0;border:1px solid #87333b;border-radius:12px;background:#281619">
          <tr><td style="padding:16px 18px;color:#ffd9d5;font-size:14px;line-height:1.6">
            <span style="display:block;margin-bottom:5px;color:#ff6b68;font-size:11px;font-weight:800;letter-spacing:.14em;text-transform:uppercase">ATENCIÓN · SEGURIDAD</span>
            ${esc(warning)}
          </td></tr>
        </table>`
      : "";

    const btn = cta
      ? `<table role="presentation" cellspacing="0" cellpadding="0" border="0" style="margin:28px 0 10px">
          <tr><td align="center" bgcolor="#ff3045" style="border-radius:8px;background:#ff3045">
            <a href="${esc(cta.url)}" target="_blank"
              style="display:inline-block;padding:15px 25px;border:1px solid #ff5362;border-radius:8px;background:#ff3045;color:#ffffff;font-family:Arial,Helvetica,sans-serif;font-size:13px;font-weight:800;line-height:1.2;letter-spacing:.11em;text-align:center;text-decoration:none;text-transform:uppercase">
              ${esc(cta.label)} &nbsp; &#8594;
            </a>
          </td></tr>
        </table>`
      : "";

    const safeExtra = extraHtml || "";
    const noteHtml = note
      ? `<p style="margin:22px 0 0;color:#a6a3a0;font-size:12px;line-height:1.7">${esc(note)}</p>`
      : "";

    return `<!doctype html>
<html lang="${lang}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <meta name="color-scheme" content="dark">
  <meta name="supported-color-schemes" content="dark">
  <title>NEXORA</title>
</head>
<body style="margin:0;padding:0;background-color:#0b0b0d;font-family:Arial,Helvetica,sans-serif;-webkit-text-size-adjust:100%;-ms-text-size-adjust:100%">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;color:transparent">${esc(intro || title)}</div>
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" bgcolor="#0b0b0d" style="width:100%;background-color:#0b0b0d">
    <tr>
      <td align="center" style="padding:34px 14px 40px">
        <table role="presentation" width="600" cellspacing="0" cellpadding="0" border="0"
          style="width:100%;max-width:600px;border:1px solid #303036;border-radius:16px;background-color:#121215;overflow:hidden">

          <!-- Marca y cabecera -->
          <tr>
            <td bgcolor="#17171b" style="padding:25px 30px 22px;background-color:#17171b;border-bottom:1px solid #303036">
              <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0">
                <tr>
                  <td valign="middle" width="42">
                    <table role="presentation" cellspacing="0" cellpadding="0" border="0">
                      <tr><td width="34" height="34" align="center" valign="middle" bgcolor="#ff3045"
                        style="width:34px;height:34px;border-radius:9px;background-color:#ff3045;color:#ffffff;font-size:19px;font-weight:900;line-height:34px">N</td></tr>
                    </table>
                  </td>
                  <td valign="middle" style="padding-left:10px">
                    <div style="color:#fffaf2;font-size:19px;font-weight:900;line-height:1;letter-spacing:.19em">NEXORA</div>
                    <div style="margin-top:5px;color:#a6a3a0;font-size:9px;font-weight:700;letter-spacing:.24em">PLAY BEYOND LIMITS</div>
                  </td>
                  <td align="right" valign="middle">
                    <span style="display:inline-block;padding:7px 10px;border:1px solid #55442a;border-radius:20px;color:#e2b252;font-size:9px;font-weight:800;letter-spacing:.13em">OFFICIAL NOTICE</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Acento visual -->
          <tr><td height="4" bgcolor="#ff3045" style="height:4px;background-color:#ff3045;font-size:0;line-height:0">&nbsp;</td></tr>

          <!-- Contenido -->
          <tr>
            <td style="padding:35px 34px 34px;color:#e9e4dc;font-size:15px;line-height:1.75">
              <p style="margin:0 0 12px;color:#e2b252;font-size:10px;font-weight:800;letter-spacing:.2em;text-transform:uppercase">NEXORA / ACCOUNT UPDATE</p>
              <h1 style="margin:0 0 16px;color:#fffaf2;font-family:Arial,Helvetica,sans-serif;font-size:27px;font-weight:800;line-height:1.2;letter-spacing:-.035em">${esc(title)}</h1>
              ${intro ? `<p style="margin:0;color:#c5c0b8;font-size:15px;line-height:1.8">${esc(intro)}</p>` : ""}
              ${rowsHtml}
              ${warn}
              ${safeExtra}
              ${btn}
              ${noteHtml}
            </td>
          </tr>

          <!-- Pie -->
          <tr>
            <td bgcolor="#17171b" style="padding:22px 30px 24px;background-color:#17171b;border-top:1px solid #303036">
              <p style="margin:0 0 8px;color:#fffaf2;font-size:11px;font-weight:800;letter-spacing:.12em">NEXORA</p>
              <p style="margin:0;color:#898580;font-size:11px;line-height:1.7">${esc(T[lang].footer)}</p>
              <p style="margin:10px 0 0;color:#e2b252;font-size:11px;line-height:1.6">${esc(this.siteUrl)}</p>
              <p style="margin:17px 0 0;color:#625f5b;font-size:9px;line-height:1.6;letter-spacing:.08em">© ${new Date().getFullYear()} NEXORA · ALL RIGHTS RESERVED</p>
            </td>
          </tr>
        </table>
        <p style="margin:17px 0 0;color:#625f5b;font-size:10px;line-height:1.5;text-align:center">Este mensaje se ha generado automáticamente. No compartas códigos ni enlaces de seguridad.</p>
      </td>
    </tr>
  </table>
</body>
</html>`;
  }

  private stamp(lang: Lang) {
    const locale = lang === "ca" ? "ca-ES" : lang === "es" ? "es-ES" : "en-GB";
    return new Date().toLocaleString(locale, { timeZone: "Europe/Madrid", dateStyle: "long", timeStyle: "short" });
  }

  /* ---------------------------------------------------------- cuenta */
  sendWelcome(user: { name: string; email: string; language?: string }) {
    const lang = pickLang(user.language);
    const t = T[lang];
    return this.send({
      to: user.email,
      subject: t.welcomeSubject,
      html: this.layout({ lang, title: t.hi(user.name), intro: t.welcomeBody, cta: { label: t.welcomeCta, url: this.siteUrl } }),
      text: `${t.hi(user.name)}\n${t.welcomeBody}\n${this.siteUrl}`,
    });
  }

  /** Aviso de inicio de sesión. Si el dispositivo es nuevo, se manda la versión de alerta. */
  sendLoginNotice(user: { name: string; email: string; language?: string }, info: LoginInfo) {
    const lang = pickLang(user.language);
    const t = T[lang];
    const subject = info.isNewDevice ? t.newDeviceSubject : t.loginSubject;
    return this.send({
      to: user.email,
      subject,
      html: this.layout({
        lang,
        title: t.hi(user.name),
        intro: info.isNewDevice ? t.newDeviceBody : t.loginBody,
        rows: [[t.when, this.stamp(lang)], [t.device, info.device], [t.ip, info.ip]],
        warning: info.isNewDevice ? t.notYou : undefined,
        note: info.isNewDevice ? undefined : t.notYou,
        cta: { label: t.changePwd, url: info.securityToken ? `${this.siteUrl}/reset-password?token=${encodeURIComponent(info.securityToken)}` : `${this.siteUrl}/forgot-password` },
      }),
      text: `${t.hi(user.name)}\n${info.isNewDevice ? t.newDeviceBody : t.loginBody}\n${t.device}: ${info.device}\n${t.ip}: ${info.ip}\n${t.notYou}`,
    });
  }

  sendPasswordReset(user: { name: string; email: string; language?: string }, token: string) {
    const lang = pickLang(user.language);
    const t = T[lang];
    const url = `${this.siteUrl}/reset-password?token=${encodeURIComponent(token)}`;
    return this.send({
      to: user.email,
      subject: t.resetSubject,
      html: this.layout({ lang, title: t.hi(user.name), intro: t.resetBody, cta: { label: t.resetCta, url }, note: t.resetIgnore }),
      text: `${t.hi(user.name)}\n${t.resetBody}\n${url}\n${t.resetIgnore}`,
    });
  }

  /** «Olvidé mi contraseña»: el código llega solo al correo de la cuenta. */
  sendPasswordResetCode(user: { name: string; email: string; language?: string }, code: string) {
    const lang = pickLang(user.language);
    const t = T[lang];
    const url = `${this.siteUrl}/reset-password?email=${encodeURIComponent(user.email)}`;
    const big = `<p style="margin:22px 0;text-align:center"><span style="display:inline-block;padding:16px 28px;border-radius:12px;background:#17171b;border:1px solid #55442a;color:#fffaf2;font-size:34px;font-weight:800;letter-spacing:.35em;font-family:Consolas,monospace">${esc(code)}</span></p>`;
    return this.send({
      to: user.email,
      subject: t.resetSubject,
      html: this.layout({ lang, title: t.hi(user.name), intro: t.resetBody, extraHtml: big, cta: { label: t.resetCta, url }, note: t.resetIgnore }),
      text: `${t.hi(user.name)}\n${t.resetBody}\n${code}\n${url}\n${t.resetIgnore}`,
    });
  }

  sendPasswordChanged(user: { name: string; email: string; language?: string }, info: LoginInfo) {
    const lang = pickLang(user.language);
    const t = T[lang];
    return this.send({
      to: user.email,
      subject: t.changedSubject,
      html: this.layout({
        lang,
        title: t.hi(user.name),
        intro: t.changedBody,
        rows: [[t.when, this.stamp(lang)], [t.device, info.device], [t.ip, info.ip]],
        warning: t.notYou,
        cta: { label: t.changePwd, url: `${this.siteUrl}/forgot-password` },
      }),
      text: `${t.hi(user.name)}\n${t.changedBody}\n${t.notYou}`,
    });
  }

  /* ---------------------------------------------------------- compras */
  /** Aviso al dueño de la web: alguien ha comprado. */
  sendPurchaseAdmin(p: { buyerName: string; buyerEmail: string; item: string; total: string; method: string; reference?: string }) {
    if (!this.adminEmail) {
      this.logger.warn("ADMIN_EMAIL no configurado: no se avisa de la compra. Añádelo en backend/.env");
      return Promise.resolve(false);
    }
    return this.send({
      to: this.adminEmail,
      replyTo: p.buyerEmail,
      subject: `💰 Nueva compra en NEXORA: ${p.item} (${p.total})`,
      html: this.layout({
        lang: "es",
        title: "Nueva compra en NEXORA",
        intro: `${p.buyerName} acaba de comprar en la plataforma.`,
        rows: [["Comprador", p.buyerName], ["Correo", p.buyerEmail], ["Artículo", p.item], ["Total", p.total], ["Método", p.method], ["Referencia", p.reference || "—"], ["Fecha", this.stamp("es")]],
      }),
      text: `Nueva compra: ${p.item} (${p.total}) · ${p.buyerName} <${p.buyerEmail}> · ${p.method} · ${p.reference || ""}`,
    });
  }

  /** Recibo para la persona que ha comprado. */
  sendPurchaseReceipt(user: { name: string; email: string; language?: string }, p: { item: string; total: string; method: string }) {
    const lang = pickLang(user.language);
    const t = T[lang];
    return this.send({
      to: user.email,
      subject: t.receiptSubject,
      html: this.layout({ lang, title: t.hi(user.name), intro: t.receiptBody, rows: [[t.item, p.item], [t.total, p.total], [t.method, p.method], [t.when, this.stamp(lang)]], cta: { label: "NEXORA", url: `${this.siteUrl}/wallet` } }),
      text: `${t.hi(user.name)}\n${t.receiptBody}\n${p.item} · ${p.total} · ${p.method}`,
    });
  }

  /* ---------------------------------------------------------- contacto */
  sendContactAdmin(m: { name: string; email: string; topic: string; message: string; userId?: string }) {
    if (!this.adminEmail) {
      this.logger.warn("ADMIN_EMAIL no configurado: el mensaje de contacto se guarda pero no se envía por correo.");
      return Promise.resolve(false);
    }
    const body = `<div style="margin:16px 0;padding:16px;border-radius:12px;background:#17171b;border:1px solid #303036;color:#fffaf2;white-space:pre-wrap;font-size:14px">${esc(m.message)}</div>`;
    return this.send({
      to: this.adminEmail,
      replyTo: m.email,
      subject: `✉️ Contacto NEXORA [${m.topic}] de ${m.name}`,
      html: this.layout({
        lang: "es",
        title: "Nuevo mensaje de contacto",
        rows: [["Nombre", m.name], ["Correo", m.email], ["Tema", m.topic], ["Cuenta", m.userId ? `Usuario ${m.userId}` : "Invitado"]],
        extraHtml: body,
        note: "Puedes responder directamente a este correo: irá al remitente.",
      }),
      text: `${m.name} <${m.email}> [${m.topic}]\n\n${m.message}`,
    });
  }

  sendContactConfirmation(m: { name: string; email: string; message: string }, language?: string) {
    const lang = pickLang(language);
    const t = T[lang];
    const body = `<div style="margin:16px 0;padding:16px;border-radius:12px;background:#17171b;border:1px solid #303036;color:#c5c0b8;white-space:pre-wrap;font-size:14px">${esc(m.message)}</div>`;
    return this.send({
      to: m.email,
      subject: t.contactConfirmSubject,
      html: this.layout({ lang, title: t.hi(m.name), intro: t.contactConfirmBody, extraHtml: body }),
      text: `${t.hi(m.name)}\n${t.contactConfirmBody}\n\n${m.message}`,
    });
  }
}
