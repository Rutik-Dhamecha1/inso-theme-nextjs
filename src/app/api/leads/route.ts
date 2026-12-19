import { NextRequest, NextResponse } from "next/server";
import { ensureSeeded } from "@/lib/seed";
import { getSettingsMap } from "@/lib/settings";
import { getBrowserInfo, getClientIP } from "@/lib/browser";
import { generateLogs } from "@/lib/logger";
import { pushLeadToCrm } from "@/lib/crm";
import { sendLeadEmail } from "@/lib/mailer";
import { Lead, JunkLead } from "@/models";

const VALID_RANDOM_VALS = new Set([
  "12345678901234567890",
  "23456789012345678901",
  "34567890123456789012",
  "45678901234567890123",
  "56789012345678901234",
  "67890123456789012345",
  "78901234567890123456",
  "89012345678901234567",
  "90123456789012345678",
  "01234567890123456789",
]);

export async function POST(req: NextRequest) {
  try {
    await ensureSeeded();
    const settings = await getSettingsMap();
    const body = await req.json();

    // Honeypot check (contact must be empty)
    if (body.contact && String(body.contact).trim() !== "") {
      generateLogs("leads", { attack: body });
      return NextResponse.json(
        { success: false, error: "Spam detected", redirectUrl: "/?reg=fail" },
        { status: 400 }
      );
    }

    const ua = req.headers.get("user-agent") || "";
    const browser = getBrowserInfo(ua);
    const ip_address = getClientIP(req.headers);

    const fname = String(body.fname || "").trim();
    const lname = String(body.lname || "").trim();
    const email = String(body.email || "").trim();
    const phone = String(body.phone || "").trim();
    const message = String(body.message || "").trim();
    const formtype = String(body.formtype || "enquire").trim();
    const random_val = String(body.random_val || "").trim();
    const tracker_code = String(body.tracker_code || "").trim();
    const gclid = String(body.gclid || "").trim();
    const name = `${fname} ${lname}`.trim();

    const utmData = {
      utm_source: String(body.USOURCE || "").trim(),
      utm_medium: String(body.UMEDIUM || "").trim(),
      utm_campaign: String(body.UCAMPAIGN || "").trim(),
      utm_content: String(body.UCONTENT || "").trim(),
      utm_term: String(body.UTERM || "").trim(),
      utm_isource: String(body.IUSOURCE || "").trim(),
      utm_imedium: String(body.IUMEDIUM || "").trim(),
      utm_icampaign: String(body.IUCAMPAIGN || "").trim(),
      utm_icontent: String(body.IUCONTENT || "").trim(),
      utm_iterm: String(body.IUTERM || "").trim(),
      utm_initial_referrer: String(body.IREFERRER || "").trim(),
      utm_last_referrer: String(body.LREFERRER || "").trim(),
      utm_landing_page: String(body.ILANDPAGE || "").trim(),
      utm_visits: String(body.VISITS || "").trim(),
    };

    const leadRecord = {
      fname,
      lname,
      email,
      phone,
      formtype,
      message,
      random_val,
      tracker_code,
      gclid,
      ...utmData,
      browser_name: browser.name,
      browser_version: browser.version,
      browser_platform: browser.platform,
      ip_address,
      created_at: new Date(),
    };

    generateLogs("leads", leadRecord);

    // Server-side validation matching inc-leads.php
    let errorStatus = 0;
    let errmsg = "";

    if (!name) {
      errorStatus = 1;
      errmsg += "Full Name is required. ";
    } else if (!/^[A-Za-z\-'., ]+$/.test(name)) {
      errorStatus = 1;
      errmsg += "Enter a valid Name. Only Alphabets accepted. ";
    }

    if (!phone) {
      errorStatus = 1;
      errmsg += "Mobile Number is required. ";
    } else if (!/^\d+$/.test(phone)) {
      errorStatus = 1;
      errmsg += "Mobile Number should be numeric. ";
    } else if (phone.length !== 10) {
      errorStatus = 1;
      errmsg += "Mobile Number should contain 10 digits. ";
    } else if (!/^[0]?[6789]\d{9}$/.test(phone)) {
      errorStatus = 1;
      errmsg += "Provide proper mobile number. ";
    }

    if (!email) {
      errorStatus = 1;
      errmsg += "Email Address is required. ";
    } else if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
      errorStatus = 1;
      errmsg += "Enter a valid Email Address. ";
    }

    if (errorStatus !== 0) {
      return NextResponse.json(
        {
          success: false,
          error: errmsg.trim(),
          redirectUrl: `/?reg=validation-error`,
        },
        { status: 400 }
      );
    }

    // 1. Insert into leads or junkleads in MongoDB
    if (VALID_RANDOM_VALS.has(random_val)) {
      await Lead.create(leadRecord);
    } else {
      await JunkLead.create(leadRecord);
    }
    generateLogs("dbtransaction", leadRecord);

    // 2. Push to CRM (inc-crm flow) — comment below line for testing, uncomment for live
    let crmResult: { ok: boolean; response?: string } = { ok: false };
    
    // When CRM is active this should be uncommented
    // crmResult = await pushLeadToCrm({ fname, lname, phone, email, tracker_code, gclid }, settings);

    // 3. Send Email (leads-sendmail flow)
    const mailResult = await sendLeadEmail({ name, phone, email }, settings);

    // 4. Mode check (matches inc-leads.php: $mode != 'test' => redirect to thank you,
    //    else => stay on page and show the mail template/subject that would be sent).
    const mode = (settings.mode || "live").toLowerCase();

    if (mode === "test") {
      return NextResponse.json({
        success: true,
        crm: crmResult.ok,
        emailSent: mailResult.admin.sent,
        mode: "test",
        // "bcc" is the admin notification preview (unchanged). "user" is only
        // present when the "Send Thank You Email To User" setting is on.
        mailPreview: {
          bcc: {
            subject: mailResult.admin.subject,
            body: mailResult.admin.body,
          },
          user: mailResult.user
            ? {
                subject: mailResult.user.subject,
                body: mailResult.user.body,
              }
            : null,
        },
      });
    }

    // 5. Redirect to Thank You page (live mode)
    const params = new URLSearchParams({
      reg: "success",
      name,
      phone,
      email,
      formtype,
    });

    return NextResponse.json({
      success: true,
      crm: crmResult.ok,
      emailSent: mailResult.admin.sent,
      redirectUrl: `/thankyou?${params.toString()}`,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    generateLogs("dbtransaction", { error: msg });
    return NextResponse.json(
      {
        success: false,
        error: msg,
        redirectUrl: "/?reg=data-insertion-error",
      },
      { status: 500 }
    );
  }
}

