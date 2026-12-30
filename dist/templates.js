export const DEFAULT_EMAIL_VARIABLES = [
    { key: "NAME", label: "Recipient Name", sample: "Dr. Aarav Sharma" },
    { key: "OTP", label: "OTP Code", sample: "482910" },
    { key: "BRAND_NAME", label: "Brand Name", sample: "ZobClinic" },
    {
        key: "LOGO_URL",
        label: "Logo URL",
        sample: "https://zobclinic.com/assets/logo.png",
    },
    { key: "CTA_URL", label: "Action URL", sample: "https://zobclinic.com" },
    { key: "YEAR", label: "Current Year", sample: String(new Date().getFullYear()) },
];
export const DEFAULT_NEW_TEMPLATE_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>{{BRAND_NAME}} Email</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f1f5f9;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
          <!-- Header with Brand Logo -->
          <tr>
            <td style="padding:24px 32px;background:linear-gradient(135deg,#0f172a,#1e293b);text-align:center;">
              <img src="{{LOGO_URL}}" alt="{{BRAND_NAME}}" width="44" height="44" style="display:inline-block;border-radius:10px;vertical-align:middle;" />
              <span style="display:inline-block;margin-left:10px;font-size:20px;font-weight:700;color:#ffffff;vertical-align:middle;">{{BRAND_NAME}}</span>
            </td>
          </tr>

          <!-- Main Content Section -->
          <tr>
            <td style="padding:32px;">
              <h1 style="margin:0 0 12px;font-size:22px;line-height:1.3;color:#0f172a;">Hello {{NAME}},</h1>
              <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#475569;">
                Write your main message here. This starter layout uses email-safe table markup and inline styles so it renders cleanly across Gmail, Outlook, and Apple Mail.
              </p>

              <!-- Highlight Card Section -->
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;margin:20px 0;">
                <tr>
                  <td style="padding:16px 20px;font-size:14px;line-height:1.6;color:#334155;">
                    <strong>Key Highlights:</strong><br />
                    • Clean, mobile-responsive layout<br />
                    • Verified {{BRAND_NAME}} notification
                  </td>
                </tr>
              </table>

              <!-- CTA Button -->
              <table role="presentation" cellpadding="0" cellspacing="0" style="margin:24px 0 8px;">
                <tr>
                  <td style="background-color:#0284c7;border-radius:10px;">
                    <a href="{{CTA_URL}}" style="display:inline-block;padding:12px 24px;font-size:14px;font-weight:600;color:#ffffff;text-decoration:none;">Take Action</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:20px 32px;background-color:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;font-size:12px;color:#64748b;">
              © {{YEAR}} {{BRAND_NAME}}. All rights reserved.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
export const BUILTIN_EMAIL_TEMPLATES = [
    {
        id: "otp_verification",
        name: "OTP Verification Code",
        category: "Security",
        subject: "Your {{BRAND_NAME}} Verification Code: {{OTP}}",
        isHtml: true,
        body: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>OTP Verification</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f1f5f9;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
          <!-- Header with Logo -->
          <tr>
            <td style="padding:24px 32px;background-color:#0f172a;text-align:center;">
              <img src="{{LOGO_URL}}" alt="{{BRAND_NAME}}" width="40" height="40" style="display:inline-block;border-radius:8px;vertical-align:middle;" />
              <span style="display:inline-block;margin-left:10px;font-size:19px;font-weight:700;color:#ffffff;vertical-align:middle;">{{BRAND_NAME}}</span>
            </td>
          </tr>

          <!-- Greeting & Intro -->
          <tr>
            <td style="padding:32px 32px 16px;">
              <span style="display:inline-block;padding:4px 10px;background-color:#e0f2fe;color:#0369a1;font-size:11px;font-weight:700;border-radius:999px;text-transform:uppercase;letter-spacing:0.6px;">Security Verification</span>
              <h1 style="margin:14px 0 8px;font-size:22px;color:#0f172a;">Confirm your identity</h1>
              <p style="margin:0;font-size:15px;line-height:1.6;color:#475569;">
                Hello {{NAME}}, use the one-time password (OTP) below to complete your verification on {{BRAND_NAME}}.
              </p>
            </td>
          </tr>

          <!-- OTP Box Section -->
          <tr>
            <td style="padding:8px 32px 24px;" align="center">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc;border:2px dashed #0284c7;border-radius:14px;">
                <tr>
                  <td align="center" style="padding:24px;">
                    <div style="font-size:12px;font-weight:600;color:#64748b;text-transform:uppercase;letter-spacing:1.2px;margin-bottom:8px;">One-Time Password</div>
                    <div style="font-size:36px;font-weight:800;letter-spacing:8px;color:#0284c7;font-family:'Courier New',monospace;">{{OTP}}</div>
                    <div style="margin-top:10px;font-size:12px;color:#64748b;">Valid for <strong>10 minutes</strong>. Do not share this code with anyone.</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Security Notice Section -->
          <tr>
            <td style="padding:0 32px 28px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#fffbeb;border:1px solid #fde68a;border-radius:10px;">
                <tr>
                  <td style="padding:14px 16px;font-size:13px;line-height:1.5;color:#92400e;">
                    <strong>Didn&apos;t request this?</strong> If you did not initiate this request, you can safely ignore this email or secure your account immediately.
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:20px 32px;background-color:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;font-size:12px;color:#64748b;">
              Sent securely by {{BRAND_NAME}} • © {{YEAR}}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
    },
    {
        id: "job_alert_multisection",
        name: "Job Alert — Multi-Section Vacancy",
        category: "Job Alert",
        subject: "New Vacancy Matching Your Medical Specialization",
        isHtml: true,
        body: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>New Medical Vacancy</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f1f5f9;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
          <!-- Header -->
          <tr>
            <td style="padding:24px 32px;background:linear-gradient(135deg,#0369a1,#0f172a);">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <img src="{{LOGO_URL}}" alt="{{BRAND_NAME}}" width="36" height="36" style="display:inline-block;border-radius:8px;vertical-align:middle;" />
                    <span style="display:inline-block;margin-left:10px;font-size:18px;font-weight:700;color:#ffffff;vertical-align:middle;">{{BRAND_NAME}}</span>
                  </td>
                  <td align="right">
                    <span style="display:inline-block;padding:4px 10px;background-color:rgba(255,255,255,0.16);color:#ffffff;font-size:11px;font-weight:600;border-radius:999px;">Job Match</span>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Section 1: Intro -->
          <tr>
            <td style="padding:28px 32px 16px;">
              <h1 style="margin:0 0 8px;font-size:21px;color:#0f172a;">New Opening Matching Your Profile</h1>
              <p style="margin:0;font-size:14px;line-height:1.6;color:#475569;">
                Hello {{NAME}}, a verified healthcare institution has posted a new opportunity tailored to your medical specialization.
              </p>
            </td>
          </tr>

          <!-- Section 2: Structured Job Details -->
          <tr>
            <td style="padding:8px 32px 20px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;">
                <tr>
                  <td style="padding:16px 20px;border-bottom:1px solid #e2e8f0;">
                    <div style="font-size:11px;font-weight:700;color:#64748b;text-transform:uppercase;">Position</div>
                    <div style="margin-top:2px;font-size:16px;font-weight:700;color:#0f172a;">Senior Resident / Consultant — Cardiology</div>
                  </td>
                </tr>
                <tr>
                  <td style="padding:14px 20px;">
                    <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                      <tr>
                        <td width="50%" style="padding-bottom:10px;font-size:13px;color:#334155;">
                          <strong style="color:#64748b;">Hospital:</strong><br />Apex Multi-Specialty Hospital
                        </td>
                        <td width="50%" style="padding-bottom:10px;font-size:13px;color:#334155;">
                          <strong style="color:#64748b;">Location:</strong><br />New Delhi, India
                        </td>
                      </tr>
                      <tr>
                        <td width="50%" style="font-size:13px;color:#334155;">
                          <strong style="color:#64748b;">Job Type:</strong><br />Full-Time • Immediate
                        </td>
                        <td width="50%" style="font-size:13px;color:#059669;font-weight:600;">
                          <strong style="color:#64748b;font-weight:600;">Compensation:</strong><br />₹1,80,000 – ₹2,40,000 / mo
                        </td>
                      </tr>
                    </table>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Section 3: Requirements & CTA -->
          <tr>
            <td style="padding:0 32px 28px;">
              <p style="margin:0 0 18px;font-size:14px;line-height:1.6;color:#475569;">
                <strong>Why apply early?</strong> Hospitals shortlist verified profiles within 48 hours of posting.
              </p>
              <a href="{{CTA_URL}}" style="display:inline-block;padding:12px 24px;background-color:#0284c7;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;border-radius:10px;">View Job &amp; Apply Now</a>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:18px 32px;background-color:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;font-size:12px;color:#64748b;">
              © {{YEAR}} {{BRAND_NAME}} Healthcare Network • <a href="{{CTA_URL}}" style="color:#0284c7;text-decoration:none;">Manage Preferences</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
    },
    {
        id: "welcome_onboarding",
        name: "Welcome Onboarding — Multi-Step",
        category: "Onboarding",
        subject: "Welcome to {{BRAND_NAME}} — Let's Get Started!",
        isHtml: true,
        body: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Welcome to {{BRAND_NAME}}</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f1f5f9;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
          <!-- Header -->
          <tr>
            <td style="padding:28px 32px;background:linear-gradient(135deg,#0284c7,#0f172a);text-align:center;">
              <img src="{{LOGO_URL}}" alt="{{BRAND_NAME}}" width="48" height="48" style="display:block;margin:0 auto 12px;border-radius:12px;" />
              <h1 style="margin:0;font-size:24px;color:#ffffff;">Welcome to {{BRAND_NAME}}!</h1>
              <p style="margin:6px 0 0;font-size:14px;color:#cbd5e1;">India&apos;s Trusted Healthcare Career &amp; Staffing Network</p>
            </td>
          </tr>

          <!-- Greeting -->
          <tr>
            <td style="padding:28px 32px 12px;">
              <p style="margin:0;font-size:15px;line-height:1.6;color:#334155;">
                Hello <strong>{{NAME}}</strong>,<br /><br />
                Your account is now active. Complete these 3 quick steps to unlock verified opportunities:
              </p>
            </td>
          </tr>

          <!-- 3-Step Cards -->
          <tr>
            <td style="padding:8px 32px 24px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="padding:12px 16px;background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;">
                    <strong style="color:#0284c7;">1. Complete Your Profile</strong>
                    <div style="margin-top:4px;font-size:13px;color:#475569;">Add your specialization, council registration, and preferred cities.</div>
                  </td>
                </tr>
                <tr><td height="10"></td></tr>
                <tr>
                  <td style="padding:12px 16px;background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;">
                    <strong style="color:#0284c7;">2. Explore Private, Locum &amp; Govt Jobs</strong>
                    <div style="margin-top:4px;font-size:13px;color:#475569;">Apply directly to verified hospitals with one-tap status tracking.</div>
                  </td>
                </tr>
                <tr><td height="10"></td></tr>
                <tr>
                  <td style="padding:12px 16px;background-color:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;">
                    <strong style="color:#0284c7;">3. Enable Instant Alerts</strong>
                    <div style="margin-top:4px;font-size:13px;color:#475569;">Get notified immediately when matching shifts or vacancies open.</div>
                  </td>
                </tr>
              </table>

              <div style="margin-top:24px;text-align:center;">
                <a href="{{CTA_URL}}" style="display:inline-block;padding:12px 28px;background-color:#0284c7;color:#ffffff;font-size:14px;font-weight:600;text-decoration:none;border-radius:10px;">Complete Your Profile</a>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:18px 32px;background-color:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;font-size:12px;color:#64748b;">
              Need help? Reply to this email • © {{YEAR}} {{BRAND_NAME}}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
    },
    {
        id: "payment_receipt",
        name: "Subscription & Payment Receipt",
        category: "Billing",
        subject: "Payment Confirmed — Your {{BRAND_NAME}} Plan Receipt",
        isHtml: true,
        body: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Payment Receipt</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f1f5f9;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
          <!-- Header -->
          <tr>
            <td style="padding:24px 32px;background-color:#0f172a;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td>
                    <img src="{{LOGO_URL}}" alt="{{BRAND_NAME}}" width="34" height="34" style="display:inline-block;border-radius:8px;vertical-align:middle;" />
                    <span style="display:inline-block;margin-left:10px;font-size:18px;font-weight:700;color:#ffffff;vertical-align:middle;">{{BRAND_NAME}}</span>
                  </td>
                  <td align="right" style="font-size:12px;font-weight:600;color:#34d399;">PAID</td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Receipt Summary -->
          <tr>
            <td style="padding:28px 32px;">
              <h1 style="margin:0 0 8px;font-size:20px;color:#0f172a;">Thank you, {{NAME}}!</h1>
              <p style="margin:0 0 20px;font-size:14px;color:#475569;">
                Your subscription payment has been processed successfully. Here is your transaction summary:
              </p>

              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;font-size:13px;">
                <tr style="background-color:#f8fafc;">
                  <td style="padding:12px 16px;color:#64748b;border-bottom:1px solid #e2e8f0;">Plan</td>
                  <td align="right" style="padding:12px 16px;font-weight:700;color:#0f172a;border-bottom:1px solid #e2e8f0;">Pro Membership (Annual)</td>
                </tr>
                <tr>
                  <td style="padding:12px 16px;color:#64748b;border-bottom:1px solid #e2e8f0;">Payment Method</td>
                  <td align="right" style="padding:12px 16px;color:#0f172a;border-bottom:1px solid #e2e8f0;">UPI / Razorpay</td>
                </tr>
                <tr style="background-color:#f8fafc;">
                  <td style="padding:12px 16px;font-weight:700;color:#0f172a;">Total Paid</td>
                  <td align="right" style="padding:12px 16px;font-weight:800;font-size:15px;color:#059669;">₹1,499.00</td>
                </tr>
              </table>

              <div style="margin-top:24px;">
                <a href="{{CTA_URL}}" style="display:inline-block;padding:11px 22px;background-color:#0f172a;color:#ffffff;font-size:13px;font-weight:600;text-decoration:none;border-radius:10px;">View Subscription Details</a>
              </div>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding:18px 32px;background-color:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;font-size:12px;color:#64748b;">
              © {{YEAR}} {{BRAND_NAME}} • Automated Billing Receipt
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
    },
    {
        id: "marketing_promo",
        name: "Marketing & Promotional Campaign",
        category: "Marketing",
        subject: "Special Offer from {{BRAND_NAME}} — Upgrade Today!",
        isHtml: true,
        body: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Marketing Offer</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f1f5f9;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
          <tr>
            <td style="padding:28px 32px;background:linear-gradient(135deg,#0d6efd,#0b5ed7);text-align:center;">
              <img src="{{LOGO_URL}}" alt="{{BRAND_NAME}}" width="42" height="42" style="display:inline-block;border-radius:10px;vertical-align:middle;" />
              <div style="margin-top:12px;font-size:11px;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#dbeafe;">Limited Time Offer</div>
              <h1 style="margin:6px 0 0;font-size:24px;font-weight:800;color:#ffffff;">Unlock Premium Benefits</h1>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <p style="margin:0 0 14px;font-size:15px;line-height:1.6;color:#334155;">Hello {{NAME}},</p>
              <p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#475569;">
                Upgrade your {{BRAND_NAME}} experience with priority visibility, instant alerts, and exclusive member benefits.
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#eff6ff;border:1px solid #bfdbfe;border-radius:12px;margin-bottom:22px;">
                <tr>
                  <td style="padding:18px 20px;font-size:14px;line-height:1.7;color:#1e3a8a;">
                    <strong>What&apos;s Included:</strong><br />
                    ✓ Priority profile &amp; verified badge<br />
                    ✓ Instant notifications &amp; direct access<br />
                    ✓ Dedicated priority support
                  </td>
                </tr>
              </table>
              <table role="presentation" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background-color:#0d6efd;border-radius:10px;">
                    <a href="{{CTA_URL}}" style="display:inline-block;padding:12px 26px;font-size:14px;font-weight:700;color:#ffffff;text-decoration:none;">Explore Plans Now</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 32px;background-color:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;font-size:12px;color:#64748b;">
              © {{YEAR}} {{BRAND_NAME}}. All rights reserved.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
    },
    {
        id: "notice_announcement",
        name: "Important Notice & Announcement",
        category: "Notice",
        subject: "Important Notice from {{BRAND_NAME}}",
        isHtml: true,
        body: `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Platform Notice</title>
</head>
<body style="margin:0;padding:0;background-color:#f1f5f9;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#0f172a;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f1f5f9;padding:32px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background-color:#ffffff;border-radius:16px;overflow:hidden;border:1px solid #e2e8f0;">
          <tr>
            <td style="padding:22px 32px;background-color:#0f172a;">
              <img src="{{LOGO_URL}}" alt="{{BRAND_NAME}}" width="34" height="34" style="display:inline-block;border-radius:8px;vertical-align:middle;" />
              <span style="display:inline-block;margin-left:10px;font-size:18px;font-weight:700;color:#ffffff;vertical-align:middle;">{{BRAND_NAME}}</span>
            </td>
          </tr>
          <tr>
            <td style="padding:30px 32px;">
              <span style="display:inline-block;padding:4px 10px;background-color:#fef3c7;color:#92400e;font-size:11px;font-weight:700;border-radius:999px;text-transform:uppercase;letter-spacing:0.6px;">Official Notice</span>
              <h1 style="margin:14px 0 10px;font-size:21px;color:#0f172a;">Important Account &amp; Platform Update</h1>
              <p style="margin:0 0 16px;font-size:15px;line-height:1.6;color:#475569;">
                Hello {{NAME}}, we are writing to inform you about an important update on {{BRAND_NAME}}.
              </p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#f8fafc;border-left:4px solid #0d6efd;border-radius:8px;margin-bottom:22px;">
                <tr>
                  <td style="padding:14px 18px;font-size:14px;line-height:1.6;color:#334155;">
                    Please review the latest updates in your dashboard to ensure uninterrupted access to all features.
                  </td>
                </tr>
              </table>
              <a href="{{CTA_URL}}" style="display:inline-block;padding:11px 22px;background-color:#0f172a;color:#ffffff;font-size:13px;font-weight:600;text-decoration:none;border-radius:10px;">View Details</a>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 32px;background-color:#f8fafc;border-top:1px solid #e2e8f0;text-align:center;font-size:12px;color:#64748b;">
              © {{YEAR}} {{BRAND_NAME}} • Official Communication
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`,
    },
];
export function renderTemplateWithVariables(template, values) {
    return String(template || "").replace(/\{\{([A-Za-z0-9_.]+)\}\}|\{([A-Za-z0-9_.]+)\}/g, (full, k1, k2) => {
        const key = k1 || k2;
        return values[key] !== undefined ? values[key] : full;
    });
}
//# sourceMappingURL=templates.js.map