import { writerPosts } from "./writer-posts.js";
import { expandedPosts } from "./expanded-posts.js";
import { deliveryPosts } from "./delivery-posts.js";
import { planningPosts } from "./planning-posts.js";
import { founderPosts } from "./founder-posts.js";
import { operationsPosts } from "./operations-posts.js";

export const blogPosts = [
  ...operationsPosts,
  ...founderPosts,
  ...planningPosts,
  ...deliveryPosts,
  ...expandedPosts,
  ...writerPosts,
  {
    slug: "how-much-does-it-cost-to-build-an-mvp",
    category: "Product & engineering",
    label: "FIELD GUIDE 06",
    title: "How much does it cost to build an MVP?",
    excerpt:
      "What to look for in a quote before you fund a first release—and how to compare the build fee with the work your team takes on after launch.",
    readTime: "9 min read",
    visual: "mvp",
    socialImage: {
      src: "/images/social/mvp-cost-linkedin.png",
      alt: "Eldotz — How much does it cost to build an MVP? One button can lead to two different builds: staff-confirmed orders or automatically reserved stock.",
    },
    twitterImage: {
      src: "/images/social/mvp-cost-x.png",
      alt: "Eldotz — One button can lead to two different builds. ‘We’ve received your order’ and ‘Your stock is reserved’ require different work.",
    },
    intro:
      "Imagine two teams quoting the same order portal. Both include a ‘Submit order’ button. One expects your staff to confirm stock. The other has priced automatic reservation. On paper, you appear to be buying the same feature. In practice, you are buying two different promises.",
    flow: {
      title: "From a promise to a pilot",
      note: "Scope the smallest release that can answer a real investment question.",
      steps: ["Define the decision", "Map the workflow", "Verify dependencies", "Build the pilot", "Measure & revisit"],
    },
    sections: [
      {
        heading: "What are you actually pricing?",
        paragraphs: [
          "Picture two retailers ordering the last ten cases at the same time. Both can receive ‘We’ve received your order.’ Only one can be told ‘Your stock is reserved.’ Before comparing quotes, ask each team to write the sentence the customer will see. The difference tells you who has to keep the promise.",
          "An MVP, or minimum viable product, is the smallest usable release that lets you test an important assumption with real users. It is not a fixed number of screens or a standard package with a universal price. A useful estimate begins with the outcome the release must deliver.",
          "Try the same exercise with Approve in an internal tool, Book in a mobile app, or the most important action in a marketplace. Once you can describe what happens after the click—and who is accountable for it—a team can begin estimating the work.",
        ],
        comparison: {
          caption: "One button, two different commitments",
          columns: ["Scope decision", "Order received", "Stock reserved"],
          rows: [
            ["Customer promise", "Your request is in the queue.", "The available quantity is held for you."],
            ["Who confirms availability?", "Staff check stock and reply.", "The system checks and reserves stock."],
            ["Two simultaneous orders", "Staff resolve the competing requests before confirming.", "The reservation process must prevent the same stock being promised twice."],
            ["What the quote must cover", "Submission, an order reference, and a staff confirmation workflow.", "Those essentials plus reservation rules, integration, concurrency handling, and recovery."],
          ],
        },
        callout: "Before counting screens, finish this sentence: ‘After my user clicks ___, they should be able to count on ___.’",
      },
      {
        heading: "Start with the decision the pilot should support",
        paragraphs: [
          "An MVP should give the business enough evidence to make its next investment decision. If a wholesaler wants to learn whether retailers will switch from email to a portal, staff can confirm orders manually during the pilot.",
          "If retailers are leaving because confirmation takes hours, keeping that delay makes the result difficult to interpret. Did they reject the portal, or did they still need a faster answer? A smaller build is only useful if it still tests the assumption that matters.",
          "Agree on the pilot period, expected users, and evidence before development starts. Repeat portal orders can tell you something about adoption. Calls chasing confirmation can tell you whether the service still leaves customers waiting. Review both before deciding which automation deserves the next investment.",
        ],
      },
      {
        heading: "Cost factor 1: the core workflow",
        paragraphs: [
          "Follow one user from start to finish. What must they complete? Who approves the result? What happens when information is missing, an order cannot be fulfilled, or someone needs to make an exception? A form that ends in a queue and a form that triggers an immediate decision may look identical to the user.",
          "Approvals, notifications, staff tools, and exception handling can add work that screen counts miss. Describe the ordinary path and one difficult case so the quote includes the decisions behind the interface, not just the interface itself.",
        ],
      },
      {
        heading: "Cost factor 2: the launch platform",
        paragraphs: [
          "Look at where the work happens today. A buyer at a desk may be well served by a browser. A field worker with unreliable connectivity may need offline access and a safe way to sync changes later.",
          "Each web or mobile environment, device, and release channel you commit to adds design, development, testing, and release work. Choose the first platform around the pilot users’ actual conditions rather than treating every platform as a launch requirement.",
        ],
      },
      {
        heading: "Cost factor 3: data and integrations",
        paragraphs: [
          "Identify the system that holds the information you depend on. What must the product read, update, or keep in sync? Reading stock availability and reserving stock require different capabilities. A demonstration of one is not evidence that the other will work.",
          "Verify the dependency using the client’s actual account before treating it as settled. Check permissions, available operations, update timing, and what happens when the connection fails. If access is pending, record the assumption and show which part of the estimate could change.",
        ],
      },
      {
        heading: "Cost factor 4: the cost of failure",
        paragraphs: [
          "Walk through a delayed, duplicated, or unauthorized action. Submitting the same expense twice is a different problem from showing a colleague’s private expense claim. Both need attention, but the consequences determine the safeguards and recovery steps that belong in version one.",
          "For the order portal, discuss simultaneous requests, failed reservations, and the message a retailer receives when the outcome is uncertain. Security, reliability, access controls, and testing are part of delivering the promise—not extras to remove because this is an MVP.",
        ],
      },
      {
        heading: "Cost factor 5: the work after launch",
        paragraphs: [
          "Name the person who handles exceptions and supports users. Include their time alongside hosting, maintenance, monitoring, and third-party usage fees. An inexpensive workflow to build can still be demanding to operate.",
          "The operations lead can estimate manual workload with a small calculation: expected orders per week × minutes spent confirming each order ÷ 60 = staff hours per week. Multiply by the pilot’s duration and, when useful, the relevant staff cost. That turns ‘we can handle it ourselves’ into a staffing assumption you can check.",
          "Use the same pilot period and workload assumptions when comparing options. Keep the build fee, operating fees, and internal staff effort visible separately so a lower development price does not hide work shifted to your team.",
        ],
        comparison: {
          caption: "Compare both sides of the estimate",
          columns: ["Cost to compare", "Staff-confirmed pilot", "Automated reservation"],
          rows: [
            ["Before launch", "Design, build, test, and launch submission and staff confirmation.", "Also design, integrate, and test reservation rules and failure recovery."],
            ["During the same pilot period", "Staff time to check availability, confirm orders, and handle exceptions.", "Staff time for unresolved cases, plus integration monitoring and support."],
            ["Recurring costs", "Hosting, maintenance, and any third-party services.", "Hosting, maintenance, and any integration or usage fees."],
            ["Evidence to collect", "Repeat orders, confirmation time, and calls chasing updates.", "The same measures, plus reservation failures and manual interventions."],
          ],
        },
      },
      {
        heading: "How Eldotz would scope the first release",
        paragraphs: [
          "We’d sit with the person doing the work today and walk through one ordinary case and the last one that went wrong. The first shows the steps. The second often reveals a rule that lives in someone’s head and never made it into the brief.",
          "In the portal example, a sales coordinator might explain that when stock runs short, they call the retailer to agree on a partial shipment. Now there is a concrete scope decision: leave that call with the coordinator or let the retailer accept a partial shipment online.",
          "If the first thing you want to learn is whether retailers will order online, here is how we would make the boundaries explicit:",
        ],
        bullets: [
          "Build now: a retailer submits an order and receives a reference. Staff can see the request and confirm the available quantity.",
          "Leave manual: the sales coordinator agrees substitutions and partial shipments with the retailer.",
          "Verify before quoting automation: can the warehouse system hold stock when two requests arrive together? Test it with the client’s account.",
          "Revisit after the pilot: count repeat portal orders and track calls chasing confirmation before investing in automatic reservation.",
        ],
      },
      {
        heading: "What makes a quote useful?",
        paragraphs: [
          "Ask each team to show who designs, builds, integrates, tests, and launches the first release. A credible quote explains where time will go, the rates or pricing basis, which assumptions could change the estimate, and what your own team will do on an ordinary day after launch.",
          "Then ask both teams to walk through the same difficult case. Compare what is included, what stays manual, and what would justify paying to automate the most time-consuming step. That gives you a business decision to make rather than two totals to guess between.",
          "The useful MVP quote makes three things clear: what to build now, what your team can handle during the pilot, and what evidence would justify the next release. Without an agreed workflow and checked dependencies, a precise-looking price is not the same as a dependable estimate.",
        ],
      },
    ],
    checklist: [
      "One workflow and a clear promise after the key click",
      "The decision the pilot must help you make",
      "A platform suited to the first users",
      "Verified integration access and written assumptions",
      "Named owners for manual work, support, and exceptions",
      "Comparable build and running costs over the same pilot period",
      "Evidence and a review point for the next investment",
    ],
    cta: {
      heading: "Want to scope your own MVP?",
      text: "Send Eldotz one workflow and the decision you’re unsure about. You do not need a technical brief to start.",
      prompt: "Our customers currently ___, and we’re deciding whether to automate ___. After they click ___, they should be able to count on ___.",
      outcome: "We’ll use the conversation to identify what belongs in the pilot, what can stay manual, and what needs checking before a quote.",
    },
  },
  {
    slug: "what-determines-the-cost-of-custom-software",
    category: "Technology & strategy",
    label: "FIELD GUIDE 07",
    title: "What determines the cost of custom software?",
    excerpt:
      "The same button can hide very different work. Understand the workflows, permissions, integrations, and operating costs behind a software estimate.",
    readTime: "10 min read",
    visual: "software-cost",
    socialImage: {
      src: "/images/social/custom-software-cost-linkedin.png",
      alt: "Eldotz — What determines the cost of custom software? A Cancel booking button can lead to a staff-managed refund or an automated refund request.",
    },
    twitterImage: {
      src: "/images/social/custom-software-cost-x.png",
      alt: "Eldotz — Counting screens tells you surprisingly little about cost. Compare staff-managed refunds with software that sends a refund request and records the response.",
    },
    intro:
      "A customer taps ‘Cancel booking’, receives a confirmation, and gets on with their day. Behind the button, someone must decide whether a refund is due, whether the appointment goes back on the calendar, and what happens if the payment provider fails to return the deposit. Those decisions are why apparently similar features can receive very different quotes.",
    flow: {
      title: "How the estimate takes shape",
      note: "Make the business decisions visible before putting a price on code.",
      steps: ["Walk through a real task", "Agree the launch scope", "Check risky assumptions", "Review build & running costs"],
    },
    sections: [
      {
        heading: "A useful estimate follows the work, not the screens",
        paragraphs: [
          "Suppose a client says, ‘I need customers to book appointments online.’ Before putting a number on that, ask what happens when someone cancels. Can staff issue a refund manually, or must the software check the cancellation policy, calculate the refund, send the request, and track the result? The customer sees one button. The business is choosing between different builds.",
          "The same distinction applies to a customer portal, an order management tool, or an internal approval system. ‘Order tracking’ might mean a staff member updates a status at the end of the day. It might mean collecting live updates from a delivery partner and alerting customers when a parcel is delayed. A feature name alone does not define the effort to build or maintain it.",
          "Once the workflow is clear, the basic build calculation is the sum of estimated hours by role × each role’s rate. Include design, engineering, integration, testing, and launch. The proposal should also explain its pricing model and the assumptions behind the effort estimate.",
          "Hosting, third-party services and usage fees, maintenance, and support need separate figures. As a buyer, you should be able to distinguish what it takes to launch the software from what it takes to keep it running. There is no meaningful universal price without those boundaries.",
        ],
        callout: "Build estimate = the sum of each role’s estimated hours × that role’s rate. Running costs and internal staff effort need their own lines.",
      },
      {
        heading: "Who uses it, and what are they allowed to do?",
        paragraphs: [
          "Consider a returns portal. A customer requests a return. A warehouse employee confirms that the item arrived. A manager approves an exception to the returns policy. Each person needs different information and authority even though they are working on the same case.",
          "Ask, ‘Who can make this decision today?’ The answer often reveals permissions, approval steps, and access boundaries missing from the initial feature list. Those rules affect interfaces, data access, security, and testing—not just the number of user accounts.",
        ],
      },
      {
        heading: "What happens when something goes wrong?",
        paragraphs: [
          "The normal path is usually easy to describe: a customer places an order, payment succeeds, and a confirmation arrives. The harder question is what the customer sees if payment succeeds but the confirmation never arrives. Can they check the order safely, or will they try again and risk paying twice?",
          "Ask a colleague to describe the last time they had to fix a problem for a customer. A real incident often reveals more than a long list of hypothetical features. Decide which exceptions the software must resolve, which it should flag for staff, and how people can recover without creating another problem.",
          "For a cancellation, a refund request is not necessarily a completed refund. The software needs a way to represent an unresolved outcome, record what happened, and give staff enough information to act. The consequences of failure determine which reliability and recovery work belongs in the initial release.",
        ],
      },
      {
        heading: "Which existing tools need to work together?",
        paragraphs: [
          "‘Connect it to our accounting software’ might mean exporting a file for finance to review. It might mean automatically updating invoices when orders change and recording refunds when payments are reversed. These are different integration requirements.",
          "Ask what information must move, in which direction, and how quickly. If a daily export fits how finance works, that may be enough. If customer service needs an up-to-date balance before authorizing a refund, timing is part of the requirement.",
          "Check that the client’s account and existing tools support the required reads and updates. Calendar synchronization, stock availability, and payment operations should be investigated rather than assumed because a vendor advertises an API. Failed connections and incomplete updates also need an owner and a recovery path.",
        ],
      },
      {
        heading: "Who looks after the software once it is live?",
        paragraphs: [
          "Someone needs to know when an email stops sending, a connection expires, or an employee loses access. Decide who notices, who can fix it, and how the business keeps working in the meantime. Hosting alone does not cover this operational responsibility.",
          "This is also how to weigh automation fairly. Leaving an occasional exception with an experienced employee may be practical. Leaving a frequent task with an already stretched team can turn a development saving into a recurring operating cost.",
          "Ask for maintenance, support, third-party fees, and expected manual effort alongside the build estimate. Compare them over the same period and workload so that one proposal is not being judged on its launch fee while another includes the work needed after launch.",
        ],
      },
      {
        heading: "One cancellation, two ways to run the business",
        paragraphs: [
          "A staff-managed refund and an automated refund can share the same customer-facing button. What differs is who makes each decision, who handles the payment provider, and who communicates the outcome.",
          "Choose based on how often cancellations happen, how much judgment they require, and how long customers wait. Automation can remove routine work; it does not remove the need for a route back to a person when the case falls outside the rules.",
        ],
        comparison: {
          caption: "When a customer cancels: staff-managed vs automated refunds",
          columns: ["Step", "Staff-managed refund", "Automated refund"],
          rows: [
            ["Check eligibility", "A team member reviews the booking and cancellation policy.", "The software checks the booking against agreed rules."],
            ["Issue the refund", "Staff use the payment provider’s dashboard.", "The software sends a refund request and records the response."],
            ["Handle an exception", "The team member resolves it with the customer.", "The software flags the case and gives staff enough information to resolve it."],
            ["Confirm the outcome", "Staff tell the customer what happened.", "The software sends a confirmation once the refund status is known."],
          ],
        },
        flow: {
          title: "An automated refund still needs an exception path",
          note: "Known outcomes end at confirmation. Only unresolved cases continue to staff; cancellation alone does not confirm a refund.",
          steps: ["Check eligibility", "Request & track refund", "Confirm outcome or flag exception", "If flagged: staff resolve"],
        },
      },
      {
        heading: "“I’ve received different quotes. How do I compare them?”",
        paragraphs: [
          "At Eldotz, we’d put the same customer journey against each scope. A quote for one shared calendar cannot be compared directly with a quote that lets ten staff members manage availability independently. Identify what the additional spend actually buys.",
          "Then try a difficult day: a staff member calls in sick. Can the business find affected appointments, move customers to another calendar, and notify them? Which steps does the software perform, and which remain with staff?",
          "We’d identify what each proposal includes, what is optional, and what needs clarification. Comparing ownership of the same workflow gives you a way to judge whether a higher quote covers work your business genuinely needs.",
        ],
      },
      {
        heading: "“My budget is fixed. What should I build first?”",
        paragraphs: [
          "Start with the outcome that makes the software worth launching. If customers currently call reception just to find an available appointment, letting them see availability, reserve a slot, and receive confirmation addresses the problem directly. An analytics dashboard might be useful later, but it will not save that call.",
          "We’d price the core workflow and optional features separately. If you process only a few cancellations a month, staff-managed refunds may be a sensible launch choice. We’d also flag the staff time that creates so you can decide when automation becomes worth paying for.",
          "A smaller release must work for the people expected to run it. Deferring a feature is a scope decision, not permission to omit essential access controls, safe payment handling, or recovery for the workflow you do launch.",
        ],
      },
      {
        heading: "“What could make the price change later?”",
        paragraphs: [
          "Identify the assumption with the greatest effect on scope and investigate it early. If a booking tool must sync with an existing calendar, check that the system supports the updates you need. If a portal depends on live inventory, check update availability and whether the client’s account permits access.",
          "While access is pending, put the assumption in writing and name the part of the estimate that could change. Do not bury an unresolved dependency inside a confident total.",
          "If the answer is still unknown when you need an estimate, consider alternatives before committing to the customer experience: show stock availability on request, use a daily export where appropriate, or choose a different integration. The right fallback depends on the promise your business needs to keep.",
        ],
      },
      {
        heading: "The question to ask before approving a proposal",
        paragraphs: [
          "Ask your development partner: ‘Which decision of mine would change this estimate the most?’ A clear answer should help you make a business decision before spending money on code.",
          "You might learn that retaining the current approval process saves development effort but leaves customers waiting. Or you might discover that a simple export gives finance everything it needs, making a live integration unnecessary. Either finding helps you spend where it matters.",
          "A useful estimation process walks through a real task with the people who handle it, agrees what customers and staff must be able to do at launch, checks the assumptions most likely to change the scope, and reviews the build estimate alongside ongoing costs and optional features.",
        ],
      },
    ],
    checklist: [
      "A real customer or staff task, including one difficult case",
      "Named roles, permissions, and approval owners",
      "Explicit exception handling and recovery",
      "Integration data, direction, timing, and verified access",
      "Essential launch scope priced separately from optional work",
      "A build estimate with effort, rates, and written assumptions",
      "Running costs, staff workload, and support ownership",
    ],
    cta: {
      heading: "Have a project in mind?",
      text: "Tell Eldotz who will use your software, the first task they need to complete, and where the current process breaks down.",
      prompt: "Our customers call to check appointment availability because the calendar they see online is often out of date.",
      outcome: "We’ll use that brief to outline what belongs in version one, one feature that could wait, and the biggest question we’d want answered before pricing the build.",
    },
  },
  {
    slug: "practical-ai-where-businesses-should-start",
    category: "AI & automation",
    label: "FIELD GUIDE 01",
    title: "Practical AI: where businesses should start",
    excerpt:
      "A grounded way to find useful AI opportunities without starting with a tool, a trend, or a vague promise.",
    readTime: "8 min read",
    visual: "ai",
    intro:
      "The best first AI project is rarely the most impressive demo. It is the small, repeatable piece of work where better context, faster decisions, or less manual effort creates a visible difference.",
    flow: {
      title: "The useful-AI loop",
      note: "Move from a real constraint to a measured experiment.",
      steps: ["Find friction", "Check the data", "Design guardrails", "Pilot", "Measure & learn"],
    },
    sections: [
      {
        heading: "Start with friction, not features",
        paragraphs: [
          "A business does not need an AI strategy because every competitor has one. It needs a clear answer to a recurring problem: a support queue that takes too long to sort, a team searching across disconnected documents, or a forecast that arrives after the decision has already been made.",
          "Write the workflow down from trigger to outcome. Mark the steps that are repetitive, language-heavy, high-volume, or dependent on finding patterns in existing information. Those are opportunities to investigate—not automatic reasons to automate.",
        ],
        bullets: [
          "How often does the task happen?",
          "What does the delay or error cost?",
          "What must remain a human decision?",
          "What would a good outcome be measured against?",
        ],
      },
      {
        heading: "Check whether the data can support the idea",
        paragraphs: [
          "An AI workflow is only as useful as the information around it. Before choosing a model, check ownership, access, freshness, structure, and permission. A neat prototype built on sample data can hide a painful production problem: missing records, conflicting definitions, or sensitive information that should never be sent to an external service.",
          "Create a short data map. List the source, the person responsible for it, how often it changes, and the minimum information the workflow needs. This makes gaps visible early and keeps the first experiment narrow.",
        ],
        callout:
          "Good AI work includes deciding what the system must not see, infer, or do.",
      },
      {
        heading: "Design a bounded first release",
        paragraphs: [
          "A first release should have a small user group, a defined input, a visible output, and a clear escape hatch. For example: classify incoming requests into a few agreed categories, show the suggested category to a trained operator, and record whether the operator accepted or changed it.",
          "This is more valuable than hiding an untested assistant inside a critical process. People can compare the suggestion with the existing method, report edge cases, and build a useful evaluation set while the risk stays contained.",
        ],
        bullets: [
          "Keep a human accountable for consequential decisions.",
          "Log inputs, outputs, overrides, and failures where appropriate.",
          "Give users a way to correct the system without working around it.",
          "Set a stop condition before the pilot starts.",
        ],
      },
      {
        heading: "Measure usefulness, not novelty",
        paragraphs: [
          "A model can sound fluent and still make a workflow worse. Measure the thing the business cares about: time to resolution, first-pass accuracy, avoided rework, response consistency, or user confidence. Pair the number with a review of failure modes. A faster answer is not a win if it creates expensive follow-up work.",
          "The result of a pilot can be yes, no, or not yet. A well-designed no is progress: it prevents a costly rollout and tells the team what information, process change, or human support is missing.",
        ],
      },
    ],
    checklist: [
      "One workflow with a named owner",
      "A measurable baseline",
      "Approved data and access rules",
      "Human review for important decisions",
      "A pilot window and stop condition",
    ],
    sources: [
      {
        name: "NIST AI Risk Management Framework",
        url: "https://www.nist.gov/itl/ai-risk-management-framework",
      },
      {
        name: "NIST Generative AI Profile",
        url: "https://www.nist.gov/itl/ai-risk-management-framework/ai-rmf-generative-ai-profile",
      },
      {
        name: "UK Government — A guide to using AI in the public sector",
        url: "https://www.gov.uk/government/publications/ai-insights/guide-to-using-artificial-intelligence-in-the-public-sector",
      },
    ],
  },
  {
    slug: "why-product-discovery-comes-before-development",
    category: "Product & UX",
    label: "FIELD GUIDE 02",
    title: "Why product discovery should come before development",
    excerpt:
      "The cheapest feature to change is the one that is still a question. Discovery turns assumptions into evidence before code turns them into cost.",
    readTime: "7 min read",
    visual: "discovery",
    intro:
      "Development is good at making a defined thing real. It is a poor place to discover what that thing should have been. Product discovery creates a short, deliberate space to understand the user, the problem, and the smallest useful response before a team commits to a build.",
    flow: {
      title: "A discovery-to-delivery path",
      note: "Each step reduces a different kind of uncertainty.",
      steps: ["User need", "Problem framing", "Prototype", "Evidence", "Build"],
    },
    sections: [
      {
        heading: "Separate the request from the need",
        paragraphs: [
          "A request such as ‘add a dashboard’ or ‘build an app’ is a proposed solution. It may be right, but it is not yet a problem statement. Ask what someone is trying to accomplish, what blocks them today, and how they currently get around the block.",
          "The output is a user need in plain language, supported by what people do—not just what they say they want. That distinction keeps the team open to simpler answers and exposes when different audiences are being bundled into one vague requirement.",
        ],
        bullets: [
          "Who is trying to do what?",
          "What makes the task difficult or impossible today?",
          "What evidence shows this matters now?",
          "What would improve for the user and the business?",
        ],
      },
      {
        heading: "Make assumptions visible",
        paragraphs: [
          "Every early product idea contains assumptions about users, behaviour, value, technology, and adoption. Write them down and rank them by risk. A belief that nobody has tested—‘customers will upload their records’, for example—deserves attention before a polished interface.",
          "This is not bureaucracy. It is a way to spend research time where it can change the decision. Some assumptions can be checked with interviews, some with existing data, and some with a rough prototype or a manual service.",
        ],
        callout:
          "Discovery is not a phase that proves the original idea. It is a practice that gives the team permission to change it.",
      },
      {
        heading: "Prototype the riskiest part",
        paragraphs: [
          "A prototype should answer a question, not win a design award. If the risk is comprehension, test a rough flow. If it is willingness to act, test the proposition and call to action. If it is operational feasibility, run the service manually for a small group.",
          "Put the prototype in front of people who resemble the intended users. Observe where they pause, what they misunderstand, and what they do without being prompted. Capture behaviour and quotes together; either one on its own can be misleading.",
        ],
      },
      {
        heading: "Turn evidence into a build decision",
        paragraphs: [
          "End discovery with a decision, not a pile of notes. The team should be able to explain the user, the job to be done, the proposed first release, the evidence behind it, and the risks that remain. If the evidence is weak, the right next step may be more research or a smaller experiment.",
          "When a build is justified, keep the first scope honest. Define what is deliberately out, how success will be observed after launch, and which learning will determine the next iteration.",
        ],
      },
    ],
    checklist: [
      "A defined audience and user need",
      "Ranked assumptions and risks",
      "A prototype aimed at one key question",
      "Observed evidence from representative users",
      "A decision with explicit out-of-scope work",
    ],
    sources: [
      {
        name: "UK Government Service Manual — Start by learning user needs",
        url: "https://www.gov.uk/service-manual/user-research/start-by-learning-user-needs",
      },
      {
        name: "UK Government Service Manual — Test with people",
        url: "https://www.gov.uk/service-manual/user-research/using-user-research-in-your-service",
      },
      {
        name: "U.S. Digital Services Playbook",
        url: "https://playbook.cio.gov/",
      },
    ],
  },
  {
    slug: "when-your-business-needs-a-website-redesign",
    category: "Web & performance",
    label: "FIELD GUIDE 03",
    title: "When does your business need a website redesign?",
    excerpt:
      "A redesign should solve a business and user problem—not replace a colour palette because the current one feels old.",
    readTime: "8 min read",
    visual: "website",
    intro:
      "A website can look dated and still work. It can also look polished while quietly losing enquiries, search visibility, and trust. The useful question is not ‘does it need a new design?’ but ‘where does the current experience stop helping people move forward?’",
    flow: {
      title: "A redesign diagnosis",
      note: "Find the constraint before choosing the treatment.",
      steps: ["Business goal", "User evidence", "Technical audit", "Prioritise", "Release & learn"],
    },
    sections: [
      {
        heading: "Start with the job the site must do",
        paragraphs: [
          "Write the primary job of each important page. A service page may need to help a qualified visitor understand fit and start a conversation. A product page may need to help someone compare options and buy. If a page has five competing jobs, the redesign problem may be positioning and content—not layout.",
          "Connect those jobs to a small set of outcomes: qualified enquiries, completed purchases, useful self-service, applications, or visits to a physical location. This gives design decisions something firmer than preference to answer to.",
        ],
      },
      {
        heading: "Look for evidence of friction",
        paragraphs: [
          "Talk to customers and the people who answer their questions. Review search queries, support messages, form abandonment, conversion paths, and the pages that receive traffic but create no next step. A short task test can reveal a problem that analytics cannot explain: people may reach the right page and still not understand it.",
          "Do not treat one metric as a verdict. A high exit rate can be normal on a contact-confirmation page and concerning on a pricing page. Always interpret the number in the context of the page’s job.",
        ],
        bullets: [
          "Can a new visitor explain what you do quickly?",
          "Can the right person find proof and a next step?",
          "Does the experience work on a phone and with a keyboard?",
          "Can the team update important content safely?",
        ],
      },
      {
        heading: "Audit the foundations before the surface",
        paragraphs: [
          "Performance, accessibility, content structure, security, and maintainability are redesign concerns. Google’s Core Web Vitals are useful signals for loading, responsiveness, and visual stability, but they are not a substitute for observing real users. WCAG provides a baseline for making content and interaction more accessible.",
          "Map the current site before replacing it. Record templates, redirects, metadata, structured content, integrations, forms, and analytics. A visually successful launch can still damage search traffic or create operational work if these dependencies disappear unnoticed.",
        ],
        callout:
          "A redesign is complete when the new experience is easier to use and easier to operate—not when the old screenshot is gone.",
      },
      {
        heading: "Redesign in slices, not in suspense",
        paragraphs: [
          "A full replacement is not the only path. Start with the page or journey where evidence shows the largest gap. Improve its message, structure, interaction, and technical health, then compare the result with a baseline. This keeps learning close to delivery and lowers the risk of a dramatic launch with no useful feedback loop.",
          "If a full rebuild is necessary, preserve URLs where possible, plan redirects, test forms and tracking, and release with a rollback plan. The goal is continuity for users while the experience improves underneath.",
        ],
      },
    ],
    checklist: [
      "A page-level job and measurable outcome",
      "Evidence from users, content, and behaviour",
      "Performance and accessibility baseline",
      "A dependency and URL inventory",
      "A staged release and rollback plan",
    ],
    sources: [
      {
        name: "web.dev — Core Web Vitals",
        url: "https://web.dev/articles/vitals",
      },
      {
        name: "Google Search Central — Page experience",
        url: "https://developers.google.com/search/docs/appearance/page-experience",
      },
      {
        name: "W3C — Web Content Accessibility Guidelines (WCAG) 2.2",
        url: "https://www.w3.org/TR/WCAG22/",
      },
    ],
  },
  {
    slug: "why-brand-strategy-comes-before-digital-marketing",
    category: "Marketing & growth",
    label: "FIELD GUIDE 04",
    title: "Why brand strategy should come before digital marketing",
    excerpt:
      "Campaigns can buy attention. Strategy gives that attention a clear reason to stay, trust, and act.",
    readTime: "7 min read",
    visual: "brand",
    intro:
      "Digital marketing makes a promise visible at scale. If the promise is unclear, inconsistent, or aimed at everyone, more reach usually creates more noise. Brand strategy gives a team the decisions it needs before channels, formats, and media budgets enter the room.",
    flow: {
      title: "From meaning to measurable growth",
      note: "A clear position makes every channel work harder.",
      steps: ["Audience truth", "Position", "Message", "Experience", "Measure"],
    },
    sections: [
      {
        heading: "Define the choice you want to own",
        paragraphs: [
          "A position is not a slogan. It is a focused answer to three questions: who is this for, what important problem do we solve, and why should someone believe us instead of choosing an alternative? The answer should be specific enough to guide what the business says yes and no to.",
          "Start with customer language, sales conversations, competitor patterns, and the capability the business can consistently deliver. A position built only from internal ambition will sound polished and remain hard to recognise in the market.",
        ],
      },
      {
        heading: "Turn the position into a message system",
        paragraphs: [
          "One headline cannot carry an entire business. Build a hierarchy: a central promise, supporting reasons to believe, proof, and the next action. Different channels can express the system in different lengths without inventing a new identity every week.",
          "This is where creative direction becomes useful. Voice, visual cues, examples, and boundaries help a team produce work that feels related while leaving room for campaigns to be relevant to their context.",
        ],
        bullets: [
          "Core promise: the change customers are buying",
          "Proof: evidence that makes the promise credible",
          "Voice: how the business sounds when it is being itself",
          "Action: the useful next step for this audience",
        ],
      },
      {
        heading: "Connect the message to the experience",
        paragraphs: [
          "Trust is formed across the whole journey: an ad, a search result, a landing page, a sales call, an onboarding email, and the product itself. If each touchpoint makes a different promise, performance problems may be positioning problems in disguise.",
          "Review the journey from the audience’s perspective. What did they expect after the click? What proof did they need next? Where did the language become internal, vague, or more ambitious than the actual experience? Fixing that chain often improves more than changing a single ad.",
        ],
        callout:
          "Consistency is not repetition. It is keeping the same promise true as the context changes.",
      },
      {
        heading: "Measure the system, not just the post",
        paragraphs: [
          "Marketing measurement should follow the intended decision. Track channel activity, but connect it to meaningful outcomes such as qualified conversations, completed actions, retained customers, or revenue where the data supports that connection. Document definitions before reporting so a ‘lead’ means the same thing to marketing and sales.",
          "Short-term response and long-term recognition answer different questions. Use the smallest measurement system the team can maintain, review it regularly, and avoid turning every creative choice into a false precision exercise.",
        ],
      },
    ],
    checklist: [
      "A defined audience and competitive context",
      "A focused position and promise",
      "Proof that supports the promise",
      "A shared message and voice system",
      "Outcome definitions accepted by the team",
    ],
    sources: [
      {
        name: "Google Search Central — SEO Starter Guide",
        url: "https://developers.google.com/search/docs/fundamentals/seo-starter-guide",
      },
      {
        name: "Google Analytics — Measurement planning",
        url: "https://support.google.com/analytics/answer/10822630",
      },
      {
        name: "UK Government Communication Service — Evaluation framework",
        url: "https://gcs.civilservice.gov.uk/publications/evaluation-framework/",
      },
    ],
  },
  {
    slug: "how-to-choose-the-right-technology-partner",
    category: "Digital strategy",
    label: "FIELD GUIDE 05",
    title: "How to choose the right technology partner",
    excerpt:
      "The strongest partner is not the one with the longest capability list. It is the one that makes decisions, risks, ownership, and outcomes clear.",
    readTime: "8 min read",
    visual: "partner",
    intro:
      "Choosing a technology partner is a business decision disguised as a vendor decision. The work may include design and code, but the relationship will also shape pace, risk, knowledge, and the quality of decisions your team can make after launch.",
    flow: {
      title: "A partner selection path",
      note: "Compare how teams think and work, not only what they show.",
      steps: ["Define outcome", "Shortlist fit", "Test thinking", "Agree delivery", "Own the result"],
    },
    sections: [
      {
        heading: "Write the brief around an outcome",
        paragraphs: [
          "Before asking for proposals, describe the change the project should create. Include the users, current constraint, desired outcome, known dependencies, decision deadline, budget range if available, and what success will look like after release.",
          "A clear brief does not need to prescribe the solution. It gives partners enough context to challenge the right assumptions and makes proposals easier to compare. If a partner cannot explain what is still unknown, the proposal is probably pretending certainty.",
        ],
      },
      {
        heading: "Evaluate the working model",
        paragraphs: [
          "Ask who will do the work, who makes design and technical decisions, how often you will see progress, and what happens when scope changes. Look for a named team rather than only a sales presentation. You should understand how feedback becomes a decision and how decisions are recorded.",
          "Review relevant work for the quality of thinking, not visual similarity. Ask what was difficult, what changed, what the team would do differently, and what the client owned after launch. A credible partner can discuss limits without turning them into a sales problem.",
        ],
        bullets: [
          "Who is accountable for the outcome?",
          "What will be delivered at each checkpoint?",
          "How are risks, changes, and approvals handled?",
          "How is knowledge transferred to the client team?",
        ],
      },
      {
        heading: "Use a small test to expose the real fit",
        paragraphs: [
          "A short paid discovery or technical assessment can be more informative than a large pitch. Give the team one meaningful question: map the current journey, prototype a critical interaction, audit the platform, or define an implementation path. The output should be useful even if you do not continue.",
          "Pay attention to the process. Do they ask precise questions? Do they make uncertainty visible? Can they explain trade-offs to a non-specialist? The test should not be free speculative work; it should be a bounded piece of professional work with an agreed output.",
        ],
        callout:
          "Trust grows when a partner makes the hard parts visible early enough to act on them.",
      },
      {
        heading: "Protect the handover before kickoff",
        paragraphs: [
          "Agree ownership of source code, design files, domains, accounts, data, documentation, and credentials. Define environments, support expectations, security responsibilities, acceptance criteria, and what happens when the engagement ends. These details are not pessimistic; they are how both sides keep control of the asset they are building.",
          "Finally, name the people who will make decisions on both sides. A good partner adds capability without making the client permanently dependent on a black box.",
        ],
      },
    ],
    checklist: [
      "Outcome-led brief with known constraints",
      "Named delivery team and decision owners",
      "Comparable evidence and honest trade-offs",
      "Bounded paid test or discovery step",
      "Written ownership, security, and handover terms",
    ],
    sources: [
      {
        name: "NIST Cybersecurity Framework 2.0",
        url: "https://www.nist.gov/cyberframework",
      },
      {
        name: "OWASP Application Security Verification Standard",
        url: "https://owasp.org/www-project-application-security-verification-standard/",
      },
      {
        name: "UK Government Service Manual — Agile delivery",
        url: "https://www.gov.uk/service-manual/agile-delivery",
      },
    ],
  },
];

export function getPost(slug) {
  return blogPosts.find((post) => post.slug === slug);
}
