const RED = "#ec1d25";
const BLACK = "#231f20";
const GRAY = "#767676";
const BORDER = "#e7e7e7";

const SECTIONS = [
  {
    title: "Applicant Information",
    fields: [
      ["last-name", "Last Name"],
      ["first-name", "First Name"],
      ["middle-name", "Middle Name"],
      ["preferred-name", "Preferred Name"],
      ["street-address", "Street Address"],
      ["city", "City"],
      ["state", "State"],
      ["zip", "Zip"],
      ["phone", "Phone Number"],
      ["dob", "Date of Birth"],
      ["email", "E-mail Address"],
      ["school", "School"],
      ["age", "Age"],
      ["grade", "Grade (2026-2027)"],
    ],
  },
  {
    title: "Parent / Guardian Information",
    fields: [
      ["guardian1-name", "Parent/Guardian #1 Name"],
      ["guardian1-email", "Parent/Guardian #1 E-mail"],
      ["guardian1-phone", "Parent/Guardian #1 Cell Phone"],
      ["guardian2-name", "Parent/Guardian #2 Name"],
      ["guardian2-email", "Parent/Guardian #2 E-mail"],
      ["guardian2-phone", "Parent/Guardian #2 Cell Phone"],
    ],
  },
  {
    title: "References",
    fields: [
      ["ref1-name", "Reference 1 — Full Name"],
      ["ref1-occupation", "Reference 1 — Occupation"],
      ["ref1-email", "Reference 1 — Email"],
      ["ref1-phone", "Reference 1 — Phone"],
      ["ref2-name", "Reference 2 — Full Name"],
      ["ref2-occupation", "Reference 2 — Occupation"],
      ["ref2-email", "Reference 2 — Email"],
      ["ref2-phone", "Reference 2 — Phone"],
      ["ref3-name", "Reference 3 — Full Name"],
      ["ref3-occupation", "Reference 3 — Occupation"],
      ["ref3-email", "Reference 3 — Email"],
      ["ref3-phone", "Reference 3 — Phone"],
    ],
  },
  {
    title: "Activities & Involvement",
    fields: [
      ["school-activities", "School Activities, Clubs & Sports (2026-2027)"],
      ["non-school-activity-1", "Non-School Activity 1"],
      ["non-school-activity-2", "Non-School Activity 2"],
      ["non-school-activity-3", "Non-School Activity 3"],
    ],
  },
  {
    title: "Tell Us About Yourself",
    fields: [
      ["characteristic-1", "Characteristic 1"],
      ["characteristic-help-1", "How Characteristic 1 Could Help"],
      ["characteristic-2", "Characteristic 2"],
      ["characteristic-help-2", "How Characteristic 2 Could Help"],
      ["characteristic-3", "Characteristic 3"],
      ["characteristic-help-3", "How Characteristic 3 Could Help"],
      ["characteristic-4", "Characteristic 4"],
      ["characteristic-help-4", "How Characteristic 4 Could Help"],
      ["tell-us-2", "Why Harrisburg Needs Revitalizing"],
      ["tell-us-3", "A Time You Showed Leadership"],
      ["tell-us-4", "What You Hope to Gain"],
    ],
  },
  {
    title: "Attendance Commitment & Signatures",
    fields: [
      ["agree-policy", "Agrees to Attendance Commitment & Policy"],
      ["applicant-signature", "Applicant Signature"],
      ["applicant-signature-date", "Applicant Signature Date"],
      ["guardian-signature", "Parent/Guardian Signature"],
      ["guardian-signature-date", "Parent/Guardian Signature Date"],
    ],
  },
];

const escapeHtml = (value) =>
  String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

const buildYouthBoardApplicationHtml = (data) => {
  const sectionsHtml = SECTIONS.map(({ title, fields }) => {
    const rows = fields.filter(([key]) => data[key]);
    if (!rows.length) return "";

    const rowsHtml = rows
      .map(
        ([key, label]) => `
        <tr>
          <td style="padding:8px 16px 8px 0;font-family:Arial,Helvetica,sans-serif;font-size:13px;color:${GRAY};width:260px;vertical-align:top;white-space:nowrap;">
            ${escapeHtml(label)}
          </td>
          <td style="padding:8px 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;color:${BLACK};vertical-align:top;">
            ${escapeHtml(data[key]).replace(/\n/g, "<br/>")}
          </td>
        </tr>`
      )
      .join("");

    return `
      <tr>
        <td style="padding:24px 32px 0 32px;">
          <h2 style="margin:0 0 12px 0;font-family:Arial,Helvetica,sans-serif;font-size:15px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;color:${BLACK};border-bottom:2px solid ${RED};padding-bottom:8px;">
            ${escapeHtml(title)}
          </h2>
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;">
            ${rowsHtml}
          </table>
        </td>
      </tr>`;
  }).join("");

  const applicantName = [data["first-name"], data["last-name"]]
    .filter(Boolean)
    .join(" ");

  return `
  <!doctype html>
  <html>
    <body style="margin:0;padding:0;background:#f4f4f4;">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f4;padding:24px 0;">
        <tr>
          <td align="center">
            <table role="presentation" width="640" cellpadding="0" cellspacing="0" style="background:#ffffff;border:1px solid ${BORDER};max-width:640px;width:100%;">
              <tr>
                <td style="background:${RED};padding:20px 32px;">
                  <span style="font-family:Arial,Helvetica,sans-serif;font-size:12px;font-weight:700;letter-spacing:1px;text-transform:uppercase;color:#ffffff;">
                    Turn Back the Block
                  </span>
                  <h1 style="margin:6px 0 0 0;font-family:Arial,Helvetica,sans-serif;font-size:20px;color:#ffffff;">
                    New Youth Leadership Board Application
                  </h1>
                  ${
                    applicantName
                      ? `<p style="margin:4px 0 0 0;font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#ffffff;">${escapeHtml(
                          applicantName
                        )}</p>`
                      : ""
                  }
                </td>
              </tr>
              ${sectionsHtml}
              <tr>
                <td style="padding:24px 32px 32px 32px;">
                  <p style="margin:0;font-family:Arial,Helvetica,sans-serif;font-size:12px;color:${GRAY};">
                    Submitted via the Youth Leadership Board Application form at turnbacktheblock.com/youth-board-signup.
                  </p>
                </td>
              </tr>
            </table>
          </td>
        </tr>
      </table>
    </body>
  </html>`;
};

const buildYouthBoardApplicationText = (data) =>
  SECTIONS.map(({ title, fields }) => {
    const rows = fields.filter(([key]) => data[key]);
    if (!rows.length) return "";
    const lines = rows.map(([key, label]) => `${label}: ${data[key]}`);
    return `${title}\n${"-".repeat(title.length)}\n${lines.join("\n")}`;
  })
    .filter(Boolean)
    .join("\n\n");

module.exports = {
  buildYouthBoardApplicationHtml,
  buildYouthBoardApplicationText,
};
