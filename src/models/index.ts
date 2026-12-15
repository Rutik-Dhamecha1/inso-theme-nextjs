import mongoose, { Schema, Model } from "mongoose";

export interface ILead {
  fname: string;
  lname: string;
  email: string;
  phone: string;
  formtype?: string;
  message?: string;
  random_val?: string;
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  utm_term?: string;
  utm_isource?: string;
  utm_imedium?: string;
  utm_icampaign?: string;
  utm_icontent?: string;
  utm_iterm?: string;
  utm_initial_referrer?: string;
  utm_last_referrer?: string;
  utm_landing_page?: string;
  utm_visits?: string;
  browser_name?: string;
  browser_version?: string;
  browser_platform?: string;
  ip_address?: string;
  created_at: Date;
}

const leadFields = {
  fname: { type: String, default: "" },
  lname: { type: String, default: "" },
  email: { type: String, default: "" },
  phone: { type: String, default: "" },
  formtype: { type: String, default: "" },
  message: { type: String, default: "" },
  random_val: { type: String, default: "" },
  utm_source: { type: String, default: "" },
  utm_medium: { type: String, default: "" },
  utm_campaign: { type: String, default: "" },
  utm_content: { type: String, default: "" },
  utm_term: { type: String, default: "" },
  utm_isource: { type: String, default: "" },
  utm_imedium: { type: String, default: "" },
  utm_icampaign: { type: String, default: "" },
  utm_icontent: { type: String, default: "" },
  utm_iterm: { type: String, default: "" },
  utm_initial_referrer: { type: String, default: "" },
  utm_last_referrer: { type: String, default: "" },
  utm_landing_page: { type: String, default: "" },
  utm_visits: { type: String, default: "" },
  browser_name: { type: String, default: "" },
  browser_version: { type: String, default: "" },
  browser_platform: { type: String, default: "" },
  ip_address: { type: String, default: "" },
  created_at: { type: Date, default: Date.now },
};

const LeadSchema = new Schema<ILead>(leadFields, {
  collection: "leads",
  versionKey: false,
});

const JunkLeadSchema = new Schema<ILead>(leadFields, {
  collection: "junkleads",
  versionKey: false,
});

export interface ISetting {
  settings_id: number;
  settings_key: string;
  settings_value: string;
  settings_title: string;
  settings_help_text: string;
  settings_group: string;
  settings_required: number;
  settings_input_type: string;
  status: number;
}

const SettingSchema = new Schema<ISetting>(
  {
    settings_id: { type: Number, required: true },
    settings_key: { type: String, required: true, unique: true },
    settings_value: { type: String, default: "" },
    settings_title: { type: String, default: "" },
    settings_help_text: { type: String, default: "" },
    settings_group: { type: String, default: "" },
    settings_required: { type: Number, default: 0 },
    settings_input_type: { type: String, default: "text" },
    status: { type: Number, default: 1 },
  },
  { collection: "settings", versionKey: false }
);

export interface ILogin {
  uid: number;
  userrole: "admin" | "salesadmin";
  username: string;
  password: string;
  created_at: Date;
}

const LoginSchema = new Schema<ILogin>(
  {
    uid: { type: Number, required: true },
    userrole: { type: String, enum: ["admin", "salesadmin"], default: "admin" },
    username: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    created_at: { type: Date, default: Date.now },
  },
  { collection: "login", versionKey: false }
);

export interface ICrmConfig {
  key: string;
  enabled: boolean;
  endpoint_url: string;
  access_token: string;
  access_apikey: string;
  policycode: string;
  project: string;
  lead_source: string;
  lead_secondary_source: string;
  lead_tertiary_source: string;
  raw_config: string;
  updated_at: Date;
}

const CrmConfigSchema = new Schema<ICrmConfig>(
  {
    key: { type: String, default: "default", unique: true },
    enabled: { type: Boolean, default: true },
    endpoint_url: {
      type: String,
      default: "https://realtyx.totalityre.com/api/leadsapi.php",
    },
    access_token: { type: String, default: "s1d32f13sdfsdf3sd6f65adsf" },
    access_apikey: { type: String, default: "s1d32f13sdfsdf3sd6f65adsf" },
    policycode: { type: String, default: "P61619aa641d71" },
    project: { type: String, default: "projectname" },
    lead_source: { type: String, default: "Media Online" },
    lead_secondary_source: { type: String, default: "Website" },
    lead_tertiary_source: { type: String, default: "Microsite" },
    raw_config: { type: String, default: "" },
    updated_at: { type: Date, default: Date.now },
  },
  { collection: "crm_config", versionKey: false }
);

export const Lead: Model<ILead> =
  mongoose.models.Lead || mongoose.model<ILead>("Lead", LeadSchema);

export const JunkLead: Model<ILead> =
  mongoose.models.JunkLead || mongoose.model<ILead>("JunkLead", JunkLeadSchema);

export const Setting: Model<ISetting> =
  mongoose.models.Setting || mongoose.model<ISetting>("Setting", SettingSchema);

export const Login: Model<ILogin> =
  mongoose.models.Login || mongoose.model<ILogin>("Login", LoginSchema);

export const CrmConfig: Model<ICrmConfig> =
  mongoose.models.CrmConfig ||
  mongoose.model<ICrmConfig>("CrmConfig", CrmConfigSchema);

