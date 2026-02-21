# Project Constitution

## Data Schemas
Since the portfolio will be self-hosted and reading from `resume.md` data, the defined data shape for the web application is:

```json
{
  "personal_info": {
    "name": "string",
    "title": "string",
    "contact": {
      "email": "string",
      "linkedin": "string",
      "github": "string"
    },
    "hero_image": "image.png"
  },
  "summary": "string",
  "experience": [
    {
      "role": "string",
      "company": "string",
      "duration": "string",
      "bullets": ["string"]
    }
  ],
  "education": [
    {
      "degree": "string",
      "institution": "string",
      "year": "string"
    }
  ],
  "skills": ["string"],
  "projects": [
    {
      "name": "string",
      "description": "string",
      "technologies": ["string"],
      "link": "string"
    }
  ]
}
```

## Behavioral Rules
- Prioritize reliability over speed.
- Never guess at business logic.
- Follow the Data-First rule.
- No external integrations. Everything is entirely self-hosted.
- The UI MUST be an iOS 26 Liquid Glass aesthetic. Smooth, alive, modern. Minimalistic.

## Architectural Invariants
- 3-Layer Architecture applies strictly.
- If logic changes, update SOP in architecture before updating code.
- Ephemeral tasks must run inside `.tmp/`.
