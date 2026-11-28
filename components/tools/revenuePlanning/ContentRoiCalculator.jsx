"use client";

import {
  useState,
  useMemo,
  useId,
} from "react";

import {
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Info,
  Download,
  Copy,
  Check,
  ShieldCheck,
  Printer,
} from "lucide-react";

export const faqs = [
  {
    question: "How do I calculate content marketing ROI?",
    answer:
      "Subtract your total content investment from content-credited closed-won revenue, divide by the investment and multiply by 100. For a gross-profit-based calculation, multiply credited revenue by gross margin before subtracting investment. Neither calculation proves incremental impact.",
  },
  {
    question:
      "What is the difference between content-sourced and content-influenced revenue?",
    answer:
      "Sourced revenue comes from deals classified as content-sourced under your CRM rules. Influenced revenue includes unique closed-won deals with qualifying content engagement, including sourced deals. The calculator subtracts sourced revenue from the influenced total before applying credit to assisted revenue.",
  },
  {
    question:
      "Should I include influenced pipeline in content marketing ROI?",
    answer:
      "No. Open pipeline is potential revenue, not closed-won revenue. Report it separately and exclude it from the ROI numerator until deals close.",
  },
  {
    question:
      "How much credit should I assign to content-influenced deals?",
    answer:
      "There is no universal percentage. Use your documented attribution policy or compare scenarios, including sourced-only. A manual credit percentage is an assumption, not proof of causation. If your CRM already allocates fractional credit across channels, use the pre-attributed mode instead.",
  },
  {
    question: "What costs should I include?",
    answer:
      "Include relevant agency and freelancer fees, allocated payroll, production, editing, distribution, tools and other costs. Count each cost once and match the cost scope to the revenue scope.",
  },
  {
    question:
      "Can I use this calculator for a finance or board report?",
    answer:
      "Yes, as a transparent attribution-based return analysis. Use a consistent revenue basis, reconcile unique deals with your CRM, document the attribution policy and include all relevant costs. Closed-won contract value is not necessarily recognised revenue or cash collected.",
  },
];

const COSTS = [
  [
    "agency",
    "Agency and freelancer fees",
    "Retainers, project fees and external writers.",
  ],
  [
    "payroll",
    "Allocated internal payroll",
    "Fully loaded time spent on content, including reviews.",
  ],
  [
    "production",
    "Production and design",
    "Research, graphics, video and publishing not included above.",
  ],
  [
    "distribution",
    "Content distribution",
    "Allocated promotion and distribution spend.",
  ],
  [
    "software",
    "Software and tools",
    "Relevant subscriptions and licences.",
  ],
  [
    "other",
    "Other content costs",
    "Any additional costs not counted elsewhere.",
  ],
];

const CURRENCIES = {
  GBP: "£",
  USD: "$",
  EUR: "€",
  NGN: "₦",
};


const TOOLTIPS = {

  // STEP 1 — REVENUE & ATTRIBUTION

  "Currency":
    "Choose the reporting currency used in your CRM or finance records. All revenue and cost figures must use the same currency. Changing currency does not convert historical values using exchange rates.",

  "Reporting period":
    "Choose how frequently you are reviewing content performance. Monthly is useful for regular reporting, quarterly for marketing reviews, and annual for budget and investment discussions. Choose Custom if your reporting period follows a different schedule.",

  "Reporting window":
    "Enter the exact dates covered by this report, such as January–December 2026 or 1 April–30 June 2026. Revenue and costs should cover comparable periods. If content produced in earlier periods contributed to these deals, document that difference in your reporting notes.",

  "Revenue basis":
    "Choose how your business measures revenue. First-year contract value covers the first 12 months of a signed deal. Total contract value covers the full contract term. Recognised revenue is revenue recorded under your accounting policy. Cash collected is money actually received. For example, a three-year £90,000 contract may have a first-year value of £30,000. Do not mix these measures in one calculation.",

  "How is revenue attributed?":
    "Choose the method that matches the data available in your CRM. If you know the total value of sourced and influenced deals, use the first option. If your attribution software has already allocated a specific portion of each deal to content, use the second option to avoid applying attribution weights twice.",

  "Sourced & influenced revenue":
    "Use this option if your CRM identifies which deals were sourced by content and which deals engaged with content before closing. Enter the full value of each unique deal once. The calculator separates sourced revenue from additional assisted revenue and lets you decide how much credit to assign to assisted deals.",

  "Already attributed by our CRM":
    "Use this option if your CRM or attribution platform has already assigned a monetary share of revenue to content. For example, if a £100,000 deal gives content 30% attribution credit, enter £30,000 rather than the full £100,000. Do not apply an additional attribution discount.",

  "Total company revenue (optional)":
    "Enter the total revenue across all acquisition channels for the same reporting scope and revenue basis. For example, if your business closed £3 million in first-year contract value this year, use £3 million. This provides a validation check against your content revenue figures. It is not required for calculating ROI.",

  "Content-sourced revenue":
    "Enter the total value of unique closed-won deals classified as content-sourced under your CRM attribution rules. For example, if five deals acquired through your content have a combined first-year contract value of £180,000, enter £180,000. Use deal values rather than the number of customers or content interactions.",

  "Total content-influenced revenue":
    "Enter the combined value of unique closed-won deals that had a qualifying content interaction before closing, including content-sourced deals. For example, if your sourced deals are worth £180,000 and additional assisted deals are worth £1,020,000, enter £1,200,000. A deal that viewed several articles must only be counted once.",

  "Credit for assisted revenue":
    "Choose the percentage of additional influenced revenue you want to credit to content. For example, £1,200,000 in influenced revenue minus £180,000 in sourced revenue leaves £1,020,000 in assisted revenue. Assigning 25% credit adds £255,000 to the sourced revenue, giving £435,000 in credited revenue. The percentage should reflect your attribution policy or a clearly documented scenario. It is not a universal industry benchmark.",

  "Content-attributed closed-won revenue":
    "Enter the final monetary amount your CRM or attribution platform has already assigned to content across closed-won deals. Use the allocated amount rather than the total value of all influenced deals. This calculator will not apply another attribution weight to this figure.",

  "Open content-influenced pipeline (optional)":
    "Enter the combined value of unique open opportunities that have engaged with content. Exclude closed-won and closed-lost deals. For example, 12 open opportunities worth £50,000 each represent £600,000 in unweighted pipeline. Open pipeline is reported separately and never included in ROI because it has not yet converted into closed-won business.",


  // STEP 2 — CONTENT INVESTMENT

  "Build a cost breakdown":
    "Choose this option if you want to calculate the full cost of your content programme from individual expenditure categories. Include external fees, allocated employee costs, production, distribution and software. This makes it easier for finance to review the figures and identify missing or duplicated expenditure.",

  "I know the total cost":
    "Choose this option if you already have a complete content marketing expenditure figure from your finance team, accounting system or internal budget report. Include all relevant internal and external costs, not just your agency invoice.",

  "Agency and freelancer fees":
    "Enter the total fees paid or incurred for external content support during the reporting scope. Include agency retainers, freelance writers, editors and project-based content work. For example, a £4,000 monthly agency retainer over 12 months totals £48,000. Do not separately count services already included in those invoices.",

  "Allocated internal payroll":
    "Include the proportion of employee costs attributable to content strategy, writing, editing, product research, reviews and approvals. Use fully loaded employment costs where available, including employer contributions and benefits. For example, an employee costing £70,000 annually who spends 60% of their time on content contributes £42,000 to this cost category.",

  "Production and design":
    "Include additional costs for content research, design, illustrations, photography, video production, editing and publishing. Only include expenditure that has not already been counted under agency fees or internal payroll. If your agency retainer includes graphics and editing, do not enter those costs again.",

  "Content distribution":
    "Include expenditure used specifically to distribute or promote the content being evaluated, such as paid social promotion, newsletter sponsorships and content syndication. If a campaign promotes several marketing activities, allocate only the relevant share to content. Exclude unrelated advertising spend.",

  "Software and tools":
    "Include subscriptions used to research, produce, optimise, distribute or measure content. Examples include SEO software, writing tools, design platforms and attribution software. If an annual £6,000 subscription is used 50% for content work, allocate £3,000 to the content programme.",

  "Other content costs":
    "Include relevant expenses that do not fit the other categories, such as translation, localisation, specialist interviews, licensing or additional research. Only include costs associated with the content programme being measured. Leave this field empty if there are no additional expenses.",

  "Total content investment":
    "Enter the complete cost of the content marketing programme for the reporting scope. Include external fees, allocated employee time, production, distribution, software and other relevant expenditure. Exclude costs unrelated to the programme and avoid counting the same expense twice.",

  "Total investment":
    "The combined cost of your content marketing programme. In breakdown mode, this is calculated automatically by adding all six cost categories. In total cost mode, it uses the amount you entered. This figure is the denominator in the ROI calculation.",

  "Gross margin (optional)":
    "Enter the percentage of revenue remaining after the direct cost of delivering your product or service. For example, if £100,000 in revenue costs £20,000 to deliver, your gross margin is 80%. The calculator uses this to estimate gross-profit-based ROI. Exclude content marketing expenses already counted in your investment to avoid deducting them twice. Use a margin supplied by finance where possible.",

  "Account for product delivery costs":
    "Revenue-based ROI compares credited revenue against content expenditure without accounting for the cost of delivering your product. Adding gross margin provides a more conservative financial view. For example, £435,000 in credited revenue at an 80% gross margin produces £348,000 in credited gross profit. Subtracting £120,000 in content expenditure leaves £228,000 in gross-profit-based return. This is not company-wide net profit.",


  // STEP 3 — REVIEW & EXPORT

  "Revenue-based return":
    "Calculated as (content-credited revenue minus total content investment) divided by total content investment, multiplied by 100. For example, £435,000 in credited revenue against £120,000 in expenditure gives a revenue-based ROI of 262.5%. This is an attribution-based measure, not proof of incremental revenue or accounting profit.",

  "Reporting checks":
    "These checks help you identify common reporting errors before sharing the calculation with finance or leadership. Completing them records your own confirmation that the figures have been reviewed. It does not mean GrowUp has independently audited or verified your data.",

  "Revenue is deduplicated across deals and content touchpoints.":
    "Check that every unique CRM deal is counted only once in the relevant revenue total. A £50,000 deal that engaged with four articles still represents £50,000, not £200,000. Content-sourced deals should be included in the influenced total, not added on top of it.",

  "Revenue basis, reporting period and cost scope are comparable; any lag is documented.":
    "Confirm that your revenue figures use the same financial measure and that the costs relate to the content being evaluated. If content published last year influenced deals closing this year, explain how historical production costs were treated. Do not present a period-based return as a lifetime or cohort-based return.",

  "The attribution policy or scenario assumption is documented.":
    "Record how your business decides which deals are sourced or influenced by content. If you have assigned 25% credit to assisted revenue, explain whether this comes from your attribution model or is simply a planning assumption. Finance should be able to understand and reproduce the calculation.",

  "All relevant costs are included once.":
    "Reconcile your content expenditure against finance records. Check external invoices, allocated employee time, distribution, software and additional production costs. Make sure costs covered by agency fees or employee salaries are not entered again under another category.",

  "Notes & attribution policy":
    "Document anything someone reviewing this report needs to know. Include the reporting dates, revenue basis, deal inclusion rules, attribution model, assisted credit percentage, cost allocation method and any known limitations. For example: We included unique deals closed during 2026 and assigned 25% credit to assisted revenue as an illustrative scenario.",

  "Share or export":
    "Export your current figures, calculation results and reporting assumptions for internal discussions. Complete the reporting checks before presenting the results as reviewed. An exported report is not an independently verified financial statement."

};


const EMPTY = {
  currency: "GBP",
  period: "Annual",
  window: "",
  basis: "Closed-won first-year contract value",
  mode: "influence",
  company: "",
  sourced: "",
  influenced: "",
  allocated: "",
  pipeline: "",
  credit: 0,
  margin: "",
  costMode: "detail",
  totalCost: "",
  costs: Object.fromEntries(
    COSTS.map(([k]) => [k, ""])
  ),
  notes: "",
  dedup: false,
  scope: false,
  policy: false,
  costCheck: false,
};

const EXAMPLE = {
  ...EMPTY,
  window: "Illustrative 12-month reporting period",
  company: "3200000",
  sourced: "180000",
  influenced: "1200000",
  pipeline: "2400000",
  credit: 25,
  margin: "80",
  costs: {
    agency: "48000",
    payroll: "42000",
    production: "10000",
    distribution: "12000",
    software: "5000",
    other: "3000",
  },
  notes:
    "Illustrative figures. Assisted credit is a scenario assumption, not a measured attribution weight.",
  dedup: true,
  scope: true,
  policy: true,
  costCheck: true,
};

const clone = (x) => ({
  ...x,
  costs: { ...x.costs },
});

const LIMIT = 1e12;

const parse = (v, optional = false) =>
  String(v ?? "").trim() === ""
    ? optional
      ? 0
      : NaN
    : /^\d+(\.\d{0,2})?$/.test(String(v)) &&
      Number(v) <= LIMIT
    ? Number(v)
    : NaN;

const num = (n, d = 1) =>
  new Intl.NumberFormat("en-GB", {
    maximumFractionDigits: d,
  }).format(n);

const cash = (n, c) =>
  new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: c,
    maximumFractionDigits: 2,
  }).format(n);

const short = (n, c) =>
  `${n < 0 ? "−" : ""}${CURRENCIES[c]}${new Intl.NumberFormat(
    "en-GB",
    {
      notation: "compact",
      maximumFractionDigits: 2,
    }
  ).format(Math.abs(n))}`;

const pct = (n) => `${num(n)}%`;

export function calculateContentRoi(d) {
  const errors = [];
  const warnings = [];

  const company =
    d.company === "" ? null : parse(d.company);
  const pipeline =
    d.pipeline === "" ? null : parse(d.pipeline);
  const margin =
    d.margin === "" ? null : parse(d.margin);

  const sourced =
    d.mode === "influence"
      ? parse(d.sourced)
      : null;
  const influenced =
    d.mode === "influence"
      ? parse(d.influenced)
      : null;
  const allocated =
    d.mode === "allocated"
      ? parse(d.allocated)
      : null;

  const credit = Number(d.credit);

  const revenueInputs =
    d.mode === "influence"
      ? [sourced, influenced]
      : [allocated];

  if (revenueInputs.some((x) => !Number.isFinite(x)))
    errors.push(
      "Enter valid closed-won revenue figures (zero is allowed). Maximum per field: 1 trillion."
    );

  if (company !== null && !Number.isFinite(company))
    errors.push(
      "Enter a valid company revenue total."
    );

  if (pipeline !== null && !Number.isFinite(pipeline))
    errors.push(
      "Enter a valid open pipeline figure."
    );

  if (
    margin !== null &&
    (!Number.isFinite(margin) || margin > 100)
  )
    errors.push(
      "Gross margin must be between 0 and 100%."
    );

  if (
    !Number.isFinite(credit) ||
    credit < 0 ||
    credit > 100
  )
    errors.push(
      "Assisted credit must be between 0 and 100%."
    );

  if (d.mode === "influence" && sourced > influenced)
    errors.push(
      "Sourced revenue must be included in, and cannot exceed, total influenced revenue."
    );

  if (
    company !== null &&
    (d.mode === "influence"
      ? influenced
      : allocated) > company
  )
    errors.push(
      "Content revenue cannot exceed the comparable company-wide revenue total. Check deal duplication and revenue basis."
    );

  const costRows =
    d.costMode === "detail"
      ? COSTS.map(([key, label]) => ({
          label,
          value: parse(d.costs[key], true),
        }))
      : [
          {
            label: "Total content investment",
            value: parse(d.totalCost),
          },
        ];

  const cost = costRows.reduce(
    (a, x) => a + x.value,
    0
  );

  if (
    costRows.some((x) => !Number.isFinite(x.value)) ||
    !Number.isFinite(cost) ||
    cost <= 0
  )
    errors.push(
      "Enter valid content costs totalling more than zero."
    );

  const assisted =
    d.mode === "influence"
      ? influenced - sourced
      : null;

  const credited =
    d.mode === "influence"
      ? sourced + (assisted * credit) / 100
      : allocated;

  const revenueRoi =
    ((credited - cost) / cost) * 100;

  const gross =
    margin === null
      ? null
      : (credited * margin) / 100;

  const profitRoi =
    gross === null
      ? null
      : ((gross - cost) / cost) * 100;

  if (d.mode === "influence" && credit > 0)
    warnings.push(
      "Assisted credit is a scenario assumption. Even sourced revenue is attribution, not proven incremental revenue."
    );

  if (d.mode === "influence" && credit === 100)
    warnings.push(
      "100% credit assigns every influenced deal entirely to content. Other channels may claim the same revenue."
    );

  if (company === null)
    warnings.push(
      "Company revenue is missing; the calculator cannot check the content total against the business total."
    );

  if (margin === null)
    warnings.push(
      "Gross margin is missing; revenue-based return is not a profit measure."
    );

  if (revenueRoi > 1000)
    warnings.push(
      "Return exceeds 1,000%. Check attribution overlap, cost completeness and reporting scope before sharing."
    );

  if (!d.window.trim())
    warnings.push(
      "Add a reporting window so the result can be reconciled with finance and CRM records."
    );

  const verified =
    d.dedup &&
    d.scope &&
    d.policy &&
    d.costCheck &&
    !!d.window.trim();

  return {
    errors,
    warnings,
    verified,
    ready: !errors.length,
    costRows,
    cost,
    company,
    pipeline,
    margin,
    sourced,
    influenced,
    allocated,
    assisted,
    credited,
    gross,
    revenueRoi,
    profitRoi,
    net: credited - cost,
    profitNet:
      gross === null ? null : gross - cost,
    multiple: credited / cost,
    breakEven:
      margin > 0 ? cost / (margin / 100) : null,
    scenarios:
      d.mode === "influence"
        ? [
            ...new Set([0, 10, 25, 50, 100, credit]),
          ]
            .sort((a, b) => a - b)
            .map((weight) => {
              const revenue =
                sourced + (assisted * weight) / 100;
              return {
                weight,
                revenue,
                roi: ((revenue - cost) / cost) * 100,
                profit:
                  margin === null
                    ? null
                    : ((revenue * margin) / 100 -
                        cost) /
                      cost *
                      100,
              };
            })
        : [],
  };
}



function InfoTooltip({ label, text }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const content = text || TOOLTIPS[label];

  if (!content) return null;

  return (
    <span
      className={`cri-info-wrap ${open ? "is-open" : ""}`}
      onMouseLeave={() => setOpen(false)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") {
          setOpen(false);
          event.currentTarget
            .querySelector("button")
            ?.blur();
        }
      }}
    >
      <button
        type="button"
        className="cri-info-button"
        aria-label={`More information about ${label}`}
        aria-describedby={id}
        aria-expanded={open}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          setOpen((previous) => !previous);
        }}
      >
        <Info size={14} strokeWidth={1.8} />
      </button>

      <span
        id={id}
        role="tooltip"
        className="cri-tooltip"
      >
        <span className="cri-tooltip-kicker">
          FIELD GUIDANCE
        </span>

        <strong className="cri-tooltip-title">
          {label.replace(" (optional)", "")}
        </strong>

        <span className="cri-tooltip-description">
          {content}
        </span>
      </span>
    </span>
  );
}


function TooltipHeading({ children, tooltip }) {
  return (
    <h4 className="cri-heading-with-info">
      {children}
      <InfoTooltip label={tooltip || children} />
    </h4>
  );
}


function Field({
  label,
  value,
  onChange,
  prefix,
  suffix,
  help,
  placeholder = "0",
  type = "money"
}) {

  const id = useId();
  const helpId = useId();
  const [focus, setFocus] = useState(false);

  return (
    <div className="cri-field">

      <div className="cri-field-heading">
        <label htmlFor={id}>
          {label}
        </label>

        <InfoTooltip label={label} />
      </div>

      <div className="cri-control">

        {prefix && <span>{prefix}</span>}

        <input
          id={id}
          aria-describedby={help ? helpId : undefined}
          inputMode={
            type === "money"
              ? "decimal"
              : undefined
          }
          value={
            type === "money" &&
            !focus &&
            value !== "" &&
            Number.isFinite(Number(value))
              ? num(Number(value), 2)
              : value
          }
          placeholder={placeholder}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          onChange={(event) => {
            const v =
              type === "money"
                ? event.target.value.replace(/,/g, "")
                : event.target.value;

            if (
              type !== "money" ||
              /^\d*(\.\d{0,2})?$/.test(v)
            ) {
              onChange(v);
            }
          }}
        />

        {suffix && <span>{suffix}</span>}

      </div>

      {help && (
        <small id={helpId}>
          {help}
        </small>
      )}

    </div>
  );
}


function Select({
  label,
  value,
  onChange,
  options
}) {

  const id = useId();

  return (
    <div className="cri-field">

      <div className="cri-field-heading">

        <label htmlFor={id}>
          {label}
        </label>

        <InfoTooltip label={label} />

      </div>

      <select
        id={id}
        value={value}
        onChange={(event) =>
          onChange(event.target.value)
        }
      >
        {options.map((option) => (
          <option key={option}>
            {option}
          </option>
        ))}
      </select>

    </div>
  );
}


function Choice({
  selected,
  onClick,
  title,
  description
}) {

  return (
    <div
      className={`cri-choice-shell ${
        selected ? "selected" : ""
      }`}
    >

      <button
        type="button"
        className={`cri-choice ${
          selected ? "selected" : ""
        }`}
        onClick={onClick}
        aria-pressed={selected}
      >

        <span className="cri-radio">
          {selected && <Check size={13} />}
        </span>

        <span>
          <strong>{title}</strong>
          <small>{description}</small>
        </span>

      </button>

      <div className="cri-choice-info">
        <InfoTooltip label={title} />
      </div>

    </div>
  );
}




function Metric({ label, value, detail }) {
  return (
    <div className="cri-metric">
      <small>{label}</small>
      <strong>{value}</strong>
      {detail && <span>{detail}</span>}
    </div>
  );
}

function Bar({
  label,
  value,
  max,
  currency,
  tone = "",
}) {
  return (
    <div className="cri-bar">
      <div>
        <span>{label}</span>
        <strong>{cash(value, currency)}</strong>
      </div>
      <div className="cri-track">
        <i
          className={tone}
          style={{
            width: `${
              max > 0
                ? Math.max(
                    0,
                    Math.min(100, (value / max) * 100)
                  )
                : 0
            }%`,
          }}
        />
      </div>
    </div>
  );
}


function CheckRow({
  checked,
  onChange,
  children
}) {

  const id = useId();

  return (
    <div
      className={`cri-check ${
        checked ? "is-checked" : ""
      }`}
    >

      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(event) =>
          onChange(event.target.checked)
        }
      />

      <label htmlFor={id}>
        {children}
      </label>

      <InfoTooltip label={children} />

    </div>
  );
}




export default function ContentRoiCalculator() {
  const [data, setData] = useState(() =>
    clone(EXAMPLE)
  );
  const [step, setStep] = useState(0);
  const [view, setView] = useState("Overview");
  const [notice, setNotice] = useState("");

  const r = useMemo(
    () => calculateContentRoi(data),
    [data]
  );

  const c = data.currency;
  const symbol = CURRENCIES[c];
  const money = (n) => cash(n, c);
  const mini = (n) => short(n, c);

  const update = (key, value) => {
    setData((d) => ({
      ...d,
      [key]: value,
      ...(["sourced", "influenced", "allocated", "company", "mode"].includes(
        key
      )
        ? { dedup: false }
        : {}),
      ...(["period", "window", "basis"].includes(key)
        ? { scope: false }
        : {}),
      ...(["credit", "mode"].includes(key)
        ? { policy: false }
        : {}),
      ...(["totalCost", "costMode"].includes(key)
        ? { costCheck: false }
        : {}),
    }));
    setNotice("");
  };

  const changeCurrency = (value) => {
    if (value === c) return;
    if (
      window.confirm(
        "Change reporting currency? Existing monetary amounts will be cleared to prevent accidental currency relabelling. No FX conversion is performed."
      )
    ) {
      setData((d) => ({
        ...d,
        currency: value,
        company: "",
        sourced: "",
        influenced: "",
        allocated: "",
        pipeline: "",
        totalCost: "",
        costs: clone(EMPTY).costs,
        dedup: false,
        scope: false,
        costCheck: false,
      }));
      setNotice(
        "Currency changed. Re-enter monetary amounts in the selected currency."
      );
    }
  };

  const reset = (example) => {
    setData(clone(example ? EXAMPLE : EMPTY));
    setStep(0);
    setView("Overview");
    setNotice(
      example
        ? "Illustrative example loaded."
        : "Started fresh."
    );
  };

  const field = (
    key,
    label,
    help,
    opts = {}
  ) => (
    <Field
      label={label}
      value={data[key]}
      onChange={(v) => update(key, v)}
      prefix={symbol}
      help={help}
      {...opts}
    />
  );

  const report = () => [
    [
      "Report",
      "GrowUp Content Marketing ROI",
    ],
    [
      "Status",
      r.verified
        ? "User checks completed; not independently verified"
        : "Draft — verification checks incomplete",
    ],
    ["Period", data.period],
    ["Reporting window", data.window],
    ["Revenue basis", data.basis],
    ["Currency", c],
    ["Attribution mode", data.mode],
    ["Company revenue", r.company ?? "Not provided"],
    ["Sourced revenue", r.sourced ?? "Not applicable"],
    [
      "Influenced revenue including sourced",
      r.influenced ?? "Not applicable",
    ],
    ["Assisted revenue", r.assisted ?? "Not applicable"],
    [
      "Assisted credit (%)",
      data.mode === "influence"
        ? data.credit
        : "Not applicable",
    ],
    [
      "Pre-attributed revenue",
      r.allocated ?? "Not applicable",
    ],
    ["Credited revenue", r.credited],
    [
      "Open influenced pipeline (excluded)",
      r.pipeline ?? "Not provided",
    ],
    ...r.costRows.map((x) => [x.label, x.value]),
    ["Total investment", r.cost],
    ["Net revenue return", r.net],
    ["Revenue ROI (%)", r.revenueRoi],
    ["Revenue per unit invested", r.multiple],
    [
      "Gross margin (%)",
      r.margin ?? "Not provided",
    ],
    [
      "Credited gross profit",
      r.gross ?? "Not calculated",
    ],
    [
      "Net gross-profit return",
      r.profitNet ?? "Not calculated",
    ],
    [
      "Gross-profit ROI (%)",
      r.profitRoi ?? "Not calculated",
    ],
    ["Unique deals confirmed", data.dedup],
    [
      "Matching cost and revenue scope confirmed",
      data.scope,
    ],
    ["Attribution policy reviewed", data.policy],
    ["Costs checked", data.costCheck],
    ["Notes", data.notes],
    ...r.warnings.map((w) => ["Caution", w]),
    [
      "Method",
      "Revenue ROI = (credited revenue minus content cost) / content cost x 100. Gross-profit ROI uses credited revenue times gross margin. Attribution is not causation. Open pipeline excluded.",
    ],
    ...r.scenarios.map((s) => [
      `Scenario ${s.weight}% assisted credit`,
      `${money(s.revenue)} | Revenue ROI ${pct(
        s.roi
      )} | Gross-profit ROI ${
        s.profit === null ? "N/A" : pct(s.profit)
      }`,
    ]),
  ];

  const copy = async () => {
    if (!r.ready) return;
    try {
      await navigator.clipboard.writeText(
        report()
          .map(([k, v]) => `${k}: ${v}`)
          .join("\n")
      );
      setNotice("Report copied.");
    } catch {
      setNotice(
        "Clipboard unavailable. Download CSV instead."
      );
    }
  };

  const download = () => {
    if (!r.ready) return;
    const cell = (v) => {
      let s = String(v ?? "");
      if (
        typeof v === "string" &&
        /^[\s]*[=+\-@\t\r]/.test(s)
      )
        s = "'" + s;
      return '"' + s.replace(/"/g, '""') + '"';
    };
    const csv = [
      ["Metric", "Value"],
      ...report(),
    ]
      .map((row) => row.map(cell).join(","))
      .join("\r\n");
    const url = URL.createObjectURL(
      new Blob(["\uFEFF" + csv], {
        type: "text/csv;charset=utf-8",
      })
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "growup-content-marketing-roi.csv";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    setNotice("CSV exported.");
  };

  return (
    <div className="cri-root">
      <style>{css}</style>

      <div className="cri-top">
        <span className="cri-kicker">
          GROWUP / MARKETING PERFORMANCE
        </span>
        <h2>Calculate Your Content Marketing ROI.</h2>
      </div>

      <nav
        className="cri-steps"
        aria-label="Calculator steps"
      >
        {[
          "Revenue & attribution",
          "Content investment",
          "Review & export",
        ].map((s, i) => (
          <button
            type="button"
            key={s}
            aria-current={
              step === i ? "step" : undefined
            }
            className={step === i ? "active" : ""}
            onClick={() => setStep(i)}
          >
            <b>{i + 1}</b>
            {s}
          </button>
        ))}

        <span className="cri-spacer" />

        <button
          type="button"
          className="cri-example"
          onClick={() => reset(true)}
        >
          <RotateCcw size={14} /> Use example
        </button>

        <button
          type="button"
          className="cri-text"
          onClick={() => reset(false)}
        >
          Start fresh
        </button>
      </nav>

      <div className="cri-layout">
        <section
          className="cri-panel cri-editor"
          aria-label="Calculator inputs"
        >
          <div className="cri-sectionhead">
            <span className="cri-kicker">
              STEP {step + 1} OF 3
            </span>
            <small>
              {
                [
                  "Set the reporting scope",
                  "Account for all expenditure",
                  "Check before sharing",
                ][step]
              }
            </small>
          </div>

          {step === 0 && (
            <>
              <h3>What has your content contributed?</h3>
              <p className="cri-intro">
                Use actual closed-won figures from your
                CRM or finance records, not projected
                pipeline.
              </p>

              <div className="cri-grid">
                <Select
                  label="Currency"
                  value={c}
                  onChange={changeCurrency}
                  options={Object.keys(CURRENCIES)}
                />
                <Select
                  label="Reporting period"
                  value={data.period}
                  onChange={(v) => update("period", v)}
                  options={[
                    "Monthly",
                    "Quarterly",
                    "Annual",
                    "Custom",
                  ]}
                />
              </div>

              {field(
                "window",
                "Reporting window",
                "Use the same scope for revenue and costs, or document any cohort lag.",
                {
                  prefix: null,
                  type: "text",
                  placeholder: "e.g. Jan–Dec 2026",
                }
              )}

              <Select
                label="Revenue basis"
                value={data.basis}
                onChange={(v) => update("basis", v)}
                options={[
                  "Closed-won first-year contract value",
                  "Closed-won total contract value",
                  "Recognised revenue",
                  "Cash collected",
                ]}
              />

              <p className="cri-help">
                Contract value, recognised revenue and cash
                are different measures. Use one basis
                throughout; never mix ARR with total
                contract value.
              </p>

       <TooltipHeading>
  How is revenue attributed?
</TooltipHeading>

              <div className="cri-choices">
                <Choice
                  selected={data.mode === "influence"}
                  onClick={() =>
                    update("mode", "influence")
                  }
                  title="Sourced & influenced revenue"
                  description="Use unique deal totals and adjust credit for assisted deals."
                />
                <Choice
                  selected={data.mode === "allocated"}
                  onClick={() =>
                    update("mode", "allocated")
                  }
                  title="Already attributed by our CRM"
                  description="Use revenue already allocated to content under your attribution model."
                />
              </div>

              {field(
                "company",
                "Total company revenue (optional)",
                "Comparable company-wide total on the same basis, used to check for overcounting."
              )}

              {data.mode === "influence" ? (
                <>
                  <div className="cri-grid">
                    {field(
                      "sourced",
                      "Content-sourced revenue",
                      "Closed-won revenue from unique content-sourced deals."
                    )}
                    {field(
                      "influenced",
                      "Total content-influenced revenue",
                      "Include sourced deals in this total. Count each deal only once."
                    )}
                  </div>

                  <div className="cri-inset">
                    <div className="cri-between">
                      <div>
                        <span className="cri-kicker">
                          ATTRIBUTION ASSUMPTION
                        </span>
                        <TooltipHeading>
  Credit for assisted revenue
</TooltipHeading>
                      </div>
                      <strong className="cri-credit">
                        {data.credit}%
                      </strong>
                    </div>

                    <input
                      aria-label="Assisted revenue credit percentage"
                      type="range"
                      min="0"
                      max="100"
                      step="1"
                      value={data.credit}
                      onChange={(e) =>
                        update(
                          "credit",
                          Number(e.target.value)
                        )
                      }
                    />

                    <div className="cri-between cri-help">
                      <span>Sourced only</span>
                      <span>Full influence</span>
                    </div>

                    <div className="cri-presets">
                      {[0, 10, 25, 50, 100].map((v) => (
                        <button
                          type="button"
                          key={v}
                          className={
                            data.credit === v
                              ? "active"
                              : ""
                          }
                          onClick={() =>
                            update("credit", v)
                          }
                        >
                          {v}%
                        </button>
                      ))}
                    </div>

                    <p className="cri-help">
                      Credit only applies to influenced
                      revenue that was not sourced by
                      content. These percentages are
                      scenarios, not benchmarks.
                    </p>
                  </div>
                </>
              ) : (
                field(
                  "allocated",
                  "Content-attributed closed-won revenue",
                  "Enter the final allocated amount after your CRM's fractional attribution. Do not apply another discount."
                )
              )}

              {field(
                "pipeline",
                "Open content-influenced pipeline (optional)",
                "Open opportunities only. Excluded from all return calculations."
              )}

              <div className="cri-tip">
                <Info size={17} />
                <span>
                  <strong>Count deals, not touchpoints.</strong>{" "}
                  A deal that engaged with five articles must
                  not appear five times in the revenue total.
                </span>
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <h3>How much did your content cost?</h3>
              <p className="cri-intro">
                Include the full investment associated with
                the content programme and reporting scope.
              </p>

              <div className="cri-choices">
                <Choice
                  selected={data.costMode === "detail"}
                  onClick={() => update("costMode", "detail")}
                  title="Build a cost breakdown"
                  description="Account for internal and external expenditure separately."
                />
                <Choice
                  selected={data.costMode === "total"}
                  onClick={() => update("costMode", "total")}
                  title="I know the total cost"
                  description="Enter an existing finance-approved programme total."
                />
              </div>

              {data.costMode === "detail" ? (
                <div className="cri-grid">
                  {COSTS.map(([k, label, help]) => (
                    <Field
                      key={k}
                      label={label}
                      prefix={symbol}
                      value={data.costs[k]}
                      help={help}
                      onChange={(v) => {
                        setData((d) => ({
                          ...d,
                          costCheck: false,
                          costs: {
                            ...d.costs,
                            [k]: v,
                          },
                        }));
                        setNotice("");
                      }}
                    />
                  ))}
                </div>
              ) : (
                field(
                  "totalCost",
                  "Total content marketing investment",
                  "Include all relevant costs. Do not add the detailed inputs again."
                )
              )}

              <div className="cri-total">
           <span className="cri-inline-info">
  Total investment
  <InfoTooltip label="Total investment" />
</span>
                <strong>
                  {Number.isFinite(r.cost)
                    ? money(r.cost)
                    : "—"}
                </strong>
              </div>

              <div className="cri-inset">
                <span className="cri-kicker">
                  OPTIONAL FINANCE VIEW
                </span>
                <TooltipHeading>
  Account for product delivery costs
</TooltipHeading>

                {field(
                  "margin",
                  "Gross margin (optional)",
                  "Use the gross margin relevant to the credited revenue. Exclude content costs already counted above.",
                  {
                    prefix: null,
                    suffix: "%",
                    placeholder: "e.g. 80",
                  }
                )}

                <p className="cri-help">
                  This adds a gross-profit-based return
                  alongside revenue ROI. It is not company
                  net profit.
                </p>
              </div>

              <div className="cri-tip">
                <Info size={17} />
                <span>
                  <strong>
                    Match costs to the revenue scope.
                  </strong>{" "}
                  If older content generated this period's
                  deals, document the historical costs
                  included or describe the result as a
                  period-based return, not a content cohort
                  ROI.
                </span>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h3>Review your content return</h3>
              <p className="cri-intro">
                Document the assumptions your finance team
                will need to interpret the results.
              </p>

              {r.ready && (
                <div className="cri-summary">
               <span className="cri-kicker cri-inline-info">
  REVENUE-BASED RETURN
  <InfoTooltip label="Revenue-based return" />
</span>
                  <strong>{pct(r.revenueRoi)}</strong>
                  <p>
                    {money(r.credited)} credited revenue
                    against {money(r.cost)} in content
                    investment.
                  </p>
                </div>
              )}

              <TooltipHeading>
  Reporting checks
</TooltipHeading>

              <CheckRow
                checked={data.dedup}
                onChange={(v) => update("dedup", v)}
              >
                Revenue is deduplicated across deals and
                content touchpoints.
              </CheckRow>

              <CheckRow
                checked={data.scope}
                onChange={(v) => update("scope", v)}
              >
                Revenue basis, reporting period and cost
                scope are comparable; any lag is documented.
              </CheckRow>

              <CheckRow
                checked={data.policy}
                onChange={(v) => update("policy", v)}
              >
                The attribution policy or scenario
                assumption is documented.
              </CheckRow>

              <CheckRow
                checked={data.costCheck}
                onChange={(v) => update("costCheck", v)}
              >
                All relevant costs are included once.
              </CheckRow>


<div className="cri-field">

  <div className="cri-field-heading">

    <label htmlFor="cri-report-notes">
      Notes & attribution policy
    </label>

    <InfoTooltip label="Notes & attribution policy" />

  </div>

  <textarea
    id="cri-report-notes"
    rows={4}
    value={data.notes}
    onChange={(event) =>
      update("notes", event.target.value)
    }
    placeholder="Explain deal inclusion rules, attribution weights, revenue basis and any limitations."
  />

  <small>
    These notes will be included in your exported report.
  </small>

</div>



              {!r.verified && (
                <div className="cri-warning">
                  Draft report: complete the reporting checks
                  and enter a reporting window before using
                  this in a finance discussion.
                </div>
              )}

              <TooltipHeading>
  Share or export
</TooltipHeading>

              <div className="cri-actions">
                <button
                  type="button"
                  disabled={!r.ready}
                  onClick={copy}
                >
                  <Copy size={15} /> Copy summary
                </button>
                <button
                  type="button"
                  disabled={!r.ready}
                  onClick={download}
                >
                  <Download size={15} /> Download CSV
                </button>
                <button
                  type="button"
                  disabled={!r.ready}
                  onClick={() => window.print()}
                >
                  <Printer size={15} /> Print / Save PDF
                </button>
              </div>
            </>
          )}

          <div className="cri-footer">
            <button
              type="button"
              disabled={step === 0}
              onClick={() => setStep((s) => s - 1)}
            >
              <ArrowLeft size={15} /> Back
            </button>

            {step < 2 && (
              <button
                type="button"
                className="cri-primary"
                onClick={() => setStep((s) => s + 1)}
              >
                {step === 0
                  ? "Enter content costs"
                  : "Review results"}
                <ArrowRight size={15} />
              </button>
            )}
          </div>

          {notice && (
            <p role="status" className="cri-help">
              {notice}
            </p>
          )}
        </section>

        <section
          className="cri-panel cri-preview"
          aria-label="Live return analysis"
        >
          <div className="cri-previewhead">
            <span className="cri-kicker">
              ● LIVE PERFORMANCE SUMMARY
            </span>
            <h3>Your content return</h3>
            <p>Updated as you change your figures.</p>
          </div>

          <div className="cri-previewbody">
            <div className="cri-tabs">
              {["Overview", "Attribution", "Costs"].map(
                (v) => (
                  <button
                    type="button"
                    key={v}
                    aria-pressed={view === v}
                    className={view === v ? "active" : ""}
                    onClick={() => setView(v)}
                  >
                    {v}
                  </button>
                )
              )}
            </div>

            {!r.ready ? (
              <div className="cri-empty">
                <Info size={24} />
                <h4>Complete your figures</h4>
                {r.errors.map((e) => (
                  <p key={e}>{e}</p>
                ))}
              </div>
            ) : (
              <>
                <div className="cri-reportstatus">
                  <ShieldCheck size={15} />
                  {r.verified
                    ? "Reporting checks completed"
                    : "Draft · review assumptions"}
                </div>

                {view === "Overview" && (
                  <>
                    <div
                      className={`cri-hero ${
                        r.revenueRoi < 0 ? "negative" : ""
                      }`}
                    >
                      <span>Revenue-based ROI</span>
                      <strong>{pct(r.revenueRoi)}</strong>
                      <p>
                        {num(r.multiple, 2)}× credited
                        revenue / investment
                      </p>
                    </div>

                    <div className="cri-grid">
                      <Metric
                        label="Total content investment"
                        value={mini(r.cost)}
                        detail={data.period}
                      />
                      <Metric
                        label="Content-credited revenue"
                        value={mini(r.credited)}
                        detail="Closed-won only"
                      />
                      <Metric
                        label="Net revenue return"
                        value={mini(r.net)}
                        detail="Before product delivery costs"
                      />
                      <Metric
                        label="Gross-profit ROI"
                        value={
                          r.profitRoi === null
                            ? "—"
                            : pct(r.profitRoi)
                        }
                        detail={
                          r.margin === null
                            ? "Add gross margin"
                            : `At ${pct(r.margin)} gross margin`
                        }
                      />
                    </div>

                    <h4>Investment vs return</h4>

                    <Bar
                      label="Content investment"
                      value={r.cost}
                      max={Math.max(r.cost, r.credited)}
                      currency={c}
                      tone="muted"
                    />
                    <Bar
                      label="Credited revenue"
                      value={r.credited}
                      max={Math.max(r.cost, r.credited)}
                      currency={c}
                    />

                    {r.gross !== null && (
                      <>
                        <Bar
                          label="Credited gross profit"
                          value={r.gross}
                          max={Math.max(
                            r.cost,
                            r.credited,
                            r.gross
                          )}
                          currency={c}
                          tone="light"
                        />
                        <div className="cri-line">
                          <span>Net gross-profit return</span>
                          <strong>
                            {money(r.profitNet)}
                          </strong>
                        </div>
                        <div className="cri-line">
                          <span>
                            Revenue needed to break even at
                            this margin
                          </span>
                          <strong>
                            {r.breakEven === null
                              ? "Not achievable at 0% margin"
                              : money(r.breakEven)}
                          </strong>
                        </div>
                      </>
                    )}

                    {r.pipeline !== null && (
                      <div className="cri-pipeline">
                        <span>Open influenced pipeline</span>
                        <strong>{mini(r.pipeline)}</strong>
                        <small>
                          Excluded from ROI until
                          closed-won.
                        </small>
                      </div>
                    )}
                  </>
                )}

                {view === "Attribution" && (
                  <>
                    {data.mode === "influence" ? (
                      <>
                        <h4>
                          Where the credited revenue comes
                          from
                        </h4>

                        <Bar
                          label="Content-sourced revenue"
                          value={r.sourced}
                          max={r.influenced}
                          currency={c}
                        />
                        <Bar
                          label="Credited assisted revenue"
                          value={
                            (r.assisted * data.credit) /
                            100
                          }
                          max={r.influenced}
                          currency={c}
                          tone="light"
                        />
                        <Bar
                          label="Uncredited assisted revenue"
                          value={
                            r.assisted *
                            (1 - data.credit / 100)
                          }
                          max={r.influenced}
                          currency={c}
                          tone="muted"
                        />

                        <div className="cri-inset">
                          <div className="cri-between">
                            <strong>
                              Assisted revenue credit
                            </strong>
                            <strong>{data.credit}%</strong>
                          </div>
                          <input
                            type="range"
                            aria-label="Adjust assisted credit in results"
                            min="0"
                            max="100"
                            value={data.credit}
                            onChange={(e) =>
                              update(
                                "credit",
                                Number(e.target.value)
                              )
                            }
                          />
                          <small>
                            Change this assumption to test
                            the return.
                          </small>
                        </div>

                        <h4>Attribution sensitivity</h4>

                        <div className="cri-tablewrap">
                          <table>
                            <thead>
                              <tr>
                                <th>Credit</th>
                                <th>Credited revenue</th>
                                <th>Revenue ROI</th>
                                <th>Profit ROI</th>
                              </tr>
                            </thead>
                            <tbody>
                              {r.scenarios.map((s) => (
                                <tr
                                  key={s.weight}
                                  className={
                                    s.weight === data.credit
                                      ? "active"
                                      : ""
                                  }
                                >
                                  <td>
                                    <button
                                      type="button"
                                      onClick={() =>
                                        update(
                                          "credit",
                                          s.weight
                                        )
                                      }
                                    >
                                      {s.weight}%
                                    </button>
                                  </td>
                                  <td>{mini(s.revenue)}</td>
                                  <td>{pct(s.roi)}</td>
                                  <td>
                                    {s.profit === null
                                      ? "—"
                                      : pct(s.profit)}
                                  </td>
                                </tr>
                              ))}
                            </tbody>
                          </table>
                        </div>

                        <p className="cri-help">
                          0% credits sourced revenue only. 100%
                          is the full influenced total, not
                          proven incremental revenue.
                        </p>
                      </>
                    ) : (
                      <>
                        <Metric
                          label="CRM-allocated revenue"
                          value={money(r.allocated)}
                          detail="No additional attribution weight applied"
                        />
                        <p className="cri-help">
                          Sensitivity analysis is unavailable
                          for pre-attributed figures. Review
                          the underlying CRM model instead.
                        </p>
                      </>
                    )}

                    {r.company !== null &&
                      r.company > 0 && (
                        <div className="cri-line">
                          <span>
                            Credited share of company revenue
                          </span>
                          <strong>
                            {pct(
                              (r.credited / r.company) * 100
                            )}
                          </strong>
                        </div>
                      )}
                  </>
                )}

                {view === "Costs" && (
                  <>
                    <h4>Content expenditure breakdown</h4>
                    {r.costRows.map((x) => (
                      <Bar
                        key={x.label}
                        label={x.label}
                        value={x.value}
                        max={r.cost}
                        currency={c}
                      />
                    ))}
                    <div className="cri-total">
                      <span>Total investment</span>
                      <strong>{money(r.cost)}</strong>
                    </div>
                  </>
                )}

                <details className="cri-method">
                  <summary>
                    How your return is calculated
                  </summary>
                  <p>
                    Credited revenue:{" "}
                    {data.mode === "influence"
                      ? `${money(r.sourced)} + (${money(
                          r.assisted
                        )} × ${data.credit}%)`
                      : `${money(
                          r.allocated
                        )} CRM allocated`}{" "}
                    = {money(r.credited)}.
                  </p>
                  <p>
                    Revenue ROI: ({money(r.credited)} −{" "}
                    {money(r.cost)}) ÷ {money(r.cost)} ×
                    100 = {pct(r.revenueRoi)}.
                  </p>
                  {r.gross !== null && (
                    <p>
                      Gross-profit ROI: ({money(r.credited)}{" "}
                      × {pct(r.margin)} − {money(r.cost)}) ÷{" "}
                      {money(r.cost)} × 100 ={" "}
                      {pct(r.profitRoi)}.
                    </p>
                  )}
                  <p>
                    Revenue-based return is not profit or
                    causal incrementality.
                  </p>
                </details>

                {r.warnings.length > 0 && (
                  <div className="cri-warning">
                    <strong>Interpretation notes</strong>
                    {r.warnings.map((w) => (
                      <p key={w}>{w}</p>
                    ))}
                  </div>
                )}
              </>
            )}
          </div>
        </section>
      </div>

      <div className="cri-bottom">
        <Info size={16} />
        <span>
          Use a consistent reporting scope and revenue
          basis. Results are attribution-based estimates,
          not audited profit or proof of incremental lift.
          The calculator does not access your CRM.
        </span>
      </div>
    </div>
  );
}

const css=`

/* ========================================
   INFORMATION TOOLTIPS
   ======================================== */

.cri-field-heading {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  min-height: 18px;
}

.cri-field-heading > label {
  font-size: 12px;
  line-height: 1.5;
  font-weight: 700;
  color: var(--dark);
}

.cri-inline-info {
  display: inline-flex;
  align-items: center;
  gap: 7px;
}

.cri-heading-with-info {
  display: flex;
  align-items: center;
  gap: 8px;
  flex-wrap: wrap;
}


/* Tooltip trigger */

.cri-info-wrap {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  vertical-align: middle;
  line-height: 1;
}

.cri-root .cri-info-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;

  width: 19px;
  height: 19px;
  min-width: 19px;

  padding: 0;
  border: 0;
  border-radius: 50%;

  background: transparent;
  color: #64847e;
  cursor: help;

  transition:
    background .18s ease,
    color .18s ease;
}

.cri-root .cri-info-button:hover,
.cri-root .cri-info-button:focus-visible,
.cri-info-wrap.is-open .cri-info-button {
  background: #dceee8;
  color: #167273;
}

.cri-info-button svg {
  pointer-events: none;
}


/* Tooltip panel */

.cri-tooltip {
  display: flex;
  flex-direction: column;
  gap: 9px;

  position: absolute;
  z-index: 100;
  bottom: calc(100% + 10px);
  left: 50%;

  width: 310px;
  max-width: calc(100vw - 48px);

  padding: 17px 18px 18px;

  border: 1px solid #c9ded5;
  border-top: 3px solid #167273;
  border-radius: 10px;

  background: #ffffff;
  color: #011522;

  box-shadow:
    0 4px 12px rgba(7, 59, 59, .06),
    0 16px 40px rgba(7, 59, 59, .14);

  text-align: left;
  text-transform: none;
  letter-spacing: normal;
  white-space: normal;

  opacity: 0;
  visibility: hidden;
  pointer-events: none;

  transform: translate(-50%, 5px);

  transition:
    opacity .16s ease,
    visibility .16s ease,
    transform .16s ease;
}


/* Small pointer */

.cri-tooltip::after {
  content: "";
  position: absolute;

  left: 50%;
  bottom: -6px;

  width: 10px;
  height: 10px;

  background: #ffffff;

  border-right: 1px solid #c9ded5;
  border-bottom: 1px solid #c9ded5;

  transform: translateX(-50%) rotate(45deg);
}


/* Open states */

.cri-info-wrap:focus-within .cri-tooltip,
.cri-info-wrap.is-open .cri-tooltip {
  opacity: 1;
  visibility: visible;
  transform: translate(-50%, 0);
}

@media (hover: hover) {
  .cri-info-wrap:hover .cri-tooltip {
    opacity: 1;
    visibility: visible;
    transform: translate(-50%, 0);
  }
}


/* Tooltip typography */

.cri-tooltip .cri-tooltip-kicker {
  display: block;

  font-size: 9px;
  font-weight: 800;
  line-height: 1.5;

  letter-spacing: .13em;
  color: #167273;
}

.cri-tooltip .cri-tooltip-title {
  display: block;

  font-size: 13px;
  font-weight: 750;
  line-height: 1.45;

  letter-spacing: -.01em;
  color: #011522;

  margin: 0;
}

.cri-tooltip .cri-tooltip-description {
  display: block;

  font-size: 11.5px;
  font-weight: 400;
  line-height: 1.8;

  letter-spacing: normal;
  color: #506b69;
}


/* Choice cards */

.cri-choice-shell {
  position: relative;
  min-width: 0;
}

.cri-choice-shell .cri-choice {
  padding-right: 44px;
}

.cri-choice-info {
  position: absolute;
  right: 14px;
  top: 15px;

  display: inline-flex;
  align-items: center;
}

.cri-choice-info .cri-tooltip {
  left: auto;
  right: -8px;
  transform: translateY(5px);
}

.cri-choice-info .cri-tooltip::after {
  left: auto;
  right: 11px;
  transform: rotate(45deg);
}

.cri-choice-info .cri-info-wrap:focus-within .cri-tooltip,
.cri-choice-info .cri-info-wrap.is-open .cri-tooltip {
  transform: translateY(0);
}

@media (hover: hover) {
  .cri-choice-info .cri-info-wrap:hover .cri-tooltip {
    transform: translateY(0);
  }
}


/* Reporting checkboxes */

.cri-root .cri-check {
  transition:
    border-color .2s ease,
    background .2s ease;
}

.cri-check > label {
  flex: 1;
  min-width: 0;
  cursor: pointer;
}

.cri-root .cri-check.is-checked {
  border-color: #a5cfc1;
  background: #f0f7f4;
}

.cri-check .cri-info-wrap {
  margin-top: 1px;
}

.cri-check .cri-tooltip {
  left: auto;
  right: -5px;
  transform: translateY(5px);
}

.cri-check .cri-tooltip::after {
  left: auto;
  right: 8px;
  transform: rotate(45deg);
}

.cri-check .cri-info-wrap:focus-within .cri-tooltip,
.cri-check .cri-info-wrap.is-open .cri-tooltip {
  transform: translateY(0);
}

@media (hover: hover) {
  .cri-check .cri-info-wrap:hover .cri-tooltip {
    transform: translateY(0);
  }
}


/* Tooltip icon on dark summary cards */

.cri-summary .cri-info-button {
  color: #a0dfd0;
}

.cri-summary .cri-info-button:hover,
.cri-summary .cri-info-button:focus-visible {
  background: rgba(255,255,255,.12);
  color: #ffffff;
}


/* Mobile tooltip positioning */

@media (max-width: 600px) {

  .cri-root .cri-tooltip {
    position: fixed;

    top: auto;
    bottom: 22px;
    left: 16px;
    right: 16px;

    width: auto;
    max-width: none;
    max-height: 45vh;

    overflow-y: auto;

    padding: 20px;

    z-index: 9999;

    transform: translateY(8px);
  }

  .cri-root .cri-tooltip::after {
    display: none;
  }

  .cri-root .cri-info-wrap:focus-within .cri-tooltip,
  .cri-root .cri-info-wrap.is-open .cri-tooltip {
    transform: translateY(0);
  }

  .cri-tooltip .cri-tooltip-description {
    font-size: 12.5px;
    line-height: 1.75;
  }

}


/* Hide tooltips from exported print reports */

@media print {
  .cri-root .cri-info-wrap,
  .cri-root .cri-choice-info,
  .cri-root .cri-tooltip {
    display: none !important;
  }
}


/* ========================================
   EXISTING CALCULATOR STYLES
   ======================================== */
.cri-root {
  --teal: #167273;
  --dark: #073b3b;
  --ink: #011522;
  --muted: #56716d;
  --line: #d5e4df;
  --pale: #eef4f3;
  color: var(--ink);
  font-family: inherit;
  max-width: 100%;
  font-size: 14px;
}
.cri-root * {
  box-sizing: border-box;
}
.cri-root button,
.cri-root input,
.cri-root select,
.cri-root textarea {
  font: inherit;
}
.cri-root button {
  cursor: pointer;
}
.cri-root button:disabled {
  opacity: .45;
  cursor: not-allowed;
}
.cri-root button:focus-visible,
.cri-root input:focus-visible,
.cri-root select:focus-visible,
.cri-root textarea:focus-visible,
.cri-root summary:focus-visible {
  outline: 2px solid #167273;
  outline-offset: 3px;
}
.cri-top h2 {
  font-size: clamp(24px, 3vw, 34px);
  letter-spacing: -.045em;
  margin: 9px 0 25px;
  font-weight: 800;
  line-height: 1.2;
}
.cri-kicker {
  font-size: 10px;
  font-weight: 800;
  letter-spacing: .13em;
  color: var(--teal);
}
.cri-steps {
  display: flex;
  gap: 8px;
  align-items: center;
  flex-wrap: wrap;
  padding-bottom: 18px;
  border-bottom: 1px solid var(--line);
  margin-bottom: 22px;
}
.cri-steps button,
.cri-footer button,
.cri-actions button,
.cri-presets button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  border: 1px solid var(--line);
  background: white;
  color: var(--dark);
  border-radius: 8px;
  padding: 10px 13px;
  font-size: 13px;
  font-weight: 600;
}
.cri-steps button b {
  display: grid;
  place-items: center;
  border: 1px solid currentColor;
  width: 21px;
  height: 21px;
  border-radius: 50%;
  font-size: 11px;
}
.cri-steps button.active,
.cri-footer .cri-primary,
.cri-presets button.active {
  background: #0c5b5c;
  color: white;
  border-color: #0c5b5c;
}
.cri-spacer {
  flex: 1;
}
.cri-steps .cri-example {
  background: repeating-linear-gradient(
    135deg,
    #edf7f4,
    #edf7f4 5px,
    #e4f2ee 5px,
    #e4f2ee 6px
  );
  border-color: #c1dcd5;
  color: var(--teal);
}
.cri-steps .cri-text {
  border: 0;
  background: none;
  color: var(--teal);
}
.cri-layout {
  display: grid;
  grid-template-columns: minmax(0, 1.13fr) minmax(0, .97fr);
  gap: 22px;
  align-items: start;
}
.cri-panel {
  background: white;
  border: 1px solid var(--line);
  border-radius: 15px;
  min-width: 0;
}
.cri-editor {
  padding: 28px;
}
.cri-sectionhead,
.cri-between,
.cri-line {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}
.cri-sectionhead small,
.cri-help {
  color: var(--muted);
  font-size: 11.5px;
  line-height: 1.65;
}
.cri-root h3 {
  font-size: 25px;
  line-height: 1.16;
  letter-spacing: -.04em;
  margin: 18px 0 10px;
  color: var(--dark);
  font-weight: 800;
}
.cri-root h4 {
  font-size: 14px;
  margin: 22px 0 12px;
  color: var(--dark);
  font-weight: 750;
}
.cri-intro {
  font-size: 13px;
  line-height: 1.7;
  color: var(--muted);
  margin: 0 0 22px;
}
.cri-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 13px;
}
.cri-field {
  display: flex;
  flex-direction: column;
  gap: 7px;
  min-width: 0;
  margin: 0 0 17px;
}
.cri-field > span {
  font-size: 12px;
  font-weight: 700;
  color: var(--dark);
}
.cri-field small {
  font-size: 11px;
  color: var(--muted);
  line-height: 1.55;
}
.cri-control,
.cri-field select,
.cri-field textarea {
  border: 1px solid #c9dbd5;
  border-radius: 8px;
  background: #fbfdfc;
  min-width: 0;
  width: 100%;
  color: var(--dark);
}
.cri-control {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 0 12px;
  min-height: 43px;
}
.cri-control > span {
  font-size: 13px;
  color: var(--muted);
}
.cri-control input {
  width: 100%;
  min-width: 0;
  border: 0;
  background: none;
  padding: 11px 0;
  outline: none !important;
  color: var(--ink);
  font-variant-numeric: tabular-nums;
}
.cri-control:focus-within {
  border-color: var(--teal);
  box-shadow: 0 0 0 2px #16727318;
}
.cri-field select,
.cri-field textarea {
  padding: 11px 12px;
}
.cri-field textarea {
  resize: vertical;
}
.cri-choices {
  display: grid;
  gap: 9px;
  margin-bottom: 20px;
}
.cri-choice {
  display: flex;
  text-align: left;
  align-items: center;
  gap: 12px;
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 9px;
  padding: 15px;
  background: white;
  color: var(--dark);
}
.cri-choice.selected {
  border-color: var(--teal);
  background: #f0f7f5;
}
.cri-choice strong,
.cri-choice small {
  display: block;
}
.cri-choice strong {
  font-size: 13px;
}
.cri-choice small {
  font-size: 11px;
  color: var(--muted);
  line-height: 1.5;
  margin-top: 4px;
}
.cri-radio {
  display: grid;
  place-items: center;
  width: 20px;
  height: 20px;
  border: 1px solid #a8c4bb;
  border-radius: 50%;
  flex-shrink: 0;
}
.cri-choice.selected .cri-radio {
  background: var(--teal);
  color: white;
  border-color: var(--teal);
}
.cri-inset {
  background: linear-gradient(135deg, #eef6f3, #f9fcfb);
  border: 1px solid #d6e6df;
  padding: 17px;
  border-radius: 10px;
  margin: 7px 0 20px;
}
.cri-inset h4 {
  margin: 7px 0 12px;
}
.cri-credit {
  font-size: 31px;
  color: var(--teal);
  letter-spacing: -.05em;
}
.cri-root input[type=range] {
  width: 100%;
  accent-color: var(--teal);
  margin: 12px 0;
}
.cri-presets {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin: 12px 0;
}
.cri-presets button {
  padding: 6px 11px;
  font-size: 11px;
}
.cri-tip,
.cri-bottom {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  background: #f2f7f5;
  border: 1px solid var(--line);
  padding: 13px;
  border-radius: 8px;
  font-size: 12px;
  line-height: 1.65;
  color: var(--muted);
}
.cri-tip svg,
.cri-bottom svg {
  flex-shrink: 0;
  color: var(--teal);
  margin-top: 2px;
}
.cri-tip strong {
  color: var(--dark);
}
.cri-footer {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  border-top: 1px solid var(--line);
  padding-top: 18px;
  margin-top: 24px;
}
.cri-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  padding: 16px;
  background: var(--pale);
  border-radius: 8px;
  margin: 12px 0 20px;
  color: var(--dark);
}
.cri-total strong {
  font-size: 21px;
  overflow-wrap: anywhere;
}
.cri-preview {
  overflow: hidden;
}
.cri-previewhead {
  background: linear-gradient(120deg, #073b3b, #042728);
  color: white;
  padding: 24px;
  background-image: linear-gradient(120deg, #073b3b, #042728),
    repeating-linear-gradient(
      90deg,
      transparent,
      transparent 20px,
      #ffffff10 21px
    );
}
.cri-previewhead .cri-kicker {
  color: #9cddd0;
}
.cri-previewhead h3 {
  color: white;
  margin: 10px 0 5px;
}
.cri-previewhead p {
  margin: 0;
  color: #b8d8d0;
  font-size: 12px;
}
.cri-previewbody {
  padding: 20px;
}
.cri-tabs {
  display: flex;
  gap: 4px;
  background: #eaf0ed;
  padding: 4px;
  border-radius: 8px;
  margin-bottom: 17px;
}
.cri-tabs button {
  flex: 1;
  border: 0;
  background: transparent;
  border-radius: 6px;
  padding: 9px 4px;
  font-size: 11px;
  font-weight: 700;
  color: var(--muted);
}
.cri-tabs button.active {
  background: white;
  color: var(--dark);
  box-shadow: 0 1px 3px #00000010;
}
.cri-reportstatus {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: var(--muted);
  margin-bottom: 10px;
}
.cri-hero {
  background: linear-gradient(135deg, #e6f3ee, #f5f9f7);
  border: 1px solid #cfe2da;
  border-radius: 10px;
  padding: 20px;
  margin-bottom: 13px;
}
.cri-hero > span {
  font-size: 12px;
  font-weight: 700;
  color: var(--dark);
}
.cri-hero > strong {
  display: block;
  font-size: clamp(29px, 4vw, 48px);
  letter-spacing: -.055em;
  line-height: 1.1;
  color: #126864;
  overflow-wrap: anywhere;
  margin: 9px 0;
}
.cri-hero.negative > strong {
  color: #a24237;
}
.cri-hero p {
  font-size: 12px;
  color: var(--muted);
  margin: 0;
}
.cri-metric {
  min-width: 0;
  background: #f0f5f3;
  border-radius: 9px;
  padding: 13px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.cri-metric small {
  font-size: 10.5px;
  color: var(--muted);
  font-weight: 700;
}
.cri-metric strong {
  font-size: clamp(18px, 2.4vw, 26px);
  letter-spacing: -.045em;
  color: var(--dark);
  overflow-wrap: anywhere;
}
.cri-metric span {
  font-size: 10.5px;
  color: var(--muted);
  line-height: 1.5;
}
.cri-bar {
  margin: 13px 0;
}
.cri-bar > div:first-child {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 11.5px;
  color: var(--dark);
  margin-bottom: 7px;
}
.cri-bar strong {
  text-align: right;
  overflow-wrap: anywhere;
}
.cri-track {
  height: 9px;
  background: #eaf0ed;
  border-radius: 7px;
  overflow: hidden;
}
.cri-track i {
  display: block;
  height: 100%;
  background: #167273;
  border-radius: 7px;
  transition: width .2s;
}
.cri-track i.light {
  background: #71bba9;
}
.cri-track i.muted {
  background: #a0bcb6;
}
.cri-line {
  border-top: 1px solid var(--line);
  padding: 13px 0;
  font-size: 12px;
  color: var(--muted);
}
.cri-line strong {
  color: var(--dark);
  text-align: right;
  overflow-wrap: anywhere;
}
.cri-pipeline {
  display: flex;
  flex-direction: column;
  gap: 6px;
  background: #f6f8f7;
  border: 1px dashed #c1d4cc;
  padding: 15px;
  border-radius: 8px;
  margin: 16px 0;
}
.cri-pipeline span,
.cri-pipeline small {
  font-size: 11px;
  color: var(--muted);
}
.cri-pipeline strong {
  font-size: 24px;
  color: var(--dark);
}
.cri-method {
  border-top: 1px solid var(--line);
  margin-top: 18px;
  padding-top: 14px;
  color: var(--muted);
  font-size: 11px;
  line-height: 1.65;
}
.cri-method summary {
  cursor: pointer;
  font-weight: 700;
  color: var(--teal);
  font-size: 12px;
}
.cri-warning {
  background: #fff9ed;
  border: 1px solid #ebd9b5;
  border-radius: 8px;
  padding: 13px;
  color: #775820;
  font-size: 11.5px;
  line-height: 1.6;
  margin-top: 15px;
}
.cri-warning p {
  margin: 7px 0 0;
}
.cri-empty {
  padding: 25px 10px;
  text-align: center;
  color: var(--muted);
  font-size: 12px;
  line-height: 1.6;
}
.cri-tablewrap {
  overflow: auto;
}
.cri-root table {
  border-collapse: collapse;
  width: 100%;
  font-size: 10.5px;
  text-align: right;
}
.cri-root th,
.cri-root td {
  padding: 9px 5px;
  border-bottom: 1px solid var(--line);
  white-space: nowrap;
}
.cri-root th {
  color: var(--muted);
  font-weight: 600;
}
.cri-root th:first-child,
.cri-root td:first-child {
  text-align: left;
}
.cri-root tr.active {
  background: #e6f4ef;
  color: var(--dark);
  font-weight: 700;
}
.cri-root td button {
  border: 0;
  background: none;
  color: var(--teal);
  font-weight: 700;
  text-decoration: underline;
}
.cri-check {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  margin-bottom: 9px;
  font-size: 12px;
  line-height: 1.6;
  color: var(--dark);
}
.cri-check input {
  accent-color: var(--teal);
  margin-top: 3px;
  flex-shrink: 0;
}
.cri-summary {
  background: #073b3b;
  color: white;
  border-radius: 10px;
  padding: 22px;
  margin-bottom: 20px;
}
.cri-summary .cri-kicker {
  color: #a0dfd0;
}
.cri-summary strong {
  font-size: 38px;
  display: block;
  margin: 10px 0;
  overflow-wrap: anywhere;
}
.cri-summary p {
  font-size: 12px;
  line-height: 1.6;
  margin: 0;
  color: #d0e5df;
}
.cri-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.cri-actions button {
  font-size: 11px;
}
.cri-bottom {
  margin-top: 20px;
}
.cri-root button:hover:not(:disabled) {
  filter: brightness(.97);
}
@media (max-width: 900px) {
  .cri-layout {
    grid-template-columns: 1fr;
  }
  .cri-editor {
    padding: 22px;
  }
  .cri-previewbody {
    padding: 18px;
  }
  .cri-spacer {
    display: none;
  }
}
@media (max-width: 520px) {
  .cri-grid {
    grid-template-columns: 1fr;
  }
  .cri-editor {
    padding: 16px;
  }
  .cri-steps button {
    font-size: 11px;
    padding: 8px;
  }
  .cri-sectionhead {
    align-items: flex-start;
  }
  .cri-root h3 {
    font-size: 22px;
  }
  .cri-previewbody {
    padding: 14px;
  }
}
@media (prefers-reduced-motion: reduce) {
  .cri-root * {
    transition: none !important;
  }
}
@media print {
  .cri-root .cri-steps,
  .cri-root .cri-footer,
  .cri-root .cri-actions,
  .cri-root .cri-tabs {
    display: none !important;
  }
  .cri-root .cri-layout {
    display: block;
  }
  .cri-root .cri-panel {
    break-inside: auto;
    margin-bottom: 15px;
  }
  .cri-root .cri-previewhead,
  .cri-root .cri-summary {
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
  }
  .cri-root .cri-hero,
  .cri-root .cri-metric {
    break-inside: avoid;
  }
}
`;