/*
  YOUR PROJECTS LIVE HERE.
  Projects show in the order you list them. "featured: true" pins one to the top and opens its details.
  Leave a field out (or as "") if you don't have it. The entry adjusts.
  Tip: lead with the project that best matches the jobs you apply to.
*/
window.PROJECTS = [

  {
    title: "Client onboarding asset pipeline",
    summary: "When a client record is ready in Airtable, one Zap builds their Drive folders, files their photos and logo, drafts a presentation and hands it to the creative team.",
    result: "Each new client starts with organised assets and a draft presentation, without manual setup.",
    date: "2026-09",
    context: "Built as Junior Tech Specialist",
    tools: ["Zapier", "Airtable", "Google Drive", "Google Docs", "Gamma", "Asana"],
    workflow: [
      "Airtable: Detect new or updated client record",
      "Google Drive: Create folder structure for past and current photos, team and owner uploads",
      "Google Drive: Upload photos and logo",
      "Google Docs: Create brief from the record",
      "Gamma: Start presentation generation",
      "Asana: Create task for the creative team",
      "Airtable: Save links back to the record",
      "Delay + Gamma: Check generation status",
      "Paths: Route by generation status"
    ],
    problem: "Preparing each client's presentation meant creating folders, sorting their photos, writing a brief and briefing the design team by hand.",
    solution: "A 19-step Zap that builds the folder structure, files every asset, generates a draft presentation with Gamma, creates the Asana task and writes all links back to Airtable. Delays and a status check give the presentation time to finish generating."
  },

  {
    title: "Coach assignment sync with a HubDB lookup",
    summary: "When a coach is assigned to a company, their name, email and meeting link are written to every associated contact and payment record.",
    result: "The workflow dropped from 51 actions to 6. Adding or changing a coach is now a table row edit, not a workflow rebuild.",
    context: "Built as Junior Tech Specialist",
    tools: ["HubSpot Workflows", "HubDB", "Custom code (Node.js)"],
    featured: true,
    workflow: [
      "HubSpot: Company enrolled when its coach changes",
      "Custom code: Look up the coach in HubDB",
      "HubSpot: Set the coach on associated contacts and payments",
      "HubSpot: Set coach name, email and meeting link on contacts"
    ],
    problem: "The original workflow used a separate branch for each coach, each with the same five actions. Past 10 coaches it was hard to maintain: every new coach meant a new branch, and every change meant editing all of them.",
    solution: "Moved the coach details into a HubDB table. One Node.js custom code action looks up the right row and returns the details, and five edit-record actions write them to the associated contacts and payments. I documented the pattern in an SOP so the team can reuse it for other branching workflows."
  },

  {
    title: "HubSpot workflow cut from about 50 steps to 14",
    summary: "Rebuilt a workflow that copies client feedback scores from contacts to their companies, so it's faster to change and easier to debug.",
    result: "The same data reaches company records through a much simpler workflow that's easier to maintain.",
    context: "Built as Junior Tech Specialist",
    tools: ["HubSpot Workflows"],
    workflow: [
      "HubSpot: Contact enrolled",
      "HubSpot: Copy session ratings to company",
      "HubSpot: Copy feedback and takeaways",
      "HubSpot: Copy referral and score date"
    ],
    problem: "Feedback scores were stored on contacts, but reporting happens at company level. The original workflow took around 50 steps to copy them across.",
    solution: "Rebuilt it with one step per field that writes directly to the associated company, for 14 steps in total."
  },

  {
    title: "Contract generation with branching",
    summary: "Creates the right contract from a template as soon as a record is ready, then saves the document link back to Airtable.",
    result: "Part of the contract automations that replaced 30–60 minutes of manual prep per contract.",
    date: "2026-10",
    context: "Built as Junior Tech Specialist",
    tools: ["Zapier", "Airtable", "Google Docs"],
    workflow: [
      "Airtable: Record ready for contract",
      "Paths: Choose contract type",
      "Google Docs: Fill matching template",
      "Airtable: Save contract link"
    ],
    problem: "Contracts were copied from templates and filled in by hand for every new agreement.",
    solution: "A Zap that branches by contract type, fills the matching Google Docs template with the record's details, and saves the link back to Airtable."
  },

  {
    title: "Automated performance review one-pagers",
    summary: "Turns review data in Airtable into a formatted one-page document, ready to share.",
    result: "Review documents come out consistent every time, without manual formatting.",
    date: "2026-09",
    context: "Built as Junior Tech Specialist",
    tools: ["Zapier", "Airtable", "Google Docs"],
    workflow: [
      "Airtable: Review record updated",
      "Google Docs: Fill one-pager template",
      "Delay: Wait for the document",
      "Airtable: Attach document link"
    ],
    problem: "Each review summary was formatted by hand from data already stored in Airtable.",
    solution: "A Zap that fills a Google Docs template with the review's fields, waits for the document to be ready and saves its link on the record."
  },

  {
    title: "Referral program intake and alerts",
    summary: "When someone submits the referral form, the entry is checked and logged in a spreadsheet, then Slack and the assigned coaches are notified.",
    result: "Referrals are logged in one place and the right people are alerted without anyone forwarding messages.",
    date: "2026-11",
    context: "Built as Junior Tech Specialist",
    tools: ["GoHighLevel", "Google Sheets", "Slack"],
    workflow: [
      "Form: Referral form submitted",
      "Google Sheets: Look up existing row",
      "Google Sheets: Create row",
      "Slack: Send notification",
      "Notification: Alert performance coach",
      "Notification: Alert success coach"
    ],
    problem: "Referral submissions had to be recorded and passed on to the coaches by hand.",
    solution: "A workflow triggered by the referral form that looks up and records the entry in a spreadsheet, posts to Slack and sends in-app notifications to the performance coach and the success coach."
  },

  {
    title: "Airtable and HubSpot data audits",
    summary: "Reviewed Airtable bases and HubSpot properties across the business and fixed what was breaking records, reports and automations.",
    result: "Cleaner records, with schema, formula and time zone errors fixed.",
    context: "Done as Junior Tech Specialist",
    tools: ["Airtable", "HubSpot", "Formulas"],
    problem: "Schemas, formulas and time zone and daylight saving errors had built up across the business's bases and properties.",
    solution: "Audited the Airtable bases and HubSpot properties, then fixed the schemas, formulas and date handling."
  },

  {
    title: "Post-delivery workflows and Asana tracking",
    summary: "Scheduled workflows that run after a delivery, with Asana tracking boards to show what has been done.",
    result: "Saved the team 10+ hours of admin per week.",
    context: "Built as Junior Tech Specialist",
    tools: ["Asana", "Scheduled workflows"],
    solution: "Set up scheduled post-delivery workflows and Asana tracking boards."
  },

  {
    title: "Real-time sync between CRMs, drives and task boards",
    summary: "Connected CRMs, cloud drives and task boards so data moves between them on its own.",
    result: "Data synced in real time without manual copying.",
    context: "Built as Junior Tech Specialist",
    tools: ["REST APIs", "Webhooks", "JSON"],
    solution: "Connected the systems with REST API calls and webhooks, parsing JSON where a no-code step wasn't enough."
  },

  {
    title: "IT onboarding and access setup",
    summary: "Set up accounts, password vaults and two-factor access for new staff across Australia and New Zealand.",
    result: "30+ people onboarded.",
    context: "Handled as Junior Tech Specialist",
    tools: ["Password vaults", "2FA", "Access setup"],
    solution: "Handled staff onboarding, password vaults and 2FA access setup."
  },

  {
    title: "Lead intake automation",
    summary: "A personal project for learning n8n and Docker: an automation that handles incoming leads.",
    result: "In progress.",
    context: "Personal project",
    tools: ["n8n", "Docker"]
  }

];

/*
  ---- EXAMPLE (copy everything between the lines) ----
  {
    title: "Lead intake that routes itself",
    summary: "One sentence on what the automation does and for whom.",
    result: "What changed. Only use real numbers you can back up.",
    date: "2026-11",                              // year-month, optional
    context: "Built as Junior Tech Specialist",   // optional
    tools: ["n8n", "Node.js", "HubSpot", "Slack"],

    // Each step becomes a numbered step. Format: "App: what it does".
    workflow: [
      "Webhook: New form entry",
      "Node.js: Clean and format data",
      "HubSpot: Create contact",
      "Slack: Notify sales"
    ],

    problem: "What was slow, manual or error-prone before.",
    solution: "What you built, in plain words.",
    link: "https://your-demo-video-link",         // optional demo video, write-up or repo
    linkLabel: "Watch the demo",
    featured: false
  },
  ------------------------------------------------------
*/
