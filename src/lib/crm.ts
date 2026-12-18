import { generateLogs } from "./logger";
import { SiteSettingsMap } from "./settings";

/**
 * Static CRM Integration Configuration
 * Edit this file directly to configure or toggle third-party CRM lead push.
 */
export const CRM_CONFIG = {
  enabled: true,
  endpoint_url: "https://realtyx.totalityre.com/api/leadsapi.php",
  // access_token: "s1d32f13sdfsdf3sd6f65adsf",
  // access_apikey: "s1d32f13sdfsdf3sd6f65adsf",
  // policycode: "P61619aa641d71",
  // project: "projectname",
  access_token: "67b2d35f44cad10884681eec",
  access_apikey: "b11e41948bdccd3849394f986f9cf08d",
  policycode: "P67b2d52b6de44",
  project: "Test Totality",
  lead_source: "Media Online",
  lead_secondary_source: "Website",
  lead_tertiary_source: "Microsite",
} as const;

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
  if (!CRM_CONFIG.enabled || !CRM_CONFIG.endpoint_url) {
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
      { Attribute: "policycode", Value: CRM_CONFIG.policycode },
    ],
    ProjectDetails: [
      { Attribute: "Project", Value: CRM_CONFIG.project },
      { Attribute: "LeadSource", Value: CRM_CONFIG.lead_source },
      {
        Attribute: "LeadSecondarySource",
        Value: CRM_CONFIG.lead_secondary_source,
      },
      {
        Attribute: "LeadTertiarySource",
        Value: CRM_CONFIG.lead_tertiary_source,
      },
      { Attribute: "Notes", Value: siteurl },
      { Attribute: "Trackercode", Value: lead.tracker_code || "" },
      { Attribute: "gclid", Value: lead.gclid || "" },
    ],
  };

  generateLogs("thirdpartyapi", postFields);

  try {
    const urlObj = new URL(CRM_CONFIG.endpoint_url);
    if (CRM_CONFIG.access_token) {
      urlObj.searchParams.set("accesstoken", CRM_CONFIG.access_token);
    }
    if (CRM_CONFIG.access_apikey) {
      urlObj.searchParams.set("accessapikey", CRM_CONFIG.access_apikey);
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
