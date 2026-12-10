// Writer copy from the documents in docs/social/batch-18-21.json.
export const planningPosts = [
  {
    "slug": "how-to-build-scalable-software-architecture-for-startups",
    "category": "Product & engineering",
    "label": "FIELD GUIDE 23",
    "title": "How to Build Scalable Software Architecture for Startups",
    "excerpt": "What has to scale first?",
    "readTime": "8 min read",
    "image": {
      "src": "/images/blog/scalable-architecture/linkedin-01.webp",
      "width": 1254,
      "height": 1254,
      "alt": "Illustrative comparison: 600 orders average 1.25 per minute over eight hours, or 60 per minute over ten minutes."
    },
    "intro": "Imagine a founder deciding whether to sign the next customer for an order-management app. The app works well throughout the day, but this customer plans to import hundreds of orders just before dispatch. Can the platform handle another account? Scalable software architecture is the way a team organises a product so it can handle more of a particular kind of work while customers can still finish the tasks they depend on.",
    "introBlocks": [
      {
        "type": "text",
        "text": "For the technical lead, the question is whether the app can absorb that burst, keep ordinary orders moving and show dispatch staff what still needs processing. “More users” leaves all three outcomes open. A useful target names the work, when it arrives, when it must finish and who bears the cost of a delay. A late sales report might wait until tomorrow. A late dispatch list can leave paid orders in the warehouse overnight."
      }
    ],
    "sections": [
      {
        "heading": "Key factors in designing for the next stage of growth",
        "paragraphs": [],
        "blocks": [
          {
            "type": "heading",
            "text": "Define the workload you expect at the busiest moment"
          },
          {
            "type": "text",
            "text": "Registered users tell you how many people have accounts. Simultaneous activity tells you how many are doing something at the same time. Transactions per second describe a rate of work. Agree on what counts as a transaction before using the figure in a budget discussion. One file upload can generate hundreds of order validations and thousands of database operations."
          },
          {
            "type": "text",
            "text": "Consider two illustrative arrival patterns. Spread evenly over eight hours, 600 orders average 600 ÷ 480 = 1.25 orders per minute. Spread over ten minutes, the same 600 average 60 per minute during that window. That is 48 times the arrival rate with exactly the same daily volume. An average arrival rate alone cannot establish capacity. It says nothing about how quickly orders finish, or whether several large files land together."
          },
          {
            "type": "text",
            "text": "Ask the customer for a representative file and its likely arrival window. Replay that pattern while someone enters ordinary orders, then keep measuring until the last record reaches a final state. A test that spreads the work across a day could approve a launch that misses the only ten minutes the buyer cares about."
          },
          {
            "type": "heading",
            "text": "Choose a structure the team can operate"
          },
          {
            "type": "text",
            "text": "A modular monolith is one deployable application with clear internal boundaries. Orders, billing and notifications can each own their rules while shipping together. For a small team, a single release and a single place to trace a failed request can keep support affordable. Start by checking whether the import already has a clear boundary. Can the team change how it validates a row without changing how billing calculates a charge?"
          },
          {
            "type": "text",
            "text": "When should a startup use microservices? Consider separating one component when measurements show that it needs to scale independently and someone can own it in production. Suppose import processing uses up the application’s computing capacity for ten minutes while billing stays quiet. First run the import code in a separately sized worker, a process that takes jobs in the background. That pilot can test the benefit of isolation while the code still ships from one project."
          },
          {
            "type": "text",
            "text": "A separately deployed service adds a release to coordinate, a network call or message to monitor, and a failure that support must trace across components. Ask who will roll back an incompatible change during dispatch. If the projected savings or customer benefit cannot cover that work, a user-count milestone alone gives the founder little reason to fund a split.",
            "link": {
              "text": "Microservices architecture",
              "url": "https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices"
            }
          },
          {
            "type": "heading",
            "text": "Match the intervention to the bottleneck"
          },
          {
            "type": "text",
            "text": "To find which part of the app needs to scale, follow one slow order from arrival to completion. Record when each step starts and finishes, then compare several slow orders with ordinary ones from the same window. The longest wait and the resource busy during that wait give the team a hypothesis it can test."
          },
          {
            "type": "text",
            "text": "If a stock lookup dominates the trace, inspect its query plan, the database’s account of how it finds matching rows. A lookup that repeatedly scans a large table for one order reference is a candidate for an index, a structure that helps locate matching records. Compare the original and revised lookup on a realistically sized table, including the time to write new orders. An index on the reference will do little for a request waiting on a carrier.",
            "link": {
              "text": "PostgreSQL guide to query plans",
              "url": "https://www.postgresql.org/docs/current/using-explain.html"
            }
          },
          {
            "type": "text",
            "text": "If requests wait for an application process while its processors are busy and database calls stay short, try one additional application instance under the same burst. Look for shorter waits at order entry. If both instances are waiting for a connection to the same busy database, an extra instance may simply add another line of requests at that database."
          },
          {
            "type": "text",
            "text": "If traces instead show time spent waiting for a carrier, check its response times and request limits. Put a deferrable carrier call in a background queue, a durable list of work a worker can pick up later. This can free the order-entry screen while the call finishes. It cannot make the carrier process requests faster. If carrier approval is required before dispatch, its delay still counts against the deadline.",
            "link": {
              "text": "Queue-based load leveling",
              "url": "https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling"
            }
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/scalable-architecture/blog-01.webp",
              "width": 1400,
              "height": 630,
              "alt": "Scaling decision guide: inspect the query plan, test application capacity, inspect the worker queue, check carrier limits, or add timestamps according to the observed delay.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "Choose a pilot from the delay observed during the burst. If two waits look significant, time each one separately."
          },
          {
            "type": "heading",
            "text": "Decide what staff can do while work is pending"
          },
          {
            "type": "text",
            "text": "“File received” should mean the app has safely stored the submission and can retrieve it by its reference. Staff can leave the upload screen at that point. “Order validated” means the row has passed the agreed checks, such as matching a product and a delivery address. Staff can now review exceptions without resending the entire file. Neither status authorises a warehouse pick if stock allocation or carrier approval is still outstanding."
          },
          {
            "type": "text",
            "text": "“Order ready for dispatch” should appear only after every prerequisite for releasing that order has succeeded and the result has been recorded. A courtesy email can follow later. Ask the developer to walk through what a dispatcher sees if the carrier stops responding halfway through a batch. The answer should account for the ready orders, the pending ones and the records someone needs to correct."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/scalable-architecture/blog-02.webp",
              "width": 1400,
              "height": 475,
              "alt": "Before responding, save the file reference and pending work. After responding, a background worker picks up the job, calls the external service, saves the result, and confirms status.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "Agree on which work can follow acknowledgement and where staff can verify that an order is ready."
          }
        ]
      },
      {
        "heading": "Plan for your next growth event",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Use the illustrative answers to agree on a test with the people who own the workflow and its budget."
          },
          {
            "type": "table",
            "caption": "Planning worksheet for the next growth event",
            "rows": [
              [
                {
                  "text": "Question"
                },
                {
                  "text": "Illustrative answer"
                },
                {
                  "text": "Our product"
                }
              ],
              [
                {
                  "text": "Critical customer task"
                },
                {
                  "text": "Release valid orders for dispatch."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Expected peak workload"
                },
                {
                  "text": "600 orders in ten minutes alongside routine entry."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Completion deadline"
                },
                {
                  "text": "Ready by 16:00 for the last pick list."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Acceptable delay"
                },
                {
                  "text": "Routine entry confirmed within two seconds."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Signal to monitor"
                },
                {
                  "text": "Age of oldest pending order."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Cost constraint"
                },
                {
                  "text": "Up to $50 extra per peak month."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Review trigger"
                },
                {
                  "text": "A second customer schedules an overlapping import."
                },
                {
                  "text": ""
                }
              ]
            ],
            "header": true
          }
        ]
      },
      {
        "heading": "Limitations of common scaling changes",
        "paragraphs": [],
        "blocks": [
          {
            "type": "heading",
            "text": "A fast acknowledgement can hide a missed deadline"
          },
          {
            "type": "text",
            "text": "An upload screen can respond immediately while the warehouse waits for usable orders. A green “service online” indicator tells a dispatcher little about a file accepted before lunch. Track the age of the oldest unprocessed order from acceptance, including work a worker has claimed but has yet to finish. Compare its age and the work still ahead with the time left before dispatch. A small backlog containing one repeatedly failing order deserves attention even when newer orders move quickly."
          },
          {
            "type": "text",
            "text": "Review question: How would staff find the oldest pending order early enough to act before the cutoff?"
          },
          {
            "type": "heading",
            "text": "A retry can create a second order"
          },
          {
            "type": "text",
            "text": "Suppose the app saves an order, then loses the connection before the customer receives confirmation. Retrying looks reasonable to the customer. To the warehouse, a second pick ticket looks like another sale. Give the order a stable transaction identifier, such as the customer account plus its unique source order ID, and reuse it on each attempt. Check that identifier when saving. Enforce uniqueness in the same database operation so two simultaneous attempts cannot both pass a separate preliminary check."
          },
          {
            "type": "text",
            "text": "On a repeat submission, return the stored result for the same details. Flag changed details under the same identifier for review. Test by dropping the confirmation after a successful save and replaying the row.",
            "link": {
              "text": "Amazon Builders’ Library on safe retries",
              "url": "https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/"
            }
          },
          {
            "type": "text",
            "text": "Review question: What will the dispatcher see if the customer sends the same order twice?"
          },
          {
            "type": "heading",
            "text": "More capacity can raise the cost of each completed order"
          },
          {
            "type": "text",
            "text": "Extra application instances may send queries to a shared database faster than it can answer them, or push a carrier over its request limit. For each test, divide the attributable operating cost over the full run, including the time to clear the backlog, by the number of distinct orders successfully completed. Compare that figure alongside completion time and failure counts for the same mix of orders. Paying for faster intake buys little if the last truck still leaves late."
          },
          {
            "type": "text",
            "text": "Review question: At the proposed spend, how many distinct orders finish by cutoff, and what does each successful order cost?"
          }
        ]
      },
      {
        "heading": "How Eldotz would test one growth assumption before redesigning",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "At Eldotz, we’re a startup focused on B2B mobile apps and workflow automation. We’d start with the dispatch supervisor and founder agreeing on one customer-visible target for the next launch. The customer’s dispatch owner would set the cutoff based on when staff need the pick list. The founder would agree on the operating budget and the longest acceptable wait for someone entering a routine order during the import."
          },
          {
            "type": "text",
            "text": "We’d trace the workflow with the technical team, following one valid row and one rejected row all the way to the screen staff use. Then we’d establish a baseline using representative file sizes, order histories and validation failures. We’d replay the import burst alongside ordinary activity, recording timestamps at each handoff. We’d repeat the same run with the smallest plausible change, keeping the data, arrival pattern and external-service behaviour comparable."
          },
          {
            "type": "heading",
            "text": "What would count as a pass?"
          },
          {
            "type": "text",
            "text": "During the agreed burst, staff can still enter ordinary orders within their agreed wait. Each accepted import has a reference and every input row has an outcome. Staff can find failed records and see the reason. Every validated order becomes ready before the customer’s deadline. We’d verify this by reconciling input identifiers against stored outcomes, checking readiness timestamps against the cutoff and having a dispatcher review the exception screen."
          },
          {
            "type": "text",
            "text": "The client would receive a map of the critical workflow, the baseline and pilot results, an estimate of operating costs, and a recommendation to retain, improve or revisit the design. If the existing app passes repeated representative runs, including an agreed margin above the expected peak, at an acceptable cost, we’d recommend keeping it. We’d record what would reopen that decision, such as another customer moving its upload into the same dispatch window."
          }
        ]
      },
      {
        "heading": "What should a founder ask before approving a rebuild?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "If the import finishes on time but routine entry slows, fund an investigation into what the two paths share. Isolate import processing for one run and check whether the people taking orders regain their usual response time. If entry stays quick while background work falls behind, follow the oldest pending order through the worker and carrier. That evidence can justify spending on processing capacity or renegotiating a carrier limit. A faster upload screen would leave the dispatch decision untouched."
          },
          {
            "type": "text",
            "text": "Take one question to your next product meeting: “When our busiest customer does their busiest task, what must still work for everyone else?”"
          },
          {
            "type": "text",
            "text": "If you’d like to discuss it with Eldotz, share what your product does, the growth event you’re preparing for and the workflow you’re least confident will hold up."
          }
        ]
      }
    ],
    "shortVersion": {
      "title": "How to Build Scalable Software Architecture for Startups.",
      "paragraphs": [],
      "blocks": [
        {
          "type": "text",
          "text": "Could your app handle 600 orders tomorrow? The answer changes if they all arrive in ten minutes. In this example, 600 orders spread evenly across eight hours average 1.25 per minute. Across ten minutes, they average 60 per minute. The daily total alone tells a founder little about which test to run before signing a larger customer."
        }
      ],
      "sections": [
        {
          "heading": "Key factors",
          "paragraphs": [],
          "blocks": [
            {
              "type": "list",
              "items": [
                "Decide what must keep working during the peak. Can staff still enter ordinary orders while a customer imports a large file?",
                "Define what “complete” means to dispatch staff. “File received” confirms the upload. “Orders ready for dispatch” means staff can act.",
                "Find where work waits. A slow database query, an overloaded application and a delayed carrier service need different fixes. If a trace shows that a stock lookup takes most of the time, test a faster lookup first."
              ]
            }
          ]
        },
        {
          "heading": "Limitations",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "An upload can return a confirmation in seconds while orders sit unfinished past the dispatch deadline. Track the age of the oldest unfinished order. It shows how long someone has already waited, even when newer orders go through quickly."
            },
            {
              "type": "text",
              "text": "Adding application capacity can raise the bill while the same slow database or carrier service still determines when staff can dispatch orders."
            }
          ]
        },
        {
          "heading": "How Eldotz would handle it",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "We’d agree on the dispatch deadline with the customer, measure the current workflow, then run a representative import alongside normal order entry. We’d check that staff can keep working, match every accepted order to a recorded outcome, and verify that validated orders are ready on time."
            },
            {
              "type": "text",
              "text": "You’d see order-entry times, unfinished or failed orders, and where delays occurred. If the current design meets the target with room to spare, we’d recommend keeping it. If one step consistently holds up dispatch, we’d test a change there. If the cause remains unclear, we’d investigate before proposing a redesign."
            },
            {
              "type": "text",
              "text": "Take this question into your design review. “When your busiest customer does their busiest task, what must still work for everyone else?”"
            }
          ]
        }
      ]
    },
    "socialImage": {
      "src": "/images/social/scalable-architecture-linkedin.png",
      "alt": "How to Build Scalable Software Architecture for Startups. Illustrative comparison: 600 orders average 1.25 per minute over eight hours, or 60 per minute over ten minutes."
    },
    "twitterImage": {
      "src": "/images/social/scalable-architecture-x.png",
      "alt": "How to Build Scalable Software Architecture for Startups. Illustrative comparison: 600 orders average 1.25 per minute over eight hours, or 60 per minute over ten minutes."
    }
  },
  {
    "slug": "software-development-requirements-checklist-for-business-owners",
    "category": "Software & delivery",
    "label": "FIELD GUIDE 24",
    "title": "Software Development Requirements Checklist for Business Owners",
    "excerpt": "What should you prepare before asking for a software quote?",
    "readTime": "8 min read",
    "image": {
      "src": "/images/blog/software-requirements/linkedin-01.webp",
      "width": 1254,
      "height": 1254,
      "alt": "Five checklist areas: measurable outcome, roles, workflow and exceptions, launch scope, and an observable acceptance check. Download the editable checklist on the Eldotz website."
    },
    "intro": "Imagine this conversation. “We need an app to approve purchases,” a business owner says. One developer pictures a manager tapping Approve. Another pictures spending limits, substitute approvers, returned requests and an audit history. Both heard the same sentence. They’re estimating different amounts of work.",
    "introBlocks": [
      {
        "type": "text",
        "text": "Give a developer six things before asking for a quote: the business outcome, the users, the steps in the core workflow, important exceptions, constraints and a way to judge success. Where an answer is uncertain, write “unknown” and name the person who can resolve it."
      },
      {
        "type": "text",
        "text": "Start with a task you could show someone this afternoon. As the owner, you can usually explain why it matters, what you can spend and which change would justify the investment. Ask a colleague who does the work to describe the handoffs and the shortcuts they take on a busy day. Ask your development partner to investigate questions about what another system can support. A useful brief brings those different kinds of knowledge into the same conversation."
      }
    ],
    "sections": [
      {
        "heading": "Key factors in the software requirements checklist",
        "paragraphs": [],
        "blocks": [
          {
            "type": "table",
            "caption": "Software development requirements checklist",
            "rows": [
              [
                {
                  "text": "Question to answer"
                },
                {
                  "text": "What a useful answer contains"
                }
              ],
              [
                {
                  "text": "What should improve, and how will we measure it?"
                },
                {
                  "text": "An outcome, a baseline to record now and a sign of success."
                }
              ],
              [
                {
                  "text": "Who can act on a request?"
                },
                {
                  "text": "Who submits, reviews, approves, edits or views it. Name the substitute."
                }
              ],
              [
                {
                  "text": "How does the task work today?"
                },
                {
                  "text": "The trigger, steps, handoffs and signal that it is complete."
                }
              ],
              [
                {
                  "text": "When does the usual route change?"
                },
                {
                  "text": "Missing details, excess amounts, returns and edits after approval."
                }
              ],
              [
                {
                  "text": "What must work on launch day?"
                },
                {
                  "text": "Required tasks, features that can wait and explicit exclusions."
                }
              ],
              [
                {
                  "text": "Where do our records come from?"
                },
                {
                  "text": "The system of record, data to move and who can confirm access."
                }
              ],
              [
                {
                  "text": "Where and when will people use it?"
                },
                {
                  "text": "Devices, connectivity, access needs, peak workload and acceptable wait."
                }
              ],
              [
                {
                  "text": "What needs protection or a history?"
                },
                {
                  "text": "Restricted records, actions to log and who confirms obligations."
                }
              ],
              [
                {
                  "text": "What limits delivery, and who owns it?"
                },
                {
                  "text": "Budget, deadline, dependencies and owners for priorities, sign-off and support."
                }
              ],
              [
                {
                  "text": "What would convince us it works?"
                },
                {
                  "text": "An action a user can demonstrate and the result we should see."
                }
              ]
            ],
            "header": true
          },
          {
            "type": "text",
            "text": "",
            "link": {
              "text": "Download the editable checklist (CSV)",
              "url": "/downloads/software-development-requirements-checklist.csv",
              "download": true
            }
          }
        ]
      },
      {
        "heading": "Which three decisions can change the estimate?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "First, decide where the first release ends. Walk through the smallest piece of work that delivers a useful outcome to someone. In the hypothetical purchase app, that might mean a requester can submit a purchase, a manager can decide it and finance can see the decision. If finance still has to phone the manager to confirm the amount, the handoff is unfinished. By contrast, a monthly spending chart can wait if nobody needs it to complete that first purchase."
          },
          {
            "type": "text",
            "text": "Write down what the quote should include and what it should leave for later. “Finance can download the approved requests” gives a supplier a boundary. “Finance reporting” leaves the supplier to guess which reports, filters and exports to price. If you already have two proposals, ask each supplier to mark where its price stops on the same workflow. You can then discuss the cost of a specific difference."
          },
          {
            "type": "text",
            "text": "Second, decide who has authority when a request changes course. A list of job titles tells a developer very little about the decision itself. Can a manager approve a request they submitted? When a manager is away, who appoints a substitute, and when does that authority expire? Pick the exception your staff encounter most often. Describe who can act, what they can change and who needs to know afterward. Each answer gives the team a concrete permission or handoff to estimate."
          },
          {
            "type": "text",
            "text": "Third, decide what must happen in another system. Seeing an approved request on a screen, downloading it as a file and having it appear automatically in a finance ledger are three different commitments. Ask the finance lead which one is essential on launch day. If a file is sufficient, agree what it contains and who imports it. If automatic transfer is essential, ask the development partner to verify access and explain how finance would spot a failed or duplicate transfer."
          }
        ]
      },
      {
        "heading": "What is an example of a good software requirement?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "A good requirement names the person, the event that starts the task, the rule they must follow and a result someone can observe. Take “Managers should approve purchases.” Suppose the owner wants to reduce calls from finance asking whether a particular amount is cleared. Before development, finance could record how many requests in a normal week need that call. Keep that outcome alongside the requirement so the team knows why the details matter."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/software-requirements/blog-01.webp",
              "width": 1200,
              "height": 404,
              "alt": "Turn a business goal into an acceptance check. Example: an amount change reopens review, and finance sees the revised amount only after approval.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "Finance can check the business rule by looking for the revised amount in its payable list."
          },
          {
            "type": "text",
            "text": "Here is one possible rule. When a requester submits a purchase within their manager’s spending limit, the manager can approve the submitted amount. Finance then sees that amount as cleared. If the requester edits the amount after approval, the app keeps the original decision in the history, returns the request to the manager and removes it from the list finance can pay. The owner choosing this rule has decided that approval applies to a particular amount."
          },
          {
            "type": "text",
            "text": "An acceptance check is a task someone can perform to decide whether the requirement is met. Have a requester submit 80, a manager approve it and the requester change it to 90, both amounts within the manager’s limit. Ask finance to find the request in its payable list. It should disappear after the edit and reappear at 90 only after fresh approval. Open its history and check that the original approval at 80 is still visible."
          },
          {
            "type": "text",
            "text": "The owner could instead allow a decrease to keep its approval. That choice adds a comparison between the old and new amounts. Keep the increase test, then repeat it with a decrease from 80 to 70. Finance should now see 70 without another manager decision, and the history should show who changed it. A supplier can price these two rules separately because the owner has described the difference in observable terms."
          }
        ]
      },
      {
        "heading": "Limitations of a completed checklist",
        "paragraphs": [],
        "blocks": [
          {
            "type": "heading",
            "text": "Which checks do staff perform from memory?"
          },
          {
            "type": "text",
            "text": "Ask someone to demonstrate the last request they sent back. Pause just before they return it and ask what caught their eye. They might show you a supplier name that differs from the one on the attachment. The current procedure may say only “check the request.” Capture what the reviewer compared, where they found each value and what they asked the requester to fix. Then decide whether the first release should perform the comparison or simply let the reviewer see both values together."
          },
          {
            "type": "heading",
            "text": "Does “approved” mean the same thing to everyone?"
          },
          {
            "type": "text",
            "text": "Ask purchasing and finance separately what they can do once a request is approved. A manager might mean “I agree to spend this amount,” while finance means “the funds have been released.” Write down the owner and consequence of each decision. For example, manager approval sends the request to finance, and release by finance authorizes payment. Ask each team to point to the moment it takes responsibility. Those two handoffs give a developer better screen labels and give staff a way to tell where a request is waiting."
          },
          {
            "type": "heading",
            "text": "Which assumptions still need evidence?"
          },
          {
            "type": "text",
            "text": "“The finance system must accept approved requests” describes a need. Whether your current account can send them automatically is an open assumption. Name the finance systems administrator as the person who can confirm access and the development partner as the person who will verify a sample transfer. Record that the automatic handoff and its price depend on that result. If verification fails, bring the owner a choice between a file handoff and a revised scope before anyone commits to a price."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/software-requirements/blog-02.webp",
              "width": 1200,
              "height": 344,
              "alt": "Resolve open requirements by naming a policy owner, observing how staff do the task, verifying access with a sample, or scheduling a revisit for optional work.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "Give each open question to someone who can settle it. An optional feature can have a revisit date."
          }
        ]
      },
      {
        "heading": "How detailed does your project brief need to be?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "You’re ready for an initial development conversation when you can explain one essential workflow, demonstrate what success looks like and name the uncertainties that could materially change the project. Try the explanation with a colleague. Can they tell who acts next when something goes wrong? Can they show you how they would know the task is finished? If either answer requires a guess, write that guess in the worksheet and put a name beside it."
          }
        ]
      },
      {
        "heading": "How Eldotz would turn a first brief into a buildable scope",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "We’re a startup focused on B2B mobile apps and workflow automation. We’d sit down with you and someone who performs the task, using your checklist and two records they recognize. We’d trace an ordinary request from submission to completion, then follow one that took a different route. At each handoff we’d ask who has the record, what they can see and what decision lets the next person act."
          },
          {
            "type": "text",
            "text": "We’d tackle the uncertainty with the biggest effect on the work first. In the purchase example, we’d ask you, “If someone changes an approved amount, which amount, if any, may finance pay before the manager sees it again?” We’d record your answer next to the affected handoff, including what finance sees while a decision is pending. We’d read that sentence back to finance and the manager so each can flag a consequence the other missed."
          },
          {
            "type": "text",
            "text": "If you chose fresh approval for every amount change, our first review would follow a single request across all three roles. You’d see the manager approve it, the requester edit it and finance lose the option to pay it. Then you’d see the manager approve the revision and finance regain that option. We’d ask the colleague who handles payments to identify the payable amount and locate the earlier decision without coaching. Their answer would help us decide whether the workflow is clear enough to build."
          },
          {
            "type": "text",
            "text": "You’d receive an agreed workflow, a list of first-release inclusions and exclusions, a small set of acceptance checks and a list of outstanding assumptions with owners. We’d mark any provisional decision and say which part of the estimate depends on it. Give that same material to each supplier and ask them to state where their proposal departs from it. A lower price is easier to interpret when you can see, for example, that one supplier expects finance to import a file each morning."
          },
          {
            "type": "text",
            "text": "If the automatic finance handoff were essential and nobody could confirm the system would accept a request, we’d suggest a short discovery step. We’d agree what evidence would settle the question, who can grant access and what decision you’ll make with the result. A useful outcome might be a demonstrated transfer of one sample record, or a documented restriction and a workable alternative for you to assess."
          }
        ]
      },
      {
        "heading": "Start with one real piece of work",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Today, ask a colleague to show you one recently completed task and one that needed an exception. Put the two records side by side and fill in the checklist together. Follow each from its starting event to the point where the next person could act. What appeared on the ordinary record that was missing from the other one? Who noticed, who could fix it and how did the colleague know it was safe to continue?"
          },
          {
            "type": "text",
            "text": "That comparison can uncover a decision that would never appear on a feature wish list. Both records might have an Approve button, yet only one carries the amount the manager actually saw. A line in your brief about which version counts gives staff something to check, suppliers something to estimate and you something to ask for at the first review."
          },
          {
            "type": "text",
            "text": "If you’d like to talk it through with Eldotz, share the workflow you want to improve, who uses it and the one requirement you’re least sure how to define. An incomplete checklist is enough to start the conversation."
          }
        ]
      }
    ],
    "shortVersion": {
      "title": "Software Development Requirements Checklist for Business Owners",
      "paragraphs": [],
      "blocks": [
        {
          "type": "text",
          "text": "If someone edits a purchase request after it’s approved, does the approval still count? One developer might assume it does. Another might include a second review and a payment hold. If their quotes came back at different prices, what would you ask each supplier to explain?"
        }
      ],
      "sections": [
        {
          "heading": "Key factors",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "Before requesting a mobile app or workflow automation quote, bring these five questions to the meeting:"
            },
            {
              "type": "list",
              "items": [
                "What should improve, and how will we measure it? For example, count how many times finance calls a manager to confirm an amount.",
                "Who does the work, who approves it, and who can change the rules?",
                "How does a routine request move from start to finish? What happens if someone changes it?",
                "What must staff be able to do on launch day, and what can wait?",
                "What could a user demonstrate that would convince us the work is complete?"
              ]
            }
          ]
        },
        {
          "heading": "Limitations",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "A checklist can miss a step someone takes from habit. Ask a colleague to show you the last request they sent back. What caught their eye?"
            },
            {
              "type": "text",
              "text": "It can also hide an untested assumption. If approved requests need to reach finance automatically, identify who can confirm access and show a sample request arriving in the finance system."
            }
          ]
        },
        {
          "heading": "How Eldotz would handle it",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "We’d trace one ordinary request and one exception with the people who do the work. Then we’d ask you to decide what happens when an approved amount increases."
            },
            {
              "type": "text",
              "text": "If you require fresh approval, we’d agree on a test. After the edit, the original decision stays visible, the revised request returns to the approver, and payment waits for fresh approval."
            },
            {
              "type": "text",
              "text": "You’d have a first-release scope you can share with suppliers, a requirement your staff can test, and a list of open questions that could change the price."
            },
            {
              "type": "text",
              "text": "Planning a project or comparing two quotes? Message Eldotz here on LinkedIn with the workflow you want to improve, who uses it, and the one requirement you’re unsure how to define. A few lines are enough to start."
            }
          ]
        }
      ]
    },
    "socialImage": {
      "src": "/images/social/software-requirements-linkedin.png",
      "alt": "Software Development Requirements Checklist for Business Owners. Five checklist areas: measurable outcome, roles, workflow and exceptions, launch scope, and an observable acceptance check. Download the editable checklist on the Eldotz website."
    },
    "twitterImage": {
      "src": "/images/social/software-requirements-x.png",
      "alt": "Software Development Requirements Checklist for Business Owners. Five checklist areas: measurable outcome, roles, workflow and exceptions, launch scope, and an observable acceptance check. Download the editable checklist on the Eldotz website."
    }
  },
  {
    "slug": "white-label-software-development-for-digital-agencies",
    "category": "Software & delivery",
    "label": "FIELD GUIDE 25",
    "title": "White-Label Software Development: A Guide for Digital Agencies",
    "excerpt": "Your client wants a portal. What are you agreeing to deliver?",
    "readTime": "8 min read",
    "image": {
      "src": "/images/blog/white-label-development/linkedin-01.webp",
      "width": 1254,
      "height": 1254,
      "alt": "Before quoting a white-label build, agree who approves changes, what proves the work is ready, and who supports the client after launch."
    },
    "intro": "Imagine your agency has designed a client portal. At the proposal meeting, the client asks, “If one of our customers sees the wrong document after launch, whom do we call?” White-label software development means your agency commissions a development partner to build custom software that you deliver to the end client under your brand. Licensing an existing portal and rebranding it is a different purchase. In a custom build, the agreements determine who speaks to the client, how you disclose the partner, who owns the work and who supports it.",
    "introBlocks": [
      {
        "type": "text",
        "text": "The portal design may already have the client’s approval. What the client is buying now includes decisions nobody had to make to approve a screen. Someone must decide which customer can see a file, demonstrate that the restriction works and answer the phone if it fails. Take on the build when you can name those people and afford the time your own team will spend alongside them."
      }
    ],
    "sections": [
      {
        "heading": "Key factors: What should an agency agree before it quotes?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "table",
            "caption": "White-label delivery and alternatives",
            "rows": [
              [
                {
                  "text": "Route"
                },
                {
                  "text": "Day-to-day lead"
                },
                {
                  "text": "Agency capability"
                },
                {
                  "text": "Good fit when…"
                }
              ],
              [
                {
                  "text": "White-label delivery"
                },
                {
                  "text": "Partner runs the build. Agency leads the client."
                },
                {
                  "text": "Specify, test and stand behind delivery."
                },
                {
                  "text": "Client wants one accountable agency."
                }
              ],
              [
                {
                  "text": "Disclosed co-delivery"
                },
                {
                  "text": "Named leads share the plan and meet the client."
                },
                {
                  "text": "Agree speaking roles and resolve competing priorities."
                },
                {
                  "text": "Client needs direct technical discussions."
                }
              ],
              [
                {
                  "text": "Staff augmentation"
                },
                {
                  "text": "Agency directs partner staff on its own team."
                },
                {
                  "text": "Own the backlog, technical decisions and release."
                },
                {
                  "text": "Delivery leadership exists but capacity is short."
                }
              ],
              [
                {
                  "text": "Referral"
                },
                {
                  "text": "Referred provider contracts with the client and runs delivery."
                },
                {
                  "text": "Explain the transition and any remaining agency role."
                },
                {
                  "text": "Agency lacks a technical lead and cannot verify the build."
                }
              ]
            ],
            "header": true
          },
          {
            "type": "text",
            "text": "Choose the route by asking who can answer a delivery question on an ordinary Tuesday. If the client calls your account director, can they find the latest demonstration, explain what passed and get a technical decision without guessing? If your team already has an engineering lead who can direct developers every day, buying additional staff time may be enough. If your strength is design and the client needs daily engineering advice, a joint proposal can make both teams’ responsibilities clear from the first meeting."
          },
          {
            "type": "heading",
            "text": "What exactly is being priced?"
          },
          {
            "type": "text",
            "text": "Price the behaviour the client will accept. “Build the approved portal design” gives a partner something to look at, but little basis for estimating what happens behind the download button. Who uploads a replacement statement? Does the old one stay available? Can a customer open a previously saved link after the account manager withdraws access? Two partners could quote the same screens and have different answers to every question."
          },
          {
            "type": "text",
            "text": "Write one check together. “Given that customer A can open a statement, when the agency revokes access, opening its saved portal link again must return an access-denied message and must not display the file.” Specify that the check covers a fresh request to the portal. A copy the customer previously downloaded is outside that test. Record who will run the check, which accounts they will use and what evidence the client expects at sign-off."
          },
          {
            "type": "heading",
            "text": "Who can decide, promise and approve changes?"
          },
          {
            "type": "text",
            "text": "Give the account manager authority to receive requests and one named client representative authority to approve price and timing. Suppose the client now wants customers to retain earlier versions of a statement. The account manager records the request and sends it to the partner, who identifies the extra storage, permission checks and tests. The partner returns a cost and schedule impact to the agency. Only then can the account manager offer the client a date and ask for written approval."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/white-label-development/blog-01.webp",
              "width": 1440,
              "height": 554,
              "alt": "Change approval passes between client, agency and partner. The client requests a change, the partner assesses impact, the agency presents terms, the client approves, the partner builds, the agency verifies, and the client accepts.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "Follow steps 1–8 across the three lanes. The agency takes assessed terms back to the client before the partner starts the change."
          },
          {
            "type": "heading",
            "text": "What does the agency actually earn?"
          },
          {
            "type": "text",
            "text": "Start with the fee and deduct everything it takes your team and your partner to deliver the agreed work. In this illustrative estimate, the client pays $30,000. The partner estimates $18,000 for the build. The agency budgets $5,000 internally for account management, testing and coordination. That leaves $7,000 before general overhead and taxes, or about 23.3% of the fee ($7,000 ÷ $30,000)."
          },
          {
            "type": "text",
            "text": "Now suppose the account manager agrees to the version-history change without increasing the client fee. If the agency absorbs another $3,000 of revisions, $4,000 remains, or about 13.3% of the same fee. The client sees the same invoice. The agency has used nearly half the amount it expected to have left. These figures illustrate one decision on one project. They are neither an industry benchmark nor an Eldotz quote."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/white-label-development/blog-02.webp",
              "width": 1440,
              "height": 462,
              "alt": "Illustrative allocation of a $30,000 fee: after an $18,000 partner estimate and $5,000 in internal costs, $7,000 remains before overhead and taxes. A $3,000 revision reduces that to $4,000.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "The $3,000 revision comes out of the agency’s share. The partner estimate, planned internal cost and total client fee stay the same."
          },
          {
            "type": "text",
            "text": "Before sending a proposal, ask the delivery lead to estimate time for preparing demonstrations, collecting feedback, checking fixes and coordinating launch. Include any hosting, licence or support costs the agency has promised to cover. Decide which revisions the fee includes and how the client can authorise further work. Then the account manager can give a useful answer when the client asks for “just one more version.”"
          },
          {
            "type": "heading",
            "text": "What must the agency possess at handover?"
          },
          {
            "type": "text",
            "text": "Have an authorised agency developer open the source repository, locate the released version and follow the deployment instructions in a test environment. Confirm who controls hosting, billing and, for mobile work, the app-store accounts. Collect the third-party licence list, acceptance test evidence, open issues and the name of the support owner. Do this while the partner is available. A shared folder of instructions is small comfort when the only person able to approve a deployment is away."
          }
        ]
      },
      {
        "heading": "Before we put our agency’s name on the proposal.",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Complete the last column with the development partner. Use names or roles, record the agreed decision and point to the document where both teams can find it."
          },
          {
            "type": "table",
            "caption": "Agency and development partner agreement checklist",
            "rows": [
              [
                {
                  "text": "Decision"
                },
                {
                  "text": "What a clear answer includes"
                },
                {
                  "text": "Our agreement"
                }
              ],
              [
                {
                  "text": "Client contact"
                },
                {
                  "text": "Account lead, backup and agreed partner disclosure."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Technical questions"
                },
                {
                  "text": "Who can clarify permissions and where answers are logged."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Scope changes"
                },
                {
                  "text": "Impact estimate, client approver and written authority to proceed."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Acceptance checks"
                },
                {
                  "text": "Test accounts, expected outcomes, evidence and sign-off owner."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Account ownership"
                },
                {
                  "text": "Repository, hosting and app-store owners, with verified access."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Delivery and maintenance rights"
                },
                {
                  "text": "Terms for custom code, reusable components and third-party licences."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Launch approval"
                },
                {
                  "text": "Who reviews open issues and authorises release."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Post-launch support"
                },
                {
                  "text": "Intake owner, investigator, cover hours, costs and client updates."
                },
                {
                  "text": ""
                }
              ]
            ],
            "header": true
          }
        ]
      },
      {
        "heading": "Limitations: Where can a white-label arrangement break down?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "heading",
            "text": "A clear design request can hide a permission change"
          },
          {
            "type": "text",
            "text": "The warning sign is a revised screen with no corresponding update to the access rules. An account manager might accurately relay “add a shared folder” while missing that two customers would now see the same files. The partner could implement the screen exactly as requested and leave the agency defending a result the client never intended. Ask, “When a design change affects customer data, how does our developer get an answer from the person who owns that decision?” Agree on a technical clarification call or a written question the agency can route and track."
          },
          {
            "type": "heading",
            "text": "The client buys support the partner hasn’t agreed to provide"
          },
          {
            "type": "text",
            "text": "Read the launch paragraph in both proposals side by side. If the client expects evening cover and the partner has offered daytime support, the agency could be taking incident calls for hours before anyone can investigate. Ask, “Who can acknowledge, investigate and authorise a fix during each hour we’ve promised?” Reconcile time zones, cover, escalation contacts and the cost of that cover before signature. If the client requires daily access to technical decision-makers and neither team can arrange it, propose disclosed co-delivery or refer the work."
          },
          {
            "type": "heading",
            "text": "Who owns the source code?"
          },
          {
            "type": "text",
            "text": "Look to the agreed rights for each part of the build. A client asking for all source code while the partner’s estimate mentions a reusable component is an early warning: the agency may be promising rights it hasn’t secured. Ask, “What can we deliver to this client, and what can its next developer maintain?” Record the treatment of custom code, the partner’s existing libraries and third-party components. For example, the MIT License requires its copyright and permission notices to accompany copies or substantial portions of the software.",
            "link": {
              "text": "Open Source Initiative, MIT License",
              "url": "https://opensource.org/license/mit"
            }
          },
          {
            "type": "text",
            "text": "Settle subcontracting permission and any disclosure requirements in the client agreement. Agree with the partner who may see confidential information and whether either party may name the client or show the portal in a portfolio. Brand placement answers none of those questions. If the client’s requested rights and the partner’s terms conflict, resolve the difference before offering the work."
          },
          {
            "type": "heading",
            "text": "One person holds the only working route to release"
          },
          {
            "type": "text",
            "text": "Watch for demonstrations that always run from the same developer’s laptop. Could another authorised developer use the handover materials to deploy an approved change? Run that test before launch with someone who did not write the instructions. A failure can pinpoint an undocumented build step, a personal account or a missing permission. Give the partner the exact step that failed and repeat the test after correction. Otherwise an ordinary absence could leave the agency unable to deliver an urgent fix."
          }
        ]
      },
      {
        "heading": "How Eldotz would handle it: From agency brief to client handover",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "We’re a startup focused on B2B mobile apps and workflow automation. For a prospective agency partnership, we’d start with the portal brief and one representative journey: a staff member uploads a statement, the intended customer reads it and the agency later withdraws access. We’d return a list of scope assumptions, questions for the client and anything we’d test before giving a reliable estimate. That might mean checking whether the client’s document store can enforce the withdrawal the design assumes."
          },
          {
            "type": "text",
            "text": "Before development, we’d agree who fields client questions, who can approve extra work and where the account manager can find the latest decision. You’d receive a demonstration plan that pairs each outcome with a check you can perform. We’d also agree what happens if the client changes its mind during a demonstration. Capturing the request there and pricing it separately gives the client room to explore an idea without accidentally committing either team to build it."
          },
          {
            "type": "text",
            "text": "During delivery, we’d give the account manager two test customer accounts and a sample statement. You could open it as the intended customer, verify that the second customer cannot see it, then revoke the first customer’s access and try the saved link again. We’d record the outcome against the agreed check and show any outstanding issue alongside it. You could then explain exactly what the client has seen and what still needs a decision."
          },
          {
            "type": "heading",
            "text": "Who supports the client after launch?"
          },
          {
            "type": "text",
            "text": "Before handover, we’d review account access, deployment notes, test evidence, unresolved issues and the support route with you. We’d walk through the opening question together. In one possible arrangement, the client reports the wrong document to the agency’s named support contact. That person records the affected account and document reference through the agreed confidential channel. The named technical lead investigates, and the agency contact owns client updates through resolution. You’d leave with the contacts, cover arrangements and escalation route you could share with the client."
          },
          {
            "type": "text",
            "text": "We’d ask the account manager to rehearse the first reply using those details. Can they tell the client who has the report, how to reach the agency if the impact widens and when to expect the next update under the agreed cover? If the answer relies on a developer checking a personal inbox, the support route needs another pass before handover."
          }
        ]
      },
      {
        "heading": "Can your agency stand behind the delivery?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "At your next proposal review, ask, “If the client requests a change on Friday and reports a problem on Monday, can we explain who decides, who acts, and who pays?” If Friday’s answer depends on goodwill, clarify change approval and pricing. If Monday’s depends on who happens to be online, settle support ownership and access. The account manager should be able to give both answers from the same agreements the delivery team uses."
          },
          {
            "type": "text",
            "text": "If you’d like to talk it through, contact Eldotz with what your client wants to build, which responsibilities you want to retain and where you need development support. A short description in your own words is enough. You can leave out the client’s identity and confidential materials."
          }
        ]
      }
    ],
    "shortVersion": {
      "title": "“If the portal goes down on Monday, do we call you?”",
      "paragraphs": [],
      "blocks": [
        {
          "type": "text",
          "text": "Imagine your client asking that at the proposal meeting. In a white-label project, your agency sells the build under its own brand, and a development partner delivers the agreed technical work. The client needs to know who’ll pick up the phone after launch."
        }
      ],
      "sections": [
        {
          "heading": "Key factors",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "Before you quote, settle three questions. What can the client test before accepting the work? Who can approve a change to scope or price? What remains from the fee after you pay the partner and cover your team’s time?"
            },
            {
              "type": "text",
              "text": "Take a hypothetical $30,000 fee. Deduct an $18,000 partner estimate and $5,000 for account management, testing and coordination. That leaves $7,000 before overhead and taxes. If your agency absorbs $3,000 in extra revisions, the amount remaining drops to $4,000."
            }
          ]
        },
        {
          "heading": "Limitations",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "Check the support language in both proposals. If yours promises weekend coverage and the partner has agreed to weekdays, who can investigate on Saturday?"
            },
            {
              "type": "text",
              "text": "Your name on the portal also leaves a maintenance question open. Before launch, confirm your rights to modify the code. Have an authorised developer sign in to the hosting account and verify they can deploy an approved fix."
            }
          ]
        },
        {
          "heading": "How Eldotz would handle it",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "We’d take one customer journey from your design brief and turn it into a test. Can a customer open their own file? If the agency revokes permission, does the saved link stop working?"
            },
            {
              "type": "text",
              "text": "Before you quote, we’d give your account director the unresolved questions, including who can revoke access and how quickly that change must take effect. During delivery, we’d demonstrate the journey and let your team repeat it with a test account. Before handover, we’d agree who investigates a problem and who keeps the client updated."
            },
            {
              "type": "text",
              "text": "Before sending the proposal, ask your account manager to answer Monday’s call. Can they explain who responds, who fixes the issue and which costs are covered?"
            },
            {
              "type": "text",
              "text": "Reviewing a live proposal? Contact Eldotz with what your client wants to build, what your agency wants to manage and where you need development support. You can leave out the client’s name."
            }
          ]
        }
      ]
    },
    "socialImage": {
      "src": "/images/social/white-label-development-linkedin.png",
      "alt": "White-Label Software Development: A Guide for Digital Agencies. Before quoting a white-label build, agree who approves changes, what proves the work is ready, and who supports the client after launch."
    },
    "twitterImage": {
      "src": "/images/social/white-label-development-x.png",
      "alt": "White-Label Software Development: A Guide for Digital Agencies. Before quoting a white-label build, agree who approves changes, what proves the work is ready, and who supports the client after launch."
    }
  },
  {
    "slug": "business-process-automation-with-custom-software",
    "category": "Operations & software",
    "label": "FIELD GUIDE 26",
    "title": "Business Process Automation: How Custom Software Improves Efficiency",
    "excerpt": "The job is finished. Why is finance still waiting?",
    "readTime": "9 min read",
    "image": {
      "src": "/images/blog/business-process-automation/linkedin-01.webp",
      "width": 1247,
      "height": 1261,
      "alt": "Clarify the rule when teams disagree, configure the existing tool when required data goes missing, and pilot a custom workflow when the handoff still breaks."
    },
    "intro": "Imagine a technician marking a field service job “complete” on Tuesday afternoon. Finance opens it on Wednesday. The work is done, but who approved the extra part? Business process automation uses software to carry out repeatable steps under agreed rules. Custom software can capture information once, check those rules, pass complete work to the next person and flag cases that need judgment. The buying question is which steps your existing tools can already handle and where a custom build would earn its keep.",
    "introBlocks": [
      {
        "type": "text",
        "text": "In this hypothetical business, “complete” means the technician can leave the site. For finance, billing readiness means the signed report is available, the charges are agreed and someone can review the whole record. Sometimes the signature is missing. Sometimes everything is in order and the coordinator just hasn’t had time to tell finance. The same status on a screen can conceal two quite different reasons for waiting."
      }
    ],
    "sections": [
      {
        "heading": "Key factors: Which process should a business automate first?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Start with a recurring handoff where you can observe the delay, name the person receiving the work and describe what they need to accept it. Bring two job records to the operations meeting. They give the team something more specific to decide than whether invoicing feels slow."
          },
          {
            "type": "heading",
            "text": "Find the actual bottleneck"
          },
          {
            "type": "text",
            "text": "Follow one job that finance accepted on the first attempt. Look at when the technician finished, when the evidence was complete and when finance received it. Suppose the report and charges were ready at noon, but the coordinator copied them across at the end of the shift. Count the minutes spent copying separately from the hours the record sat untouched."
          },
          {
            "type": "text",
            "text": "Now follow a job that finance returned. This time the coordinator sent it promptly, then spent twenty minutes searching messages for permission to bill an extra part. An average completion time blends the two stories. Faster routing would help the first job and deliver the second incomplete job sooner. Ask each person to mark where they checked something necessary and where they waited, searched, retyped or corrected it."
          },
          {
            "type": "heading",
            "text": "Define the rule and its owner"
          },
          {
            "type": "text",
            "text": "Ask finance to finish this sentence for one standard job type: “I can start my review when…” In our example, the trigger is the technician marking the job complete. A standard job with an accepted signed report and agreed charges becomes ready for finance review. The record carries the job number, report and charge details together so the reviewer can open the evidence from the same place."
          },
          {
            "type": "text",
            "text": "An unapproved extra charge goes to the service manager, who can approve it or send it back for correction. Record the decision against the job and check the rule again before releasing it. Give the coordinator a way to see whether finance actually received the record. Finance retains final invoice approval, including the decision to query an apparently complete job."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/business-process-automation/blog-01.webp",
              "width": 1300,
              "height": 400,
              "alt": "A handoff starts when work is marked complete. Check the required record and evidence against the rule, then send qualifying jobs to the recipient and confirm receipt. Send exceptions to an owner and recheck.",
              "diagram": true
            }
          },
          {
            "type": "heading",
            "text": "Choose the smallest suitable solution"
          },
          {
            "type": "text",
            "text": "Custom automation is worth considering when a recurring requirement survives a test of the tools you own and its value can cover both development and upkeep. Start with the reason finance sent the job back. If technicians keep skipping the job number, try making that field mandatory in the existing app and see whether returns fall. A form may already offer tighter checks. For example, Google Forms supports rules for the length and format of an answer.",
            "link": {
              "text": "Google Forms validation guide",
              "url": "https://support.google.com/docs/answer/3378864?hl=en"
            }
          },
          {
            "type": "heading",
            "text": "Compare four ways to fix the handoff"
          },
          {
            "type": "text",
            "text": "Use the same returned job to test each option. Ask someone who normally receives these records to decide whether the proposed change would have given them everything they needed on the first attempt."
          },
          {
            "type": "table",
            "caption": "Four options for improving the handoff",
            "rows": [
              [
                {
                  "text": "Option"
                },
                {
                  "text": "Suitable when…"
                },
                {
                  "text": "Limitation"
                },
                {
                  "text": "Evidence to look for"
                }
              ],
              [
                {
                  "text": "Clarify the manual process"
                },
                {
                  "text": "Staff disagree on who approves extras."
                },
                {
                  "text": "Someone still chases each decision."
                },
                {
                  "text": "Two reviewers give different answers on one job."
                }
              ],
              [
                {
                  "text": "Configure an existing tool"
                },
                {
                  "text": "A known field is often missing."
                },
                {
                  "text": "A filled field can contain the wrong value."
                },
                {
                  "text": "Making it required prevents the omission in a test."
                }
              ],
              [
                {
                  "text": "Connect existing systems"
                },
                {
                  "text": "Both tools hold the right fields but staff copy them."
                },
                {
                  "text": "Transfers need monitoring and recovery."
                },
                {
                  "text": "The same job ID and charges match in both tools."
                }
              ],
              [
                {
                  "text": "Build custom software"
                },
                {
                  "text": "Field evidence must survive offline work and sync later."
                },
                {
                  "text": "Build and support costs continue beyond launch."
                },
                {
                  "text": "Device tests show existing tools lose work on recurring offline jobs."
                }
              ]
            ],
            "header": true
          },
          {
            "type": "text",
            "text": "If technicians regularly lose connectivity on site, walk through a job on an actual device with the connection switched off. Can the technician reopen the draft, attach the signed report and see whether it reached finance after reconnecting? Try the existing app first. If it loses evidence or makes staff enter it again, a custom mobile workflow that stores the job locally and confirms delivery may justify a pilot. Record how often the problem occurs before estimating its value."
          },
          {
            "type": "heading",
            "text": "Measure the business result"
          },
          {
            "type": "text",
            "text": "Establish three baseline measures for the same job type. Time staff while they handle a job, including follow-up. Use timestamps to measure elapsed time from completion until finance has a reviewable record. For quality, divide the number of distinct jobs finance returns for correction by the number submitted. Keep the same definition and observation period for pilot jobs, including those still waiting at the cutoff. List those open jobs separately so slow cases don’t disappear from the comparison."
          },
          {
            "type": "heading",
            "text": "What does recovered capacity look like?"
          },
          {
            "type": "text",
            "text": "A report reaching finance a day sooner can remove a day of waiting while saving only a few minutes of labour. To see the difference, consider 200 jobs in a hypothetical month. Before the pilot, each takes six coordinator minutes. That is 200 × 6 = 1,200 minutes, or 20 staff hours."
          },
          {
            "type": "text",
            "text": "After the pilot, all 200 jobs still get a one-minute review. That takes 200 minutes, or 3 hours 20 minutes. Thirty exceptions each need another eight minutes, adding 30 × 8 = 240 minutes, or 4 hours. Together that is 440 minutes, or 7 hours 20 minutes. The coordinator recovers 1,200 − 440 = 760 minutes of capacity, or 12 hours 40 minutes per month."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/business-process-automation/blog-02.webp",
              "width": 1300,
              "height": 315,
              "alt": "Illustrative monthly workload for 200 jobs: 20 hours before automation, compared with 3 hours 20 minutes of routine review and 4 hours of exceptions after.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "Exception handling still accounts for four hours of work each month, even after routine reviews get shorter."
          },
          {
            "type": "text",
            "text": "Those hours could let the coordinator clear a backlog on the same payroll. To claim a cash saving, identify spending that would actually fall, such as paid overtime the business can now cancel. Check whether the service manager or finance picked up extra work during the trial. Moving eight minutes of effort to a different desk changes who bears the cost."
          },
          {
            "type": "text",
            "text": "Before estimating payback, price the initial build or configuration, integration testing and staff training, including time away from regular duties. Then estimate recurring licence, maintenance and support costs. Compare the upfront outlay with the monthly cash benefit after those recurring costs. If there is no positive monthly cash benefit, make the case on other grounds, such as shorter waits for billing review, and agree what improvement would justify the spend."
          }
        ]
      },
      {
        "heading": "Assess one workflow before you automate it.",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Use one recently accepted job and one returned job. Complete the last column with the people who send and receive the work."
          },
          {
            "type": "table",
            "caption": "Workflow automation assessment worksheet",
            "rows": [
              [
                {
                  "text": "Question"
                },
                {
                  "text": "Illustrative answer"
                },
                {
                  "text": "Our workflow"
                }
              ],
              [
                {
                  "text": "What starts the process?"
                },
                {
                  "text": "Technician marks the visit complete."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Who receives what?"
                },
                {
                  "text": "Finance receives one job with its report and charges."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "What rule releases it?"
                },
                {
                  "text": "Accepted report and agreed charges qualify for review."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Who owns an exception?"
                },
                {
                  "text": "Service manager decides an unapproved extra."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "What will we measure first?"
                },
                {
                  "text": "Staff minutes per job, time to readiness and percentage returned."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "What can our tools already do?"
                },
                {
                  "text": "Test a required job number and try attaching the signed report offline."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "How will we accept the pilot?"
                },
                {
                  "text": "Verify one receipt, correct routing of an extra and recovery without a duplicate."
                },
                {
                  "text": ""
                }
              ]
            ],
            "header": true
          }
        ]
      },
      {
        "heading": "Limitations: When does automation move the problem somewhere else?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Automation moves the problem downstream when a record passes a check that the receiving team cannot rely on. Watch what staff do after the status changes. A call to double-check every approval or a spreadsheet kept solely to track missing jobs tells you where the process still needs attention."
          },
          {
            "type": "heading",
            "text": "People apply different approval rules"
          },
          {
            "type": "text",
            "text": "Suppose operations accepts a technician’s note saying the customer agreed to an extra part, but finance expects written authorisation. An automatic transfer would give finance more records to return. Have the operations lead and finance lead settle what counts as approval and who can grant it. Write their decision beside a real example of acceptable evidence, date the rule and name the person who will update it. Test it on the disputed job before changing the app."
          },
          {
            "type": "heading",
            "text": "A file passes the check but proves the wrong thing"
          },
          {
            "type": "text",
            "text": "The warning sign is a job with every field filled in that finance still sends back. Software can check whether an attachment opens, whether the job number matches a stored reference and whether a recorded approval belongs to that job. A readable file might still be yesterday’s report for the same customer. Show the job number, service date and report together. Give a person responsibility for reviewing an illegible signature or conflicting details and a way to return the job with the reason attached."
          },
          {
            "type": "heading",
            "text": "The sending and receiving systems disagree"
          },
          {
            "type": "text",
            "text": "A technician sees “complete,” yet finance cannot find the job. Keep the job number with every transfer and record the receiving system’s acknowledgement. Have the coordinator compare completed jobs with receipts and investigate missing ones. If a receipt is lost, check the destination for the job number before retrying. Configure repeat deliveries to update or recognise the existing record, and give the coordinator ownership until the two records agree."
          },
          {
            "type": "text",
            "text": "Ownership continues after launch. Assign someone to maintain the connection, revise rules and help staff recover stalled jobs. For a team handling only a few jobs a month, an inexpensive required-field change might resolve nearly every return. Defer the custom build if a coordinator can handle the remaining exceptions comfortably. Keep a record of those cases so a later decision can use actual volume and effort."
          }
        ]
      },
      {
        "heading": "How Eldotz would handle it: From workflow review to a measurable pilot",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "We’re a startup focused on B2B mobile apps and workflow automation. We’d begin by asking the coordinator to show us the last job finance accepted immediately and the last one it returned. We’d map what changed hands, what someone checked and where the job waited. You’d receive a short workflow map and a baseline you could verify against your own records."
          },
          {
            "type": "text",
            "text": "We’d then run both jobs through your current tools with the people doing the work. You’d get a recommendation showing which built-in settings cover the rule and which gaps remain. If a setting solves the problem, we’d show you how to test it. If the gap is between field capture and finance review, we’d propose a pilot for one standard job type with the following acceptance checks."
          },
          {
            "type": "heading",
            "text": "What would staff test before relying on the pilot?"
          },
          {
            "type": "text",
            "text": "Complete job. Submit an accepted report and agreed charges. Finance should see one reviewable record with the correct evidence attached. The coordinator should be able to find its receipt."
          },
          {
            "type": "text",
            "text": "Unapproved charge. Submit an extra part without approval. The service manager should receive the job with the amount and supporting evidence. It should reach finance only after the charge is approved or corrected and the rule is satisfied."
          },
          {
            "type": "text",
            "text": "Interrupted transfer. Interrupt delivery and retry the same job. The coordinator should see the failure, recover the transfer and confirm exactly one record in finance. During the trial, staff could keep using the current route for other jobs. For a blocked pilot job, the coordinator could check for a receipt, switch it to manual handling and disable further automatic retries."
          },
          {
            "type": "text",
            "text": "You’d receive the test results and a comparison of staff minutes, waiting time and returned jobs against the baseline. We’d expand if agreed targets were met and staff could recover failures reliably. If reviews were quicker but more reports came back, we’d adjust the evidence check and retest. We’d stop if the pilot shifted effort to finance or the benefit could not cover ownership costs."
          }
        ]
      },
      {
        "heading": "What to ask before buying automation",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "This week, sit with the person receiving a recurring handoff and ask, “What makes you send this back?” Have them open the last example. If finance and the coordinator give different answers about an extra charge, agree on the rule first. If both know the rule and a field was simply left empty, test the setting in the tool already on the technician’s phone. If the evidence is complete on site but repeatedly gets lost on its way to finance, you have a specific gap to take into a custom software discussion."
          },
          {
            "type": "text",
            "text": "If you’d like to talk it through with Eldotz, share the process you want to improve, the tools involved and one exception your team handles manually. A few sentences about the last job that got stuck are enough to start."
          }
        ]
      }
    ],
    "shortVersion": {
      "title": "The technician marks the job complete on Monday. Finance gets everything it needs on Wednesday. Where did those two days go?",
      "paragraphs": [],
      "blocks": [
        {
          "type": "text",
          "text": "In this hypothetical example, the coordinator spends a few minutes checking the job. The record spends much longer waiting. Two days of delay don’t equal two days of labour."
        }
      ],
      "sections": [
        {
          "heading": "Key factors",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "Trace one job. It’s ready for billing when the signed report is attached, the charges are agreed, and finance can review the record. Note when each step happened and how many minutes someone spent on it."
            },
            {
              "type": "text",
              "text": "Take an illustrative month. At six coordinator minutes each, 200 jobs take 20 hours. If every job still needs one minute of review and 30 exceptions each need eight extra minutes, the work takes 7 hours 20 minutes. The difference is 12 hours 40 minutes of recovered staff capacity."
            }
          ]
        },
        {
          "heading": "Limitations",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "A required attachment proves a file exists. Someone may still need to open it and check that it’s the correct signed report for this job. If operations and finance disagree about who approves an extra charge, they need to settle that rule before asking software to enforce it."
            }
          ]
        },
        {
          "heading": "How Eldotz would handle it",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "We’d ask the coordinator to show us one job finance accepted immediately and one it returned. Comparing them might reveal that both listed an extra charge, but only one showed who approved it."
            },
            {
              "type": "text",
              "text": "We’d first test whether the existing tool can require that approval. If a gap remains between systems, we’d pilot a custom workflow for one job type. Each complete record should reach finance once, exceptions should reach a named reviewer, and failed transfers should be visible to the coordinator. Finance would keep final invoice approval."
            },
            {
              "type": "text",
              "text": "We’d compare staff minutes per job, time until billing readiness, and the percentage of jobs returned for correction with the figures before the pilot."
            },
            {
              "type": "text",
              "text": "Ask the person receiving the handoff today, “What makes you send a job back?” To talk it through, contact Eldotz with the handoff you want to improve, the tools involved, and one exception your team handles manually."
            }
          ]
        }
      ]
    },
    "socialImage": {
      "src": "/images/social/business-process-automation-linkedin.png",
      "alt": "Business Process Automation: How Custom Software Improves Efficiency. Clarify the rule when teams disagree, configure the existing tool when required data goes missing, and pilot a custom workflow when the handoff still breaks."
    },
    "twitterImage": {
      "src": "/images/social/business-process-automation-x.png",
      "alt": "Business Process Automation: How Custom Software Improves Efficiency. Clarify the rule when teams disagree, configure the existing tool when required data goes missing, and pilot a custom workflow when the handoff still breaks."
    }
  }
];
