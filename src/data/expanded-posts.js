// Imported writer copy. Preserve source wording; see tests/fixtures/writer/batch and docs/social/batch-05-10.json.
export const expandedPosts = [
  {
    "slug": "mobile-app-development-cost-guide",
    "category": "Mobile & product",
    "label": "FIELD GUIDE 10",
    "title": "Mobile App Development Cost Guide",
    "excerpt": "Where the development budget goes",
    "readTime": "2 min read",
    "image": {
      "src": "/images/blog/mobile-app-cost/card-01.webp",
      "width": 1080,
      "height": 1350,
      "alt": "Mobile App Development Cost Guide. Design: map the customer journey and staff actions. Build: connect booking, payments and staff dashboard. Test and launch: device layouts, failed payments and app releases. Same app, different quotes: appointment booking versus added refunds and staff dashboard."
    },
    "intro": "“I’m asking for my first mobile app estimate. What exactly am I paying for?”",
    "introBlocks": [
      {
        "type": "text",
        "text": "Imagine you’re launching a booking app. One agency quotes for appointment booking. Another includes payments, cancellations and a staff dashboard. Before comparing prices, I’d ask each team to show what a customer and a staff member can actually do on launch day."
      }
    ],
    "sections": [
      {
        "heading": "Key parameters that decide mobile app development cost",
        "paragraphs": [],
        "blocks": [
          {
            "type": "list",
            "items": [
              "Workflows. Booking reserves a slot. Rescheduling must release it and secure another.",
              "Platforms. A Flutter app can share code across iOS and Android. Each platform still needs testing.",
              "Integrations. The calendar must prevent double bookings. The payment provider must report whether a charge succeeded.",
              "Staff tools. Viewing appointments takes less work than giving staff permission to issue refunds and recording who approved them.",
              "Launch scope. Staff can refund through the payment provider at first and defer the in-app refund flow.",
              "Running costs. Ask each agency to separate the launch price from hosting, maintenance and payment processing fees."
            ]
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/mobile-app-cost/card-02.webp",
              "width": 1080,
              "height": 1350,
              "alt": "Key parameters that shape your estimate: workflows and exceptions, platforms and connectivity, integrations, staff tools and permissions, launch scope, and running costs."
            }
          }
        ]
      },
      {
        "heading": "How Eldotz handles it",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "We walk through the workflow with you and look for work you can defer. Staff could issue refunds through the payment provider at launch. When handling them takes enough staff time, an in-app refund flow may earn its place."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/mobile-app-cost/card-03.webp",
              "width": 1080,
              "height": 1350,
              "alt": "What can wait until version two? Keep appointment booking, payment and cancellation. Staff issue refunds through the payment provider at launch. Automate in-app refunds when staff workload justifies it. Manual refunds take less development upfront; an in-app flow adds build and testing time."
            }
          }
        ]
      },
      {
        "heading": "Before you compare quotes",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Give each agency the same user journey, platforms, integrations and staff tasks. Ask them to separate development and launch from hosting, maintenance and payment processing fees."
          },
          {
            "type": "text",
            "text": "Planning your first app? DM us the task your customers need to complete. I’ll help you turn it into a brief agencies can price."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/mobile-app-cost/card-04.webp",
              "width": 1080,
              "height": 1350,
              "alt": "Before you ask for a quote, give every agency the same brief: workflows and staff tools, platforms and integrations, scope and support. Compare like for like and separate launch price from hosting, maintenance and payment processing fees."
            }
          }
        ]
      }
    ],
    "socialImage": {
      "src": "/images/social/mobile-app-cost-linkedin.png",
      "alt": "Mobile App Development Cost Guide. Mobile App Development Cost Guide. Design: map the customer journey and staff actions. Build: connect booking, payments and staff dashboard. Test and launch: device layouts, failed payments and app releases. Same app, different quotes: appointment booking versus added refunds and staff dashboard."
    },
    "twitterImage": {
      "src": "/images/social/mobile-app-cost-x.png",
      "alt": "Mobile App Development Cost Guide. Mobile App Development Cost Guide. Design: map the customer journey and staff actions. Build: connect booking, payments and staff dashboard. Test and launch: device layouts, failed payments and app releases. Same app, different quotes: appointment booking versus added refunds and staff dashboard."
    }
  },
  {
    "slug": "how-to-build-an-app-without-a-technical-co-founder",
    "category": "Founders & product",
    "label": "FIELD GUIDE 11",
    "title": "How to Build an App Without a Technical Co-Founder",
    "excerpt": "Imagine two developers quote your B2B app.",
    "readTime": "4 min read",
    "image": {
      "src": "/images/blog/without-technical-cofounder/card-01.webp",
      "width": 1254,
      "height": 1254,
      "alt": "Build a B2B app without a technical co-founder. An illustrated packing slip changes an order from 100 units to 60."
    },
    "intro": "Imagine two developers quote your B2B app. One proposes a simple web app. The other includes a mobile app, notifications, and a live connection to your customer’s software. Both sound plausible. If you can’t assess the code, how do you decide what to buy?",
    "introBlocks": [
      {
        "type": "text",
        "text": "Start with one sentence you can defend to either team. For a distributor, it might be “A packer needs to see the latest order quantity before sealing the box.” Now you can ask each developer to show how their proposal solves the same problem. You can also ask the packer whether it is worth solving."
      },
      {
        "type": "image",
        "image": {
          "src": "/images/blog/without-technical-cofounder/document-01.webp",
          "width": 1254,
          "height": 1254,
          "alt": "Build a B2B app without a technical co-founder. An illustrated packing slip changes an order from 100 units to 60."
        }
      }
    ],
    "sections": [
      {
        "heading": "How Eldotz sees the founder’s role",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "You can hire technical leadership while keeping product decisions in your hands. You choose the first customer, the budget, and the outcome that would justify a second investment. A named technical lead should explain the options, recommend a design, and take responsibility for delivery. Before you sign, ask to meet the person who will handle a difficult trade-off after the sales call."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/without-technical-cofounder/document-02.webp",
              "width": 1560,
              "height": 370,
              "alt": "Founder: chooses the buyer and success measure. Technical lead: estimates, builds and supports the app. Together: agree on the first demo and budget.",
              "diagram": true
            }
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/without-technical-cofounder/card-02.webp",
              "width": 1254,
              "height": 1254,
              "alt": "Who owns which decisions? Founder: choose the customer problem. Technical lead: own the build. An illustration shows two people reviewing an order slip."
            }
          }
        ]
      },
      {
        "heading": "What to decide before you commission the app",
        "paragraphs": [],
        "blocks": [
          {
            "type": "heading",
            "text": "Find a buyer who will try the change"
          },
          {
            "type": "text",
            "text": "Ask a potential user to show you the last time the problem occurred. What did they do, who else got involved, and who absorbed the cost? In a B2B sale, the person doing the work and the person approving a purchase may be different. Meet both. Ask the buyer for a concrete commitment, such as assigning one team to a trial and scheduling a decision on whether to pay for continued use."
          },
          {
            "type": "heading",
            "text": "Choose the least expensive way to test the assumption"
          },
          {
            "type": "text",
            "text": "If you need to learn whether the service is useful, deliver it by hand for a few customers. If you need to learn whether people can navigate the app, use a clickable prototype and watch them attempt the task. If the main uncertainty is whether two systems can share data in time, ask an engineer to test that connection with representative records. Each test answers a different question."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/without-technical-cofounder/document-03.webp",
              "width": 1560,
              "height": 510,
              "alt": "Test one task with a customer. Will a buyer commit to a pilot? Yes: scope the pilot and agree how to judge it. No: ask what is missing, revise or pause.",
              "diagram": true
            }
          },
          {
            "type": "heading",
            "text": "Choose a partner who can own the work"
          },
          {
            "type": "text",
            "text": "A narrow, well-understood build can suit an experienced independent developer. If the pilot needs design, integration, and ongoing support, ask a studio who covers each role. Send every candidate the same one-page brief with the user, the task, the budget limit, and the first demo. Ask what they would leave out, what might change the price, and who responds if the app fails during the pilot."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/without-technical-cofounder/card-03.webp",
              "width": 1254,
              "height": 1254,
              "alt": "Is this pilot worth building? Demand: who would pay? Scope: which task comes first? Success: what would earn a second use?"
            }
          }
        ]
      },
      {
        "heading": "How Eldotz would take the idea into a pilot",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Once a buyer is ready to try the app, we’d agree on a first milestone the founder and customer can judge together. Three common problems shape how we would structure that work."
          },
          {
            "type": "heading",
            "text": "When you can’t tell whether a quote is justified"
          },
          {
            "type": "text",
            "text": "We’d identify the assumption behind the most expensive item. Suppose the quote includes a live order integration. We’d check when sales records a change and when the warehouse needs it. If the existing spreadsheet is current at packing time, we’d price a lookup first. If a delay could trigger a wrong shipment, we’d test access to the original order system before estimating the connection. You could then approve the expense knowing what it buys."
          },
          {
            "type": "heading",
            "text": "When every feature starts to sound essential"
          },
          {
            "type": "text",
            "text": "We’d agree on a first-release test in plain English. Give a packer a printed slip for 100 units, change the approved order to 60, and ask them to prepare it without coaching. Watch which quantity they use and why. A missed update deserves attention before reporting dashboards. Repeat the test on live work with the pilot customer and record how often staff still need to call sales."
          },
          {
            "type": "heading",
            "text": "When you depend on the people who built it"
          },
          {
            "type": "text",
            "text": "We’d set up company-owned accounts for the code and hosting, verify that you can grant access to another developer, and agree on support before the first customer goes live. At handover, ask a second engineer to deploy a small change to a test environment using the written instructions. That exercise gives you evidence that someone else can maintain the app."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/without-technical-cofounder/card-04.webp",
              "width": 1254,
              "height": 1254,
              "alt": "How Eldotz would build the pilot: check if the spreadsheet is current, test an order change from 100 units to 60, and put code and hosting in company-owned accounts."
            }
          }
        ]
      },
      {
        "heading": "Decide what earns the next release",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "At the pilot review, sit down with the user and the buyer. Did the app improve the task they agreed to test? Would they keep using it at the proposed price? Their answers will help you choose between expanding to another customer, fixing a specific obstacle, or ending the trial."
          },
          {
            "type": "text",
            "text": "Planning a B2B app without a technical co-founder? Message Eldotz with the customer you have in mind, the task they struggle with, and what you’re unsure about building. We can use that first conversation to define a pilot and the technical help it would take to launch it."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/without-technical-cofounder/card-05.webp",
              "width": 1254,
              "height": 1254,
              "alt": "What went wrong the last time? Tell us one manual task your customer struggles with. We will help choose what to test first. An illustrated work order lists scheduling a visit, updating records, entering customer data, and sending a follow-up."
            }
          }
        ]
      }
    ],
    "socialImage": {
      "src": "/images/social/without-technical-cofounder-linkedin.png",
      "alt": "How to Build an App Without a Technical Co-Founder. Build a B2B app without a technical co-founder. An illustrated packing slip changes an order from 100 units to 60."
    },
    "twitterImage": {
      "src": "/images/social/without-technical-cofounder-x.png",
      "alt": "How to Build an App Without a Technical Co-Founder. Build a B2B app without a technical co-founder. An illustrated packing slip changes an order from 100 units to 60."
    },
    "shortVersion": {
      "title": "How to Build an App Without a Technical Co-Founder",
      "paragraphs": [],
      "blocks": [
        {
          "type": "text",
          "text": "Imagine hiring a team to build your B2B app. The first demo goes smoothly. Then your pilot customer asks, “What happens if sales changes an order after we’ve printed the packing slip?”"
        },
        {
          "type": "text",
          "text": "That’s a question you can uncover before you pay for development. As a nontechnical founder, knowing whom to ask is one of your biggest advantages."
        }
      ],
      "sections": [
        {
          "heading": "How we see it at Eldotz",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "You bring the customer relationship and the judgment to decide which problem is worth solving. Your development partner should give you a named technical lead who can recommend an approach, explain what it will cost to build and support, and take responsibility for delivery."
            }
          ]
        },
        {
          "heading": "What should guide the decision to build?",
          "paragraphs": [],
          "blocks": [
            {
              "type": "list",
              "items": [
                "Demand. How often does the problem occur, what does it cost the business, and who would approve a paid pilot?",
                "Scope. What’s the smallest change a customer could use during a normal working day?",
                "Success. What would the customer need to see during the pilot to keep using the app?"
              ]
            }
          ]
        },
        {
          "heading": "How Eldotz would approach your first build",
          "paragraphs": [],
          "blocks": [
            {
              "type": "heading",
              "text": "1. When it’s hard to judge a technical quote"
            },
            {
              "type": "text",
              "text": "Say your first customer manages orders in a spreadsheet. Before quoting a live integration, we’d check when order changes reach that sheet. If it’s current when the warehouse packs, we’d start with a simple quantity check. If updates arrive too late, we’d trace the delay and explain which connection is worth paying for."
            },
            {
              "type": "heading",
              "text": "2. When every feature feels essential"
            },
            {
              "type": "text",
              "text": "We’d turn one costly mistake into the first demo. Sales reduces an order from 100 units to 60 after the packing slip is printed. Can the packer catch the change before shipping? We’d put that scenario in the packer’s hands. Their ability to complete the task would guide the next round of spending."
            },
            {
              "type": "heading",
              "text": "3. When you’re worried about depending on one agency"
            },
            {
              "type": "text",
              "text": "We’d set up the code and hosting in company-owned accounts, document how to release an update, and agree on who handles support before the pilot goes live. You’d know whom to call if an order gets stuck and what another developer would need to take over."
            },
            {
              "type": "text",
              "text": "You can lead the product without writing the code. Start with a customer you can learn from, a problem they can show you, and a partner who makes technical decisions clear enough for you to question."
            },
            {
              "type": "text",
              "text": "Considering a B2B app? Message Eldotz with one task your customer still handles manually and the last time it went wrong. On our first call, we’ll help you identify what to test before you commit to a build."
            }
          ]
        }
      ]
    }
  },
  {
    "slug": "ai-automation-for-small-and-medium-businesses",
    "category": "AI & automation",
    "label": "FIELD GUIDE 12",
    "title": "AI Automation for Small and Medium Businesses",
    "excerpt": "A customer emails a print shop on Monday morning: “Can you print 500 menus by Thursday?” An automatic acknowledgement arrives in seconds.",
    "readTime": "6 min read",
    "image": {
      "src": "/images/blog/ai-automation/card-01.webp",
      "width": 1122,
      "height": 1402,
      "alt": "AI automation for small and medium businesses. Which tasks should you automate first? Start with work your team repeats, can check and can measure."
    },
    "intro": "A customer emails a print shop on Monday morning: “Can you print 500 menus by Thursday?” An automatic acknowledgement arrives in seconds. By lunchtime, the customer is still waiting to hear whether the menus will be ready for opening night.",
    "introBlocks": [
      {
        "type": "text",
        "text": "For a business considering AI automation, that gap is a good place to start. Reading the email, checking whether the artwork is ready and committing to a delivery date are three different jobs. AI can help with the first two. The third depends on what’s already on the press and who has the authority to move work around."
      },
      {
        "type": "text",
        "text": "Choosing where to use AI starts with understanding that distinction. Which parts of a process involve handling information, and which require someone to make a business decision?"
      },
      {
        "type": "image",
        "image": {
          "src": "/images/blog/ai-automation/document-01.webp",
          "width": 798,
          "height": 246,
          "alt": "Illustration of a stack of printed menus accompanying the print-shop enquiry example."
        }
      },
      {
        "type": "text",
        "text": "The buyer supplies a deadline. Production confirms whether the shop can meet it."
      }
    ],
    "sections": [
      {
        "heading": "Where AI fits into everyday operations",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Small and medium businesses receive much of the information they need through emails, forms, attachments and conversations. Someone then has to turn that information into a record the rest of the team can use. AI workflow automation is particularly useful at this point."
          },
          {
            "type": "text",
            "text": "In sales, AI can extract the quantity and deadline from an enquiry and prepare a draft quote for review. In customer support, it can bring together earlier messages so a customer doesn’t have to explain the same issue again. In invoicing, it can turn a technician’s service notes into draft line items while flagging a missing part number for the office to check."
          },
          {
            "type": "text",
            "text": "At Eldotz, we’d begin by asking the team to walk us through a recent request that took longer than expected. We’d want to see the original message, the systems someone opened and the point where work stopped. A comment like “I always call the warehouse before I reply” can reveal a requirement that never made it into the process documentation."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/ai-automation/card-02.webp",
              "width": 1122,
              "height": 1402,
              "alt": "Understand the workflow. What happens between a request and a decision? Capture the information already supplied, identify what is missing, and assign the decision to one person."
            }
          }
        ]
      },
      {
        "heading": "How to decide what to automate first",
        "paragraphs": [],
        "blocks": [
          {
            "type": "table",
            "caption": "How to decide what to automate first",
            "rows": [
              [
                {
                  "text": "Frequency\nHow often?",
                  "colSpan": 1
                },
                {
                  "text": "Delay\nWhere is the wait?",
                  "colSpan": 1
                },
                {
                  "text": "Risk\nWho approves?",
                  "colSpan": 1
                }
              ]
            ],
            "header": false
          },
          {
            "type": "heading",
            "text": "Start with frequency"
          },
          {
            "type": "text",
            "text": "A five-minute task that happens twenty times a week consumes 100 minutes of staff time. That gives you a baseline for a pilot. Remember to include the time people will spend reviewing AI-generated work when you estimate the potential saving."
          },
          {
            "type": "heading",
            "text": "Find out where the delay occurs"
          },
          {
            "type": "text",
            "text": "A quote might take five minutes to draft and three hours to approve. Faster drafting saves a few minutes. Giving the approver a clear view of pending quotes could shorten the customer’s wait by much more. Looking at a handful of recent requests can help you tell which change deserves the investment."
          },
          {
            "type": "heading",
            "text": "Consider the cost of an error"
          },
          {
            "type": "text",
            "text": "A salesperson can edit a draft follow-up before it goes out. Correcting a delivery promise after a customer has planned around it is harder. Decide early which actions AI can prepare and who can approve anything that commits money, stock or staff time."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/ai-automation/card-03.webp",
              "width": 1122,
              "height": 1402,
              "alt": "Decide what to automate. Three questions before you build: frequency, how often does the task recur; effort, how much time goes into each handoff; risk, what happens if the answer is wrong?"
            }
          }
        ]
      },
      {
        "heading": "How Eldotz would approach the first build",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "We’d choose one recurring workflow with a clear beginning and end. For the print shop, the pilot would begin when an enquiry arrives and end when the buyer receives a quote they can act on. Three practical limitations would shape the build."
          },
          {
            "type": "table",
            "caption": "How Eldotz would approach the first build",
            "rows": [
              [
                {
                  "text": "Enquiry arrives → AI extracts details → Are the details complete?",
                  "colSpan": 2
                }
              ],
              [
                {
                  "text": "NO ↓\nAsk for missing details, update the record and check again.",
                  "colSpan": 1
                },
                {
                  "text": "YES ↓\nRoute to production for approval, then send the confirmed quote.",
                  "colSpan": 1
                }
              ]
            ],
            "header": false
          },
          {
            "type": "heading",
            "text": "1. Customer requests arrive incomplete"
          },
          {
            "type": "text",
            "text": "The buyer has supplied the quantity and deadline but hasn’t mentioned artwork. We’d use AI to capture the known details and draft one focused question: “Do you have print-ready artwork?” Staff would see the original enquiry alongside the draft, and the customer’s answer would stay with the same job. That prevents the next person handling the order from asking again."
          },
          {
            "type": "heading",
            "text": "2. A system can contain yesterday’s answer"
          },
          {
            "type": "text",
            "text": "A production calendar updated yesterday may show a free slot that a rush order filled this morning. We’d give the quoting tool separate fields for the requested date and the confirmed date. The production lead would receive the capacity check, and sales would see when the date was approved. That small design choice protects a promise the customer is likely to rely on."
          },
          {
            "type": "heading",
            "text": "3. Connecting every system can be an expensive first step"
          },
          {
            "type": "text",
            "text": "For the pilot, the production lead could confirm capacity manually in a shared queue. If checking the schedule repeatedly holds up orders, there’s a reason to integrate the scheduling system. If requests sit unread while the manager is on the shop floor, a notification or a backup approver may solve the problem at a lower cost."
          },
          {
            "type": "text",
            "text": "The same approach helps a founder building a B2B product. An early customer can try the full journey—from submitting a request to accepting a quote—even while some work happens manually behind the scenes. What happens during those first transactions gives the founder evidence for deciding what to build next."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/ai-automation/card-04.webp",
              "width": 1122,
              "height": 1402,
              "alt": "How Eldotz would approach the build: design for exceptions. Missing details: ask a focused follow-up. Conflicting records: flag the discrepancy for review. Uncertain value: pilot one workflow before connecting more systems."
            }
          }
        ]
      },
      {
        "heading": "How to measure whether the pilot worked",
        "paragraphs": [],
        "blocks": [
          {
            "type": "table",
            "caption": "How to measure whether the pilot worked",
            "rows": [
              [
                {
                  "text": "Speed\nTime to a usable answer",
                  "colSpan": 1
                },
                {
                  "text": "Accuracy\nShare of drafts staff correct",
                  "colSpan": 1
                }
              ]
            ],
            "header": false
          },
          {
            "type": "text",
            "text": "Before launching, record how long a sample of customers waited for a usable answer. During the pilot, compare similar requests and track the share of drafts staff had to correct."
          },
          {
            "type": "text",
            "text": "Read those measures together. If response times improve but staff regularly correct delivery dates, inspect those drafts. The system may be treating a customer’s preferred date as a confirmed commitment. Fixing that distinction and running the pilot again tells you more than counting how many emails the AI processed."
          },
          {
            "type": "text",
            "text": "For a small or medium business, a worthwhile first automation has a result someone can recognise: a buyer gets a dependable answer sooner, a team member spends less time re-entering information, or an invoice goes out while the details of the job are still fresh."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/ai-automation/card-05.webp",
              "width": 1122,
              "height": 1402,
              "alt": "Measure the outcome. Did the workflow actually improve? Track time to a usable answer and count drafts that need correction. Message Eldotz the step that slows your team down."
            }
          }
        ]
      },
      {
        "heading": "Considering AI automation for your business or a new B2B product?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Send Eldotz two details on LinkedIn: what your customer needs to accomplish and what your team has to check before it can happen. We’ll suggest a first workflow to pilot, where a person should keep the final decision and how to judge whether the investment is worthwhile."
          }
        ]
      }
    ],
    "socialImage": {
      "src": "/images/social/ai-automation-linkedin.png",
      "alt": "AI Automation for Small and Medium Businesses. AI automation for small and medium businesses. Which tasks should you automate first? Start with work your team repeats, can check and can measure."
    },
    "twitterImage": {
      "src": "/images/social/ai-automation-x.png",
      "alt": "AI Automation for Small and Medium Businesses. AI automation for small and medium businesses. Which tasks should you automate first? Start with work your team repeats, can check and can measure."
    },
    "shortVersion": {
      "title": "AI automation for small and medium businesses",
      "paragraphs": [],
      "blocks": [
        {
          "type": "text",
          "text": "“Can you print 500 menus by Thursday?”"
        },
        {
          "type": "text",
          "text": "The restaurant owner needs a yes or no before opening night. Inside the print shop, the sales rep is checking two things: whether the artwork is ready and whether the press has a free slot. An automated acknowledgement takes seconds. The buyer’s question is still open."
        }
      ],
      "sections": [
        {
          "heading": "How we see the problem at Eldotz",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "The buyer has already given the shop a quantity and a deadline. Asking for those details again wastes a reply. Promising Thursday delivery from yesterday’s production calendar could cost the shop a customer. Those two decisions need different treatment."
            }
          ]
        },
        {
          "heading": "What makes this worth automating?",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "We’d look at recent enquiries with the people who answered them. How often did someone retype information the buyer had already supplied? Where did a quote sit waiting for a colleague? Which details could change the price or delivery date? The answers tell us what a first build needs to do."
            }
          ]
        },
        {
          "heading": "How Eldotz would approach the build",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "1. When details are missing, ask once. AI would capture “500 menus” and “Thursday” from the email, then draft the next useful question: “Do you have print-ready artwork?”"
            },
            {
              "type": "text",
              "text": "2. When capacity is uncertain, give someone ownership. A shared enquiry queue would show the press manager the job, the deadline and the decision needed. Sales could see who’s checking availability and reply as soon as it’s confirmed."
            },
            {
              "type": "text",
              "text": "3. When the value of an integration is unclear, test it. We’d start with the press manager confirming capacity manually. During the pilot, we’d track how long buyers wait for a usable quote and how often staff correct a draft. If checking press availability still accounts for most of the delay, we’d have a reason to connect the live schedule."
            }
          ]
        },
        {
          "heading": "What would success look like?",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "The restaurant owner gets a delivery date they can plan around. The shop can see who approved it. That’s a concrete outcome an operations team can measure and a founder can test in a first release."
            },
            {
              "type": "text",
              "text": "Have a workflow like this in your business or product idea? DM Eldotz the question your customer asks and what your team has to check before answering. We’ll suggest what the first version could automate, who should make the final call and what can wait."
            }
          ]
        }
      ]
    }
  },
  {
    "slug": "flutter-vs-react-native-for-startups",
    "category": "Mobile & engineering",
    "label": "FIELD GUIDE 13",
    "title": "Flutter vs React Native for Startups",
    "excerpt": "A founder’s guide to choosing a framework for an iOS and Android MVP",
    "readTime": "5 min read",
    "image": {
      "src": "/images/blog/flutter-react-native/card-01.webp",
      "width": 1254,
      "height": 1254,
      "alt": "Flutter or React Native? Your team knows React. Your fitness app needs reliable watch sync. What would you test first? An illustrated watch and phone show a full workout."
    },
    "intro": "A runner finishes a 5K, opens your fitness app and finds only the first two kilometers. The watch lost its connection halfway through. To the runner, the missing distance is the whole story. To the founder, it raises a question worth asking before the build begins. Can the app keep its promise under the conditions customers will actually use it?",
    "introBlocks": [
      {
        "type": "image",
        "image": {
          "src": "/images/blog/flutter-react-native/document-01.webp",
          "width": 1254,
          "height": 576,
          "alt": "Illustrated watch and phone both show a complete five-kilometre workout."
        }
      }
    ],
    "sections": [
      {
        "heading": "Which framework should a startup choose?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Start by evaluating React Native if your team already ships React applications and the integrations you need work on both platforms. Give Flutter a close look if a custom interface is central to the product and your team can maintain Dart. If one device or vendor makes the product possible, test that dependency before committing to either framework."
          },
          {
            "type": "text",
            "text": "Consider two founders with the same eight-week runway. One is launching a booking app with a React team. The other is selling a workout experience built around a particular watch. The first can prioritize delivery speed. The second needs evidence that a complete session will reach the phone."
          }
        ]
      },
      {
        "heading": "Four factors that shape an MVP",
        "paragraphs": [],
        "blocks": [
          {
            "type": "heading",
            "text": "1. Who will maintain the app after launch?"
          },
          {
            "type": "text",
            "text": "Ask who will investigate an Android-only bug the week after release. React developers bring familiar component and state-management skills to React Native. They still need time for mobile permissions, signed builds, device testing and store releases. A team that has already shipped Flutter apps may reach the same milestone sooner with Dart."
          },
          {
            "type": "heading",
            "text": "2. Which screen earns its place in the product?"
          },
          {
            "type": "text",
            "text": "Flutter uses its own widgets and rendering system. That gives designers and developers fine control over a live workout chart and how it responds when a runner drags a finger across the data. If that interaction sells the product, prototype it with a full session on the slowest phone you plan to support."
          },
          {
            "type": "heading",
            "text": "3. What does the vendor integration actually cover?"
          },
          {
            "type": "text",
            "text": "A watch vendor may offer iOS and Android software development kits (SDKs) while a cross-platform package exposes only some features. React Native supports native modules and components for platform-specific work. Find out whether the package exposes the feature you need and who will maintain any custom code when the vendor updates its SDK."
          },
          {
            "type": "heading",
            "text": "4. What belongs in the development estimate?"
          },
          {
            "type": "text",
            "text": "Ask for separate estimates for shared screens, platform-specific integration, and device testing plus fixes. For a booking app, check whether the estimate covers a failed payment and a retry. For a fitness app, check whether it includes recovery after a disconnect. Two quotes become easier to compare once they cover the same customer journey."
          },
          {
            "type": "text",
            "text": "With a fixed budget, narrow the pilot to one watch model and an agreed set of phones. Put broader device support in a later estimate. This gives the founder a launch commitment the team can verify."
          }
        ]
      },
      {
        "heading": "How Eldotz would test the fitness app",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Suppose your team knows React, the pilot starts in eight weeks and the product depends on one watch. We’d try React Native first and build the smallest prototype that can answer one question. Can a runner recover an entire workout after losing the connection?"
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/flutter-react-native/document-02.webp",
              "width": 1254,
              "height": 564,
              "alt": "Illustrated watch and locked phone connected by a dotted line, representing the workout disconnect and recovery test."
            }
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/flutter-react-native/card-02.webp",
              "width": 1254,
              "height": 1254,
              "alt": "Would the workout survive a disconnect? Pair the watch, lock the phone, drop the connection, reconnect. Is the full workout still there on iOS and Android?"
            }
          }
        ]
      },
      {
        "heading": "Define a pass before writing the prototype",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Record a session on the watch. Lock the phone, move it out of range, then bring it back. Compare the saved session with the watch record. Look for missing samples, duplicate workouts and a changed finish time. Repeat on an iPhone and an Android phone from the pilot list."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/flutter-react-native/document-03.webp",
              "width": 1150,
              "height": 252,
              "alt": "Complete workout recovered on both phones? Yes: estimate the pilot build and assign a maintenance owner. No: trace the gap to the watch SDK, its wrapper or the app.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "If the watch never stores the missing samples, changing frameworks cannot recover them. If the native SDK retrieves them but the React Native package cannot, we’d price a small native integration and test a Flutter alternative against the same workout. The founder can then weigh the extra cost against the pilot date."
          }
        ]
      },
      {
        "heading": "Before you commission the build",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Ask your development partner to show you three things together: the feature running on the target devices, a record of what passed or failed, and an estimate that names the remaining uncertainty. Those details help you decide whether to fund the full build, narrow the pilot or spend another day investigating the integration."
          }
        ]
      },
      {
        "heading": "Is Flutter or React Native cheaper for an MVP?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "The answer depends on what your team must learn, build and maintain. Familiar tools can save onboarding time. A missing integration can consume those savings. Ask for a separate estimate for the hardest feature so you can see how much of the budget depends on it."
          }
        ]
      },
      {
        "heading": "Can a startup switch frameworks later?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Yes, but allow for rebuilding screens and retesting platform behaviour. A backend with documented APIs and repeatable device tests can remain useful across a switch. For the fitness app, the workout recovery test is an asset whichever framework ships."
          }
        ]
      },
      {
        "heading": "What should I send Eldotz for a recommendation?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Message Eldotz on LinkedIn with the person you’re building for, the feature they would pay for and your target launch date. If a device or vendor matters, include its model or SDK name. A budget range and a sentence about your team’s experience help us weigh the options."
          },
          {
            "type": "text",
            "text": "Here’s a brief you can adapt."
          },
          {
            "type": "text",
            "text": "“We’re building a running app for a pilot group. A workout must sync after the watch reconnects. Our team knows React, and we have eight weeks. Which integration would you test before we commit to the build?”"
          },
          {
            "type": "text",
            "text": "Bring Eldotz that first-release question. We can use it to discuss which framework to try first, what a successful test would look like and how the result would change your launch plan."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/flutter-react-native/card-03.webp",
              "width": 1254,
              "height": 1254,
              "alt": "How would Eldotz choose? React Native: a React team and a tight launch window. Flutter: a custom workout interface and Dart experience. Message Eldotz with your must-have feature and launch date."
            }
          }
        ]
      }
    ],
    "socialImage": {
      "src": "/images/social/flutter-react-native-linkedin.png",
      "alt": "Flutter vs React Native for Startups. Flutter or React Native? Your team knows React. Your fitness app needs reliable watch sync. What would you test first? An illustrated watch and phone show a full workout."
    },
    "twitterImage": {
      "src": "/images/social/flutter-react-native-x.png",
      "alt": "Flutter vs React Native for Startups. Flutter or React Native? Your team knows React. Your fitness app needs reliable watch sync. What would you test first? An illustrated watch and phone show a full workout."
    },
    "shortVersion": {
      "title": "Flutter vs React Native for startups: which one fits your first release?",
      "paragraphs": [],
      "blocks": [],
      "sections": [
        {
          "heading": "Intro",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "You have a launch date, a budget, and one feature your customers are counting on. Before you choose Flutter or React Native, ask one question: What’s the one thing our app absolutely has to do well on day one?"
            }
          ]
        },
        {
          "heading": "What should guide your decision?",
          "paragraphs": [],
          "blocks": [
            {
              "type": "list",
              "items": [
                "Your team. If your developers already work in React and TypeScript, React Native gives them a familiar starting point. If they’ve shipped apps in Flutter, that experience matters too.",
                "Your product. If customers are paying for a distinctive visual experience, Flutter is worth exploring. Try your most important interaction on both iOS and Android to see how it feels.",
                "Your constraints. A tight deadline makes learning time expensive. A must-have integration can matter even more. Check whether its SDK supports the exact feature you need on both platforms."
              ]
            }
          ]
        },
        {
          "heading": "How Eldotz would choose",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "Say you’re launching a fitness app that connects to a wearable. Your team knows React, so we’d start by evaluating React Native. But before committing your budget, we’d test one real workout: pair the device, lock the phone, lose the connection, then reconnect. Did the workout data survive on both platforms?"
            },
            {
              "type": "text",
              "text": "The Eldotz plus point: You’d get a recommendation you can question and understand. We’d explain what the test showed, what still needs work, and what that means for your launch budget. That gives you something concrete to discuss with your co-founder before committing to development."
            }
          ]
        },
        {
          "heading": "Conclusion",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "Planning your first app? Message Eldotz with what you’re building, your must-have feature, and your target launch date. Even if your brief is only three lines, we can start with the question that matters most: What should you validate before you spend on the full build?"
            },
            {
              "type": "text",
              "text": "#Flutter #ReactNative #StartupFounders #MobileAppDevelopment"
            }
          ]
        }
      ]
    }
  },
  {
    "slug": "custom-software-vs-off-the-shelf-software",
    "category": "Software strategy",
    "label": "FIELD GUIDE 14",
    "title": "Custom Software vs Off-the-Shelf Software for Startups",
    "excerpt": "Imagine you have eight weeks to launch a wholesale coffee portal.",
    "readTime": "5 min read",
    "image": {
      "src": "/images/blog/custom-vs-off-the-shelf/document-01.webp",
      "width": 1254,
      "height": 627,
      "alt": "Illustrative coffee distributor purchase orders show Café North at $24 per case and Café West at $28 per case."
    },
    "intro": "Imagine you have eight weeks to launch a wholesale coffee portal. Two cafés buy the same case of beans. One has negotiated $24 per case and the other pays $28. Both expect to see their agreed price before they place an order. That small detail is a good place to start a software buying decision.",
    "introBlocks": [],
    "sections": [
      {
        "heading": "What are you actually buying?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Off-the-shelf software gives you an existing product you can configure. In this example, that might mean uploading a catalog, inviting buyers and assigning each account a price list. You gain a working checkout, but the vendor decides which pricing rules it supports and which plan includes them."
          },
          {
            "type": "text",
            "text": "Custom software gives you control over how an order works. You could build a checkout that pulls contract prices directly from your accounting system. That control comes with responsibility for testing, hosting, security updates and support. A third option is to buy the portal and build just the connection it needs."
          }
        ]
      },
      {
        "heading": "Compare the costs behind the quote",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Use the same launch scope and time horizon for each option. A subscription and a development estimate pay for different things. A fair comparison includes the work your own team still has to do."
          },
          {
            "type": "table",
            "caption": "Compare the costs behind the quote",
            "rows": [
              [
                {
                  "text": "Decision factor",
                  "colSpan": 1
                },
                {
                  "text": "Off-the-shelf software",
                  "colSpan": 1
                },
                {
                  "text": "Custom software",
                  "colSpan": 1
                }
              ],
              [
                {
                  "text": "Time to launch",
                  "colSpan": 1
                },
                {
                  "text": "Allow for data import, configuration and staff training.",
                  "colSpan": 1
                },
                {
                  "text": "Allow for design, development, testing and rollout.",
                  "colSpan": 1
                }
              ],
              [
                {
                  "text": "Cost as orders grow",
                  "colSpan": 1
                },
                {
                  "text": "Check pricing tiers, fees and manual corrections.",
                  "colSpan": 1
                },
                {
                  "text": "Include hosting, maintenance and changes to pricing rules.",
                  "colSpan": 1
                }
              ],
              [
                {
                  "text": "Control and exit",
                  "colSpan": 1
                },
                {
                  "text": "Test data exports and check which integrations your plan permits.",
                  "colSpan": 1
                },
                {
                  "text": "Confirm access to code, data, documentation and deployment accounts.",
                  "colSpan": 1
                }
              ]
            ],
            "header": true
          }
        ]
      },
      {
        "heading": "Put a price on the workaround",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Suppose 40 orders a week need a price correction. At five minutes each, that is 200 minutes a week. At an illustrative staff cost of $30 per hour, the workaround costs $100 a week, or $5,200 across 52 weeks. This covers staff time alone. Credits, delayed invoices and buyer frustration deserve separate consideration."
          },
          {
            "type": "text",
            "text": "If an integration costs $3,000 to set up and $100 a month to run, its first-year cost is $4,200. It saves $1,000 in this example only if it removes all those corrections. At ten orders a week, the same manual task costs $1,300 a year. Order volume can change the decision even when the software stays the same."
          }
        ]
      },
      {
        "heading": "Ask for a live checkout test",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Give the vendor two sample buyer accounts. Order ten cases as each buyer and follow both orders into the invoice. The expected merchandise subtotals are $240 and $280. Then change one contract price and check that a new order picks it up while the old invoice keeps its original amount."
          }
        ]
      },
      {
        "heading": "How Eldotz would choose with eight weeks to launch",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Start with the checkout test. Its result tells you where to spend the next hour of investigation and which costs belong in the estimate."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/custom-vs-off-the-shelf/document-02.webp",
              "width": 1200,
              "height": 420,
              "alt": "Does built-in pricing pass? Yes: configure the portal. No: can an integration pass within budget and time? Yes: connect the price source. No: weigh manual effort against a custom pricing feature.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "If both invoices are right, configure the portal and spend the remaining launch time importing contracts and training staff. If checkout fails because prices live in another system, prototype the connection using one account. Check what buyers see if a sync fails. A stale price can be harder to spot than a missing one."
          },
          {
            "type": "text",
            "text": "If neither route meets the deadline, revisit the first release. A small invited pilot might tolerate staff approval before an order is confirmed. If buyers require an immediate binding price, that workaround breaks the promise. Scope a custom pricing feature and revisit the launch date with that requirement in view."
          }
        ]
      },
      {
        "heading": "What a founder can bring to Eldotz",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "One sample order is enough to open the conversation. Show us the price the buyer should see, where that price comes from and what happens when it changes. We can use that workflow to discuss what you can buy, what needs engineering and what can wait."
          }
        ]
      },
      {
        "heading": "Questions founders ask before buying or building",
        "paragraphs": [],
        "blocks": [
          {
            "type": "image",
            "image": {
              "src": "/images/blog/custom-vs-off-the-shelf/document-03.webp",
              "width": 1254,
              "height": 445,
              "alt": "Illustrative Café North invoice: ten cases at $24 each, for a $240 merchandise total."
            }
          },
          {
            "type": "heading",
            "text": "Is off-the-shelf software cheaper for a startup?"
          },
          {
            "type": "text",
            "text": "It can be, particularly when the product already supports your most frequent transactions. Ask which subscription tier covers the required features. Add onboarding, integration and staff time, then compare that figure with the cost of building and supporting the same workflow."
          },
          {
            "type": "heading",
            "text": "Can we start with a platform and build later?"
          },
          {
            "type": "text",
            "text": "Yes, provided you plan for the handover. Try exporting customers, contracts and order history before you commit. Check that each record has a stable identifier so a future integration can match the right buyer to the right price."
          },
          {
            "type": "heading",
            "text": "When does custom development make sense?"
          },
          {
            "type": "text",
            "text": "Consider it when an important customer promise repeatedly fails in existing products and the cost of fixing those failures justifies ownership. For the coffee distributor, that point depends on how many contracts need special rules and how often staff must intervene."
          }
        ]
      },
      {
        "heading": "Discuss your buy-or-build decision with Eldotz",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "What is the one transaction your software must get right? Message Eldotz on LinkedIn with your target launch date, approximate budget and an example of that transaction. A useful first enquiry could be “We launch in eight weeks, have 30 wholesale accounts and need every buyer to see their contract price before checkout. Which options should we test?”"
          }
        ]
      }
    ],
    "socialImage": {
      "src": "/images/social/custom-vs-off-the-shelf-linkedin.png",
      "alt": "Custom Software vs Off-the-Shelf Software for Startups. Illustrative coffee distributor purchase orders show Café North at $24 per case and Café West at $28 per case."
    },
    "twitterImage": {
      "src": "/images/social/custom-vs-off-the-shelf-x.png",
      "alt": "Custom Software vs Off-the-Shelf Software for Startups. Illustrative coffee distributor purchase orders show Café North at $24 per case and Café West at $28 per case."
    },
    "shortVersion": {
      "title": "Custom Software vs Off-the-Shelf Software: What Should Your Startup Choose?",
      "paragraphs": [],
      "blocks": [
        {
          "type": "text",
          "text": "Before you pay for custom development, ask one question: can a ready-made product handle the part of your business that customers pay you for?"
        }
      ],
      "sections": [
        {
          "heading": "What should you compare?",
          "paragraphs": [],
          "blocks": [
            {
              "type": "list",
              "items": [
                "Speed to launch. Off-the-shelf software can get you started quickly if configuration and training are straightforward. Custom software takes time to design, build, and test.",
                "Total cost. Compare subscriptions, integrations, and manual work with the cost of development, hosting, and ongoing support. Run the numbers for both your first 10 customers and your first 100.",
                "Fit. Ask the vendor to demonstrate your hardest real-world use case. A feature list might say “supports pricing rules,” but can it calculate the price you actually promised a customer?"
              ]
            }
          ]
        },
        {
          "heading": "How would Eldotz choose within your limits?",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "Say you have eight weeks to launch a B2B ordering portal. An off-the-shelf platform handles orders and payments, but your customers have individually negotiated prices."
            },
            {
              "type": "text",
              "text": "If the platform supports those prices through configuration, we’d recommend using it. If it needs an integration, we’d price that first. If your team would still have to correct every order by hand, we’d compare that ongoing cost and the risk of billing errors with the cost of a custom solution."
            },
            {
              "type": "text",
              "text": "One advantage of working with Eldotz is that you can bring us that question before committing to a build. Your budget, deadline, and most important workflow give us a starting point for explaining where custom development would earn its cost."
            },
            {
              "type": "text",
              "text": "What’s the one requirement making you hesitate between buying and building? Share it in the comments, or message Eldotz with “We’re building ___, we need to launch by ___, and the feature we can’t compromise on is ___.” Let’s talk through your options."
            },
            {
              "type": "text",
              "text": "#CustomSoftware #OffTheShelfSoftware #StartupFounders #Eldotz"
            }
          ]
        }
      ]
    }
  },
  {
    "slug": "when-should-your-business-replace-spreadsheets-with-custom-software",
    "category": "Operations & automation",
    "label": "FIELD GUIDE 15",
    "title": "When Should Your Business Replace Spreadsheets with Custom Software?",
    "excerpt": "Replace a spreadsheet with custom software when a recurring error, manual update or approval delay costs enough to justify a change, and simpler tools cannot solve the cause.",
    "readTime": "6 min read",
    "image": {
      "src": "/images/blog/replace-spreadsheets/social-original.webp",
      "width": 1254,
      "height": 1254,
      "alt": "Approved on Wednesday. Ordered too late. Who tells the buyer it is time to act? An illustrated spreadsheet approval points to a delayed order."
    },
    "intro": "Replace a spreadsheet with custom software when a recurring error, manual update or approval delay costs enough to justify a change, and simpler tools cannot solve the cause. Row count is a poor guide. A large price list maintained by one person may work perfectly well. A sheet with twelve open requests can hold up an entire team if nobody knows which approval releases the next piece of work.",
    "introBlocks": [],
    "sections": [
      {
        "heading": "What signals that the workflow has outgrown the sheet?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Start with a recently completed item. Ask the people who handled it to show you the row, messages and decisions they relied on. Three patterns are worth investigating."
          },
          {
            "type": "heading",
            "text": "1. People reconcile competing versions"
          },
          {
            "type": "text",
            "text": "A change arrives by email after someone has copied the original value into a report. Both entries look plausible, so a colleague checks the message history before using either. The cost includes the interruption to the person who supplied the value, even if the team catches the error before it reaches a customer."
          },
          {
            "type": "text",
            "text": "Ask this week: Which discrepancies did we resolve last week, and where was the correct value first recorded?"
          },
          {
            "type": "heading",
            "text": "2. An accurate status still leaves work idle"
          },
          {
            "type": "text",
            "text": "An approver marks an item ready on Tuesday. The next owner learns about it at Thursday’s meeting. The sheet recorded the decision correctly, but the time available to deliver has shrunk. Check whether the recipient missed the update, lacked authority to act or was already at capacity. Those are three different problems."
          },
          {
            "type": "text",
            "text": "Ask this week: For the last delayed approval, when was it recorded, when did the next owner see it, and what prevented action?"
          },
          {
            "type": "heading",
            "text": "3. Someone types the same information twice"
          },
          {
            "type": "text",
            "text": "Staff jot down details on a phone, then enter them again at a desk. If the second entry happens hours later, colleagues may make decisions using yesterday’s position. Watch one update from start to finish, including any time spent finding the original note."
          },
          {
            "type": "text",
            "text": "Ask this week: Which fields did you copy twice yesterday, and could the first entry serve both purposes?"
          }
        ]
      },
      {
        "heading": "When is spreadsheet automation enough?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Match the remedy to the point where work breaks down. If “Ready” means two things, agree on a definition first. If everyone understands the status but the responsible person seldom sees it, a notification with the item, owner and due date may be enough. A reminder sent to the entire team still leaves ownership open."
          },
          {
            "type": "heading",
            "text": "Options and trade-offs"
          },
          {
            "type": "table",
            "caption": "When is spreadsheet automation enough?",
            "rows": [
              [
                {
                  "text": "Option",
                  "colSpan": 1
                },
                {
                  "text": "Best fit",
                  "colSpan": 1
                },
                {
                  "text": "Main trade-off",
                  "colSpan": 1
                }
              ],
              [
                {
                  "text": "Improve the spreadsheet",
                  "colSpan": 1
                },
                {
                  "text": "Unclear fields or owners cause mistakes.",
                  "colSpan": 1
                },
                {
                  "text": "Updates still depend on people following the rules.",
                  "colSpan": 1
                }
              ],
              [
                {
                  "text": "Automate one step",
                  "colSpan": 1
                },
                {
                  "text": "A reliable status should trigger a known action.",
                  "colSpan": 1
                },
                {
                  "text": "Someone must handle failed or duplicate alerts.",
                  "colSpan": 1
                }
              ],
              [
                {
                  "text": "Adopt off-the-shelf software",
                  "colSpan": 1
                },
                {
                  "text": "A product supports the core process and its exceptions.",
                  "colSpan": 1
                },
                {
                  "text": "Licences recur. The team may need to adapt its process.",
                  "colSpan": 1
                }
              ],
              [
                {
                  "text": "Build custom software",
                  "colSpan": 1
                },
                {
                  "text": "Essential rules, mobile capture or integrations exceed available products.",
                  "colSpan": 1
                },
                {
                  "text": "You fund delivery, maintenance and future changes.",
                  "colSpan": 1
                }
              ]
            ],
            "header": true
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/replace-spreadsheets/document-01.webp",
              "width": 600,
              "height": 904,
              "alt": "Would clearer fields or owners fix it? Yes: improve the spreadsheet. Otherwise, is one repeatable handoff the issue? Yes: automate one step. Otherwise, does an existing product fit? Yes: adopt existing software. Otherwise, consider custom software if the benefit covers its full cost.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "Figure 1. Choosing a tool for the source of delay."
          }
        ]
      },
      {
        "heading": "What would make a custom build worthwhile?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Give an existing product a fair trial using an ordinary item and a difficult exception. For instance, can it route a request back for correction without losing the original approval history? Check whether that capability is included in the plan you would actually buy. A feature listed on a pricing page can still require a manual workaround in your process."
          },
          {
            "type": "text",
            "text": "A custom build merits a closer look when an essential requirement survives that trial unmet, the workaround recurs often enough to matter, and someone can own the software after launch. Limit the first release to the part that earns its cost. A mobile form can feed an existing reporting sheet while the rest of the operation keeps working."
          }
        ]
      },
      {
        "heading": "What does the current workflow cost each month?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Count a specific activity over a representative period. Record how often it happens and how many minutes of active work it takes. If two people each spend five minutes reconciling an item, count ten person-minutes. Record elapsed waiting time separately. A day spent waiting for approval affects delivery, but it is rarely a full day of staff labour."
          },
          {
            "type": "text",
            "text": "Monthly hours spent on avoidable work = occurrences per month × minutes per occurrence ÷ 60."
          },
          {
            "type": "text",
            "text": "For illustration, 80 duplicate entries at six minutes each use eight staff hours per month. Suppose 20 entries need manual review even after a change. Removing the other 60 would recover at most six hours. If someone also spends an hour each month checking failed transfers, the realistic estimate falls to five hours."
          }
        ]
      },
      {
        "heading": "How do you compare recovered time with the price of change?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Multiply recoverable hours by the relevant hourly staff cost to estimate the value of that capacity. Ask what those people could do with the time. Five hours spread across many small interruptions may help staff respond sooner without reducing payroll. Count cash savings only where an expense would actually fall."
          },
          {
            "type": "text",
            "text": "For a first-year comparison, put setup, data cleanup, migration and training on one side, then add twelve months of licensing, hosting and support. On the other side, use the months the change will actually be running. Avoid counting monitoring time twice if you already deducted it from recoverable hours."
          },
          {
            "type": "text",
            "text": "If the case depends on fewer missed deadlines, track those separately. Compare approval-to-action time for similar items before and after a pilot, alongside overdue requests. That gives you evidence to weigh even when attaching a currency value to a delay would be guesswork."
          }
        ]
      },
      {
        "heading": "How would Eldotz assess your workflow?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "We’d begin an enquiry by tracing one item with the people who enter it, approve it and act on it. Together, we’d mark where information first appears, where it waits and who resolves an exception. A recent late item and an ordinary one would help us distinguish a recurring bottleneck from an unusually busy day."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/replace-spreadsheets/document-02.webp",
              "width": 1450,
              "height": 205,
              "alt": "Map the steps and owners, measure delay and rework, test one change, then expand if it helps or revise if it falls short.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "Figure 2. A pilot ties the next investment decision to an observed result."
          },
          {
            "type": "text",
            "text": "We’d discuss a mobile app if staff need to capture details where work happens, or an automation if a dependable update needs to reach the next owner. Before testing either, we’d agree on one measure, such as time from approval to first action, and check for side effects such as extra alerts or incomplete entries. The pilot result would guide whether to expand, adjust or stop."
          },
          {
            "type": "text",
            "text": "Tell Eldotz what your spreadsheet tracks, who updates it, and where work gets delayed. We can help you assess whether automation or custom software makes sense."
          }
        ]
      }
    ],
    "socialImage": {
      "src": "/images/social/replace-spreadsheets-linkedin.png",
      "alt": "When Should Your Business Replace Spreadsheets with Custom Software?. Approved on Wednesday. Ordered too late. Who tells the buyer it is time to act? An illustrated spreadsheet approval points to a delayed order."
    },
    "twitterImage": {
      "src": "/images/social/replace-spreadsheets-x.png",
      "alt": "When Should Your Business Replace Spreadsheets with Custom Software?. Approved on Wednesday. Ordered too late. Who tells the buyer it is time to act? An illustrated spreadsheet approval points to a delayed order."
    },
    "shortVersion": {
      "title": "Why growing businesses outgrow spreadsheets",
      "paragraphs": [],
      "blocks": [
        {
          "type": "text",
          "text": "When a row changes from “Pending” to “Approved,” how does the person responsible for the next step find out? If you’re accountable for Friday’s deadline, an approval recorded on Wednesday matters only if someone has time to act on it."
        },
        {
          "type": "text",
          "text": "Say a manager approves a purchase by email. An operations coordinator copies the decision into the spreadsheet that afternoon. The buyer checked the sheet that morning and is waiting for someone to flag the approval. By the time they see it, the supplier’s order window has closed. The spreadsheet was accurate the whole time."
        },
        {
          "type": "text",
          "text": "When one coordinator works with one buyer, a quick message may be enough. Add a second buyer who covers another location, or an order that needs finance sign-off above a certain amount, and “Approved” becomes harder to interpret. Who should pick it up? Are they cleared to place the order? Those questions can sit unanswered until someone asks why the order is late."
        },
        {
          "type": "text",
          "text": "Pick one recently delayed item. Check when the row was updated, when the next person knew it was theirs to act on, and what information they still needed. Their answers will tell you where a change is worth the effort."
        },
        {
          "type": "text",
          "text": "If the buyer saw “Approved” immediately but still had to ask finance for permission, define what the status means and who owns the next step. If they had everything they needed but saw it a day late, an automated notification to the assigned buyer may be enough. If the delay happened before the update because staff captured details on their phones and retyped them later, a mobile app that records those details once may be worth exploring."
        },
        {
          "type": "text",
          "text": "At Eldotz, we’d start by walking through one recurring delay with the people who entered the update and acted on it. Once we know where the wait began, we’d discuss the smallest change that addresses it. To judge whether it helped, compare the time from approval to action on similar items before and after the change."
        },
        {
          "type": "text",
          "text": "Message Eldotz with what your spreadsheet tracks and the step your team keeps chasing. We can help you work out whether a spreadsheet change, an automation, or a mobile app makes sense."
        }
      ],
      "sections": []
    }
  }
];
