export interface CategoryInfo {
  slug: string;
  name: string;
  eyebrow: string;
  heroTitle: string;
  heroDescription: string;
  heroStat: {
    label: string;
    value: string;
    detail: string;
  };
  image: string;
  imageAlt: string;
  understanding: {
    includes: string[];
    whyLost: { title: string; description: string }[];
    commonSituations: { title: string; description: string }[];
    searchInfo: string[];
  };
  capabilities: {
    title: string;
    description: string;
    type: "Automated & Assisted" | "Guided Preparation" | "AI Document Analysis" | "Official Registry Link";
    officialNote?: string;
  }[];
  documents: {
    items: { name: string; purpose: string; isMandatory: boolean }[];
    disclaimer: string;
  };
  processSteps: {
    number: string;
    name: "Discover" | "Organise" | "Understand" | "Track";
    title: string;
    description: string;
  }[];
  faqs: {
    question: string;
    answer: string;
  }[];
  finalCta: {
    title: string;
    description: string;
  };
}

export const CATEGORIES_DATA: Record<string, CategoryInfo> = {
  "bank-accounts": {
    slug: "bank-accounts",
    name: "Bank Accounts",
    eyebrow: "BANK ACCOUNTS",
    heroTitle: "Find and recover forgotten bank accounts & deposits.",
    heroDescription:
      "Over ₹78,200 Crores currently sit dormant or unclaimed across Indian commercial, cooperative, and regional rural banks. Discover forgotten savings accounts, fixed deposits, and learn how to navigate legal-heir claim procedures.",
    heroStat: {
      label: "RBI DEA Fund Pool",
      value: "₹78,213+ Cr",
      detail: "Unclaimed bank deposits transferred under Banking Regulation Act Section 26A.",
    },
    image: "/static/assets/bank-accounts-hero-banner.png",
    imageAlt: "Thinking chimpanzee reflecting on bank account discovery",
    understanding: {
      includes: [
        "Savings accounts and current accounts across public and private sector banks",
        "Matured fixed deposits (FDs) and recurring deposits (RDs) with accrued interest",
        "Joint accounts operating under 'Either or Survivor' or 'Former or Survivor' mandates",
        "Accounts classified as inoperative (over 2 years inactive) or transferred to the RBI DEA Fund (10+ years inactive)",
        "Lockers, safe deposit boxes, and uncashed banker's cheques or pay orders",
      ],
      whyLost: [
        {
          title: "Public Sector Bank Mergers",
          description:
            "Recent amalgamations of 10 major public sector banks into 4 entities altered account numbers, branch IFSC codes, and passbooks, causing many family records to become outdated.",
        },
        {
          title: "Physical Passbooks in Safe Custody",
          description:
            "Senior family members often managed accounts entirely offline through paper passbooks that were misplaced, locked in private almirahs, or lost during household relocations.",
        },
        {
          title: "Missing or Outdated Nominations",
          description:
            "Accounts opened decades ago frequently lacked registered nominations or carried nominations of predecessors who had already passed away.",
        },
      ],
      commonSituations: [
        {
          title: "Account Marked Inoperative (2+ Years)",
          description:
            "When no customer-induced transaction occurs for 24 months, banks segregate the ledger to prevent unauthorized debits. Interest continues to accrue, but transactions require in-person branch re-activation.",
        },
        {
          title: "Transfer to RBI DEA Fund (10+ Years)",
          description:
            "Under Section 26A of the Banking Regulation Act, 1949, balances untouched for 10 years are remitted to the Reserve Bank of India. Legitimate legal heirs retain an absolute statutory right to reclaim their funds with interest.",
        },
        {
          title: "Deceased Depositor Settlement Thresholds",
          description:
            "Per the RBI Deceased Depositor Master Circular, banks must settle claims up to their board-approved threshold (typically up to ₹5,00,000 for SBI, HDFC, ICICI) without requiring court succession certificates or probate.",
        },
      ],
      searchInfo: [
        "Full legal name and aliases of the account holder",
        "Permanent Account Number (PAN) or Form 60 declaration",
        "Date of birth and date of demise (if searching on behalf of a deceased relative)",
        "Last known residential addresses and cities of employment",
        "Old cheque stubs, passbook covers, or bank calendar diaries",
      ],
    },
    capabilities: [
      {
        title: "Guided Multi-Bank Inquiry",
        description:
          "Systematic exploration pathways across 30+ scheduled commercial banks, regional rural institutions, and RBI UDGAM portal guidance without triggering premature account freezes.",
        type: "Official Registry Link",
        officialNote: "Searches reference official institutional directories and the RBI UDGAM registry.",
      },
      {
        title: "Dossier & Claim Packet Preparation",
        description:
          "Automated compilation of bank-specific Annexure A applications, survivor claim mandates, and indemnity bond templates (Annexure C) customized for your target bank.",
        type: "Guided Preparation",
      },
      {
        title: "AI-Assisted Document Understanding",
        description:
          "Intelligent OCR parsing of aged passbooks, deposit certificates, and death certificates to extract account numbers, branch IFSCs, and customer IDs.",
        type: "AI Document Analysis",
      },
      {
        title: "Recovery Progress Tracking",
        description:
          "Unified tracking dashboard monitoring bank verification milestones, branch acknowledgement receipts, and NEFT settlement disbursements.",
        type: "Automated & Assisted",
      },
    ],
    documents: {
      items: [
        {
          name: "Original / Certified Death Certificate",
          purpose: "Required by all banks to establish proof of demise under the Registration of Births and Deaths Act.",
          isMandatory: true,
        },
        {
          name: "Claimant Identity & Address Proof (Aadhaar / PAN / Passport)",
          purpose: "Satisfies statutory KYC obligations for the receiving claimant or nominee.",
          isMandatory: true,
        },
        {
          name: "Relationship Proof / Legal Heirship Certificate",
          purpose: "Required when no valid nomination exists on the bank ledger.",
          isMandatory: false,
        },
        {
          name: "Passbook, Term Deposit Receipt (TDR), or Cheque Leaves",
          purpose: "Helps branch managers locate the physical ledger account number and CIF quickly.",
          isMandatory: false,
        },
        {
          name: "Annexure A & Indemnity Bond (Form 1 / Annexure C)",
          purpose: "Standardized bank claim form accompanied by two independent sureties if above simplified limits.",
          isMandatory: true,
        },
      ],
      disclaimer:
        "Exact documentation checklists vary by individual bank policy, account balance tier, and whether a registered nominee exists. WealthPass assists in compiling claim dossiers; final verification and fund disbursement rest exclusively with the respective bank.",
    },
    processSteps: [
      {
        number: "01",
        name: "Discover",
        title: "Identify Potential Accounts",
        description:
          "Provide basic identity markers to trace dormant accounts, matured fixed deposits, and UDGAM registry listings.",
      },
      {
        number: "02",
        name: "Organise",
        title: "Assemble Core Verification Records",
        description:
          "Digitize death certificates, KYC credentials, and family relationship evidence into a secure encrypted vault.",
      },
      {
        number: "03",
        name: "Understand",
        title: "Review Institution Rules & Pre-fill Forms",
        description:
          "Understand the bank's specific settlement threshold, nominee rules, and generate pre-filled Annexure forms.",
      },
      {
        number: "04",
        name: "Track",
        title: "Follow Through to Bank Settlement",
        description:
          "Submit your completed dossier to the designated nodal branch and track turnaround times until NEFT credit.",
      },
    ],
    faqs: [
      {
        question: "Can I search for accounts without knowing the exact branch or account number?",
        answer:
          "Yes. Many accounts can be identified using the account holder's legal name, PAN, date of birth, and last known city. The RBI UDGAM portal and institutional centralized core banking systems (CBS) index deposits across branches statewide and nationally.",
      },
      {
        question: "What happens if there was no nominee registered on the account?",
        answer:
          "If no nomination is on file, the balance is settled in favour of all legal heirs per applicable succession laws (such as the Hindu Succession Act or Indian Succession Act). Most banks offer simplified settlement up to ₹5 Lakh on execution of an indemnity bond with sureties, without mandating a court succession certificate.",
      },
      {
        question: "Does searching for a deceased parent's account freeze it immediately?",
        answer:
          "No. WealthPass conducts non-alerting, read-only discovery. Accounts are not flagged or frozen at the branch until a formal deceased claim packet is intentionally submitted by the authorized claimant.",
      },
      {
        question: "How long does a bank take to settle a deceased depositor claim?",
        answer:
          "Under RBI guidelines, banks are mandated to settle deceased depositor claims within 15 calendar days from the receipt of all complete and compliant documents, provided there is no rival legal claim or dispute.",
      },
    ],
    finalCta: {
      title: "Begin your bank account discovery journey",
      description:
        "Start with what you know. Explore potential dormant balances and understand the exact steps to claim what belongs to your family.",
    },
  },

  "life-insurance": {
    slug: "life-insurance",
    name: "Life Insurance",
    eyebrow: "ASSET CATEGORY GUIDE • INSURANCE IN INDIA",
    heroTitle: "Locate forgotten life insurance policies and unclaimed proceeds.",
    heroDescription:
      "Thousands of crores in matured insurance proceeds, survival benefits, and unpaid death claims remain uncollected across Indian life insurers. Learn how to locate policies, verify beneficiary status, and prepare compliant claim packets.",
    heroStat: {
      label: "Unclaimed Policyholder Funds",
      value: "₹25,000+ Cr",
      detail: "Matured policies and unpaid death claims held across LIC and private insurers.",
    },
    image: "/static/assets/father-child-legacy.jpg",
    imageAlt: "Parent and child reflecting on lasting family legacy",
    understanding: {
      includes: [
        "Traditional endowment policies, money-back plans, and whole life policies",
        "Term insurance contracts and employer-provided group life coverage",
        "Unit Linked Insurance Plans (ULIPs) and single-premium capital growth plans",
        "Unclaimed survival benefits, surrender values, and accumulated loyalty additions",
        "Policies administered by Life Insurance Corporation of India (LIC) and 25+ private insurers",
      ],
      whyLost: [
        {
          title: "Physical Policy Bond Misplacement",
          description:
            "Insurance contracts historically relied on physical paper bonds. When policyholders moved homes or passed away without discussing investments, these paper bonds often became lost or discarded.",
        },
        {
          title: "Premium Payment Lapse & Paid-Up Status",
          description:
            "When premium reminders were sent to outdated physical addresses, policies often acquired 'paid-up' status. Even after premiums ceased, a substantial paid-up value and maturity benefit continues to belong to the policyholder.",
        },
        {
          title: "Family Unaware Coverage Existed",
          description:
            "In many families, the breadwinner bought life insurance from local agency networks without informing their spouse or children, leaving claims unfiled upon demise.",
        },
      ],
      commonSituations: [
        {
          title: "Senior Unclaimed Amounts Pool",
          description:
            "Under IRDAI circulars, amounts remaining unclaimed for over 10 years are transferred to the Senior Citizens' Welfare Fund (SCWF). Claimants retain full rights to reclaim their rightful money from the insurer at any time.",
        },
        {
          title: "Beneficial Nomination Under Section 39",
          description:
            "Following amendments to the Insurance Act, a nomination made in favour of parents, spouse, or children creates a 'beneficial nominee' status, giving them an absolute statutory right to claim proceeds over ordinary legal heirs.",
        },
        {
          title: "Lost Original Policy Bond",
          description:
            "If the original policy bond cannot be found, insurers allow claim processing upon execution of an Indemnity Bond (Form 3762 for LIC or insurer-specific lost policy formats).",
        },
      ],
      searchInfo: [
        "Full legal name, father's name, and date of birth of the life assured",
        "Permanent Account Number (PAN) and Aadhaar number",
        "Previous employers (for group insurance checks)",
        "Old bank account statements showing premium debits (ECS / NACH)",
        "Old diary entries, policy docket numbers, or agent name references",
      ],
    },
    capabilities: [
      {
        title: "Insurer-by-Insurer Policy Tracing",
        description:
          "Systematic inquiry pathways across LIC of India and leading private life insurers (HDFC Life, ICICI Prudential, SBI Life, Max Life, etc.).",
        type: "Official Registry Link",
        officialNote: "Searches utilize IRDAI Bima Bharosa and individual insurer unclaimed portal endpoints.",
      },
      {
        title: "Claim Dossier Preparation",
        description:
          "Preparation of mandatory claim forms: Form 3783 (Claimant's Statement), Form 3784 (Medical Attendant Certificate), and lost bond indemnity drafts.",
        type: "Guided Preparation",
      },
      {
        title: "AI Document Extraction",
        description:
          "Extract policy numbers, sum assured, nomination details, and vesting dates from faded premium receipts and correspondence.",
        type: "AI Document Analysis",
      },
      {
        title: "Claim Settlement Milestones",
        description:
          "Track internal underwriting reviews, branch scrutiny, and NEFT mandate registrations under IRDAI turnaround timelines.",
        type: "Automated & Assisted",
      },
    ],
    documents: {
      items: [
        {
          name: "Original Policy Bond (or Lost Policy Indemnity Bond)",
          purpose: "Primary contract document; an indemnity bond can be submitted if the physical document is missing.",
          isMandatory: true,
        },
        {
          name: "Certified Death Certificate",
          purpose: "Issued by the municipal corporation or local registrar of births and deaths.",
          isMandatory: true,
        },
        {
          name: "Claimant Identity Proof & Cancelled Cheque",
          purpose: "Ensures proceeds are credited directly to the nominee's authenticated bank account.",
          isMandatory: true,
        },
        {
          name: "Claimant Statement (Form 3783 or Insurer Death Claim Form)",
          purpose: "Formal claim application declaring the date, cause of death, and claimant relationship.",
          isMandatory: true,
        },
        {
          name: "Medical Records / Hospital Discharge Summary",
          purpose: "Required if death occurred within early policy years (usually within 3 years of commencement).",
          isMandatory: false,
        },
      ],
      disclaimer:
        "Requirements depend on policy duration, sum assured, cause of death, and whether the policy was active or paid-up. WealthPass assists in compiling claim dossiers; final verification and claim settlement are handled exclusively by the insurer.",
    },
    processSteps: [
      {
        number: "01",
        name: "Discover",
        title: "Identify Active or Matured Policies",
        description:
          "Use policyholder identification markers to check insurer unclaimed repositories and trace historical coverage.",
      },
      {
        number: "02",
        name: "Organise",
        title: "Gather Policy Documents & Identification",
        description:
          "Assemble identity records, death certification, and banking details required for statutory claim processing.",
      },
      {
        number: "03",
        name: "Understand",
        title: "Prepare Compliant Claim Applications",
        description:
          "Fill mandatory claim forms, prepare lost bond indemnity if required, and review beneficiary entitlement.",
      },
      {
        number: "04",
        name: "Track",
        title: "Monitor Through Settlement",
        description:
          "Track insurer claim review timelines, respond to compliance requests, and verify direct NEFT disbursement.",
      },
    ],
    faqs: [
      {
        question: "Can I file a claim if the original paper policy document is lost?",
        answer:
          "Yes. Insurers have well-established lost-policy procedures. You can submit an Indemnity Bond on non-judicial stamp paper, often accompanied by a simple declaration or newspaper advertisement for high-value claims.",
      },
      {
        question: "What is the time limit for claiming life insurance proceeds?",
        answer:
          "There is no statutory expiration that extinguishes your entitlement. Insurers hold unpaid amounts indefinitely in an Unclaimed Policyholders' Pool or the Senior Citizens' Welfare Fund, and legitimate nominees or heirs can claim them at any time.",
      },
      {
        question: "What happens if premiums were stopped years before the policyholder passed away?",
        answer:
          "If the policy acquired paid-up status (typically after 2 to 3 years of continuous premium payments), the insurer remains legally obligated to pay the proportionate paid-up sum assured plus vested bonuses at maturity or demise.",
      },
      {
        question: "What is a 'Beneficial Nominee' under Indian insurance law?",
        answer:
          "Under Section 39 of the Insurance Laws (Amendment) Act, 2015, if a policyholder nominates their spouse, children, or parents, those nominees become beneficial owners of the claim proceeds, preventing other distant legal heirs from disputing the payout.",
      },
    ],
    finalCta: {
      title: "Discover life insurance coverage for your family",
      description:
        "Trace policies, review beneficiary rights, and prepare the necessary documents to claim what was left behind.",
    },
  },

  "credit-cards-debts": {
    slug: "credit-cards-debts",
    name: "Credit Cards & Debts",
    eyebrow: "LIABILITY & ESTATE OBLIGATIONS GUIDE • INDIA",
    heroTitle: "Identify outstanding liabilities, credit obligations & debts.",
    heroDescription:
      "When administering an estate or understanding a family member's financial footprint, identifying outstanding debts is essential. Learn how liabilities are treated under Indian law, the limits of legal heir liability, and how credit insurance riders protect families.",
    heroStat: {
      label: "Legal Protection",
      value: "Limited Liability",
      detail: "Under Indian law, legal heirs are only liable for debts up to the value of inherited assets.",
    },
    image: "/static/assets/faq-family-review.jpg",
    imageAlt: "Family reviewing financial paperwork and liability statements",
    understanding: {
      includes: [
        "Outstanding credit card balances and personal unsecured loans",
        "Home loans, mortgage loans, and loan-against-property (LAP) facilities",
        "Vehicle finance, two-wheeler loans, and consumer durable financing",
        "Overdraft facilities, business loans, and personal guarantees",
        "Credit shield / loan protection insurance policies attached to borrowing",
      ],
      whyLost: [
        {
          title: "Paperless Billing & Inaccessible Email",
          description:
            "Most lending institutions deliver credit statements via password-protected PDFs to personal email addresses that family members cannot access following a bereavement.",
        },
        {
          title: "Auto-Debit Cancellations",
          description:
            "When a bank account is frozen upon notification of death, automated EMI mandates bounce, leading to penalties and collection agent outreach that distresses surviving relatives.",
        },
        {
          title: "Unnoticed Credit Protection Insurance",
          description:
            "Borrowers often purchased mandatory or optional loan protection insurance (credit life insurance) at loan origination, which pays off the entire remaining debt upon death. Families frequently pay loans out of pocket without knowing this cover exists.",
        },
      ],
      commonSituations: [
        {
          title: "Limited Heir Liability (Section 50 CPC)",
          description:
            "Under Section 50 of the Code of Civil Procedure, 1908, legal heirs are not personally liable for the debts of a deceased individual. Liability is strictly limited to the value of the assets actually inherited from the deceased's estate.",
        },
        {
          title: "Unsecured Debt Discharge",
          description:
            "Credit card debts and pure unsecured personal loans without co-borrowers or collateral generally cannot be recovered from the personal assets of family members if the deceased left no estate.",
        },
        {
          title: "Secured Loans & Asset Foreclosure",
          description:
            "For secured loans like home loans or car loans, the lender retains a lien over the asset. Families have the legal right to either clear the debt, refinance the balance, or allow the bank to sell the collateral and refund any surplus.",
        },
      ],
      searchInfo: [
        "Permanent Account Number (PAN) of the borrower",
        "Registered mobile numbers and email addresses",
        "Authorized credit bureau report (CIBIL / Experian / Equifax)",
        "Bank statements showing monthly auto-debit (NACH / ECS) deductions",
        "Loan sanction letters, account numbers, and property title deposit receipts",
      ],
    },
    capabilities: [
      {
        title: "Credit Profile & Debt Mapping",
        description:
          "Guidance on obtaining authorized post-demise credit bureau records and cataloging outstanding obligations across institutions.",
        type: "Guided Preparation",
      },
      {
        title: "Credit Shield Insurance Verification",
        description:
          "Check whether home loans or credit cards had active life insurance riders that extinguish outstanding balances upon submission of the death certificate.",
        type: "Automated & Assisted",
      },
      {
        title: "Creditor Notification Dossiers",
        description:
          "Formal notification letters informing banks and NBFCs of demise to freeze interest accumulation, cease collection calls, and settle accounts lawfully.",
        type: "Guided Preparation",
      },
      {
        title: "Liability vs. Asset Offset Advisory",
        description:
          "Clear calculations helping legal representatives determine estate solvency before undertaking asset distribution.",
        type: "AI Document Analysis",
      },
    ],
    documents: {
      items: [
        {
          name: "Death Certificate of the Borrower",
          purpose: "Primary legal evidence to notify lenders, stop automated penalties, and trigger insurance claims.",
          isMandatory: true,
        },
        {
          name: "Legal Heir Certificate / Letter of Administration",
          purpose: "Authorizes the representative to communicate with lending institutions and request closure statements.",
          isMandatory: true,
        },
        {
          name: "Loan Sanction Letters & Amortisation Schedules",
          purpose: "Details the original principal, current outstanding, and terms of borrowing.",
          isMandatory: false,
        },
        {
          name: "Credit Shield / Loan Protection Policy Documents",
          purpose: "Essential for claiming debt payoff from the partnered insurance underwriter.",
          isMandatory: false,
        },
        {
          name: "Lender Formal Death Notification Form",
          purpose: "Bank-specific documentation for freezing credit lines and initiating probate review.",
          isMandatory: true,
        },
      ],
      disclaimer:
        "Credit cards and debts represent financial obligations, not recoverable assets. WealthPass provides organizational and claim-preparation assistance to help families understand and resolve liabilities lawfully; final debt closure rests with each lender.",
    },
    processSteps: [
      {
        number: "01",
        name: "Discover",
        title: "Catalogue All Active Obligations",
        description:
          "Review credit bureau statements and banking debits to build a comprehensive list of all outstanding liabilities.",
      },
      {
        number: "02",
        name: "Organise",
        title: "Collect Agreements & Insurance Riders",
        description:
          "Assemble sanction letters, loan account numbers, and investigate whether credit insurance coverage was attached.",
      },
      {
        number: "03",
        name: "Understand",
        title: "Assess Legal Rights & Protections",
        description:
          "Understand statutory heir protection under Indian civil law and verify whether debts are secured or unsecured.",
      },
      {
        number: "04",
        name: "Track",
        title: "Resolve Accounts & Obtain NOCs",
        description:
          "Submit formal notices to lenders, claim insurance payoffs, and obtain No Objection Certificates (NOC) and No Dues Certificates.",
      },
    ],
    faqs: [
      {
        question: "Are children or spouses personally responsible for a deceased person's credit card debt?",
        answer:
          "No. Under Indian law, legal heirs are not personally liable for unsecured debts such as credit cards. If the deceased individual left assets, the debt can only be claimed against those inherited assets, up to their value. If there are no inherited assets, the debt is written off by the bank.",
      },
      {
        question: "What is Loan Protection Insurance and how does it help?",
        answer:
          "When taking home loans or personal loans, borrowers frequently opt for credit life insurance (e.g., SBI Rinn Raksha, ICICI Lombard Home Loan Protect). In the event of the borrower's death, the insurance company pays the entire remaining principal directly to the lender, relieving the family of all future EMI obligations.",
      },
      {
        question: "What should we do if collection recovery agents call the family?",
        answer:
          "Send a formal written notification of the borrower's death accompanied by a copy of the death certificate. Under RBI Fair Practices Code, lenders and recovery agents must treat bereaved families respectfully and must cease informal collection outreach while formal estate documentation is examined.",
      },
      {
        question: "Can banks take possession of our home if the borrower passed away?",
        answer:
          "For secured home loans, the lender holds a mortgage on the property. However, banks cannot arbitrarily seize the home without due process. Surviving co-borrowers or legal heirs have the right to either continue servicing the loan, claim linked mortgage insurance, or restructure the mortgage in their name.",
      },
    ],
    finalCta: {
      title: "Organize and protect your family from debt liabilities",
      description:
        "Map outstanding credit obligations, verify insurance coverage, and ensure your family's legal rights are safeguarded.",
    },
  },

  "retirement-accounts": {
    slug: "retirement-accounts",
    name: "Retirement Accounts",
    eyebrow: "ASSET CATEGORY GUIDE • PENSION & RETIREMENT IN INDIA",
    heroTitle: "Trace forgotten provident funds, pensions & retirement savings.",
    heroDescription:
      "Over ₹9,000 Crores in inoperative Employees' Provident Fund (EPF) balances, National Pension System (NPS) corpuses, and Public Provident Funds (PPF) remain unclaimed across India. Learn how to locate inactive retirement accounts and claim statutory survivor benefits.",
    heroStat: {
      label: "Inoperative EPF Balances",
      value: "₹9,200+ Cr",
      detail: "Provident fund balances held in inactive accounts across EPFO field offices.",
    },
    image: "/static/assets/wealthpass-mobile-app.jpg",
    imageAlt: "Reviewing provident fund and pension records on mobile",
    understanding: {
      includes: [
        "Employees' Provident Fund (EPF) and Employees' Pension Scheme (EPS) balances with EPFO",
        "Exempted PF Trusts managed by large private and public corporations (e.g., TCS, Infosys, BHEL)",
        "Public Provident Fund (PPF) accounts held at designated post offices and authorized commercial banks",
        "National Pension System (NPS Tier-1 and Tier-2) accumulated retirement corpuses",
        "Employees' Deposit Linked Insurance (EDLI) statutory life coverage up to ₹7,00,000",
        "Gratuity entitlements from past qualifying employers (5+ years of continuous service)",
      ],
      whyLost: [
        {
          title: "Multiple Unlinked UANs Across Job Changes",
          description:
            "Employees switching jobs prior to universal online linking often received a new Member ID and UAN from each employer, leaving older provident fund balances dormant.",
        },
        {
          title: "Employer Closure or Transition",
          description:
            "When previous employers shut down operations, merged, or lost HR records, employees often found it difficult to get physical claim forms attested by the authorized signatory.",
        },
        {
          title: "Unclaimed EDLI Life Insurance",
          description:
            "Many families are unaware that every active EPF member is automatically insured under the EDLI Scheme up to ₹7 Lakh at zero cost, which can be claimed upon the employee's death in service.",
        },
      ],
      commonSituations: [
        {
          title: "Inoperative Account Classification",
          description:
            "An EPF account becomes inoperative when no contribution is made for 36 months following retirement or permanent migration. Inoperative accounts continue to accrue interest up to 58 years of age.",
        },
        {
          title: "Widow and Children Pension (EPS Form 10D)",
          description:
            "Under the Employees' Pension Scheme 1995, if a member dies while in service, their spouse is entitled to a lifelong monthly widow pension, and up to two minor children receive concurrent child pensions.",
        },
        {
          title: "Matured 15-Year PPF Accounts",
          description:
            "PPF accounts mature after 15 financial years. If neither closed nor extended with contributions, they continue earning post-office interest indefinitely until claimed by the holder or legal heirs.",
        },
      ],
      searchInfo: [
        "Universal Account Number (UAN) or historical PF Member ID",
        "Permanent Account Number (PAN) and Aadhaar number",
        "Permanent Retirement Account Number (PRAN) for NPS",
        "Names and addresses of all previous employers and approximate service dates",
        "Old salary slips, Form 16 certificates, or EPF passbook printouts",
      ],
    },
    capabilities: [
      {
        title: "UAN & Multi-Member ID Tracing",
        description:
          "Guidance on locating forgotten Member IDs across EPFO regional offices and consolidating scattered service records.",
        type: "Official Registry Link",
        officialNote: "Integrates with EPFO Unified Portal guidance and PFRDA CRA lookup pathways.",
      },
      {
        title: "Composite Claim Dossier Compilation",
        description:
          "Generate pre-filled Form 20 (PF withdrawal by nominee/heir), Form 10D (Monthly Pension application), and Form 5IF (EDLI ₹7 Lakh assurance).",
        type: "Guided Preparation",
      },
      {
        title: "AI-Assisted Pension Scrutiny",
        description:
          "Examine past salary slips and service history to calculate eligible pensionable service and approximate gratuity entitlements.",
        type: "AI Document Analysis",
      },
      {
        title: "EPFO Grievance & Tracking Support",
        description:
          "Track claim status through EPFiGMS (EPFO Grievance Management System) and handle documentation discrepancies.",
        type: "Automated & Assisted",
      },
    ],
    documents: {
      items: [
        {
          name: "Composite Claim Form (Death / Inoperative / Retirement)",
          purpose: "Primary EPFO application form (Form 20 for PF balance, Form 10D for monthly pension).",
          isMandatory: true,
        },
        {
          name: "Original Death Certificate (if claiming on behalf of deceased member)",
          purpose: "Required by EPFO and PFRDA to establish legal entitlement of surviving beneficiaries.",
          isMandatory: true,
        },
        {
          name: "Cancelled Bank Cheque of Claimant / Nominee",
          purpose: "Must show the claimant's printed name, bank account number, and IFSC code for direct NEFT credit.",
          isMandatory: true,
        },
        {
          name: "Form 5IF (EDLI Insurance Claim)",
          purpose: "Required to receive statutory death insurance payout of up to ₹7,00,000.",
          isMandatory: false,
        },
        {
          name: "Legal Heir Certificate / Succession Certificate",
          purpose: "Mandatory only if no valid nomination exists in EPFO Form 2 records.",
          isMandatory: false,
        },
      ],
      disclaimer:
        "EPF, EPS, and NPS disbursements are governed by statutory trusts (EPFO and PFRDA). WealthPass assists with claim assembly, dossier pre-filling, and roadmap guidance; final claim adjudication and payout are executed exclusively by the statutory authority.",
    },
    processSteps: [
      {
        number: "01",
        name: "Discover",
        title: "Identify Inactive PF & Pension Records",
        description:
          "Map past employment history to discover unlinked Member IDs, dormant EPF balances, and NPS corpuses.",
      },
      {
        number: "02",
        name: "Organise",
        title: "Assemble Service History & Identity Records",
        description:
          "Collect Aadhaar, PAN, service records, and employer details required for EPFO e-KYC authentication.",
      },
      {
        number: "03",
        name: "Understand",
        title: "Pre-fill Composite Claim Forms",
        description:
          "Generate Form 20, Form 10D, and Form 5IF claims accurately to prevent rejection due to minor data mismatches.",
      },
      {
        number: "04",
        name: "Track",
        title: "Monitor Through Field Office Settlement",
        description:
          "Track EPFO regional office processing, field inspections, and direct bank account credit.",
      },
    ],
    faqs: [
      {
        question: "Does an inoperative EPF account stop earning interest?",
        answer:
          "No. Following notifications by the Ministry of Labour, inoperative EPF accounts continue to accrue interest at the prevailing EPFO interest rate until the member reaches 58 years of age.",
      },
      {
        question: "What is EDLI insurance and who can claim it?",
        answer:
          "Employees' Deposit Linked Insurance (EDLI) is a statutory benefit provided to all active EPF contributors. If an employee dies while in service, their registered nominee or legal heir is entitled to a tax-free payout between ₹2.5 Lakh and ₹7 Lakh, irrespective of cause of death.",
      },
      {
        question: "Can a surviving spouse receive a monthly pension from EPFO?",
        answer:
          "Yes. Under the Employees' Pension Scheme (EPS 1995), a surviving spouse is entitled to a lifelong monthly widow/widower pension, and up to two minor children receive additional monthly child pensions until age 25.",
      },
      {
        question: "What if the previous employer has closed down and cannot sign the claim?",
        answer:
          "If the company is defunct, the claim form can be attested by authorized neutral authorities such as a Magistrate, Gazetted Officer, Bank Manager of the claimant's bank account, or an MLA/MP.",
      },
    ],
    finalCta: {
      title: "Reclaim your family's hard-earned retirement savings",
      description:
        "Locate dormant provident fund balances, claim statutory pensions, and secure the benefits you are legally entitled to.",
    },
  },

  "investment-accounts": {
    slug: "investment-accounts",
    name: "Investment Accounts",
    eyebrow: "ASSET CATEGORY GUIDE • CAPITAL MARKETS IN INDIA",
    heroTitle: "Locate dormant stocks, mutual funds & unclaimed dividends.",
    heroDescription:
      "Over ₹1.5 Lakh Crore in physical share certificates, dormant mutual fund folios, and dividends transferred to the IEPF remain uncollected across India. Learn how to navigate dematerialisation, SEBI transmission guidelines, and IEPF claim processes.",
    heroStat: {
      label: "IEPF & Capital Market Pool",
      value: "₹1,50,000+ Cr",
      detail: "Unclaimed shares, corporate dividends, and inactive mutual fund holdings across India.",
    },
    image: "/static/assets/father-child-hero.jpg",
    imageAlt: "Parent discussing long-term investments and equity assets",
    understanding: {
      includes: [
        "Physical paper share certificates of listed and unlisted Indian corporations",
        "Dormant Demat accounts held across NSDL and CDSL depository participants",
        "Mutual fund folios holding units across AMCs (HDFC, ICICI Prudential, SBI, Nippon, etc.)",
        "Shares and unpaid dividends transferred to the Investor Education and Protection Fund (IEPF)",
        "Sovereign Gold Bonds (SGBs), corporate debentures, and infrastructure bonds",
      ],
      whyLost: [
        {
          title: "Physical Share Certificates in Custody",
          description:
            "Millions of Indian retail investors bought paper shares in the 1980s and 1990s. When shares became mandatory in demat form, families who did not dematerialise their certificates lost track of bonuses, splits, and dividends.",
        },
        {
          title: "Transfer to IEPF (Section 124)",
          description:
            "Under Section 124(6) of the Companies Act, 2013, if dividends on a share remain unclaimed for 7 consecutive years, both the unpaid dividend and the underlying equity shares are transferred to the IEPF Authority.",
        },
        {
          title: "Fragmented Mutual Fund Folios",
          description:
            "Before centralized platforms like MFCentral and CAMSKRA existed, investors held separate folios with individual fund houses, often with outdated addresses and unlinked bank accounts.",
        },
      ],
      commonSituations: [
        {
          title: "SEBI Simplified Transmission Guidelines",
          description:
            "Under SEBI circulars, transmission of securities up to ₹5,00,000 for physical shares and up to ₹15,00,000 for demat holdings can be settled without a court succession certificate, on execution of an indemnity bond.",
        },
        {
          title: "Name Mismatches on Aged Share Certificates",
          description:
            "Physical share certificates often show maiden names, initials, or minor spelling discrepancies compared to modern Aadhaar/PAN records, requiring formal affidavits and gazette verification.",
        },
        {
          title: "Corporate Mergers & Renaming",
          description:
            "Old companies frequently merged, changed names, or split shares (e.g., Tata Oil Mills into HUL, Jindal Iron into JSW Steel), multiplying the actual present-day value of paper certificates.",
        },
      ],
      searchInfo: [
        "Folio numbers from old dividend counterfoils or share certificates",
        "Company names and certificate numbers",
        "Client Master Report (CMR) for existing demat accounts",
        "Permanent Account Number (PAN) of the registered investor",
        "Previous residential addresses listed on old share records",
      ],
    },
    capabilities: [
      {
        title: "Registrar & Transfer Agent (RTA) Navigation",
        description:
          "Guidance through major RTAs (CAMS, KFin Technologies, Link Intime, Bigshare) to verify folios and dividend histories.",
        type: "Official Registry Link",
        officialNote: "Integrates with MFCentral and RTA portal search guidelines.",
      },
      {
        title: "IEPF Form 5 Dossier Compilation",
        description:
          "Step-by-step assembly of the mandatory e-Form IEPF-5 claim dossier, advance receipt, and indemnity bond required by the Ministry of Corporate Affairs.",
        type: "Guided Preparation",
      },
      {
        title: "Physical-to-Demat Transmission Roadmap",
        description:
          "Comprehensive checklist for Transmission Request Form (TRF), Demat Request Form (DRF), and letter of confirmation procedures.",
        type: "Guided Preparation",
      },
      {
        title: "AI-Assisted Certificate Analysis",
        description:
          "Automated recognition of certificate numbers, face values, and corporate action histories from photos of aged share documents.",
        type: "AI Document Analysis",
      },
    ],
    documents: {
      items: [
        {
          name: "Original Share Certificates or Mutual Fund Statement",
          purpose: "Primary physical evidence of ownership (an indemnity bond is required if certificates are lost).",
          isMandatory: true,
        },
        {
          name: "Certified Death Certificate (for deceased investor transmission)",
          purpose: "Establishes legal transmission event under Companies Act and SEBI regulations.",
          isMandatory: true,
        },
        {
          name: "Client Master Report (CMR) of Claimant's Demat Account",
          purpose: "Required by the RTA and company to credit transmitted shares in electronic format.",
          isMandatory: true,
        },
        {
          name: "Transmission Request Form (TRF) & Indemnity Bond",
          purpose: "Standardized SEBI formats executed on appropriate non-judicial stamp paper.",
          isMandatory: true,
        },
        {
          name: "e-Form IEPF-5 Advance Receipt & Verification Report",
          purpose: "Required exclusively for shares and dividends transferred to the Central Government IEPF Authority.",
          isMandatory: false,
        },
      ],
      disclaimer:
        "Equity and mutual fund transmissions are governed by SEBI regulations, RTA verification policies, and the IEPF Authority (Ministry of Corporate Affairs). WealthPass provides structured guidance and document preparation; final approval and share credit rest with the respective RTA, company, or IEPF Authority.",
    },
    processSteps: [
      {
        number: "01",
        name: "Discover",
        title: "Audit Folios & Corporate Actions",
        description:
          "Trace folio numbers, determine modern corporate names, and check if shares have been transferred to the IEPF.",
      },
      {
        number: "02",
        name: "Organise",
        title: "Prepare KYC & Demat Infrastructure",
        description:
          "Ensure claimants have an active demat account, Client Master Report (CMR), and certified KYC documents.",
      },
      {
        number: "03",
        name: "Understand",
        title: "Generate Transmission & IEPF Dossiers",
        description:
          "Prepare SEBI-compliant transmission packets or complete the MCA e-Form IEPF-5 documentation.",
      },
      {
        number: "04",
        name: "Track",
        title: "Follow Up with RTA & IEPF Authority",
        description:
          "Monitor nodal officer verification, corporate approval, and direct depository credit of recovered shares.",
      },
    ],
    faqs: [
      {
        question: "Can I still claim physical share certificates from companies that have changed names?",
        answer:
          "Yes. Even if a company has merged, split, or rebranded, the corporate registry maintains a continuous record of lineage. The shares remain fully valid and are credited to your demat account under the modern entity's ISIN, reflecting all historic bonus and split ratios.",
      },
      {
        question: "What is the Investor Education and Protection Fund (IEPF)?",
        answer:
          "The IEPF is a statutory authority established under Section 125 of the Companies Act, 2013. When dividends remain unclaimed for 7 years, the underlying shares and dividends are remitted to the IEPF. Legitimate investors or their legal heirs can reclaim them by filing e-Form IEPF-5 online.",
      },
      {
        question: "What is the monetary limit for claiming shares without a court succession certificate?",
        answer:
          "Under revised SEBI guidelines, the threshold for transmission without requiring a succession certificate or probate of will is up to ₹5,00,000 for securities held in physical mode and up to ₹15,00,000 for securities held in dematerialised mode.",
      },
      {
        question: "How do we claim mutual funds spread across multiple fund houses?",
        answer:
          "You can use centralized platforms like MFCentral or work directly with the major registrars (CAMS and KFintech). Submitting a single consolidated transmission packet with appropriate KYC and legal heir documentation can resolve folios across multiple asset management companies.",
      },
    ],
    finalCta: {
      title: "Unlock your family's investment wealth",
      description:
        "Trace dormant equity shares, claim unpaid dividends from IEPF, and transmit mutual funds into your name safely.",
    },
  },

  "real-estate": {
    slug: "real-estate",
    name: "Real Estate",
    eyebrow: "PROPERTY & LAND RECORDS GUIDE • INDIA",
    heroTitle: "Verify property ownership records, deeds & land titles.",
    heroDescription:
      "Real estate represents a family's largest financial asset, yet ancestral land parcels, flats, and plots frequently suffer from un-updated mutations and missing title deeds. Learn how property ownership is structured under Indian land revenue systems and how to formalize title transitions.",
    heroStat: {
      label: "Revenue Records",
      value: "State Registries",
      detail: "Official land title mutations and registered sale deeds across Indian state revenue departments.",
    },
    image: "/static/assets/mother-daughter-legacy.jpg",
    imageAlt: "Reviewing property records and land titles",
    understanding: {
      includes: [
        "Residential flats, apartments, and cooperative housing society shares",
        "Agricultural land parcels, farmlands, and ancestral rural plots",
        "Commercial office units, retail shops, and industrial sheds",
        "Housing board allotments (e.g., DDA, MHADA, BDA, HUDA) and government leases",
        "Vacant development plots, layouts, and undivided shares (UDS) of land",
      ],
      whyLost: [
        {
          title: "Registration vs. Mutation Confusion",
          description:
            "Many families assume that registering a sale deed completes all legal requirements. In reality, land revenue mutation (Khata/Patta transfer) must be executed separately with municipal authorities to update tax and ownership rolls.",
        },
        {
          title: "Ancestral Properties Without Partition Deeds",
          description:
            "Family land passed down across generations often lacks registered partition deeds, leading to co-parcenary confusion and untraced survey subdivisions.",
        },
        {
          title: "Misplaced Title Deeds & Sub-Registrar Records",
          description:
            "Original physical sale deeds stored in lockers can be difficult to locate. Families often do not realize that certified copies can be lawfully obtained from the local Sub-Registrar of Assurances.",
        },
      ],
      commonSituations: [
        {
          title: "Housing Society Share Transmission",
          description:
            "For apartments in cooperative housing societies, the society share certificate must be formally transferred to the legal heir or nominee in accordance with the state cooperative societies act and bye-laws.",
        },
        {
          title: "Encumbrance Certificate (EC) Verification",
          description:
            "An Encumbrance Certificate issued by the state registration department provides an official chronological record of all registered transactions (sales, mortgages, leases) on a specific property over 15 to 30 years.",
        },
        {
          title: "Un-executed Builder-Buyer Conveyance",
          description:
            "In many urban projects, buyers took physical possession of flats years ago, but the builder never executed a formal registered conveyance deed or deemed conveyance.",
        },
      ],
      searchInfo: [
        "Full legal name of the registered property owner",
        "Survey number, CTS number, or Khasra/Khatoni number",
        "Village, Taluk, Sub-District, and Registration District",
        "Municipal house number, ward number, or property tax assessment ID",
        "Old electricity consumer numbers, water meter bills, or property tax receipts",
      ],
    },
    capabilities: [
      {
        title: "State Land Registry Portal Navigation",
        description:
          "Guidance across state digital revenue portals (Bhulekh, Bhoomi, Kaveri, IGR Maharashtra, Banglarbhumi, Meebhoomi) for certified record searches.",
        type: "Official Registry Link",
        officialNote: "Searches utilize state-specific official land records and registration department portals.",
      },
      {
        title: "Property Mutation Checklist",
        description:
          "Step-by-step guidance on applying for municipal mutation (Khata / Patta / 7/12 extract transfer) based on inheritance.",
        type: "Guided Preparation",
      },
      {
        title: "Certified Title Copy Roadmap",
        description:
          "Procedure for applying for certified copies of lost sale deeds and title documents from the jurisdictional Sub-Registrar office.",
        type: "Guided Preparation",
      },
      {
        title: "AI Deed OCR & Encumbrance Analysis",
        description:
          "Intelligent parsing of vernacular and bilingual title deeds, survey schedules, and encumbrance certificates.",
        type: "AI Document Analysis",
      },
    ],
    documents: {
      items: [
        {
          name: "Registered Sale Deed / Title Conveyance (or Certified Copy)",
          purpose: "Primary legal instrument proving ownership registered under the Registration Act, 1908.",
          isMandatory: true,
        },
        {
          name: "Latest Encumbrance Certificate (EC)",
          purpose: "Certifies that the property is free from undisclosed legal charges or mortgages.",
          isMandatory: true,
        },
        {
          name: "Mutation Extract (Khata / Patta / Jamabandi / 7/12 Extract)",
          purpose: "Proves current revenue recognition and tax assessment in government land records.",
          isMandatory: true,
        },
        {
          name: "Latest Property Tax Paid Receipts",
          purpose: "Demonstrates continuous possession and compliance with municipal property tax laws.",
          isMandatory: false,
        },
        {
          name: "Legal Heir Certificate / Registered Will / Probate",
          purpose: "Essential for mutating ownership into the names of surviving heirs.",
          isMandatory: true,
        },
      ],
      disclaimer:
        "Real estate title transfer and mutation are governed by state-specific land revenue codes and municipal laws. WealthPass provides structured documentation assistance and registry roadmaps; official title mutation and deed registration must be executed before jurisdictional sub-registrars and revenue officers.",
    },
    processSteps: [
      {
        number: "01",
        name: "Discover",
        title: "Locate Registry & Survey Records",
        description:
          "Identify jurisdictional sub-registrar districts, survey numbers, and obtain encumbrance records.",
      },
      {
        number: "02",
        name: "Organise",
        title: "Assemble Title Deeds & Tax Records",
        description:
          "Gather original deeds or apply for certified copies, property tax receipts, and housing society shares.",
      },
      {
        number: "03",
        name: "Understand",
        title: "Review State Mutation Procedures",
        description:
          "Understand state-specific mutation requirements (Khata/Patta) and prepare legal heir affidavits.",
      },
      {
        number: "04",
        name: "Track",
        title: "Formalize Ownership Records",
        description:
          "Submit mutation applications to the local municipal corporation or Tehsildar and obtain updated extracts.",
      },
    ],
    faqs: [
      {
        question: "What is the difference between property registration and mutation?",
        answer:
          "Property registration occurs at the Sub-Registrar's office under the Registration Act and legally transfers title. Mutation (e.g., updating the Khata, Patta, or 7/12 extract) happens at the local municipal or revenue office to update government tax rolls and recognize the new owner for municipal purposes. Both are essential.",
      },
      {
        question: "How can we prove ownership if the original paper sale deed is lost?",
        answer:
          "You can apply for a certified true copy of the registered deed from the Sub-Registrar office where the property was originally registered. You should also file a police report (NCR) for the lost document, publish a public notice in local newspapers, and obtain an Encumbrance Certificate.",
      },
      {
        question: "Can property be mutated to legal heirs without a registered will?",
        answer:
          "Yes. In the absence of a will, the property passes to legal heirs under the relevant intestate succession law (e.g., Hindu Succession Act or Indian Succession Act). Mutation can be completed by submitting the Death Certificate, Legal Heir Certificate, Family Tree affidavit, and No Objection Certificates (NOCs) from co-heirs.",
      },
      {
        question: "What happens to a cooperative housing society flat when the owner passes away?",
        answer:
          "The nominee on the society register can hold the flat initially, but ownership belongs to the legal heirs. The heirs must submit a formal transmission application to the society managing committee with an indemnity bond, death certificate, and heirship proof to have the share certificate transferred.",
      },
    ],
    finalCta: {
      title: "Secure your family's property legacy",
      description:
        "Verify title records, organize land documentation, and navigate property mutation with clear step-by-step guidance.",
    },
  },

  "unclaimed-property": {
    slug: "unclaimed-property",
    name: "Unclaimed Property",
    eyebrow: "STATUTORY REPOSITORIES GUIDE • INDIA",
    heroTitle: "Find unclaimed postal savings, utility deposits & statutory funds.",
    heroDescription:
      "Beyond commercial banks and equity markets, billions in matured Post Office savings schemes (NSC, KVP), court registry deposits, utility security deposits, and government tax refunds sit unclaimed across India. Learn how official statutory repositories operate and how to claim eligible funds.",
    heroStat: {
      label: "Statutory Unclaimed Assets",
      value: "₹50,000+ Cr",
      detail: "Unclaimed postal savings, government refunds, utility caution deposits, and statutory pools.",
    },
    image: "/static/assets/cta-man-legacy.png",
    imageAlt: "Reviewing statutory depository and national savings certificates",
    understanding: {
      includes: [
        "National Savings Certificates (NSC), Kisan Vikas Patra (KVP), and Post Office Monthly Income Scheme (POMIS)",
        "Security deposits held by electricity distribution companies (DISCOMs), cooking gas agencies (LPG), and telecom providers",
        "Income tax refunds issued on closed or unvalidated bank accounts",
        "Court registry deposits, bail bonds, and land acquisition compensation in civil court treasuries",
        "Unclaimed salary arrears, gratuity, and leave encashment held in corporate custody",
      ],
      whyLost: [
        {
          title: "Physical Paper Certificates with India Post",
          description:
            "Post office savings instruments were historically issued as paper bond certificates. When families relocated across states, old certificates kept in trunks or almirahs were easily forgotten.",
        },
        {
          title: "Forgotten Caution & Utility Deposits",
          description:
            "When tenants or homeowners vacated properties, initial security deposits paid to electricity boards or gas agencies were rarely reclaimed due to complex manual refund paperwork.",
        },
        {
          title: "Tax Refunds on Closed Bank Accounts",
          description:
            "Income tax refunds fail to credit when the taxpayer's bank account is closed, unvalidated, or has a name mismatch with the IT portal, leaving refunds pending in government accounts.",
        },
      ],
      commonSituations: [
        {
          title: "Senior Citizens' Welfare Fund (SCWF)",
          description:
            "Under the Finance Act, unclaimed amounts in Post Office Savings Accounts, PPF, EPF, and other central government schemes untouched for 10 years are transferred to the SCWF. Claimants retain full rights to reclaim their balance with accrued interest.",
        },
        {
          title: "Lost National Savings Certificates (NSC/KVP)",
          description:
            "If the physical certificate is missing, India Post provides a formal procedure to issue a duplicate certificate or directly discharge the proceeds upon execution of an Indemnity Bond with sureties.",
        },
        {
          title: "Income Tax Refund Reissue for Deceased",
          description:
            "Legal heirs can register as an authorized representative on the Income Tax e-Filing portal to claim pending tax refunds and clear historical tax assessments.",
        },
      ],
      searchInfo: [
        "Full legal name, father's/spouse's name, and PAN of the depositor",
        "Historical residential addresses where utility connections or post office accounts existed",
        "Consumer numbers or consumer IDs for electricity (CA number), water, or LPG connections",
        "Old postal certificate registration numbers and issuing post office branch names",
        "Assessment years for pending income tax refunds",
      ],
    },
    capabilities: [
      {
        title: "India Post Small Savings Inquiry",
        description:
          "Guidance on locating accounts across Department of Posts branches and initiating lost-certificate discharge procedures.",
        type: "Official Registry Link",
        officialNote: "Searches utilize Department of Posts and National Savings Institute guidelines.",
      },
      {
        title: "Income Tax Legal Representative Filing",
        description:
          "Roadmap for registering as a legal heir on the Income Tax e-filing portal to request refund reissue into an authenticated bank account.",
        type: "Guided Preparation",
      },
      {
        title: "Utility Security Deposit Refund Dossiers",
        description:
          "Standardized claim templates for reclaiming power, water, and LPG cylinder security deposits upon connection surrender.",
        type: "Guided Preparation",
      },
      {
        title: "AI Analysis of Postal Certificates",
        description:
          "Extract issue dates, face value, interest maturity rates, and branch stamps from scanned paper savings certificates.",
        type: "AI Document Analysis",
      },
    ],
    documents: {
      items: [
        {
          name: "Original Postal Savings Certificate / Deposit Receipt",
          purpose: "Primary physical instrument; an indemnity bond is required if the paper certificate was lost.",
          isMandatory: true,
        },
        {
          name: "Death Certificate (if claiming on behalf of deceased relative)",
          purpose: "Required by India Post, tax authorities, and utility boards for heirship claims.",
          isMandatory: true,
        },
        {
          name: "Claimant Identification & Current Address Proof",
          purpose: "Satisfies statutory KYC requirements for disbursement.",
          isMandatory: true,
        },
        {
          name: "Legal Heirship Certificate or Sanction Order",
          purpose: "Required for post office claims exceeding ₹5,00,000 where no registered nominee exists.",
          isMandatory: false,
        },
        {
          name: "Indemnity Bond with Two Sureties (Form NC-41 / SB-84)",
          purpose: "Standard post office indemnity formats for lost certificates or non-nominated claims.",
          isMandatory: true,
        },
      ],
      disclaimer:
        "Unclaimed property encompasses diverse statutory, postal, and utility authorities. WealthPass assists in identifying potential claims and compiling compliant paperwork; final claim approval and refund issuance are executed exclusively by the respective department or enterprise.",
    },
    processSteps: [
      {
        number: "01",
        name: "Discover",
        title: "Identify Potential Unclaimed Assets",
        description:
          "Examine past addresses, post office instruments, and pending tax records to discover eligible balances.",
      },
      {
        number: "02",
        name: "Organise",
        title: "Gather Certificates & Heir Credentials",
        description:
          "Compile old receipts, consumer numbers, death certificates, and identity proof into an organized claim packet.",
      },
      {
        number: "03",
        name: "Understand",
        title: "Pre-fill Departmental Claim Packets",
        description:
          "Complete India Post claim forms, IT portal legal representative requests, or utility refund applications.",
      },
      {
        number: "04",
        name: "Track",
        title: "Follow Through to Disbursement",
        description:
          "Monitor postal branch sanction orders, tax refund reissue mandates, and direct bank credits.",
      },
    ],
    faqs: [
      {
        question: "Can we redeem a matured National Savings Certificate (NSC) if the issuing post office has closed?",
        answer:
          "Yes. You can present the certificate at any Head Post Office or computerized Sub-Post Office. The branch will initiate an inter-branch transfer and verification with the original issuing branch records before disbursing the maturity proceeds.",
      },
      {
        question: "How do we claim income tax refunds of a deceased family member?",
        answer:
          "A legal heir must first register as an 'Authorized Legal Representative' on the Income Tax e-Filing portal by uploading the Death Certificate, Legal Heir Certificate, and PAN cards. Once approved, the representative can log in and request a 'Refund Reissue' directly to the heir's bank account.",
      },
      {
        question: "What is the procedure if a post office savings certificate was lost or destroyed?",
        answer:
          "You must apply for a duplicate certificate or direct discharge by submitting Form NC-29 at the relevant post office, supported by an Indemnity Bond (Form NC-41) and two independent financial sureties.",
      },
      {
        question: "How long does India Post take to settle deceased depositor claims?",
        answer:
          "Nominated claims are typically settled within 7 working days. Non-nominated claims up to ₹5,00,000 are settled within 15 to 30 days following scrutiny of legal heir affidavits and verification by the Postal Divisional Superintendent.",
      },
    ],
    finalCta: {
      title: "Discover unclaimed statutory deposits today",
      description:
        "Trace postal certificates, recover utility caution balances, and resolve pending government refunds with clarity.",
    },
  },

  "vehicles": {
    slug: "vehicles",
    name: "Vehicles",
    eyebrow: "MOTOR VEHICLES & RTO REGISTRY GUIDE • INDIA",
    heroTitle: "Verify vehicle ownership, registration & title transfer.",
    heroDescription:
      "When a vehicle owner passes away or cars and two-wheelers sit unused, formal ownership transfer through the Regional Transport Office (RTO) is legally mandated under the Motor Vehicles Act. Learn how to verify VAHAN records, clear loan hypothecation, and execute legal heir vehicle transfers.",
    heroStat: {
      label: "Statutory Transfer Window",
      value: "30 / 90 Days",
      detail: "RTO notification required within 30 days of demise; transfer application within 3 months.",
    },
    image: "/static/assets/father-child-legacy.jpg",
    imageAlt: "Vehicle registration and title documentation",
    understanding: {
      includes: [
        "Four-wheelers, private cars, SUVs, and luxury motor vehicles",
        "Two-wheelers (motorcycles, scooters, electric vehicles)",
        "Commercial transport vehicles, passenger cabs, and auto-rickshaws",
        "Agricultural tractors, commercial trailers, and construction equipment",
        "Vintage cars, classic vehicles, and out-of-state registered automobiles",
      ],
      whyLost: [
        {
          title: "Vehicles Parked in Family Garages",
          description:
            "Following the death of a family member, cars and two-wheelers often remain parked without anyone updating the Registration Certificate (RC), leaving the title in a deceased person's name.",
        },
        {
          title: "Uncleared Bank Hypothecation (HP)",
          description:
            "Even after a vehicle loan was fully repaid years ago, owners frequently forgot to file Form 35 and obtain an RTO endorsement to remove the bank's hypothecation from the RC book.",
        },
        {
          title: "Insurance Nullification Risk",
          description:
            "Under Indian insurance law, motor insurance automatically becomes invalid if the vehicle continues to be operated after the owner's demise without informing the insurer within statutory deadlines.",
        },
      ],
      commonSituations: [
        {
          title: "Statutory Deadlines Under MV Act (Section 50)",
          description:
            "Under Rule 56 of the Central Motor Vehicles Rules, 1989, the successor using the vehicle must report the demise to the RTO within 30 days and formally apply for ownership transfer within 3 months.",
        },
        {
          title: "Form 31 Deceased Transfer Procedure",
          description:
            "Ownership transfer upon the death of the registered owner requires Form 31, accompanied by the Death Certificate, No Objection Certificates (NOC) from other legal heirs, and valid insurance/PUC.",
        },
        {
          title: "Inter-State Vehicle Transfers (NOC Requirement)",
          description:
            "If an inherited vehicle is brought to another state for more than 11 months, an RTO No Objection Certificate (Form 28) and local re-registration with road tax adjustment are mandatory.",
        },
      ],
      searchInfo: [
        "Vehicle Registration Number (e.g., DL-01-AB-1234, MH-02-CD-5678)",
        "Chassis Number and Engine Number (from RC book or insurance policy)",
        "Registered owner full name and residential address on record",
        "Jurisdictional Regional Transport Office (RTO) code",
        "Vehicle loan account details (if loan hypothecation exists)",
      ],
    },
    capabilities: [
      {
        title: "MoRTH Parivahan / VAHAN Record Verification",
        description:
          "Guidance on checking public vehicle fitness, tax validity, active loan hypothecation, and blacklisting status on official VAHAN portals.",
        type: "Official Registry Link",
        officialNote: "Integrates with Ministry of Road Transport and Highways (MoRTH) Parivahan verification guidance.",
      },
      {
        title: "RTO Form 31 Dossier Compilation",
        description:
          "Automated pre-filling of Form 31 (Deceased Owner Transfer), Form 35 (Hypothecation Cancellation), and legal heir No Objection affidavits.",
        type: "Guided Preparation",
      },
      {
        title: "Insurance Policy Endorsement Roadmap",
        description:
          "Instructions for transferring the existing motor insurance policy and transferring accumulated No Claim Bonus (NCB) to the new owner.",
        type: "Guided Preparation",
      },
      {
        title: "AI Vehicle RC & Invoice OCR",
        description:
          "Instant extraction of chassis numbers, engine codes, seating capacities, and registration validity from photos of smart card RCs.",
        type: "AI Document Analysis",
      },
    ],
    documents: {
      items: [
        {
          name: "Original Registration Certificate (RC Book or Smart Card)",
          purpose: "Primary statutory document proving vehicle registration under the Motor Vehicles Act.",
          isMandatory: true,
        },
        {
          name: "Certified Copy of Death Certificate",
          purpose: "Required by the RTO to initiate transfer of ownership upon death of the registered owner.",
          isMandatory: true,
        },
        {
          name: "Form 31 (Application for Transfer of Ownership on Death)",
          purpose: "Prescribed statutory application form under the Central Motor Vehicles Rules.",
          isMandatory: true,
        },
        {
          name: "Valid Motor Insurance Certificate & PUC Certificate",
          purpose: "Mandatory prerequisite for any RTO endorsement or transfer.",
          isMandatory: true,
        },
        {
          name: "Form 35 + Bank NOC (if loan hypothecation exists)",
          purpose: "Required to remove the bank's lien from the registration record upon loan payoff.",
          isMandatory: false,
        },
        {
          name: "Affidavit / NOC from All Other Legal Heirs",
          purpose: "Consents to transfer the vehicle into the name of one designated family member.",
          isMandatory: true,
        },
      ],
      disclaimer:
        "Vehicles are regulated personal property under the Motor Vehicles Act, 1988. WealthPass provides organizational tools, form pre-filling, and procedural roadmaps; physical vehicle inspection and final RC endorsement are executed exclusively by the jurisdictional Regional Transport Office (RTO).",
    },
    processSteps: [
      {
        number: "01",
        name: "Discover",
        title: "Verify VAHAN Registration Status",
        description:
          "Check registration validity, active loan hypothecations, insurance currency, and RTO jurisdiction.",
      },
      {
        number: "02",
        name: "Organise",
        title: "Assemble Vehicle Documents & NOCs",
        description:
          "Gather original RC, valid insurance, PUC, death certificate, and signed consent NOCs from all legal heirs.",
      },
      {
        number: "03",
        name: "Understand",
        title: "Pre-fill RTO Form 31 & Form 35",
        description:
          "Generate compliant application forms and calculate applicable state RTO transfer fees and road taxes.",
      },
      {
        number: "04",
        name: "Track",
        title: "Complete RTO Submission & RC Delivery",
        description:
          "Submit the file to the jurisdictional RTO, schedule physical inspection if needed, and receive updated smart card RC.",
      },
    ],
    faqs: [
      {
        question: "Can a family member legally drive a deceased person's car before the RC is transferred?",
        answer:
          "Under Rule 56 of the Central Motor Vehicles Rules, the person succeeding to the possession of the vehicle can legally use it for up to 30 days, provided they inform the RTO in writing within 30 days and apply for ownership transfer within 3 months. However, the insurance company must also be informed immediately to avoid invalidating accident coverage.",
      },
      {
        question: "What happens if a loan was taken on the vehicle and the bank still holds hypothecation?",
        answer:
          "If the loan was cleared, you must obtain a Loan Closure NOC and two copies of Form 35 signed by the bank. Both the hypothecation removal (Form 35) and the ownership transfer (Form 31) can be submitted together to the RTO to issue a clean RC in the heir's name.",
      },
      {
        question: "Do all legal heirs need to visit the RTO in person?",
        answer:
          "Generally, no. Only the heir in whose name the vehicle is being transferred needs to complete biometric or physical verification. Other legal heirs can sign a notarized No Objection Certificate (NOC) and affidavit waiving their claim in favour of the applicant.",
      },
      {
        question: "What happens to the existing motor insurance policy?",
        answer:
          "You must notify the motor insurance company within 14 days of the transfer. The policy can be transferred to the new owner upon submitting the new RC and paying a nominal fee, preserving any accumulated No Claim Bonus (NCB) where applicable.",
      },
    ],
    finalCta: {
      title: "Formalize your family's vehicle ownership",
      description:
        "Check vehicle records, remove old loan hypothecations, and complete RTO legal heir transfers with total compliance.",
    },
  },

  "business-ownership": {
    slug: "business-ownership",
    name: "Business Ownership",
    eyebrow: "CORPORATE & COMMERCIAL HOLDINGS GUIDE • INDIA",
    heroTitle: "Trace private company shares, directorships & business interests.",
    heroDescription:
      "When a business founder, director, or partner passes away, commercial continuity hinges on formal transmission of corporate equity, partnership settlements, and statutory compliance with the Ministry of Corporate Affairs (MCA). Learn how business ownership is audited and transferred under Indian company law.",
    heroStat: {
      label: "MCA Registry Oversight",
      value: "Companies Act",
      detail: "Statutory equity transmission and directorship cessation under the Companies Act, 2013.",
    },
    image: "/static/assets/mother-daughter-legacy.jpg",
    imageAlt: "Entrepreneurs reviewing corporate records and business equity documents",
    understanding: {
      includes: [
        "Unlisted Private Limited company shares, sweat equity, and ESOP entitlements",
        "Director positions, Director Identification Numbers (DIN), and board governance records",
        "Limited Liability Partnership (LLP) partner contributions and profit-sharing rights",
        "Partnership firm capital accounts, goodwill rights, and partnership deeds",
        "Sole proprietorship commercial assets, trade licenses, GST registrations, and MSME/Udyam certificates",
      ],
      whyLost: [
        {
          title: "Private Equity Held in Physical Certificates",
          description:
            "Unlike listed public companies, shares in private limited companies were historically held in physical paper certificates stored in corporate secretarial files that family members often do not have access to.",
        },
        {
          title: "Absence of Succession Clauses in Partnership Deeds",
          description:
            "Under Section 42 of the Indian Partnership Act, 1932, a partnership firm automatically dissolves upon the death of a partner unless the partnership deed specifically includes a clause allowing the firm to continue with surviving partners.",
        },
        {
          title: "Proprietorship Banking & GST Freezes",
          description:
            "A sole proprietorship has no legal existence separate from the proprietor. When the proprietor dies, current accounts and GSTIN numbers are frozen, disrupting operations unless migrated promptly to an heir.",
        },
      ],
      commonSituations: [
        {
          title: "Board Transmission Resolution",
          description:
            "Under Section 56 of the Companies Act, 2013, transfer of shares by operation of law (transmission) does not require a formal transfer deed (SH-4) or stamp duty. The board of directors passes a resolution recognizing the heir upon submission of the death certificate and heirship proof.",
        },
        {
          title: "Vacation of Director Office (DIR-12)",
          description:
            "Upon the demise of a company director, the company must file MCA Form DIR-12 with the Registrar of Companies (ROC) within 30 days to record the cessation of directorship.",
        },
        {
          title: "Surviving Partner Settlement (Section 37)",
          description:
            "If surviving partners continue the business without settling the deceased partner's account, the deceased's legal representatives have a statutory right to either 6% per annum interest or a proportionate share of profits earned using the deceased's capital.",
        },
      ],
      searchInfo: [
        "Corporate Identification Number (CIN) or LLPIN",
        "Director Identification Number (DIN) of the deceased",
        "Permanent Account Number (PAN) of the corporate entity",
        "Goods and Services Tax Identification Number (GSTIN)",
        "Registered office address and official company email ID registered on MCA21",
      ],
    },
    capabilities: [
      {
        title: "MCA21 Corporate & Directorship Master Search",
        description:
          "Guidance on verifying company master data, active directorships, shareholding disclosures, and charges on the official MCA21 portal.",
        type: "Official Registry Link",
        officialNote: "Searches utilize official Ministry of Corporate Affairs (MCA21) public data guidelines.",
      },
      {
        title: "Private Equity Transmission Dossiers",
        description:
          "Standardized transmission requests, board resolution drafts, indemnity bonds, and legal heir affidavits tailored for private limited companies.",
        type: "Guided Preparation",
      },
      {
        title: "Partnership Deed Succession Audit",
        description:
          "Guidance on auditing partnership agreements to identify dissolution clauses, capital buy-out rights, and profit share entitlements.",
        type: "Guided Preparation",
      },
      {
        title: "AI Charter & MOA/AOA Analysis",
        description:
          "Automated review of Memorandum and Articles of Association to check pre-emption rights, share transfer restrictions, and transmission clauses.",
        type: "AI Document Analysis",
      },
    ],
    documents: {
      items: [
        {
          name: "Original Share Certificates or Partnership Deed",
          purpose: "Primary physical evidence of ownership and profit-sharing ratio.",
          isMandatory: true,
        },
        {
          name: "Certified Death Certificate",
          purpose: "Mandatory trigger for corporate transmission and MCA cessation filings.",
          isMandatory: true,
        },
        {
          name: "Transmission Request Letter to Board of Directors",
          purpose: "Formal application from the legal heir requesting entry into the Register of Members.",
          isMandatory: true,
        },
        {
          name: "Legal Heir Certificate / Succession Certificate / Probated Will",
          purpose: "Establishes lawful title to corporate shares or capital balances.",
          isMandatory: true,
        },
        {
          name: "Indemnity Bond & Affidavit from Legal Heirs",
          purpose: "Protects the company and its board against rival ownership claims.",
          isMandatory: true,
        },
        {
          name: "MCA Form DIR-12 (for Company Directors)",
          purpose: "Statutory notification filed with the Registrar of Companies to update the MCA portal.",
          isMandatory: false,
        },
      ],
      disclaimer:
        "Corporate equity, directorships, and commercial partnerships are governed by the Companies Act, 2013, the Limited Liability Partnership Act, 2008, and the Indian Partnership Act, 1932. WealthPass assists in compiling statutory dossiers and governance roadmaps; formal share transmission is executed exclusively by the company's board of directors or partners.",
    },
    processSteps: [
      {
        number: "01",
        name: "Discover",
        title: "Audit MCA Master Data & Corporate Lineage",
        description:
          "Trace DINs, CINs, registered charges, and company secretarial records on the MCA21 repository.",
      },
      {
        number: "02",
        name: "Organise",
        title: "Assemble Incorporation Charters & Shares",
        description:
          "Gather share certificates, MOA/AOA, partnership deeds, financial statements, and heirship records.",
      },
      {
        number: "03",
        name: "Understand",
        title: "Prepare Transmission Resolutions",
        description:
          "Draft board transmission resolutions, indemnity bonds, and ROC cessation filings (DIR-12).",
      },
      {
        number: "04",
        name: "Track",
        title: "Update Register of Members & Capital",
        description:
          "Ensure the board records the transmission, updates the Register of Members, and issues endorsed certificates.",
      },
    ],
    faqs: [
      {
        question: "How do shares in an unlisted Private Limited company get transferred to an heir?",
        answer:
          "Under Section 56 of the Companies Act, 2013, this process is known as 'transmission' rather than 'transfer'. No share transfer deed (Form SH-4) or stamp duty is required. The legal heir submits the Death Certificate, Legal Heirship proof, an Indemnity Bond, and a Transmission Request. The Board of Directors then passes a resolution and updates the Register of Members.",
      },
      {
        question: "What happens if a partnership firm only had two partners and one passes away?",
        answer:
          "If a partnership firm consists of only two partners, the demise of one partner automatically dissolves the firm as a matter of law, because a partnership requires at least two persons. The surviving partner must settle the accounts with the deceased partner's heirs and pay them their capital, share of profits, and share in goodwill.",
      },
      {
        question: "Can a family member take over a deceased parent's sole proprietorship and GSTIN?",
        answer:
          "Because a proprietorship is legally identical to the individual, the old GSTIN cannot simply be updated. The legal heir must obtain a new PAN and new GSTIN, and then file Form GST ITC-02 to transfer accumulated input tax credit (ITC) and inventory from the old business to the new business entity.",
      },
      {
        question: "What should be done regarding the deceased person's Director Identification Number (DIN)?",
        answer:
          "The company must file Form DIR-12 with the Registrar of Companies (ROC) within 30 days of demise, attaching the death certificate, to formally intimate the cessation of directorship and update the MCA master data.",
      },
    ],
    finalCta: {
      title: "Preserve and protect your family's business legacy",
      description:
        "Verify corporate shareholding, execute compliant equity transmission, and navigate business succession with confidence.",
    },
  },
};

export const CATEGORY_SLUG_MAP: Record<string, string> = {
  "Bank Accounts": "bank-accounts",
  "Life Insurance": "life-insurance",
  "Credit Cards & Debts": "credit-cards-debts",
  "Retirement Accounts": "retirement-accounts",
  "Investment Accounts": "investment-accounts",
  "Real Estate": "real-estate",
  "Unclaimed Property": "unclaimed-property",
  "Vehicles": "vehicles",
  "Business Ownership": "business-ownership",
};
