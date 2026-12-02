export type Theme = {
  name: string;
  /** Shown on the site */
  bullets: string[];
  /** Tighter versions printed on the resume */
  resume: string[];
};

export type Role = {
  company: string;
  title: string;
  location: string;
  period: string;
  bullets: string[];
  resume: string[];
  /** An earlier title at the same company, shown as a promotion */
  promotedFrom?: {
    title: string;
    period: string;
    note: string;
    resume: string[];
  };
};

export const wellthy = {
  company: "Wellthy",
  title: "Senior DevSecOps Engineer II (Lead)",
  location: "Huntington Beach, CA",
  period: "Jan 2022 – Present",
  summary:
    "I built and lead security engineering for a healthcare platform that handles sensitive member data: cloud, application, AI, supply chain and incident response, as a team of one. I work with our compliance officer on controls and audit evidence.",
  resumeLead:
    "Built and lead security engineering as a one-person DevSecOps team for a healthcare company of about 600 employees. In 2026, handled thousands of findings, 5x more than 2025 with the same headcount, fixed 99.9%+ within SLA, cut average fix time about 3x, and fixed critical and high issues in under a week.",
  themes: [
    {
      name: "Leadership and influence",
      bullets: [
        "Present regular security updates to the board of directors, investors and the C-suite.",
        "Sit on the company's security leadership group with the CISO, CTO, head of infosec, compliance, IT and infrastructure leads, which meets every two weeks. Product designs and roadmaps have changed because of the security issues raised there.",
        "Cut security tooling spend by about 30% while widening coverage, by consolidating platforms after structured evaluations.",
        "Primary contact for customer security questionnaires and vendor audits, and negotiator on security vendor contracts.",
      ],
      resume: [
        "Present regular security updates to the board of directors, investors and the C-suite; member of the security leadership group (CISO, CTO, infosec, compliance, IT, infrastructure), where security findings have changed product designs and roadmaps.",
        "Cut security tooling spend about 30% while widening coverage by consolidating platforms after structured evaluations.",
      ],
    },
    {
      name: "Cloud security platform",
      bullets: [
        "Led two cloud security platform migrations. In 2024 I ran proofs of concept on three CSPM vendors in live AWS environments, wrote the decision record and rolled out the winner. In 2026 I moved the company to Datadog Cloud Security, App and API Protection and Sensitive Data Scanner across every AWS account, every EKS cluster and Azure.",
        "Ran a two-week parity evaluation of one DevSecOps platform against five existing tools, covering SAST, SCA, secrets, SBOM, CSPM, Kubernetes runtime, image scanning and identity threats. It ended in a go/no-go recommendation that consolidated tooling.",
        "Replaced a vendor admission controller with Kubernetes Pod Security Admission, turned on IAM Access Analyzer unused-access findings to drive least privilege, and built the security posture dashboard that leadership reads.",
      ],
      resume: [
        "Led two cloud security platform migrations: evaluated three CSPM vendors in live AWS proofs of concept (2024), then moved the company to Datadog Cloud Security, App and API Protection and Sensitive Data Scanner across every AWS account, EKS cluster and Azure (2026).",
        "Ran a two-week parity evaluation of one DevSecOps platform against five existing tools (SAST, SCA, secrets, SBOM, CSPM, Kubernetes runtime) that ended in a go/no-go decision and consolidated tooling.",
      ],
    },
    {
      name: "AI and LLM security",
      bullets: [
        "Led a security audit of the company's LLM platform before a major enterprise launch: threat model and inventory, prompt injection and jailbreaks, RAG poisoning and data exfiltration, tool-call abuse, model denial of service, auth and logging. Selected the red-team vendor.",
        "Chose and deployed an LLM firewall that inspects prompts and responses for PII and PHI, prompt injection and unsafe output. I wrote the decision record, handled procurement and routed production model traffic through it. A browser extension extends the same checks to AI use by every employee.",
        "Built guardrails for AI coding agents: a device-managed control that keeps Claude Code and Cursor out of production, security skills that scan for vulnerabilities, secrets, malicious packages and license problems, and background agents that fix vulnerabilities automatically in CI.",
      ],
      resume: [
        "Led an AI security audit of the LLM platform before a major enterprise launch (threat model, prompt injection, RAG poisoning, tool-call abuse, model DoS) and selected the red-team vendor.",
        "Selected and deployed an LLM firewall that inspects prompts and responses for PII/PHI and prompt injection; wrote the ADR, handled procurement and routed production model traffic through it.",
        "Built guardrails for AI coding agents (Claude Code, Cursor): a device-managed production guard, security scanning skills, and background agents that fix vulnerabilities automatically in CI.",
      ],
    },
    {
      name: "Vulnerability management and automation",
      bullets: [
        "Built the company's vulnerability management pipeline. Findings from code scanning, cloud, DAST, penetration tests and runtime land in one system with automatic tickets, SLAs, exceptions and monthly reporting.",
        "Added LLM enrichment to every finding, with PII redaction first: a risk summary, an owner and remediation guidance.",
        "Designed an AI remediation system that picks up vulnerability tickets, analyzes the codebase and opens fix pull requests. Engineers and I review, validate and improve each one; about 95% merge.",
        "Replaced the DAST scanner after testing six tools, and added GraphQL API security testing to CI.",
      ],
      resume: [
        "Built the vulnerability management pipeline: findings from GitHub Advanced Security, cloud, DAST, penetration tests and runtime flow into one system with automatic tickets, SLAs, exceptions and monthly reporting, enriched by an LLM with PII redaction.",
        "Designed an AI remediation system on the Claude API that turns vulnerability tickets into fix pull requests; about 95% merge after engineer review.",
      ],
    },
    {
      name: "Software supply chain",
      bullets: [
        "Rolled out container image signing and verification across company images, enforced in CI.",
        "Moved backend and core images to hardened base images after benchmarking vendors, and retired the legacy bases.",
        "Built a Dependency-Track setup fed by code scanning, cloud, Docker and CycloneDX SBOMs, with license enforcement, ownership mapping from CODEOWNERS to teams, automatic end-of-life tickets and SSO.",
        "Remediated 420+ dependency and end-of-life vulnerabilities across Python, Node, OS and container layers, and responded quickly to critical and known-exploited CVEs across Kubernetes, serverless, Helm charts and vendor VMs.",
      ],
      resume: [
        "Rolled out container image signing and verification, moved core images to hardened base images, and built a Dependency-Track SBOM program with license enforcement, team ownership mapping and automatic end-of-life tickets.",
        "Remediated 420+ dependency and end-of-life vulnerabilities across Python, Node, OS and container layers.",
      ],
    },
    {
      name: "Incident response and application security",
      bullets: [
        "Led remediation of an API authorization issue: an audit of the whole codebase, a custom CodeQL query to catch the pattern, object-access logging, abuse alerting and webhook signature verification.",
        "Built session management and revocation, so users can see and end their own sessions, with admin and deactivation-triggered revocation, audit logging and email notifications.",
        "Hardened the mobile release pipeline and removed sensitive data from error telemetry.",
        "Run every security incident from triage and containment through root cause and the long-term fix. Started the bug bounty program and resolve every researcher report.",
      ],
      resume: [
        "Led remediation of an API authorization issue (codebase-wide audit, custom CodeQL query, object-access logging, abuse alerting) and built user session management and revocation.",
      ],
    },
    {
      name: "Edge and resilience",
      bullets: [
        "Designed and built a backup AWS WAF that the platform fails over to from Cloudflare, entirely in Terraform: CloudFront, WAF, Lambda@Edge, Route 53 failover and CloudWatch alerting, with a runbook and cost analysis.",
        "Brought the Cloudflare WAF fully under Terraform and tuned its rules against DDoS, credential stuffing, scraping and brute force.",
        "Built CSAM detection with Cloudflare's edge tool and AWS Rekognition over S3, running as a Kubernetes CronJob with alerting and legal-review access.",
      ],
      resume: [
        "Designed a backup AWS WAF with automatic failover from Cloudflare, fully in Terraform (CloudFront, WAF, Lambda@Edge, Route 53), with a runbook and cost analysis.",
      ],
    },
    {
      name: "Security program and compliance support",
      bullets: [
        "Ran the annual third-party penetration tests from 2023 to 2026 across web, iOS, Android and AI scope: vendor selection, rules of engagement, triage and retest.",
        "Work with the compliance officer on SOC 2 Type II, ISO 27001, NIST CSF and HIPAA: I help shape the controls and supply the technical evidence, including for an enterprise customer's AI security audit.",
        "Built the company threat model with data-flow and auth diagrams across all product teams, and fed the mitigations into development.",
        "Chose the security training platform and integrated it with the HRIS to track completion.",
        "Built monitoring and detection across Sumo Logic, Datadog, PagerDuty and Incident.io, including admin privilege changes, API abuse and audit logging for privileged support access.",
      ],
      resume: [
        "Ran annual third-party penetration tests 2023–2026 (web, iOS, Android, AI); partner with the compliance officer on SOC 2 Type II, ISO 27001, NIST CSF and HIPAA, shaping controls and supplying the technical evidence.",
        "Built the company threat model (STRIDE) across all product teams, the security training program and the bug bounty program; manage all security incidents.",
      ],
    },
  ] satisfies Theme[],
};

export const earlierRoles: Role[] = [
  {
    company: "CVS Health / Aetna Health",
    title: "Senior DevSecOps Engineer",
    location: "Denver, CO",
    period: "Sep 2020 – Jan 2022",
    promotedFrom: {
      title: "DevSecOps Engineer",
      period: "May 2020 – Sep 2020",
      note: "Promoted in four months",
      resume: [
        "Ran security reviews, false-positive reviews and remediation with product teams, and built security automation microservices in Python, Node.js and Bash.",
        "Maintained the secure-by-default Docker images and CircleCI orbs that downstream applications built on, and ran brown-bag sessions on Docker, CI/CD and security.",
      ],
    },
    bullets: [
      "Promoted from DevSecOps Engineer to Senior in four months and became lead security engineer for Aetna Health DevSecOps, supporting 4,000+ engineers. When CVS Health integrated Aetna, our team became the security team for all of CVS Health engineering, a Fortune 10 company, and our tools and processes were rolled out to tens of thousands of engineers.",
      "Led the 10-person DevSecOps team and hired about half of it, mentoring junior engineers who went on to become senior DevSecOps engineers.",
      "Built a single portal for configuring every security tool (SAST, DAST, SCA, container and mobile scanning): a React application on AWS, with the automation microservices behind it in Python and Node.js.",
      "Integrated and administered Checkmarx, Snyk, Nexus IQ, Prisma Cloud Compute, OWASP ZAP and Data Theorem, and built an ELK-based SIEM into CVS infrastructure.",
      "Stood up an operations analyst team for the vulnerability management program, including documentation, hiring and training.",
      "Worked with GRC to define and meet HIPAA and PCI DSS controls. Maintained the secure-by-default Docker images and CircleCI orbs that product teams built on.",
    ],
    resume: [
      "Promoted from DevSecOps Engineer in four months to lead security engineer for Aetna Health DevSecOps (4,000+ engineers). After the CVS Health integration, the team became the security team for all of CVS Health engineering, a Fortune 10 company, rolling its tools and processes out to tens of thousands of engineers.",
      "Led the 10-person DevSecOps team and hired about half of it, mentoring junior engineers who went on to become senior DevSecOps engineers.",
      "Built a single portal (React on AWS, Python and Node.js microservices) for configuring every security tool: SAST, DAST, SCA, container and mobile scanning.",
      "Integrated and administered Checkmarx, Snyk, Nexus IQ, Prisma Cloud Compute, OWASP ZAP and Data Theorem; built an ELK-based SIEM.",
      "Stood up an operations analyst team for vulnerability management (documentation, hiring, training) and worked with GRC on HIPAA and PCI DSS controls.",
    ],
  },
  {
    company: "Parsons",
    title: "Full Stack Software Engineer",
    location: "Colorado Springs, CO",
    period: "Mar 2019 – Jan 2020",
    bullets: [
      "Built microservices and ETL pipelines for defense customers, working under a security clearance.",
      "Created scalable object recognition services for images and video with Darknet and YOLO, and moved NLP and data enrichment pipelines into production.",
      "Wrote and tested REST services in Java and Spring, remediated findings from Fortify static analysis, and built an automated API test suite.",
    ],
    resume: [
      "Built microservices and ETL pipelines for defense customers under a security clearance, including object recognition services (Darknet, YOLO) and NLP pipelines.",
      "Wrote REST services in Java and Spring and remediated Fortify static analysis (SAST) findings.",
    ],
  },
  {
    company: "Formulated, LLC",
    title: "Founder and Software Engineer (part-time)",
    location: "Denver, CO",
    period: "Jan 2017 – May 2020",
    bullets: [
      "Ran a part-time consultancy alongside my degree, doing security reviews, penetration tests and audits, plus full-stack builds for small businesses.",
      "Raised one client's lead conversion rate by 79%, worth $300k in added revenue.",
      "Built CI/CD pipelines so clients could ship updates quickly and safely.",
    ],
    resume: [
      "Ran a part-time consultancy alongside my degree, delivering security reviews, penetration tests and audits, plus full-stack web applications and CI/CD pipelines for small businesses.",
      "Raised one client's lead conversion rate by 79%, worth $300k in added revenue.",
    ],
  },
];
