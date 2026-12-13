import type { LegalDocument } from "./types";

// Generated from the owner-approved Markdown draft — keep the wording when editing.
// Inline marks: **bold**, `code`, [text](/path); email addresses become mailto links.
export const privacyPolicy: LegalDocument = {
  path: "/privacy",
  title: "Emiraaz App Privacy Policy",
  description: "How EMIRAAZ TECHNOLOGIES LLC collects, uses, shares and protects personal data in the Emiraaz work app (iOS and Android) and web dashboard, and the rights you have.",
  intro: "What personal data the Emiraaz app and web dashboard collect, why, who can see it, and the choices you have.",
  effectiveDate: "13 December 2026",
  lead: [
    {
      type: "p",
      text: "Emiraaz is a work app for companies. It covers people, work time, leave, documents, finance, payroll and tasks. You can use it on iPhone and Android (app ID `com.emiraaz.app`) and on the web dashboard."
    },
    {
      type: "p",
      text: "Emiraaz is operated by **EMIRAAZ TECHNOLOGIES LLC** (\"Emiraaz\", \"we\", \"us\"). Our registered address is Workspace Downtown Business Center, Al Wasl Building, Next to Dubai Mall / Burj Khalifa Metro Station, Exit 2, Al Wasl, Sheikh Zayed Road, Dubai, United Arab Emirates."
    },
    {
      type: "p",
      text: "This policy covers what we collect, why we collect it, who can see it, how long we keep it, and the choices you have. We have tried to write it in plain words. If something is unclear, email hello@emiraaz.com."
    }
  ],
  sections: [
    {
      id: "who-is-responsible-for-your-data",
      heading: "1. Who is responsible for your data",
      blocks: [
        {
          type: "p",
          text: "Emiraaz is used by companies. Each company that registers on Emiraaz has its own separate space. That changes who is responsible for which data."
        },
        {
          type: "table",
          head: [
            "Data",
            "Who decides how it is used (the \"controller\")",
            "Our role"
          ],
          rows: [
            [
              "Your own sign-up details: name, email, password and email check, and the company name you register",
              "**Emiraaz**",
              "Controller"
            ],
            [
              "Everything a company keeps about its people and its business: staff profiles, ID documents, work time, leave, payroll, finance, company documents and tasks",
              "**The company you work for or registered**",
              "We **process** it on the company's behalf and follow its instructions"
            ],
            [
              "Security and service records: sign-in sessions, devices and audit logs",
              "Mostly the **company**. We also use them to keep the service secure.",
              "Processor, and controller for security purposes"
            ]
          ]
        },
        {
          type: "p",
          text: "**What this means for staff.** Your employer chose to use Emiraaz and decides what goes into it. For example, it decides which modules are on, who can see your payslip, and how long your records are kept. Questions or requests about your employment records should usually go to your company's admin or HR first. If you contact us, we will pass your request to your company or help them answer it."
        }
      ]
    },
    {
      id: "what-we-collect",
      heading: "2. What we collect",
      blocks: [
        {
          type: "h3",
          text: "2.1 When you sign up"
        },
        {
          type: "ul",
          items: [
            "Name, email address and password. We store the password only as a secure one-way hash and never in readable form.",
            "A 6-digit code that we email you to confirm your address. We store the code only as a hash, and it expires.",
            "If you **create a company**: the company name. You become its owner and first super admin.",
            "If you **join a company**: the join code you typed and an optional short message to the admin. Your account waits until an admin approves or rejects you."
          ]
        },
        {
          type: "h3",
          text: "2.2 Your account"
        },
        {
          type: "ul",
          items: [
            "Name, email, phone (optional) and profile photo (optional).",
            "Your role and permissions in the company, and your manager.",
            "Your notification choices (in-app, email, push) and your work-time reminder settings.",
            "Extra profile fields your company adds."
          ]
        },
        {
          type: "h3",
          text: "2.3 Employee profile (added by you or your company's HR)"
        },
        {
          type: "ul",
          items: [
            "Employee code, department, job title, employment type, joining date and probation end date.",
            "Date of birth, gender and nationality.",
            "Personal email and phone, and an emergency contact (name, phone, relationship).",
            "Your own working hours and weekend days, if they differ from the company's.",
            "**Salary and bank details for payroll:** salary structure (basic pay and allowances), IBAN, bank routing code, and MOHRE labour personal number (used for the UAE WPS salary file)."
          ]
        },
        {
          type: "h3",
          text: "2.4 Identity and permit documents"
        },
        {
          type: "ul",
          items: [
            "Passport, visa, Emirates ID, labour card, health insurance, driving licence and similar documents. For each one: the number, issue and expiry dates, a note, and optionally a scanned copy (image or PDF).",
            "Expiry dates are used to remind the right people before a document expires."
          ]
        },
        {
          type: "h3",
          text: "2.5 Work time"
        },
        {
          type: "ul",
          items: [
            "The time you start work, take and end breaks, and end work each day, plus whether the entry came from the web, the app, or a manual correction by HR.",
            "Calculated totals: worked minutes, break minutes, and late or short days.",
            "Schedule changes made by HR, such as an extra work day or a day off.",
            "**We do not collect your location.** The app does not use GPS or track where you are when you start or end work."
          ]
        },
        {
          type: "h3",
          text: "2.6 Leave"
        },
        {
          type: "ul",
          items: [
            "Leave requests (type, dates, reason, attachments), approvals and rejections with notes, and balances."
          ]
        },
        {
          type: "h3",
          text: "2.7 Documents (company files)"
        },
        {
          type: "ul",
          items: [
            "Files your company stores in Emiraaz, with version history.",
            "An access log of who viewed, downloaded or changed a document, with time, IP address and device type.",
            "If your company turns it on, documents you open are **watermarked** with your name, email, company and the time, so screenshots can be traced."
          ]
        },
        {
          type: "h3",
          text: "2.8 Finance and payroll"
        },
        {
          type: "ul",
          items: [
            "Your company's accounts, transactions, invoices, quotes, bills, budgets and VAT filings.",
            "Customer and supplier contacts the company enters: name, email, phone, TRN, address and notes. For these people, the company is the controller.",
            "Payroll runs and payslips: pay, allowances, additions, deductions, paid days and unpaid leave. Each payslip keeps a snapshot of your details at the time it was made."
          ]
        },
        {
          type: "h3",
          text: "2.9 Tasks and boards"
        },
        {
          type: "ul",
          items: [
            "Projects, tasks, comments and who they are assigned to."
          ]
        },
        {
          type: "h3",
          text: "2.10 Security and technical data"
        },
        {
          type: "ul",
          items: [
            "**Sign-in sessions:** IP address, device and browser type (user agent), and when each session was created and last used. You can see your signed-in devices and sign them out.",
            "**Push notification token**, if push notifications are used on your device, with the platform and device type.",
            "**Audit log:** a record of important actions, such as who changed what and when, with IP address and device type.",
            "**Two-factor authentication:** your authenticator secret (stored encrypted) and recovery codes (stored only as hashes).",
            "Failed sign-in counts and temporary lockouts."
          ]
        },
        {
          type: "h3",
          text: "2.11 What we do not collect"
        },
        {
          type: "ul",
          items: [
            "No location tracking.",
            "No contacts, camera roll scanning or microphone access by the app.",
            "No advertising IDs. We do not show ads and **we do not sell your data**.",
            "No third-party analytics or crash-reporting tools are built into the app or the dashboard."
          ]
        }
      ]
    },
    {
      id: "permissions-the-mobile-app-asks-for",
      heading: "3. Permissions the mobile app asks for",
      blocks: [
        {
          type: "table",
          head: [
            "Permission",
            "Why",
            "Required?"
          ],
          rows: [
            [
              "Internet",
              "To talk to the Emiraaz servers",
              "Yes"
            ],
            [
              "Face ID / Touch ID / fingerprint",
              "To lock the app and protect payslips and documents. The check happens on your phone, and **we never receive your face or fingerprint data**.",
              "No. It is off until you turn it on."
            ]
          ]
        },
        {
          type: "p",
          text: "The app does not ask for location, camera, photos, contacts or microphone."
        }
      ]
    },
    {
      id: "why-we-use-your-data",
      heading: "4. Why we use your data",
      blocks: [
        {
          type: "p",
          text: "We use data only to provide the Emiraaz service:"
        },
        {
          type: "ul",
          items: [
            "**To run your account and your company's workspace:** sign-in, permissions, work time, leave, documents, finance, payroll and tasks.",
            "**To send messages you need:** sign-up codes, invitations, password resets, approvals and reminders (for example \"your visa expires in 30 days\" or \"you forgot to press End work\"), and the account-deleted confirmation.",
            "**To keep the service secure:** detecting stolen sessions, locking an account after repeated wrong passwords, two-factor checks, audit logs and document access logs.",
            "**To meet legal duties,** for example where a company must keep payroll and employment records.",
            "**To support you** when you contact us."
          ]
        },
        {
          type: "p",
          text: "**Legal basis (UAE PDPL and GDPR-style).**"
        },
        {
          type: "ul",
          items: [
            "For Emiraaz's own data, we rely on **performing our contract** with you (providing the service), on **legal obligations**, and on **legitimate interests** (security and fraud prevention).",
            "For staff data, the **company** is responsible for having a lawful basis, for example the employment contract or a legal duty under UAE labour law."
          ]
        }
      ]
    },
    {
      id: "who-we-share-data-with",
      heading: "5. Who we share data with",
      blocks: [
        {
          type: "p",
          text: "We do not sell or rent personal data. We share it only as follows."
        },
        {
          type: "ul",
          items: [
            "**Within your company:** people in your company see what their role allows. For example, HR may see employee profiles, your manager may see your leave, and payroll staff may see salaries. Your company's admins decide these permissions.",
            {
              text: "**Service providers we use to run Emiraaz:**",
              items: [
                "**Amazon Web Services (S3)** stores uploaded files (photos, ID scans, documents and attachments) in a private storage bucket. See section 6 for where it is stored.",
                "**An email delivery service** sends account emails, such as sign-up codes, password reset links and invitations. It receives your email address and the message.",
                "**Google Firebase Cloud Messaging**, and through it **Apple Push Notification service**, delivers push notifications to phones and browsers. It receives the device token and the notification title and text.",
                "**Server and database hosting:** **Amazon Web Services (AWS)** runs our servers and database. See section 6 for where they are."
              ]
            },
            "**Authorities,** when the law requires it or to protect people's safety or rights.",
            "**If our business changes hands,** in a merger or sale, data would move to the new owner under this policy, and we would tell you."
          ]
        }
      ]
    },
    {
      id: "where-your-data-is-stored-and-international-transfers",
      heading: "6. Where your data is stored and international transfers",
      blocks: [
        {
          type: "p",
          text: "Your data is stored on Amazon Web Services (AWS) servers. Today these are in Mumbai, India. We may move them to another AWS region, for example the UAE, and we will update this page if we do. Wherever it is stored, your data is protected with encryption and strict access controls."
        },
        {
          type: "p",
          text: "Some service providers, such as Google Firebase for push messages and our email delivery service, may process data outside the UAE. When data leaves the UAE, we only use providers, such as AWS and Google, whose data processing terms require them to protect your data, as allowed by the UAE PDPL."
        }
      ]
    },
    {
      id: "how-we-protect-your-data",
      heading: "7. How we protect your data",
      blocks: [
        {
          type: "ul",
          items: [
            "**Encrypted connections.** The app and dashboard talk to our servers over HTTPS. The iOS app blocks unencrypted connections.",
            "**Passwords** are stored as one-way hashes. Accounts lock for a while after repeated wrong attempts.",
            "**Two-factor authentication** with an authenticator app, plus 8 single-use recovery codes. It is required for super admins by default, and companies can require it for other roles. Your two-factor secret is stored encrypted (AES-256-GCM).",
            "**Sessions.** Short-lived access tokens are used. Refresh tokens are stored only as hashes, are replaced every time they are used, and are cancelled if one is reused (a sign of theft). There is a limit on signed-in devices, and you can sign out any device yourself.",
            "**Files** are kept in private storage. They open only through short-lived links (a few minutes) after a permission check. Company documents can require two-factor and can be watermarked.",
            "**Company separation.** Each company's data is kept apart, and one company cannot see another's.",
            {
              text: "**On your phone:**",
              items: [
                "Your sign-in token is kept in the iOS Keychain or Android Keystore, on this device only.",
                "The offline copy of your data and any actions waiting for a connection are stored **encrypted** on the phone.",
                "Signing out clears the offline copy.",
                "Optional Face ID or fingerprint lock."
              ]
            }
          ]
        },
        {
          type: "p",
          text: "No system is perfectly secure. If we learn of a breach that affects your personal data, we will tell the affected company and, where the law requires, you and the authorities."
        }
      ]
    },
    {
      id: "how-long-we-keep-data",
      heading: "8. How long we keep data",
      blocks: [
        {
          type: "table",
          head: [
            "Data",
            "How long"
          ],
          rows: [
            [
              "Unfinished sign-ups (email not confirmed)",
              "Deleted after **7 days**"
            ],
            [
              "Confirmed sign-ups that never finished creating or joining a company",
              "Deleted after **30 days**"
            ],
            [
              "Read notifications",
              "Deleted after **180 days**"
            ],
            [
              "Your account and company data",
              "While your company uses Emiraaz, unless deleted earlier."
            ],
            [
              "Payroll, payslips and finance records",
              "**5 years**, as UAE tax and VAT rules require, even after a staff member leaves."
            ],
            [
              "Work time and leave records",
              "For as long as your company's account exists, even after a staff member leaves."
            ],
            [
              "Audit logs, document access logs and sign-in session records",
              "**2 years**"
            ],
            [
              "Backups",
              "**30 days**"
            ]
          ]
        }
      ]
    },
    {
      id: "deleting-your-account",
      heading: "9. Deleting your account",
      blocks: [
        {
          type: "p",
          text: "You can delete your account yourself in the app (**Settings → Delete My Account**) or on the web dashboard. To confirm, you enter your password (and your two-factor code if it is on), then type DELETE."
        },
        {
          type: "p",
          text: "**If your join request was still waiting for approval,** your account and request are deleted completely. Nothing is kept."
        },
        {
          type: "p",
          text: "**Otherwise, the following is removed at once:**"
        },
        {
          type: "ul",
          items: [
            "Your sign-in, password, two-factor setup and recovery codes.",
            "All signed-in devices, sessions and push tokens.",
            "Your phone number, photo, notification and reminder settings, and extra profile fields.",
            "Your personal details on your employee profile: date of birth, personal email and phone, emergency contact, IBAN, bank routing code, and extra profile fields.",
            "ID document scans **you uploaded yourself** to your own profile.",
            "Your notifications.",
            "Your email address is replaced, so you can sign up again with it later."
          ]
        },
        {
          type: "p",
          text: "**The following is kept by your company,** because employers usually must keep employment and financial records:"
        },
        {
          type: "ul",
          items: [
            "Your name, shown as a former employee on records.",
            "Payslips, salary history and final settlement.",
            "Work time, leave and tasks.",
            "Finance records and company documents.",
            "Employment details: employee code, department, job title, employment type, joining and probation dates, gender, nationality, MOHRE labour personal number, and working hours.",
            "ID documents and scans that **your company's HR added** to your profile.",
            "Attachments on your leave requests.",
            "Audit and document access logs."
          ]
        },
        {
          type: "p",
          text: "You will get a confirmation email. To ask your company to delete records it kept, contact your company. It is the controller of those records."
        },
        {
          type: "p",
          text: "**Company owners.** The owner of a company must first transfer ownership to another active super admin before deleting their account (web dashboard: Settings → Company → Transfer Ownership). A company must always have at least one active super admin."
        }
      ]
    },
    {
      id: "when-a-company-stops-using-emiraaz",
      heading: "10. When a company stops using Emiraaz",
      blocks: [
        {
          type: "p",
          text: "If a company wants to close its workspace and have its data deleted or returned, its owner should contact us at hello@emiraaz.com."
        },
        {
          type: "ul",
          items: [
            "The owner must email us from the owner's account email, so we know the request is genuine.",
            "Before deletion, we give the owner the exports available today: the user list (Excel), payslip PDFs and finance reports.",
            "After the owner confirms, we delete all of the company's data within **30 days**, and it leaves our backups within a further **30 days**.",
            "Payroll and other records that the law requires an employer to keep (for example for 5 years) are the company's responsibility. Please download and keep your own copy before closing.",
            "Until then, the company's data stays under the control of its admins."
          ]
        },
        {
          type: "p",
          text: "If we suspend a company for breaking our Terms, its data is kept for **90 days** and then deleted, unless the law requires otherwise."
        }
      ]
    },
    {
      id: "your-rights",
      heading: "11. Your rights",
      blocks: [
        {
          type: "p",
          text: "Under the UAE Personal Data Protection Law (Federal Decree-Law No. 45 of 2021), and similar laws such as the GDPR where they apply, you can ask to:"
        },
        {
          type: "ul",
          items: [
            "**Access** the personal data held about you, and get a copy.",
            "**Correct** data that is wrong. You can edit your name and phone in the app. Ask HR for employment details.",
            "**Delete** your data. Use in-app account deletion (section 9), or ask your company about records it keeps.",
            "**Object to** or **restrict** some uses of your data.",
            "**Move** your data to another service, where the law gives this right.",
            "**Withdraw consent** where we relied on it, for example by turning off push or email notifications.",
            "**Complain** to the data protection authority in your country. In the UAE, this is the UAE Data Office."
          ]
        },
        {
          type: "p",
          text: "**How to ask:**"
        },
        {
          type: "ul",
          items: [
            "For your employment records, ask your company's admin or HR first. They control those records.",
            "For your Emiraaz account, email hello@emiraaz.com."
          ]
        },
        {
          type: "p",
          text: "We may need to confirm who you are before we act. We aim to reply within 30 days."
        }
      ]
    },
    {
      id: "children",
      heading: "12. Children",
      blocks: [
        {
          type: "p",
          text: "Emiraaz is a workplace tool for adults. It is **not meant for anyone under 18**, and we do not knowingly collect data from children. If you believe a child has created an account, contact us and we will delete it."
        }
      ]
    },
    {
      id: "changes-to-this-policy",
      heading: "13. Changes to this policy",
      blocks: [
        {
          type: "p",
          text: "We may update this policy when the app changes or the law changes. We will change the effective date at the top. If a change is important, we will tell you in the app or by email before it takes effect."
        }
      ]
    },
    {
      id: "contact",
      heading: "14. Contact",
      blocks: [
        {
          type: "lines",
          lines: [
            "**EMIRAAZ TECHNOLOGIES LLC**",
            "Workspace Downtown Business Center, Al Wasl Building, Next to Dubai Mall / Burj Khalifa Metro Station, Exit 2, Al Wasl, Sheikh Zayed Road, Dubai, United Arab Emirates",
            "Privacy questions: hello@emiraaz.com",
            "General support: support@emiraaz.com"
          ]
        }
      ]
    }
  ],
};
