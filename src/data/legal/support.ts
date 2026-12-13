import type { LegalDocument } from "./types";

// Generated from the owner-approved Markdown draft — keep the wording when editing.
// Inline marks: **bold**, `code`, [text](/path); email addresses become mailto links.
export const helpAndSupport: LegalDocument = {
  path: "/support",
  title: "Emiraaz App Support",
  description: "Get help with the Emiraaz work app and web dashboard: contact support, sign-up and sign-in help, 2-step sign-in (2FA), work time, leave and deleting your account.",
  intro: "Need help with Emiraaz? Email support@emiraaz.com and we reply within 1 working day.",
  lead: [],
  sections: [
    {
      id: "contact-us",
      heading: "Contact us",
      blocks: [
        {
          type: "ul",
          items: [
            "**Email:** support@emiraaz.com. In the app, go to **Settings → Email Support**.",
            "**Response time:** within 1 working day, Monday to Friday, UAE time"
          ]
        },
        {
          type: "p",
          text: "To help us answer faster, please include:"
        },
        {
          type: "ul",
          items: [
            "your company name",
            "the email you sign in with",
            "your phone model, or web browser",
            "what you tried to do and what happened (a screenshot helps)"
          ]
        },
        {
          type: "p",
          text: "**Never send us your password, your two-factor code or your recovery codes.** We will never ask for them."
        },
        {
          type: "p",
          text: "**Who to ask first.** Questions about **your own records** usually need your company's admin or HR, not us. That includes your salary, leave balance, a missing work day, your permissions, or an approval. Only they can see and change those records."
        }
      ]
    },
    {
      id: "getting-started",
      heading: "Getting started",
      blocks: [
        {
          type: "h3",
          text: "How do I sign up?"
        },
        {
          type: "ol",
          items: [
            "Open the app and tap **Sign Up**.",
            "Enter your name, email and a password.",
            "We email you a **6-digit code**. Enter it to confirm your email.",
            "Choose **Create a company** or **Join a company**."
          ]
        },
        {
          type: "p",
          text: "No code? Check your spam folder, then tap **Resend**."
        },
        {
          type: "h3",
          text: "Create a company or join one: which should I choose?"
        },
        {
          type: "ul",
          items: [
            "**Create a company** if you are setting up Emiraaz for your business. You become the company's **owner** and **super admin**. You can then invite staff and choose which modules to use: Leave, Documents, Finance, Payroll and Boards.",
            "**Join a company** if your employer already uses Emiraaz. Ask your admin for the company's **join code** and enter it. You can add a short message for the admin."
          ]
        },
        {
          type: "h3",
          text: "My join request says \"waiting for approval\". What now?"
        },
        {
          type: "p",
          text: "An admin of that company must approve you. Until then you will see the waiting screen. From there you can:"
        },
        {
          type: "ul",
          items: [
            "tap **Check Again**",
            "**Withdraw Request**",
            "**Sign Out**"
          ]
        },
        {
          type: "p",
          text: "If it takes a long time, contact your company's admin directly. We cannot approve requests for a company."
        },
        {
          type: "h3",
          text: "I'm an admin. How do I let staff join?"
        },
        {
          type: "p",
          text: "You have two options:"
        },
        {
          type: "ul",
          items: [
            "**Invite people** by email from the dashboard.",
            "**Share your join code.** Turn it on, change it or switch it off in the app under **Join Requests → Company Join Code**. Each person who uses it waits for your approval. You approve or reject them under **Join Requests**."
          ]
        }
      ]
    },
    {
      id: "signing-in",
      heading: "Signing in",
      blocks: [
        {
          type: "h3",
          text: "I forgot my password"
        },
        {
          type: "ol",
          items: [
            "On the sign-in screen, tap **Forgot Password?**.",
            "Enter your email. We send a reset link, which works for **1 hour**."
          ]
        },
        {
          type: "p",
          text: "Didn't get it? Check spam, or ask your company admin to check that your email address is correct."
        },
        {
          type: "h3",
          text: "My account is locked"
        },
        {
          type: "p",
          text: "After several wrong passwords or codes, your account is locked for a short time (15 minutes by default). Wait, then try again. If you have forgotten your password, reset it instead."
        },
        {
          type: "h3",
          text: "How do I set up two-factor authentication (2FA)?"
        },
        {
          type: "ol",
          items: [
            "Go to **Settings → Two-factor authentication**.",
            "Scan the QR code with an authenticator app, such as Google Authenticator, Microsoft Authenticator or 1Password.",
            "Enter the 6-digit code from that app.",
            "**Save your 8 recovery codes** somewhere safe, such as a password manager or on paper. Each code works **once**."
          ]
        },
        {
          type: "p",
          text: "Super admins must use 2FA. Your company may require it for other roles too, and Documents may require it."
        },
        {
          type: "h3",
          text: "I lost my phone or my authenticator app"
        },
        {
          type: "ul",
          items: [
            "At the code step when you sign in, enter **one of your recovery codes** instead of the 6-digit code.",
            "Once you are in, set up 2FA again and save the new recovery codes.",
            "If you have no recovery codes left, contact your company admin first, then us. We may need to confirm who you are before we can help."
          ]
        },
        {
          type: "h3",
          text: "Face ID / fingerprint unlock"
        },
        {
          type: "p",
          text: "Turn it on under **Settings → Unlock with Face ID** (or fingerprint). It locks the app and protects payslips and documents. Your face or fingerprint stays on your phone, and we never receive it."
        },
        {
          type: "h3",
          text: "How do I sign out other devices?"
        },
        {
          type: "p",
          text: "Go to **Settings → Signed-in devices**. You can sign out any device you don't recognise."
        }
      ]
    },
    {
      id: "work-time-and-leave",
      heading: "Work time and leave",
      blocks: [
        {
          type: "h3",
          text: "Times look wrong, or show a different time zone"
        },
        {
          type: "p",
          text: "Clock times (in, out, breaks) follow your company's setting, **Show Times In**:"
        },
        {
          type: "ul",
          items: [
            "**Company Time Zone:** everyone sees the company's time zone. This is the default.",
            "**Each Person's Local Time:** everyone sees their own device's time."
          ]
        },
        {
          type: "p",
          text: "Only an admin can change this, on the web dashboard under **Settings → Company**. The admin also sets the company **Timezone** there."
        },
        {
          type: "p",
          text: "Work days, late marks and payroll always use the company time zone, whichever display is chosen. If you are marked late or short by mistake, ask HR. They can correct a day."
        },
        {
          type: "h3",
          text: "I forgot to press End work"
        },
        {
          type: "p",
          text: "Emiraaz can remind you after your end time. You can change this reminder on the web dashboard under **Profile → Work Time Reminders**. If a day was left open, it is closed automatically at your end time. HR can correct it if needed."
        },
        {
          type: "h3",
          text: "Can I use the app without internet?"
        },
        {
          type: "p",
          text: "Yes, partly. The app shows your last saved data. Some actions, such as starting or ending work, are saved and sent when you are back online. Actions that are more than 24 hours old, or that clash with newer records, may be refused."
        }
      ]
    },
    {
      id: "your-data-and-account",
      heading: "Your data and account",
      blocks: [
        {
          type: "h3",
          text: "How do I change my name or phone?"
        },
        {
          type: "p",
          text: "Go to **Settings → Edit profile**. For other details, such as department, joining date, ID documents or bank details, ask your HR."
        },
        {
          type: "h3",
          text: "Can I get a copy of my data?"
        },
        {
          type: "p",
          text: "Payslips can be viewed in the app. For a full copy of your data, ask your company's HR (they control your employment records) or email hello@emiraaz.com."
        },
        {
          type: "h3",
          text: "How do I delete my account?"
        },
        {
          type: "p",
          text: "Go to **Settings → Delete My Account**. Enter your password (and your 2FA code, if 2FA is on), then type **DELETE**."
        },
        {
          type: "ul",
          items: [
            "**If your join request was still waiting,** everything is removed.",
            {
              text: "**Otherwise,** the following is removed at once:",
              items: [
                "your sign-in",
                "two-factor and all devices",
                "phone, personal contact and bank details",
                "your photo and the documents you uploaded yourself",
                "your notifications"
              ]
            },
            {
              text: "**Your company keeps** the records it may need by law, under your name:",
              items: [
                "payslips and final settlement",
                "work time, leave and tasks",
                "finance records and company documents"
              ]
            }
          ]
        },
        {
          type: "p",
          text: "You will get a confirmation email. You can sign up again later with the same email. See our [Privacy Policy](/privacy) for the full list."
        },
        {
          type: "p",
          text: "**Company owners:** first transfer ownership to another active super admin. On the web dashboard, go to **Settings → Company → Transfer Ownership**."
        },
        {
          type: "h3",
          text: "We want to close our whole company account"
        },
        {
          type: "p",
          text: "The company owner should email hello@emiraaz.com from the owner's account email. We send you the exports available today (user list in Excel, payslip PDFs and finance reports), then delete the company's data within 30 days of your confirmation; it leaves our backups within a further 30 days. Keep your own copy of payroll and other records the law requires you to keep."
        }
      ]
    },
    {
      id: "legal",
      heading: "Legal",
      blocks: [
        {
          type: "ul",
          items: [
            "[Emiraaz App Privacy Policy](/privacy)",
            "[Emiraaz App Terms of Use](/terms)"
          ]
        },
        {
          type: "p",
          text: "EMIRAAZ TECHNOLOGIES LLC, Dubai, United Arab Emirates"
        }
      ]
    }
  ],
};
