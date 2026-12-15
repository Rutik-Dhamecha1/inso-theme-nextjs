import { connectDB } from "./mongodb";
import { Setting, Login, CrmConfig } from "@/models";

const DEFAULT_SETTINGS = [
  { settings_id: 1, settings_key: "sitename", settings_value: "insomniacs", settings_title: "Site Name", settings_help_text: "Acme Astonia", settings_group: "Site Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 2, settings_key: "utmsource", settings_value: "insomniacs", settings_title: "UTM Source", settings_help_text: "acme_astonia", settings_group: "Site Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 3, settings_key: "url", settings_value: "http://localhost:3000/", settings_title: "Site URL", settings_help_text: "https://example.com/", settings_group: "Site Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 4, settings_key: "site", settings_value: "live", settings_title: "Site", settings_help_text: "", settings_group: "Site Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 5, settings_key: "mode", settings_value: "live", settings_title: "Mode", settings_help_text: "live/test", settings_group: "Site Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 6, settings_key: "localpath", settings_value: "/", settings_title: "Local Path", settings_help_text: "/foldername/", settings_group: "Site Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 7, settings_key: "cdn", settings_value: "http://localhost:3000/", settings_title: "CDN Path", settings_help_text: "https://example.com/", settings_group: "Site Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 8, settings_key: "facebookveri", settings_value: "", settings_title: "Facebook Verification", settings_help_text: "a1b2c3d4e5f6g7e8", settings_group: "Tracking Settings", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 9, settings_key: "googleveri", settings_value: "", settings_title: "Google Verification", settings_help_text: "a1b2c3d4e5f6g7e8", settings_group: "Tracking Settings", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 10, settings_key: "indiveri", settings_value: "", settings_title: "Indi Verification", settings_help_text: "a1b2c3d4e5f6g7e8", settings_group: "Tracking Settings", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 11, settings_key: "block_head_all_page", settings_value: "", settings_title: "Head All Page", settings_help_text: "", settings_group: "Tracking Settings", settings_required: 0, settings_input_type: "textarea", status: 1 },
  { settings_id: 12, settings_key: "block_head_index_page", settings_value: "", settings_title: "Block Head Index Page", settings_help_text: "", settings_group: "Tracking Settings", settings_required: 0, settings_input_type: "textarea", status: 1 },
  { settings_id: 13, settings_key: "block_body_start", settings_value: "", settings_title: "Body Start", settings_help_text: "", settings_group: "Tracking Settings", settings_required: 0, settings_input_type: "textarea", status: 1 },
  { settings_id: 14, settings_key: "block_body_end", settings_value: "", settings_title: "Body End", settings_help_text: "", settings_group: "Tracking Settings", settings_required: 0, settings_input_type: "textarea", status: 1 },
  { settings_id: 15, settings_key: "block_conv_head", settings_value: "", settings_title: "Conversion Head", settings_help_text: "", settings_group: "Tracking Settings", settings_required: 0, settings_input_type: "textarea", status: 1 },
  { settings_id: 16, settings_key: "block_conv_body_end", settings_value: "", settings_title: "Conversion Body End", settings_help_text: "", settings_group: "Tracking Settings", settings_required: 0, settings_input_type: "textarea", status: 1 },
  { settings_id: 17, settings_key: "companyname", settings_value: "insomniacs", settings_title: "Company Name", settings_help_text: "Acme Developers", settings_group: "Company Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 18, settings_key: "corporatesiteurl", settings_value: "https://insomniacs.in/", settings_title: "Corporate Site URL", settings_help_text: "https://example.com/", settings_group: "Company Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 19, settings_key: "developer_name", settings_value: "insomniacs", settings_title: "Developer Name", settings_help_text: "Acme Developers Pvt. Ltd.", settings_group: "Company Settings", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 20, settings_key: "companyaddress", settings_value: "", settings_title: "Company Address", settings_help_text: "1, Tech lane, Neverland, IN - 100001", settings_group: "Company Settings", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 21, settings_key: "siteaddress", settings_value: "", settings_title: "Site Address", settings_help_text: "1, Tech lane, Neverland, IN - 100001", settings_group: "Company Settings", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 22, settings_key: "sendemailid", settings_value: "noreply@insomniacs.in", settings_title: "Sender EmailId", settings_help_text: "acme@example.com", settings_group: "Email Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 23, settings_key: "emailsendername", settings_value: "insomniacs", settings_title: "Email Sender Name", settings_help_text: "Acme Developers", settings_group: "Email Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 24, settings_key: "smtpdebug", settings_value: "0", settings_title: "SMTP Debug", settings_help_text: "0", settings_group: "Email Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 25, settings_key: "issmtp", settings_value: "0", settings_title: "Is SMTP", settings_help_text: "0", settings_group: "Email Settings", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 26, settings_key: "emailhostname", settings_value: "mail.insomniacs.in", settings_title: "Email Host Name", settings_help_text: "mail.example.com", settings_group: "Email Settings", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 27, settings_key: "emailusername", settings_value: "noreply@insomniacs.in", settings_title: "Email Username", settings_help_text: "acme@example.com", settings_group: "Email Settings", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 28, settings_key: "emailuserpassword", settings_value: "password", settings_title: "Email Password", settings_help_text: "password", settings_group: "Email Settings", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 29, settings_key: "emailsmtpsecure", settings_value: "TLS", settings_title: "Email SMTP Secure", settings_help_text: "TLS", settings_group: "Email Settings", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 30, settings_key: "emailport", settings_value: "587", settings_title: "Email Port", settings_help_text: "487", settings_group: "Email Settings", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 31, settings_key: "emailsubject", settings_value: "Information Received Successfully", settings_title: "Email Subject", settings_help_text: "Information Received Successfully", settings_group: "Email Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 32, settings_key: "mailmessage", settings_value: "We have received your information and one of our representative shall get back to you.", settings_title: "Mail Message", settings_help_text: "We have received your information and one of our representative shall get back to you.", settings_group: "Email Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 33, settings_key: "thankyoupagemessage", settings_value: "We have successfully received your information and one of our representative shall get back to you with more information.", settings_title: "Thank You Message", settings_help_text: "We have successfully received your information and one of our representative shall get back to you with more information.", settings_group: "Email Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 34, settings_key: "bcc", settings_value: "pooja.rathod@insomniacs.in", settings_title: "Email Bcc", settings_help_text: "admin@example.com, admin2@example.com", settings_group: "Email Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 35, settings_key: "testbcc", settings_value: "pooja.rathod@insomniacs.in", settings_title: "Test Email Bcc", settings_help_text: "admin@example.com, admin2@example.com", settings_group: "Email Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 36, settings_key: "callingnumber", settings_value: "", settings_title: "Calling No", settings_help_text: "+919876543210", settings_group: "Contact Settings", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 37, settings_key: "contactemail", settings_value: "", settings_title: "Contact Email", settings_help_text: "acme@example.com", settings_group: "Contact Settings", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 38, settings_key: "whatsappnumber", settings_value: "", settings_title: "Whatsapp No", settings_help_text: "+919876543210", settings_group: "Contact Settings", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 39, settings_key: "facebookurl", settings_value: "", settings_title: "Facebook URL", settings_help_text: "https://www.facebook.com/acme", settings_group: "Social Media", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 40, settings_key: "twitterurl", settings_value: "", settings_title: "Twitter URL", settings_help_text: "https://www.twitter.com/acme", settings_group: "Social Media", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 41, settings_key: "twitterhandle", settings_value: "", settings_title: "Twitter Handle", settings_help_text: "@acme", settings_group: "Social Media", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 42, settings_key: "linkedinurl", settings_value: "", settings_title: "Linked In", settings_help_text: "https://www.linkedin.com/in/acme", settings_group: "Social Media", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 43, settings_key: "googleurl", settings_value: "", settings_title: "Google URL", settings_help_text: "", settings_group: "Social Media", settings_required: 0, settings_input_type: "text", status: 0 },
  { settings_id: 44, settings_key: "youtubeurl", settings_value: "", settings_title: "Youtube URL", settings_help_text: "https://www.youtube.com/acme", settings_group: "Social Media", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 45, settings_key: "instagramurl", settings_value: "", settings_title: "Instagram URL", settings_help_text: "https://www.instagram.com/acme", settings_group: "Social Media", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 46, settings_key: "pinteresturl", settings_value: "", settings_title: "Pinterest URL", settings_help_text: "https://www.pinterest.in/acme", settings_group: "Social Media", settings_required: 0, settings_input_type: "text", status: 1 },
  { settings_id: 47, settings_key: "copyrightname", settings_value: "insomniacs", settings_title: "Copyright Name", settings_help_text: "Acme Developers", settings_group: "Copyright Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 48, settings_key: "copyrighttext", settings_value: "All Rights Reserved", settings_title: "Copyright Text", settings_help_text: "All Rights Reserved", settings_group: "Copyright Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 49, settings_key: "poweredby", settings_value: "insomniacs", settings_title: "Powered By", settings_help_text: "insomniacs", settings_group: "Copyright Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 50, settings_key: "poweredbylink", settings_value: "https://insomniacs.in/?utm_source=", settings_title: "Powered By Link", settings_help_text: "https://insomniacs.in", settings_group: "Copyright Settings", settings_required: 1, settings_input_type: "text", status: 1 },
  { settings_id: 51, settings_key: "pagetype", settings_value: "", settings_title: "Page Type", settings_help_text: "", settings_group: "Copyright Settings", settings_required: 0, settings_input_type: "text", status: 0 },
  { settings_id: 52, settings_key: "device", settings_value: "", settings_title: "Device", settings_help_text: "", settings_group: "Copyright Settings", settings_required: 0, settings_input_type: "text", status: 0 },
];

const DEFAULT_CRM_RAW_CONFIG = JSON.stringify(
  {
    enabled: true,
    endpoint_url: "https://realtyx.totalityre.com/api/leadsapi.php",
    access_token: "s1d32f13sdfsdf3sd6f65adsf",
    access_apikey: "s1d32f13sdfsdf3sd6f65adsf",
    policycode: "P61619aa641d71",
    project: "projectname",
    lead_source: "Media Online",
    lead_secondary_source: "Website",
    lead_tertiary_source: "Microsite",
  },
  null,
  2
);

let seededPromise: Promise<void> | null = null;

export async function ensureSeeded(): Promise<void> {
  if (seededPromise) return seededPromise;

  seededPromise = (async () => {
    await connectDB();

    const settingsCount = await Setting.countDocuments();
    if (settingsCount === 0) {
      await Setting.insertMany(DEFAULT_SETTINGS);
    }

    const loginCount = await Login.countDocuments();
    if (loginCount === 0) {
      await Login.insertMany([
        {
          uid: 1,
          userrole: "admin",
          username: "insoadmin",
          password:
            "7e59eeee839e946dc6390f291fec8840",
          created_at: new Date(),
        },
        {
          uid: 2,
          userrole: "salesadmin",
          username: "insosalesadmin",
          password:
            "60cfceb67f784230ce4c28d6787886b7",
          created_at: new Date(),
        },
      ]);
    }

    const crmCount = await CrmConfig.countDocuments();
    if (crmCount === 0) {
      await CrmConfig.create({
        key: "default",
        enabled: true,
        endpoint_url: "https://realtyx.totalityre.com/api/leadsapi.php",
        access_token: "s1d32f13sdfsdf3sd6f65adsf",
        access_apikey: "s1d32f13sdfsdf3sd6f65adsf",
        policycode: "P61619aa641d71",
        project: "projectname",
        lead_source: "Media Online",
        lead_secondary_source: "Website",
        lead_tertiary_source: "Microsite",
        raw_config: DEFAULT_CRM_RAW_CONFIG,
        updated_at: new Date(),
      });
    }
  })().catch((err) => {
    seededPromise = null;
    throw err;
  });

  return seededPromise;
}

