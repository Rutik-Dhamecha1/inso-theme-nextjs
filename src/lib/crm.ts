import { CrmConfig, ICrmConfig } from "@/models";
import { ensureSeeded } from "./seed";
import { generateLogs } from "./logger";
import { SiteSettingsMap } from "./settings";

export interface CrmLeadPayload {
  fname: string;
  lname: string;
  phone: string;
  email: string;
  tracker_code?: string;
  gclid?: string;
}

export async function pushLeadToCrm(
  lead: CrmLeadPayload,
  settings: SiteSettingsMap
): Promise<{ ok: boolean; response?: string }> {
  await ensureSeeded();
  const config = await CrmConfig.findOne({ key: "default" }).lean<ICrmConfig>();
  if (!config || !config.enabled || !config.endpoint_url) {
    return { ok: false, response: "CRM integration disabled or unconfigured" };
  }

  const siteurl = settings.url || "http://localhost:3000/";

  const postFields = {
    LeadDetails: [
      { Attribute: "FirstName", Value: lead.fname },
      { Attribute: "LastName", Value: lead.lname },
      { Attribute: "LeadStatusSecondary", Value: "New" },
      { Attribute: "Mobile", Value: lead.phone },
      { Attribute: "Email", Value: lead.email },
      { Attribute: "policycode", Value: config.policycode },
    ],
    ProjectDetails: [
      { Attribute: "Project", Value: config.project },
      { Attribute: "LeadSource", Value: config.lead_source },
      { Attribute: "LeadSecondarySource", Value: config.lead_secondary_source },
      { Attribute: "LeadTertiarySource", Value: config.lead_tertiary_source },
      { Attribute: "Notes", Value: siteurl },
      { Attribute: "Trackercode", Value: lead.tracker_code || "" },
      { Attribute: "gclid", Value: lead.gclid || "" },
    ],
  };

  generateLogs("thirdpartyapi", postFields);

  try {
    const urlObj = new URL(config.endpoint_url);
    if (config.access_token) {
      urlObj.searchParams.set("accesstoken", config.access_token);
    }
    if (config.access_apikey) {
      urlObj.searchParams.set("accessapikey", config.access_apikey);
    }

    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 8000);

    const res = await fetch(urlObj.toString(), {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(postFields),
      signal: controller.signal,
    });
    clearTimeout(timeoutId);

    const text = await res.text();
    generateLogs("thirdpartyapi", text);
    return { ok: res.ok, response: text };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    generateLogs("thirdpartyapi", { error: message });
    return { ok: false, response: message };
  }
}

