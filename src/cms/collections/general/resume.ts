import seoFields from "./seoFields";

const resumeFields: CmsFile["fields"] = [
    seoFields,
    {
      name: "layout",
      label: "Layout",
      widget: "select",
      options: [
        { label: "Portfolio (photo, sidebar)", value: "portfolio" },
        { label: "Corporate (plain, single column)", value: "corporate" },
      ],
      default: "portfolio",
      required: false,
    },
    { name: "name", label: "Name" },
    { name: "headline", label: "Headline" },
    { name: "location", label: "Location" },
    {
      name: "photo",
      label: "Photo",
      widget: "object",
      fields: [
        { name: "src", label: "Image", widget: "image" },
        { name: "alt", label: "Alt Text" },
        { name: "note", label: "Internal Note", required: false },
      ],
    },
    { name: "profile", label: "Profile", widget: "text" },
    {
      name: "contact",
      label: "Contact Links",
      widget: "list",
      fields: [
        { name: "label", label: "Label" },
        { name: "value", label: "Display Value" },
        { name: "href", label: "URL", required: false },
      ],
    },
    {
      name: "skillPills",
      label: "Core Skill Pills",
      widget: "list",
      field: { name: "item", label: "Skill", widget: "string" },
    },
    {
      name: "focus",
      label: "Focus",
      widget: "text",
      required: false,
    },
    {
      name: "knowledge",
      label: "Knowledge Block (sidebar)",
      widget: "object",
      required: false,
      fields: [
        { name: "title", label: "Section Title" },
        {
          name: "items",
          label: "Items",
          widget: "list",
          fields: [
            { name: "label", label: "Label" },
            { name: "value", label: "Value" },
          ],
        },
      ],
    },
    {
      name: "education",
      label: "Education",
      widget: "list",
      required: false,
      fields: [
        { name: "school", label: "School" },
        { name: "qualification", label: "Qualification" },
        { name: "dates", label: "Dates", required: false },
      ],
    },
    {
      name: "experience",
      label: "Experience",
      widget: "list",
      fields: [
        { name: "company", label: "Company" },
        { name: "role", label: "Role" },
        { name: "location", label: "Location", required: false },
        { name: "dates", label: "Dates" },
        { name: "description", label: "Description", widget: "text", required: false },
        {
          name: "bullets",
          label: "Bullets",
          widget: "list",
          field: { name: "item", label: "Bullet", widget: "string" },
        },
      ],
    },
 ];

const resume: CmsFile = {
  name: "resume",
  label: "Resume",
  file: "src/data/general/resume.yml",
  fields: resumeFields,
};

// Unlisted variant tailored to client-facing payments roles. Served at /resume/payments.
export const resumePayments: CmsFile = {
  name: "resumePayments",
  label: "Resume (Payments Client Roles)",
  file: "src/data/general/resume-payments.yml",
  fields: resumeFields,
};

export default resume;
