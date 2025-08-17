export type Task = {
  id: number;
  title: string;
  description: string;
  createdAt: string;
  priority: "Extreme" | "High" | "Medium" | "Low";
  status: "Completed" | "In Progress" | "Not Started";
  deadline: string;
  deadlineForSubmission: string;
  additionalNotes: string[];
  image: string; // Added image property
};

export const tasks: Task[] = [
  {
    id: 1,
    title: "Submit Documents",
    description: `
Submitting documents is a critical task that ensures all necessary paperwork is completed and delivered to the appropriate authorities or platforms on time. The process begins with reviewing the list of required documents carefully, making sure none are missing. These documents might include identification forms, financial statements, legal contracts, or project reports, depending on the context. Each document should be inspected for completeness and accuracy before submission.

Once verified, all documents should be organized logically. If physical documents are involved, they must be scanned using a high-resolution scanner to ensure clarity and legibility. After scanning, rename each file using a consistent and descriptive naming convention (e.g., "ID_Card_JohnDoe.pdf") so that each file can be identified easily during review. Ensure all files are saved in accepted formats such as PDF, JPEG, or DOCX.

Next, upload the digital files securely to the designated platform or portal. Confirm that the platform supports secure transmission protocols (HTTPS) and provides a confirmation receipt or email after submission. Double-check the uploaded files by previewing them and verifying that no file is corrupted or incorrectly submitted. If needed, annotate or attach a cover note summarizing the contents of the submission.

After submission, retain a local backup of all documents in a secure folder, preferably encrypted or stored in a password-protected drive. Monitor the platform or contact the recipient to confirm receipt and ensure the documents are being processed accordingly. If any documents are rejected or additional information is required, act promptly to resolve the issues.

This task is vital, especially when tied to deadlines for legal, academic, or professional purposes. Missing a deadline or submitting incomplete information could result in processing delays, rejections, or other negative consequences. Hence, a responsible and proactive approach is essential when handling this task.
`,
    createdAt: "2023-06-20",
    priority: "Extreme",
    status: "Not Started",
    deadline: "2023-06-20T23:59:00",
    deadlineForSubmission: "End of Day",
    additionalNotes: [
      "Ensure that the documents are authentic and up-to-date before submission.",
      "Maintain confidentiality and ensure sensitive information is protected during transfer.",
      "Double-check accepted file types and sizes before uploading.",
      "If there are specific formatting or naming requirements, adhere to them strictly.",
      "Follow up with the recipient after submission if no confirmation is received."
    ],
    image: "https://snacknation.com/wp-content/uploads/2020/12/Best-Task-Management-Software-Platforms.png"
  },
  {
    id: 2,
    title: "Prepare Q3 Financial Report",
    description: `
The quarterly financial report is an essential task that provides stakeholders with a clear view of the company’s performance, trends, and financial health. Preparing this report requires a deep understanding of accounting practices, access to updated data, and collaboration with multiple departments. The report typically includes income statements, balance sheets, cash flow statements, and key financial metrics compared to previous quarters.

Begin by gathering data from all relevant sources: accounting software, sales platforms, HR systems (for payroll), and operations. Verify each data point to ensure accuracy—any misreported number could lead to serious consequences when the report is reviewed by executives, board members, or investors.

Use spreadsheet tools or financial reporting software to consolidate and format the data clearly. Visuals like charts and graphs can help highlight trends. Annotate any irregularities or major changes, such as spikes in operational costs or unexpected revenue drops, and provide possible reasons.

Once the data is compiled, draft the report with clear sections, headings, and summaries. If your organization uses a report template, follow it strictly. Otherwise, ensure your report includes an executive summary and actionable insights. Collaborate with the finance team to review and finalize it.

After review, export the report to PDF and submit it via the internal document management system. Keep a version-controlled backup and share access with authorized personnel only.

This report plays a key role in strategic planning and budgeting, so accuracy and timeliness are essential.
`,
    createdAt: "2023-07-01",
    priority: "High",
    status: "In Progress",
    deadline: "2023-07-22T18:00:00",
    deadlineForSubmission: "Before COB",
    additionalNotes: [
      "Coordinate with HR and Sales for accurate data inputs.",
      "Use standard naming conventions for the file (e.g., Q3_2025_Report.pdf).",
      "Highlight significant variances compared to Q2.",
      "Ensure charts and graphs are labeled clearly."
    ],
    image: "https://snacknation.com/wp-content/uploads/2020/12/Best-Task-Management-Software-Platforms.png"
  },
  {
    id: 3,
    title: "Research and Draft Product Proposal",
    description: `
A product proposal outlines the vision, scope, and value of a new product idea. It's a foundational document that informs leadership and stakeholders of the potential benefits, implementation requirements, and projected outcomes. To begin, conduct market research—study competitors, identify gaps in current offerings, and gather feedback from current users.

Next, outline your product's unique value proposition. What problem does it solve? Who is the target audience? What features will set it apart from the competition? Consider adding sketches or wireframes if visual design is part of the proposal.

Use a structured format: Introduction, Problem Statement, Proposed Solution, Features, Benefits, Timeline, Cost Estimation, and Risk Analysis. Be clear, concise, and persuasive. Support claims with data from your research.

After writing the draft, get peer feedback and revise for clarity. Make sure your proposal is aligned with company goals and realistic in terms of budget and resources. Submit to the product lead or proposal review committee for formal evaluation.
`,
    createdAt: "2023-07-15",
    priority: "Medium",
    status: "Completed",
    deadline: "2023-07-30T17:00:00",
    deadlineForSubmission: "Before End of Week",
    additionalNotes: [
      "Include at least 2 competitor comparisons.",
      "Use data-driven justification for any market claims.",
      "Keep the proposal under 10 pages unless requested otherwise."
    ],
    image: "https://snacknation.com/wp-content/uploads/2020/12/Best-Task-Management-Software-Platforms.png"
  },
  {
    id: 4,
    title: "Backup and Archive Project Files",
    description: `
As projects are completed, it is crucial to securely back up and archive all related files. This includes design documents, code repositories, presentations, contracts, and feedback notes. Proper archiving ensures that future audits, reviews, or reuse of materials can be done quickly without loss of data.

Begin by organizing the files into clearly labeled folders. Follow a consistent naming convention that includes project name, version, and date. Ensure that all files are final versions, and remove any duplicates or temporary files.

Choose a backup method—external hard drive, cloud storage, or both. For sensitive projects, use encrypted storage options and restrict access using permission controls. Upload files and verify their integrity after transfer.

Document the backup process in a README or log file, noting where the archive is stored and who has access. Notify relevant team members that3394 the archive is complete.

Keep the archive accessible but secured, and perform regular checks to ensure data integrity over time.
`,
    createdAt: "2023-07-18",
    priority: "Low",
    status: "Completed",
    deadline: "2023-07-25T15:00:00",
    deadlineForSubmission: "Before Next Monday",
    additionalNotes: [
      "Use 256-bit encryption for sensitive data.",
      "Make sure the archive is labeled with the correct project name and year.",
      "Delete local versions after confirming archive success."
    ],
    image: "https://snacknation.com/wp-content/uploads/2020/12/Best-Task-Management-Software-Platforms.png"
  },
  {
    id: 5,
    title: "Client Onboarding Package",
    description: `
Onboarding a new client involves delivering a comprehensive welcome package that includes everything the client needs to begin working with your company. This typically includes login credentials, product documentation, service agreements, communication guidelines, and contact points.

Begin by gathering all necessary assets and documents. Personalize the package to the client’s business or industry where possible. Ensure branding is consistent across documents and that instructions are written in a clear, client-friendly tone.

Prepare a welcome email with access links and attach the onboarding kit. Use secure transfer tools or portals for documents requiring confidentiality. Set expectations around the first meeting, training schedules, or support windows.

Track delivery and confirm receipt. Follow up within 48 hours to answer any questions and ensure smooth integration. A good onboarding experience builds trust and reduces churn risk.
`,
    createdAt: "2023-07-19",
    priority: "High",
    status: "Completed",
    deadline: "2023-07-24T12:00:00",
    deadlineForSubmission: "By Monday Noon",
    additionalNotes: [
      "Double-check access credentials before sending.",
      "Schedule a follow-up call after 48 hours.",
      "Include a quick start checklist for client success."
    ],
    image: "https://snacknation.com/wp-content/uploads/2020/12/Best-Task-Management-Software-Platforms.png"
  }
];