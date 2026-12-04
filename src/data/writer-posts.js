// Writer-supplied articles. Keep the full and short versions in their original wording.
export const writerPosts = [
  {
    slug: "how-to-build-a-saas-product-from-scratch",
    category: "SaaS & product strategy",
    label: "FIELD GUIDE 08",
    title: "How to Build a SaaS Product from Scratch",
    excerpt: "To build a SaaS product, identify a task customers repeat, find out who would pay to improve it, and build the smallest version that lets someone finish it under real conditions.",
    readTime: "5 min read",
    socialImage: {
      src: "/images/social/saas-linkedin.png",
      alt: "Eldotz — How to build a SaaS product from scratch. Start with the work people repeat and test demand, scope, limits, and repeat use.",
    },
    twitterImage: {
      src: "/images/social/saas-x.png",
      alt: "Eldotz — Start with the work people repeat. A first SaaS release should test who will pay, which task comes first, what could block delivery, and whether users return.",
    },
    image: {
      src: "/images/blog/saas-cover.webp",
      width: 1254,
      height: 1254,
      alt: "How to build a SaaS product from scratch: a workflow sketch becomes a working product on a laptop.",
    },
    intro: "Imagine two customers finishing your SaaS demo. A week later, one returns. The other goes back to a spreadsheet. They needed a colleague to approve the work. In the spreadsheet, a name in a column was enough. In the prototype, there was nowhere for that decision to go.",
    sections: [
      {
        heading: "What counts as a finished job?",
        paragraphs: [
          "To build a SaaS product, identify a task customers repeat, find out who would pay to improve it, and build the smallest version that lets someone finish it under real conditions. Run the pilot until the next time the work comes around. That second use tells you something a guided demo cannot reveal.",
        ],
      },
      {
        heading: "A founder’s first scoping question",
        paragraphs: [
          "Ask the person doing the work to finish this sentence: “I know this job is done when ___.” Ask the buyer the same question. If one says “when I submit it” and the other says “when I can approve it,” you have just found a handoff that belongs in your first prototype.",
        ],
      },
      {
        heading: "Start with the work people repeat",
        paragraphs: [
          "Ask a prospective customer to show you the last completed request, report or handover. Where did the work start? Who touched it? How did they know it was finished? Then ask to see one that went differently. The second walkthrough reveals the judgment the customer supplies.",
        ],
        image: {
          src: "/images/blog/saas-recurring-work.webp",
          width: 1199,
          height: 1312,
          alt: "Start with the work people repeat. A recurring task leads to the desired outcome, with a branch for a common exception.",
        },
      },
      {
        heading: "Trace the exception before you automate",
        paragraphs: [
          "Use the branch in this flowchart as an interview prompt. Who notices the exception? Who has authority to resolve it? What record lets the next person carry on? Take the answers to a second customer and check whether the same workflow fits.",
        ],
        image: {
          src: "/images/blog/saas-exception-flow.webp",
          width: 1200,
          height: 310,
          alt: "Task begins → Exception? No: usual step → task complete. Yes: human review → task complete.",
          diagram: true,
        },
      },
      {
        heading: "What the first SaaS release should prove",
        paragraphs: [
          "A minimum viable product (MVP) gives one customer group a usable outcome and lets you test a business assumption. Remove a proposed feature on paper. Can the customer still finish the job? A dashboard may be optional. A way to correct a mistake may be essential.",
        ],
        image: {
          src: "/images/blog/saas-first-release.webp",
          width: 1254,
          height: 1254,
          alt: "What must the first release prove? Demand: who will pay? Scope: which task comes first? Limits: what could block delivery? Evidence: will users return?",
        },
        comparison: {
          caption: "What the first SaaS release should prove",
          columns: ["Decision", "Evidence to seek"],
          rows: [
            ["Demand", "A buyer agrees on a pilot price, participant and start date."],
            ["Scope", "A user can complete a real case and recognise success."],
            ["Limitations", "Someone owns the fallback when data, access or an integration is unavailable."],
            ["Repeat use", "The customer chooses the product when the task recurs."],
          ],
        },
      },
      {
        heading: "What changes SaaS development cost and timeline",
        paragraphs: [
          "“Users can import data” might mean uploading a file once or keeping two systems in sync and recovering after an outage. The buttons can look identical. Ask which assumption would change the estimate most. Testing access to a critical system early can settle a budget question before you commit.",
        ],
      },
      {
        heading: "How Eldotz would scope your SaaS build",
        paragraphs: [
          "Bring a routine case and a common exception. We would trace both with the people doing the work and agree on what a successful outcome looks like. Before funding development, you could review the workflow, try a prototype and see which dependencies affect the estimate.",
        ],
        image: {
          src: "/images/blog/saas-scoping.webp",
          width: 1199,
          height: 1312,
          alt: "How Eldotz scopes a SaaS build: map the workflow, test a prototype, estimate the first release.",
        },
        comparison: {
          caption: "How Eldotz would scope your SaaS build",
          columns: ["What you would review", "Decision it supports"],
          rows: [
            ["Workflow map", "Which user, task and exception belong in the first release?"],
            ["Tested prototype", "Can a user finish unaided? Where do they reach for another tool?"],
            ["Scoped estimate", "What can wait, what drives cost and which dependency needs testing?"],
          ],
        },
      },
      {
        heading: "Agree on what happens after launch",
        paragraphs: [
          "Discuss sign-in, permissions, customer data separation, backups and support alongside the main workflow. Define a recovery test. If an approval fails to save, can the user see that it is pending and retry safely? Ask the team to show one recorded decision after the retry and agree who investigates a failure after launch.",
        ],
      },
      {
        heading: "What your SaaS pilot should prove",
        paragraphs: [
          "Choose a pilot period that includes the next natural opportunity to use the product. A daily task may recur tomorrow. A monthly process needs a longer window. Record how the customer works today and choose a measure they care about, such as completion time, handoffs or cases reopened for correction.",
        ],
        image: {
          src: "/images/blog/saas-pilot.webp",
          width: 1254,
          height: 1254,
          alt: "What should your SaaS pilot prove? Project brief: who will use it, what will get easier, and how will you measure it? Discuss your SaaS idea with Eldotz.",
        },
      },
      {
        heading: "Read the result in context",
        paragraphs: [
          "Suppose someone finishes faster but copies every result into a spreadsheet for their manager. Ask what the manager checks there. A shareable summary might close the gap. Or you may discover that the manager approves the budget and values a different outcome. Each answer points to a different second release.",
        ],
      },
      {
        heading: "Discuss your SaaS idea with Eldotz",
        paragraphs: [
          'Send us a short brief: "We are building for ___. Today they use ___ to finish ___. The hardest exception is ___. We would consider a pilot successful if ___." Include any fixed deadline or essential integration so we can discuss what to test first.',
        ],
      },
    ],
    shortVersion: {
      title: "How to Build a SaaS Product from Scratch",
      paragraphs: [
        "A sketch can show what your SaaS product might look like. Before you fund the build, there’s a harder question to answer. When someone opens it for the second time, what have they come back to do?",
      ],
      sections: [
        {
          heading: "Start with the work people repeat",
          paragraphs: [
            "My starting point is to ask a potential user, “Walk me through the last time you did this. Where did you have to use your judgment?”",
            "Then I’d sketch three things on one page: the recurring task, a common exception, and the outcome the user needs. The exception is often the most revealing part. It shows where someone needs to pause, check a detail, or make a decision before the work can move forward.",
          ],
        },
        {
          heading: "What should the first release prove?",
          paragraphs: [],
          bullets: [
            "Demand: Who feels this problem often enough to pay for a solution? Would the person who controls the budget commit to a pilot?",
            "Scope: What’s the smallest task a user can complete from start to finish and get a useful result?",
            "Limits: What could prevent that result? If a data source is unreliable, an integration is unavailable, or a user lacks permission, how will they finish the task?",
            "Evidence: When the task comes around again, does the customer choose the product? What still sends them back to their old process?",
          ],
        },
        {
          heading: "How Eldotz would scope your build",
          paragraphs: [
            "We’d map one real workflow with the people who do it, then put a prototype in their hands. We’d ask them to work through both a routine case and a common exception. Where they pause, look elsewhere, or need help tells us what the first release needs to handle.",
            "Before you commit to development, you’d see the proposed scope, an estimate with its assumptions, and any dependency that could change the cost or timeline.",
          ],
        },
        {
          heading: "What should your SaaS pilot prove?",
          paragraphs: [
            "Try finishing this sentence: “For ___, this product should make ___ easier. We’ll know it worked when ___.”",
            "If you’re exploring a SaaS idea, send Eldotz your version of that sentence and the biggest constraint you’re facing. That gives us a concrete starting point for discussing what to build first.",
          ],
        },
      ],
    },
  },
  {
    slug: "in-house-vs-outsourced-software-development",
    category: "Software development",
    label: "FIELD GUIDE 09",
    title: "In-house vs outsourced software development",
    excerpt: "Choose in-house development when there is steady engineering work and customer feedback changes priorities week by week. Outsource when you can define a release, agree on a test, and give a partner access to the people who know the process.",
    readTime: "6 min read",
    socialImage: {
      src: "/images/social/development-team-linkedin.png",
      alt: "Eldotz — In-house vs outsourced software development. Consider recurring product decisions, a defined release, or an internal team's skills gap when choosing in-house, outsourced, or hybrid work.",
    },
    twitterImage: {
      src: "/images/social/development-team-x.png",
      alt: "Eldotz — Who will own the work after launch? In-house for recurring product decisions, outsourced for a defined release with a clear test, or hybrid when an internal team has a skills gap.",
    },
    image: {
      src: "/images/blog/development-team-cover.webp",
      width: 1254,
      height: 1254,
      alt: "In-house or outsourced? Choosing a software development team. Two paths illustrate the choice.",
    },
    intro: "Choose in-house development when there is steady engineering work and customer feedback changes priorities week by week. Outsource when you can define a release, agree on a test, and give a partner access to the people who know the process. Consider a hybrid when your team owns the product but needs help with a specific integration or specialist task.",
    sections: [
      {
        heading: "The order that never reached the warehouse",
        paragraphs: [
          "A retailer places an order. The portal says “Confirmed.” The warehouse never receives it. When the retailer calls the next morning, who can find the missing order and recover it without shipping twice?",
          "Ask the team you might hire to walk you through that call. Their answer reveals who understands your business, who can change the software, and what support you are buying after launch.",
        ],
      },
      {
        heading: "Who will own the work after launch",
        paragraphs: [
          "For the same ordering portal, three companies could reasonably choose three different teams. Follow the branch that best describes your workload, then check your choice against the time and expertise you actually have.",
        ],
        image: {
          src: "/images/blog/development-team-choice.webp",
          width: 1440,
          height: 430,
          alt: "What kind of work lies ahead? Recurring product decisions: consider hiring in-house. A defined release with a clear test: consider an outsourced team. An internal team with a skills gap: consider a hybrid team.",
          diagram: true,
        },
        subsections: [
          {
            heading: "When to hire in-house",
            paragraphs: [
              "Suppose sales and operations regularly change the rules for substitutions or stock reservations. A developer who joins those conversations can understand why an exception exists and spot which customers a change might affect. Hiring makes sense when that work can sustain a role and someone has time to manage it.",
            ],
          },
          {
            heading: "When to outsource software development",
            paragraphs: [
              "If repeat orders already follow a stable process, your operations manager may be able to demonstrate what a successful release must do. A partner can build against that test. Agree on who can answer questions when the team encounters an undocumented rule.",
            ],
          },
          {
            heading: "When to combine the two",
            paragraphs: [
              "Your engineers may already own the portal but lack experience with the warehouse system. Scope the integration separately. Have the specialist deliver it and ask your engineers to trace a failed order before accepting the handover.",
            ],
          },
        ],
      },
      {
        heading: "What shapes the development decision",
        paragraphs: [],
        subsections: [
          {
            heading: "Which skills will you use every week",
            paragraphs: [
              "List the changes customers have asked for recently. Separate the recurring decisions from specialist tasks with an end date. The skills you repeatedly need are stronger candidates for an internal role.",
            ],
          },
          {
            heading: "Who can start in time",
            paragraphs: [
              "Compare a realistic hiring and onboarding date with the availability of the people assigned by a partner. Check your own dependencies too. Either team could lose its first week waiting for a test account or a decision about how refunds work.",
            ],
          },
          {
            heading: "Is outsourcing cheaper than hiring",
            paragraphs: [
              "Compare the cost of running the same service over the same period. For hiring, include recruitment, management, and support coverage. For outsourcing, include the build fee, staff time spent reviewing work, changes beyond the agreed scope, and support after launch. Ask who pays for investigating a fault when its cause is unclear.",
            ],
          },
          {
            heading: "Who owns decisions and fixes",
            paragraphs: [
              "Ask both teams to name the people who can make a business decision, change the software, and confirm the customer is whole. One possible division of responsibility for a failed order looks like this.",
            ],
            image: {
              src: "/images/blog/development-team-recovery.webp",
              width: 1440,
              height: 430,
              alt: "Who helps recover a missing order? Product owner: sets the rule for confirming orders. Support lead: tracks the incident and updates the customer. Engineer: traces the failure and retries without duplicates.",
              diagram: true,
            },
          },
        ],
      },
      {
        heading: "How Eldotz would approach your build",
        paragraphs: [
          "Bring us one task your customer needs to finish and one example of it going wrong. For an ordering portal, we would use those two cases to agree on the first release, the team it requires, and the support you will need afterward.",
        ],
        subsections: [
          {
            heading: "Sample acceptance test for an ordering portal",
            paragraphs: [
              "In a test environment, pause the warehouse connection and submit one order. Record its reference. The retailer should see “Received, awaiting confirmation.” Support should see the same reference in the queue of orders awaiting delivery.",
              "Restore the connection and retry delivery twice. The test passes when the warehouse shows exactly one order for that reference, the portal shows “Confirmed,” and support can trace the recovery. Ask the team to show you all three records during the demo.",
            ],
          },
          {
            heading: "Make the deadline and tradeoffs visible",
            paragraphs: [
              "We would identify who would do the work, what access they need, and which decisions belong to you. If the launch date is fixed, you might keep manual approval for substitutions and automate it later. You should be able to see what that choice saves in development and what it asks of your operations team.",
            ],
          },
          {
            heading: "Agree on support and handover",
            paragraphs: [
              "We would clarify who controls the code and hosting accounts, when support is available, and who responds if the integration fails. If you plan to bring the work in-house, ask your engineer to deploy a change and recover a failed order with the partner present.",
            ],
          },
        ],
      },
      {
        heading: "Who handles the first change after launch",
        paragraphs: [
          "Give each prospective team the same customer problem. Listen for who owns the decision, who can make the fix, and how you will verify it. Those answers give you a fair basis for comparing a hire with a proposal.",
        ],
      },
      {
        heading: "Discuss your project with Eldotz",
        paragraphs: [
          "Send us two lines. “We are building ___. We need help with ___.” We will share an initial view on what to keep in-house, where a partner could help, and what to clarify before requesting a quote.",
          "Visit Eldotz | eldotz.com",
        ],
      },
    ],
    shortVersion: {
      title: "In-House vs Outsourced Software Development",
      subtitle: "In-house or outsourced? Choosing a software development team",
      paragraphs: [
        "Picture the week after launch. Customers are asking for changes, and one of them needs a fix today. Who knows the product well enough to decide what comes first? Who has time to do the work?",
        "Those questions can tell you more about the team you need than a launch date alone.",
      ],
      sections: [
        {
          heading: "Who will own the work after launch?",
          paragraphs: [
            "I’d lean toward an in-house team when customer feedback shapes the product every week and there’s steady work for developers. Outsourcing makes sense when you can describe a release you need and a partner has the skills to deliver it. A hybrid can work when your team knows what to build next but needs a specialist to get one part over the line.",
          ],
        },
        {
          heading: "What shapes the decision?",
          paragraphs: [],
          bullets: [
            "Skills. Which skills will you use every week? Which do you need for just one part of the build?",
            "Timing. When could a new hire become productive? When could the people assigned by a partner actually start?",
            "Cost. What will each option cost to build, run, and support? Count the time your own team will spend managing the work.",
            "Ownership. Who sets priorities, controls the code and accounts, and responds when something breaks?",
          ],
        },
        {
          heading: "How Eldotz would approach your build",
          paragraphs: [
            "We’d start with one task your customer needs to complete and agree on how you could test it. For an ordering portal, that could mean placing a trial order and watching what happens if the warehouse system is offline.",
            "Then we’d identify who would do the work, what fits your deadline, and which decisions need your input. Before launch, we’d agree on who handles support and what your team needs to take over later.",
          ],
        },
        {
          heading: "Who handles the first change after launch?",
          paragraphs: [
            "Ask a prospective team to walk you through that change. Who would approve it, who would make it, and how would you know it worked? Their answer gives you something concrete to compare alongside the quote.",
            "Considering a hire or a development partner? Message Eldotz with two lines. “We’re building ___. We need help with ___.” We’ll share an initial view on what to keep in-house, where a partner could help, and what to clarify before requesting a quote.",
            "#SoftwareDevelopment #SoftwareOutsourcing #StartupFounders",
          ],
        },
      ],
    },
  },
];
