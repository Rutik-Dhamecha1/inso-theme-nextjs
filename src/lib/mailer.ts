import nodemailer from "nodemailer";
import { SiteSettingsMap } from "./settings";
import { generateLogs } from "./logger";

export interface LeadMailParams {
  name: string;
  phone: string;
  email: string;
}

export function buildLeadEmailHtml(
  params: LeadMailParams,
  settings: SiteSettingsMap
): string {
  // Emails are viewed outside this server, so this must always be the
  // publicly reachable site URL (not a relative "/" path). Read directly
  // from NEXT_PUBLIC_SITE_URL so that on live, where the env var is set to
  // the real domain, embedded images (logo, social icons) resolve correctly.
  const siteurl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000/";
  const imagesurl = `${siteurl.replace(/\/$/, "")}/images/`;
  const emailimg = `${imagesurl}email/`;
  const sitename = settings.sitename || "insomniacs";
  const mailmessage =
    settings.mailmessage ||
    "We have received your information and one of our representative shall get back to you.";
  const copyrightname = settings.copyrightname || "insomniacs";
  const facebookurl = settings.facebookurl || "";
  const twitterurl = settings.twitterurl || "";
  const linkedinurl = settings.linkedinurl || "";
  const youtubeurl = settings.youtubeurl || "";
  const instagramurl = settings.instagramurl || "";
  const year = new Date().getFullYear();

  let socialHtml = "";
  if (
    facebookurl ||
    twitterurl ||
    linkedinurl ||
    youtubeurl ||
    instagramurl
  ) {
    socialHtml += `<table role='presentation' align='center' cellpadding='0' cellspacing='0' border='0' style='margin: 0 auto; border-collapse: collapse;'><tr>`;
    if (facebookurl) {
      socialHtml += `<td style='padding: 0 4px 0 0;'><a href='${facebookurl}' target='_blank' title='Facebook' style='display: block; text-decoration: none;'><img src='${emailimg}facebook.png' width='34' height='34' alt='Facebook' style='display:block;width:34px;height:34px;border:0;'></a></td>`;
    }
    if (twitterurl) {
      socialHtml += `<td style='padding: 0 4px;'><a href='${twitterurl}' target='_blank' title='X' style='display: block; text-decoration: none;'><img src='${emailimg}twitter.png' width='34' height='34' alt='X' style='display:block;width:34px;height:34px;border:0;'></a></td>`;
    }
    if (instagramurl) {
      socialHtml += `<td style='padding: 0 4px;'><a href='${instagramurl}' target='_blank' title='Instagram' style='display: block; text-decoration: none;'><img src='${emailimg}instagram.png' width='34' height='34' alt='Instagram' style='display:block;width:34px;height:34px;border:0;'></a></td>`;
    }
    if (youtubeurl) {
      socialHtml += `<td style='padding: 0 4px;'><a href='${youtubeurl}' target='_blank' title='YouTube' style='display: block; text-decoration: none;'><img src='${emailimg}youtube.png' width='34' height='34' alt='YouTube' style='display:block;width:34px;height:34px;border:0;'></a></td>`;
    }
    if (linkedinurl) {
      socialHtml += `<td style='padding: 0 0 0 4px;'><a href='${linkedinurl}' target='_blank' title='LinkedIn' style='display: block; text-decoration: none;'><img src='${emailimg}linkedin.png' width='34' height='34' alt='LinkedIn' style='display:block;width:34px;height:34px;border:0;'></a></td>`;
    }
    socialHtml += `</tr></table>`;
  }

  return `<table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0' bgcolor='#f5f5f5' style='background-color: #f5f5f5; border-collapse: collapse;'>
<tr><td align='center' style='padding: 48px 16px;'>
  <table role='presentation' width='600' cellpadding='0' cellspacing='0' border='0' bgcolor='#ffffff' style='width: 600px; max-width: 600px; background-color: #ffffff; border: 1px solid #e7e7e7; border-radius: 16px; border-collapse: separate;'>
    <tr><td style='padding: 24px 44px; border-radius: 15px 15px 0 0;'>
      <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
        <tr>
          <td valign='middle' align='left'>
            <a href='${siteurl}' style='text-decoration:none;' target='_blank'>
              <img src='${imagesurl}logo.png' width='75' height='72' alt='${sitename}' style='object-fit: contain; display: block; max-width: 150px; max-height: 72px; border: 0;'>
            </a>
          </td>
          <td align='right' valign='middle'>
            <a href='${siteurl}' target='_blank' style="font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 14px; font-weight: 600; color: #121212; text-decoration: none;">${sitename}</a>
          </td>
        </tr>
      </table>
    </td></tr>
    <tr><td height='1' bgcolor='#e7e7e7' style='height: 1px; background-color: #e7e7e7; font-size: 0; line-height: 0;'>&nbsp;</td></tr>
    <tr><td style='padding: 42px 48px 0 48px;'>
      <h1 style="margin: 0; font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 24px; line-height: 30px; font-weight: 700; color: #121212;">Thank You!</h1>
    </td></tr>
    <tr><td style='padding: 28px 48px 0 48px;'>
      <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
        <tr><td bgcolor='#fafafa' style='padding: 8px 24px; background-color: #fafafa; border: 1px solid #eeeeee; border-radius: 12px;'>
          <table role='presentation' width='100%' cellpadding='0' cellspacing='0' border='0'>
            <tr>
              <td width='38%' style="padding: 12px 12px 12px 0; border-bottom: 1px solid #eeeeee; font-family: 'Inter', sans-serif; font-size: 14px; color: #7c7c7c;">Name</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #eeeeee; font-family: 'Inter', sans-serif; font-size: 14px; font-weight: 600; color: #121212;">${params.name}</td>
            </tr>
            <tr>
              <td width='38%' style="padding: 12px 12px 12px 0; border-bottom: 1px solid #eeeeee; font-family: 'Inter', sans-serif; font-size: 14px; color: #7c7c7c;">Mobile Number</td>
              <td style="padding: 12px 0; border-bottom: 1px solid #eeeeee; font-family: 'Inter', sans-serif; font-size: 14px; font-weight: 600; color: #121212;">${params.phone}</td>
            </tr>
            <tr>
              <td width='38%' style="padding: 12px 12px 12px 0; font-family: 'Inter', sans-serif; font-size: 14px; color: #7c7c7c;">Email Address</td>
              <td style="padding: 12px 0; font-family: 'Inter', sans-serif; font-size: 14px; font-weight: 600; color: #121212;"><a href='mailto:${params.email}' style='color: #121212; text-decoration: underline;'>${params.email}</a></td>
            </tr>
          </table>
        </td></tr>
      </table>
    </td></tr>
    <tr><td align='center' style='padding: 26px 48px 40px 48px; text-align: center;'>
      <p style="margin: 0; font-family: 'Inter', sans-serif; font-size: 14px; line-height: 22px; color: #444444;">${mailmessage}</p>
    </td></tr>
    <tr><td height='1' bgcolor='#e7e7e7' style='height: 1px; background-color: #e7e7e7; font-size: 0; line-height: 0;'>&nbsp;</td></tr>
    <tr><td bgcolor='#ffffff' align='center' style='padding: 24px 48px; border-radius: 0 0 15px 15px; text-align: center;'>
      <p style="margin: 0 0 16px 0; font-family: 'Inter', sans-serif; font-size: 12px; color: #7c7c7c;">&copy; ${year} ${copyrightname}</p>
      ${socialHtml}
    </td></tr>
  </table>
</td></tr>
</table>`;
}

export async function sendLeadEmail(
  params: LeadMailParams,
  settings: SiteSettingsMap
): Promise<{ sent: boolean; subject: string; body: string; error?: string }> {
  const emailsendername = settings.emailsendername || "insomniacs";
  const emailsubject =
    settings.emailsubject || "Information Received Successfully";
  const subject = `${emailsendername} | ${emailsubject}`;
  const body = buildLeadEmailHtml(params, settings);

  const issmtp = settings.issmtp || "0";
  const sendemailid = settings.sendemailid || "noreply@insomniacs.in";
  const site = settings.site || "live";
  const rawBcc = site === "live" ? settings.bcc || "" : settings.testbcc || "";
  const bccList = rawBcc
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  if (issmtp !== "1") {
    generateLogs("email", {
      mode: "smtp_disabled",
      to: params.email,
      bcc: bccList,
      subject,
    });
    return { sent: true, subject, body };
  }

  try {
    const port = Number(settings.emailport || "587");
    const secure =
      (settings.emailsmtpsecure || "").toUpperCase() === "SSL" || port === 465;

    const transporter = nodemailer.createTransport({
      host: settings.emailhostname || "mail.insomniacs.in",
      port,
      secure,
      auth: {
        user: settings.emailusername || sendemailid,
        pass: settings.emailuserpassword || "",
      },
      tls: {
        rejectUnauthorized: false,
      },
    });

    await transporter.sendMail({
      from: `"${emailsendername}" <${sendemailid}>`,
      to: params.email,
      bcc: bccList.length > 0 ? bccList : undefined,
      subject,
      html: body,
    });

    generateLogs("email", {
      mode: "smtp_sent",
      to: params.email,
      bcc: bccList,
      subject,
    });
    return { sent: true, subject, body };
  } catch (err) {
    const errorMsg = err instanceof Error ? err.message : String(err);
    generateLogs("email", {
      mode: "smtp_error",
      to: params.email,
      error: errorMsg,
    });
    return { sent: false, subject, body, error: errorMsg };
  }
}

