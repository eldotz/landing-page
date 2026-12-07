// Writer copy from the documents in docs/social/batch-11-17.json.
export const deliveryPosts = [
  {
    "slug": "the-hidden-costs-of-cheap-software-development",
    "category": "Software & delivery",
    "label": "FIELD GUIDE 16",
    "title": "The Hidden Costs of Cheap Software Development",
    "excerpt": "What does the lower quote actually buy?",
    "readTime": "6 min read",
    "image": {
      "src": "/images/blog/cheap-software/linkedin-01.webp",
      "width": 1254,
      "height": 1254,
      "alt": "Unclear scope can mean paid change requests, limited testing can take staff time, and unclear support terms can delay fixes."
    },
    "intro": "Imagine two proposals that both include an “approval workflow.” In one, a manager can approve or decline. In the other, the manager can return a request for edits, preserve its history and notify the requester. Both suppliers may have priced their interpretation accurately. Which version could your team actually use?",
    "introBlocks": [
      {
        "type": "text",
        "text": "The hidden costs of cheap software development are the work and expenses left outside the quoted price. Unclear scope can create change fees. Unassigned testing can consume staff time. Operating expenses continue after delivery, and vague handover terms can leave someone on the clock while they track down access."
      },
      {
        "type": "text",
        "text": "A lower bid can be a sensible choice when the job is narrow and the exclusions are explicit. If a declined request can simply be submitted again, paying for revision history may buy little. If a manager must explain why an amount changed, starting again could mean reconstructing the decision from email. Ask the person who handles those requests to show you a recent example before you approve either proposal."
      },
      {
        "type": "image",
        "image": {
          "src": "/images/blog/cheap-software/blog-01.webp",
          "width": 1200,
          "height": 490,
          "alt": "Where software quotes leave gaps: scope and exceptions, data preparation, release testing, and ownership of fixes.",
          "diagram": true
        }
      },
      {
        "type": "text",
        "text": "An estimate can cover every stage and still leave work unassigned. Use each decision to put a name against that work."
      }
    ],
    "sections": [
      {
        "heading": "Where costs surface before and after launch",
        "paragraphs": [],
        "blocks": [
          {
            "type": "heading",
            "text": "What should a software development quote include?"
          },
          {
            "type": "text",
            "text": "Look for the outcome you can accept, the work each party will do to deliver it, and the costs you will carry once it is live. Five decisions make those commitments easier to see."
          },
          {
            "type": "heading",
            "text": "Agree on the exception that changes the scope"
          },
          {
            "type": "text",
            "text": "“Approval workflow” names a feature. “A requester can correct a returned amount without losing the original” describes an outcome you can check. If the difference first comes up at the demo, the supplier may quote separately for storing both versions and routing the correction. Ask which steps of a returned request are included in the estimate and what evidence will count as acceptance."
          },
          {
            "type": "heading",
            "text": "Decide who makes existing data usable"
          },
          {
            "type": "text",
            "text": "If the tool needs an import or a connection to another system, ask who prepares the records, resolves duplicates and checks what arrived. An import can finish with two entries for the same customer. At rehearsal, operations may have to decide which record survives while the supplier waits to rerun the import. For a live connection, also agree who investigates a record that appears in one system but never reaches the other."
          },
          {
            "type": "heading",
            "text": "Test a business task all the way through"
          },
          {
            "type": "text",
            "text": "A working submit button tells you little about whether the right manager receives the corrected request. Ask who will run that whole task using separate requester and manager accounts, record failures and repeat it after a fix. Without an owner, employees can spend launch day collecting screenshots and recreating errors between customer calls. Reserve their time for the sign-off decisions that require their knowledge."
          },
          {
            "type": "heading",
            "text": "Identify the bills that grow with adoption"
          },
          {
            "type": "text",
            "text": "Separate the build fee from hosting, subscriptions and usage charges. A per-user subscription can rise when a second department joins. Attachment storage can grow even with the same users. For example, Amazon S3 lists charges for storage and certain requests.",
            "link": {
              "text": "Amazon S3 pricing",
              "url": "https://aws.amazon.com/s3/pricing/"
            }
          },
          {
            "type": "text",
            "text": "Ask which account receives each bill and how it changes if monthly volume doubles. Otherwise the budget owner may first see the difference on a renewal or usage invoice."
          },
          {
            "type": "heading",
            "text": "Find out who can ship the next fix"
          },
          {
            "type": "text",
            "text": "When a release fails, the person with the source code may lack access to the hosting account or instructions to deploy it. Operations can lose time locating the account owner while requests pile up. Ask who can release a correction after handover and what support terms apply. A promised notification that never arrives is a defect. Adding a second reminder is a new feature. Agree how each would be assessed and priced."
          }
        ]
      },
      {
        "heading": "A worksheet for comparing software development proposals",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Give both suppliers the same example request, including the part that goes wrong. Ask them to complete a copy of this worksheet in writing. Where an answer depends on your team, name the person who can confirm it. An open question is easier to resolve before signing than during a launch meeting."
          },
          {
            "type": "table",
            "caption": "Software development proposal worksheet",
            "rows": [
              [
                {
                  "text": "Item to compare"
                },
                {
                  "text": "What to ask both suppliers"
                },
                {
                  "text": "What a useful written answer includes"
                }
              ],
              [
                {
                  "text": "Scope and acceptance"
                },
                {
                  "text": "What happens when a manager sends a request back?"
                },
                {
                  "text": "Who receives it, which versions remain visible and what the requester must demonstrate before sign-off."
                }
              ],
              [
                {
                  "text": "Data and integrations"
                },
                {
                  "text": "Who resolves duplicate customer records before the first import?"
                },
                {
                  "text": "Who provides the export, who chooses the surviving record and who checks row counts and exceptions after import."
                }
              ],
              [
                {
                  "text": "Testing and release"
                },
                {
                  "text": "Who tests the returned request with both roles before launch?"
                },
                {
                  "text": "Who supplies test accounts, records the result, repeats a failed step and authorizes release."
                }
              ],
              [
                {
                  "text": "Operating expenses"
                },
                {
                  "text": "What will be billed each month, and what changes with volume?"
                },
                {
                  "text": "The payer, billing unit and assumed volume for each service, plus any allowance already in the build fee."
                }
              ],
              [
                {
                  "text": "Handover and support"
                },
                {
                  "text": "Who can publish a fix if the original developer is unavailable?"
                },
                {
                  "text": "Who owns the hosting account, how access transfers, where release instructions live and how a fix is authorized and billed."
                }
              ]
            ],
            "header": true
          },
          {
            "type": "heading",
            "text": "Turn the answers into a decision your colleague can check"
          },
          {
            "type": "text",
            "text": "Mark each difference as work the supplier will deliver, work your team accepts, or an item still to price. If a supplier excludes data cleanup and your operations lead can take it on, record the hours beside that exclusion. If nobody has seen the existing records, leave the hours open and request a sample review. Entering zero would make an unresolved cost look like a saving."
          }
        ]
      },
      {
        "heading": "What do the two proposals cost in year one?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Compare total cost of ownership, meaning the cost to acquire, run and maintain the software over a stated period, including the value of internal work. For this illustration, count the build and the first 12 months after launch. Both bids deliver the same approval workflow, revision history, notification and handover. Assume identical usage, no migration, no paid support incidents and no taxes."
          },
          {
            "type": "text",
            "text": "Supplier A quotes $10,000 for development and bills hosting at $100 per month. Supplier B quotes $12,400 including the same hosting for 12 months and more supplier-led testing. Both must pass the same acceptance check. Allow 80 internal hours for A and 20 for B to prepare examples, test and sign off. Value staff time at an illustrative $30 per hour."
          },
          {
            "type": "table",
            "caption": "Illustrative first-year costs",
            "rows": [
              [
                {
                  "text": "First-year calculation (USD)"
                },
                {
                  "text": "Proposal A"
                },
                {
                  "text": "Proposal B"
                }
              ],
              [
                {
                  "text": "Supplier payments"
                },
                {
                  "text": "$10,000 + 12 × $100 = $11,200"
                },
                {
                  "text": "$12,400 including hosting"
                }
              ],
              [
                {
                  "text": "Internal staff time"
                },
                {
                  "text": "80 × $30 = $2,400"
                },
                {
                  "text": "20 × $30 = $600"
                }
              ],
              [
                {
                  "text": "Combined cost"
                },
                {
                  "text": "$11,200 + $2,400 = $13,600"
                },
                {
                  "text": "$12,400 + $600 = $13,000"
                }
              ]
            ],
            "header": true
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/cheap-software/blog-02.webp",
              "width": 1200,
              "height": 422,
              "alt": "Illustrative first-year costs in USD: proposal A totals $13,600 and B totals $13,000, including supplier payments and staff time.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "Illustrative first-year totals in USD. B needs $1,200 more cash, but its smaller claim on staff time brings its combined cost $600 below A."
          },
          {
            "type": "text",
            "text": "The staff allowance values time diverted from other work. It is separate from the supplier invoice. If A needed only 40 internal hours, its combined cost would be $11,200 + $1,200 = $12,400. A would then win by $600. Ask the operations lead which allowance fits the release calendar before relying on either result."
          }
        ]
      },
      {
        "heading": "What Eldotz would clarify before quoting",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "We’d start with one request your team can show us and the decision that closes it. Who submits it, what does the manager need to see, and what happens when the amount is wrong? We’d ask the requester to show us their next step. If they copy the old request into a new one, we’d find out whether keeping both versions together is necessary for approval or simply convenient."
          },
          {
            "type": "heading",
            "text": "A scope note you could sign off"
          },
          {
            "type": "text",
            "text": "“When a manager returns a request, they enter a reason. The requester receives an email, can read the reason and can edit and resubmit the same request. The manager can see the original amount, corrected amount and reason together before approving. A second approval level is outside this release.”"
          },
          {
            "type": "text",
            "text": "We’d turn that note into a check your team could run. A requester submits the wrong amount, a manager returns it, and the requester corrects it using the email link. We’d ask the manager to show both amounts and the final decision on the same record. We’d agree who prepares the accounts, who investigates a failed check and which client lead can accept the result."
          },
          {
            "type": "text",
            "text": "If the deadline is the next purchasing cycle, we’d discuss launching with one approval level and deferring reminders and reporting. We’d keep the return path if staff need it to finish a purchase. We’d record the assumptions behind the estimate, including a single manager per request and access to an approved email service. If either changes, we’d flag which work needs pricing again."
          },
          {
            "type": "text",
            "text": "Before quoting, we’d identify who controls production access, who receives the release instructions and where a post-launch issue goes first. We’d set out any proposed support separately so you can decide who should maintain the tool and what budget to reserve."
          }
        ]
      },
      {
        "heading": "Three questions to send both suppliers today",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Which steps and exceptions can the team demonstrate before signing off, and which would need a change request?"
          },
          {
            "type": "text",
            "text": "What work and first-year bills will fall to the buyer, including data preparation, testing and hosting?"
          },
          {
            "type": "text",
            "text": "After handover, who has access to release a fix, and how will the work be authorized and charged?"
          },
          {
            "type": "text",
            "text": "Contact Eldotz about your app or automation idea. Bring the workflow you need, the part of the quote you find unclear and any launch constraint."
          }
        ]
      }
    ],
    "shortVersion": {
      "title": "Two teams quote different prices for the same app. What does each price actually cover?",
      "paragraphs": [],
      "blocks": [
        {
          "type": "text",
          "text": "Both proposals say “approval workflow,” but only one specifies what happens when a manager sends a request back for edits. A lower quote can be good value when everyone agrees on what it covers. If your team needs to revise and resubmit requests, that detail matters to the price you approve."
        }
      ],
      "sections": [
        {
          "heading": "Key factors and limitations.",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "Gaps in a proposal can create extra costs at any price."
            },
            {
              "type": "list",
              "items": [
                "Scope. If the estimate only covers approval or rejection, adding a way to send requests back could mean an unexpected change fee.",
                "Testing. If nobody has agreed who tests resubmissions, your operations staff could spend launch day checking that edited requests reach the right manager.",
                "Handover and support. A fix could sit on hold while your team figures out who has access to make the change."
              ]
            }
          ]
        },
        {
          "heading": "How Eldotz would handle it.",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "Before quoting, we’d walk through a returned request with you and agree which exceptions the estimate covers, including what happens if the original manager is away. We’d agree on what your team must be able to do before signing off, from editing the request to approving the revised version. We’d also pin down who controls access after launch, who would handle fixes, and whether support would need a separate agreement."
            },
            {
              "type": "text",
              "text": "Put this question to both suppliers. “Can you walk us through what this price covers when a request is sent back, tested again, or needs a fix after launch?”"
            },
            {
              "type": "text",
              "text": "Comparing quotes for an app or automation? Message Eldotz with the workflow you’re pricing and the part you’re unsure is included."
            },
            {
              "type": "image",
              "image": {
                "src": "/images/blog/cheap-software/linkedin-02.webp",
                "width": 1254,
                "height": 1254,
                "alt": "Three questions before quoting: what must the software do on day one, how will the workflow be tested, and who owns post-launch fixes?"
              }
            }
          ]
        }
      ]
    },
    "socialImage": {
      "src": "/images/social/cheap-software-linkedin.png",
      "alt": "The Hidden Costs of Cheap Software Development. Unclear scope can mean paid change requests, limited testing can take staff time, and unclear support terms can delay fixes."
    },
    "twitterImage": {
      "src": "/images/social/cheap-software-x.png",
      "alt": "The Hidden Costs of Cheap Software Development. Unclear scope can mean paid change requests, limited testing can take staff time, and unclear support terms can delay fixes."
    }
  },
  {
    "slug": "how-to-scale-an-mvp-into-a-production-ready-software-product",
    "category": "Product & engineering",
    "label": "FIELD GUIDE 17",
    "title": "How to Scale an MVP into a Production-Ready Software Product",
    "excerpt": "What changes when the next customer joins?",
    "readTime": "7 min read",
    "image": {
      "src": "/images/blog/scale-mvp/linkedin-01.webp",
      "width": 1200,
      "height": 1200,
      "alt": "Before scaling an MVP, test reliability on retries, performance at expected peak usage, and recovery from a failed release."
    },
    "intro": "Suppose your pilot works, customers are returning, and a buyer wants to bring several branches on board. During the pilot, someone on your team quietly corrected incomplete records and restarted a stalled job. Where should the next development budget go when that person can no longer watch every customer?",
    "introBlocks": [
      {
        "type": "text",
        "text": "Start with the journey customers depend on most. Measure how it works today, including the help it takes to finish. Fix the weaknesses with the greatest consequences, test under the conditions the next customers will face, and expand access in stages."
      },
      {
        "type": "text",
        "text": "Production-ready means a specific group can complete its work at the expected volume, with an acceptable consequence if something goes wrong. Returning customers give you evidence of demand. To establish operational readiness, you also need to know whether they can get the same result when your most experienced employee is away."
      }
    ],
    "sections": [
      {
        "heading": "What should you strengthen before the next rollout?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "heading",
            "text": "Follow a request all the way to a useful result"
          },
          {
            "type": "text",
            "text": "Consider a branch employee submitting a purchase request. The task is complete when the employee can see its status and the right manager can act on it. Count distinct requests that reach both points. A tap on Submit shows intent. Several taps might mean the employee is stuck."
          },
          {
            "type": "text",
            "text": "Look for repeat use at the natural interval for the job. A branch that orders supplies monthly has little reason to open the app every day. Ask returning customers what they would have to do if the workflow disappeared. Then ask those who stopped halfway how they finished the job. If they emailed the manager, a missing confirmation may deserve funding ahead of a new reporting screen."
          },
          {
            "type": "heading",
            "text": "Put a price on the work people quietly do"
          },
          {
            "type": "text",
            "text": "Ask the person who ran the pilot to walk through the last onboarding and the last difficult request. Record each account they configured, field they corrected and approval they chased. Note how long it took, when it had to happen and who could cover their absence. A short task can still hold up every branch if only one person knows how to do it."
          },
          {
            "type": "heading",
            "text": "Protect the customer’s trust at submission"
          },
          {
            "type": "text",
            "text": "A connection can drop after the system saves a request but before the phone shows confirmation. The employee has good reason to tap again. Give that submission a reference the software can reuse on a retry. It can then return the existing result. A deliberately new request, even for identical supplies, needs its own reference.",
            "link": {
              "text": "Amazon Builders’ Library",
              "url": "https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/"
            }
          },
          {
            "type": "text",
            "text": "Give the employee a way to look up the outcome after reopening the app. “Received, awaiting approval” and “Still on this device” call for different actions. On the manager’s side, verify that the saved request appears once. With separate test accounts for two customers, check that each manager can open only their own organisation’s records, including through a copied link. A leaked purchase request can disclose a customer’s suppliers or prices."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/scale-mvp/blog-01.webp",
              "width": 1360,
              "height": 380,
              "alt": "The request journey: submit, save once under the same reference, and confirm to employee and manager. Alert support if confirmation is missing.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "Observation points. Use the same request reference to connect a customer’s missing confirmation to the team’s record."
          },
          {
            "type": "heading",
            "text": "Test the rush the next customer actually expects"
          },
          {
            "type": "text",
            "text": "Ask the buyer when branches place orders, which shifts overlap and how close to the purchasing deadline managers approve them. Recreate that pattern with representative request sizes and accounts. Time the journey from tapping Submit to seeing an actionable request in the manager’s queue. Count the requests still waiting when the deadline arrives."
          },
          {
            "type": "text",
            "text": "Total registrations tell you little about that queue. A slow approval service shared by every branch can delay the last request even when the first few complete quickly. Repeat the busy period with that service delayed. Watch whether the queue drains in time and whether employees can still tell what happened to their orders."
          },
          {
            "type": "heading",
            "text": "Practise recovery while the stakes are low"
          },
          {
            "type": "text",
            "text": "Monitor an outcome a customer would recognise. For example, compare saved requests with those visible to an authorised manager within the agreed time. An app can answer a routine health check while its approval queue is stuck. Google’s guidance on monitoring explains how testing externally visible behaviour helps a team spot symptoms users experience.",
            "link": {
              "text": "Google Site Reliability Engineering",
              "url": "https://sre.google/sre-book/monitoring-distributed-systems/"
            }
          },
          {
            "type": "text",
            "text": "Name the person who can pause new invitations and the person who can restore service. In a rehearsal, have them locate the affected requests, return to a known working version and check records created during the change. If restoring data is part of the plan, practise restoring a backup in a separate environment and reconciling later activity. A successful restart alone leaves the status of those orders unresolved."
          }
        ]
      },
      {
        "heading": "When does a rebuild earn its place in the budget?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Start with the smallest change that removes the demonstrated constraint. If the approval list slows down, measure the database lookup that assembles it and test a narrower search. If onboarding happens occasionally, a documented setup step with a trained backup may suffice. Estimate the work per customer against the hours actually available during launch week."
          },
          {
            "type": "text",
            "text": "Revisit the architecture if the fix works for one branch but repeated tests show that every additional branch slows the same shared queue beyond the buyer’s cutoff. Ask the technical lead to compare a targeted redesign with replacement, including the cost of moving existing customers and checking their records."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/scale-mvp/blog-02.webp",
              "width": 1360,
              "height": 520,
              "alt": "Rollout decision tree: test whether the critical workflow completes reliably, handles peak demand, and can recover. Fix and retest a failure; investigate an unknown.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "Launch decision. Move forward only as far as the evidence supports."
          }
        ]
      },
      {
        "heading": "Launch-readiness worksheet",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Use this worksheet with the people who can make the launch decision. Replace the role in each row with a name and attach a dated test result or an example from the pilot. Agree on the blocking condition before running the test so a launch date does not quietly change the definition of success."
          },
          {
            "type": "table",
            "caption": "Launch-readiness worksheet",
            "rows": [
              [
                {
                  "text": "Area"
                },
                {
                  "text": "Evidence to collect"
                },
                {
                  "text": "Who owns the decision"
                },
                {
                  "text": "What would block the next rollout?"
                }
              ],
              [
                {
                  "text": "Customer value"
                },
                {
                  "text": "Compare repeat requests with support accounts of abandoned orders."
                },
                {
                  "text": "Product owner"
                },
                {
                  "text": "The next buyer needs an approval step the pilot never exercised."
                }
              ],
              [
                {
                  "text": "Manual work"
                },
                {
                  "text": "Time setup and corrections during a purchasing cycle. Check cover at cutoff."
                },
                {
                  "text": "Operations lead"
                },
                {
                  "text": "Work exceeds available staff hours during the approval window."
                }
              ],
              [
                {
                  "text": "Reliable completion"
                },
                {
                  "text": "Disconnect after saving, retry, then compare both users’ views."
                },
                {
                  "text": "Product owner"
                },
                {
                  "text": "A second record appears or the employee cannot confirm receipt."
                }
              ],
              [
                {
                  "text": "Customer access"
                },
                {
                  "text": "Try opening a test request from another organisation’s account."
                },
                {
                  "text": "Technical lead"
                },
                {
                  "text": "The other organisation can read or change the request."
                }
              ],
              [
                {
                  "text": "Peak workload"
                },
                {
                  "text": "Replay the expected rush and record when the last request is ready."
                },
                {
                  "text": "Operations lead"
                },
                {
                  "text": "A manager receives work too late to meet the agreed cutoff."
                }
              ],
              [
                {
                  "text": "Recovery"
                },
                {
                  "text": "Trigger a test alert, restore service and reconcile in-flight requests."
                },
                {
                  "text": "Incident owner"
                },
                {
                  "text": "Nobody receives the alert or the owner cannot account for an order."
                }
              ]
            ],
            "header": true
          },
          {
            "type": "text",
            "text": "A blank result is a useful finding. Give someone a specific question to resolve and decide when to review the answer. If the uncertainty concerns an optional feature, the group may be able to launch without it. If it concerns who can read a purchase request, settle it before granting another customer access."
          }
        ]
      },
      {
        "heading": "How Eldotz would turn a product review into a rollout plan",
        "paragraphs": [],
        "blocks": [
          {
            "type": "heading",
            "text": "Agree on the decision before estimating the work"
          },
          {
            "type": "text",
            "text": "We’d begin with the buyer you want to onboard next. We’d ask what its branches need to accomplish on their first working day, what the purchasing deadline is and who provides cover during that window. We’d review usage, support questions and examples of manual corrections alongside those answers. That gives us a basis for estimating the work that would actually change your launch decision."
          },
          {
            "type": "text",
            "text": "We’d sit with an employee, an approver and the person who supports them. We’d trace one request across their screens and ask each person to show what they do when confirmation is missing. If the support lead checks a spreadsheet to decide whether a retry is safe, we’d mark that decision on the workflow map. It tells us exactly where the product depends on knowledge held outside it."
          },
          {
            "type": "heading",
            "text": "Decide what to fix now and what can wait"
          },
          {
            "type": "text",
            "text": "We’d weigh the harm to the customer, how likely the issue is during this rollout and how readily the team could undo it. Suppose a retry can send two purchase requests to a manager. Once both have been approved, correcting the app may still leave someone cancelling a supplier order. We’d prioritise that risk. We’d defer a bulk export if the buyer confirms its existing monthly report will cover the next purchasing cycle."
          },
          {
            "type": "text",
            "text": "We’d agree on measurable release conditions with you. For this buyer, every test retry might have to leave one saved request, and every request in the planned rush might have to reach a manager before the purchasing cutoff. We’d write down the workload and cutoff you chose. Those targets reflect this customer’s obligations and can change when you onboard a group with a different schedule."
          },
          {
            "type": "heading",
            "text": "What one entry in the readiness plan could look like"
          },
          {
            "type": "text",
            "text": "We’d give each risk an owner and a test that a business stakeholder can witness. Here’s how we might record the retry decision for a purchasing pilot."
          },
          {
            "type": "table",
            "caption": "Example readiness plan: duplicate requests",
            "rows": [
              [
                {
                  "text": "Risk"
                },
                {
                  "text": "A second tap sends a duplicate request for approval."
                }
              ],
              [
                {
                  "text": "Owner"
                },
                {
                  "text": "Product owner, accountable for accepting the retry behaviour."
                }
              ],
              [
                {
                  "text": "Test"
                },
                {
                  "text": "Interrupt confirmation after the save. Retry, reopen the app and compare the reference with the manager’s queue."
                }
              ],
              [
                {
                  "text": "Release decision"
                },
                {
                  "text": "Open the limited pilot only if both users see the same reference and the manager has one request to approve. Otherwise fix and retest."
                }
              ]
            ],
            "header": false,
            "rowHeaders": true
          },
          {
            "type": "text",
            "text": "We’d release the improvement to a limited group whose working pattern includes the busy period we tested. We’d review their completed requests, any duplicate records and the interventions support staff made. A quiet support inbox means little if someone in operations spent the morning correcting orders before customers noticed."
          },
          {
            "type": "text",
            "text": "We’d expand access when the agreed conditions hold through that group’s purchasing cycle and the incident owner demonstrates recovery. If we found duplicate approvals, we’d pause invitations and reconcile the affected records. If branches submitted at a different time than expected, we’d revise the workload test and repeat it before widening access."
          }
        ]
      },
      {
        "heading": "Make the next launch a decision your team can explain",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "At your next launch meeting, ask, “Which customer task still depends on someone behind the scenes, and what evidence would give us confidence to onboard the next group?”"
          },
          {
            "type": "text",
            "text": "Ask the person doing that work to demonstrate it. Their answer may point to a small software change, time that needs to be set aside for operations, or a test nobody has run. Spend the next part of the budget on the item that changes whether you can responsibly say yes to the buyer."
          },
          {
            "type": "text",
            "text": "If you’re preparing a mobile app or workflow automation for a wider launch, contact Eldotz with what your MVP does, who you plan to onboard next, and which workflow still feels fragile."
          }
        ]
      }
    ],
    "shortVersion": {
      "title": "Your MVP has its first paying customers. Before you bring the next group on board, what deserves the next development budget?",
      "paragraphs": [],
      "blocks": [
        {
          "type": "text",
          "text": "A successful pilot gives you two things to examine together. What do customers rely on enough to keep using, and what does your team do behind the scenes to keep it working?"
        }
      ],
      "sections": [
        {
          "heading": "Key factors and limitations",
          "paragraphs": [],
          "blocks": [
            {
              "type": "list",
              "items": [
                "Customer demand. Which workflow do paying customers return to? Check usage against what customers say would hold up their work. Where the two agree, you have a reason to invest first.",
                "Manual work. Does someone check every order before it reaches a manager? Count the checks and time them. That tells you how much staff time the next group would need.",
                "Launch readiness. Can the busiest workflow finish on time when several customers use it at once? If a request goes missing, who on your team will know?"
              ]
            }
          ]
        },
        {
          "heading": "How Eldotz would handle it",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "We’d review usage and support feedback with you, then map the workflow customers depend on most, from their first action to the result they need. At each step, we’d ask you to show us where staff step in and where the software makes customers wait."
            },
            {
              "type": "text",
              "text": "We’d use that map to prioritise the work. If manual order checks would delay approvals, we’d address those first and defer changes that can wait. Before expanding access, we’d test with the order volume you expect at peak times and check that a failed order alerts the person responsible."
            },
            {
              "type": "text",
              "text": "Today, ask your team, “Which customer task still depends on someone behind the scenes?” Their answer gives you a place to start when you review the budget."
            },
            {
              "type": "text",
              "text": "Message Eldotz with a little about your MVP, who you plan to onboard next, and what still needs manual attention."
            }
          ]
        }
      ]
    },
    "socialImage": {
      "src": "/images/social/scale-mvp-linkedin.png",
      "alt": "How to Scale an MVP into a Production-Ready Software Product. Before scaling an MVP, test reliability on retries, performance at expected peak usage, and recovery from a failed release."
    },
    "twitterImage": {
      "src": "/images/social/scale-mvp-x.png",
      "alt": "How to Scale an MVP into a Production-Ready Software Product. Before scaling an MVP, test reliability on retries, performance at expected peak usage, and recovery from a failed release."
    }
  },
  {
    "slug": "how-to-rescue-a-failing-software-development-project",
    "category": "Software & delivery",
    "label": "FIELD GUIDE 18",
    "title": "How to Rescue a Failing Software Development Project",
    "excerpt": "Before you approve another sprint, ask for a demonstration",
    "readTime": "7 min read",
    "image": {
      "src": "/images/blog/rescue-project/linkedin-01.webp",
      "width": 1080,
      "height": 1080,
      "alt": "Three checks for a stalled software project: what works today, where the critical workflow breaks, and what the next milestone will prove."
    },
    "intro": "Imagine the status report says your app is almost complete. Another invoice is due. You ask someone in the meeting to show a customer finishing the task the app was built for. The team can show you three screens, but nobody can show you the result.",
    "introBlocks": [
      {
        "type": "text",
        "text": "To rescue a failing software development project, demonstrate the essential workflow, record the first point where it fails, establish the cause and agree on a milestone that proves progress. A missed date is a reason to investigate. On its own, it tells you little about what you can save."
      },
      {
        "type": "text",
        "text": "Start with the outcome that justified the investment. For a field service app, that might be a technician recording a visit and the office retrieving the signed record for billing. Give your business partner three things after the review: the last step you saw work, the first step that needs attention and the decision the next round of spending would let you make."
      }
    ],
    "sections": [
      {
        "heading": "How to find what is actually holding up delivery",
        "paragraphs": [],
        "blocks": [
          {
            "type": "heading",
            "text": "What can a real user finish today?"
          },
          {
            "type": "text",
            "text": "Ask someone who does the work to complete one transaction in the current build. Use representative test data, the permissions that person would have at launch and a second account for the person receiving the work. Agree on the expected result before anyone touches the screen."
          },
          {
            "type": "text",
            "text": "A “submitted” message is the beginning of the check. Write down the record number. Can the recipient find that record in their queue, act on it and retrieve it after signing out and back in? If the demonstration needs an administrator to move the record by hand, write down exactly where they intervened. You now have a specific handoff to investigate and a list of earlier steps worth preserving."
          },
          {
            "type": "heading",
            "text": "What is causing the delay, and who can resolve it?"
          },
          {
            "type": "text",
            "text": "Ask the people closest to the work to show why the next step is blocked. An implementation defect has an agreed outcome that the build fails to produce. Ask the developer to repeat the failure on the same record. A second engineer might help isolate where a saved value disappears."
          },
          {
            "type": "text",
            "text": "An unclear requirement sounds different. Two people can watch the same result and disagree about whether it is correct. Ask them to describe one example that should pass and one that should fail. A missing business decision goes a step further: the alternatives are understood, but nobody has chosen between them. If two departments disagree about who may approve a refund, the operations lead needs to settle that rule before a developer can test it."
          },
          {
            "type": "text",
            "text": "For missing access, ask the account owner to try the required action with the intended permissions. For an external dependency, ask for the provider’s outstanding item, its contact person and evidence of what the team has tested locally. Adding developers will do little to secure an invitation only the account holder can send."
          },
          {
            "type": "heading",
            "text": "Which gaps actually block the first release?"
          },
          {
            "type": "text",
            "text": "For each gap, name the people affected, how often they encounter it and what happens to their work. Ask an operator to try the proposed workaround on a realistic record. Who does the extra work, how long does it take and can the next person tell it was done?"
          },
          {
            "type": "text",
            "text": "A missing weekly export might be manageable for a pilot if one supervisor can produce and check the report by hand. A rare error that bills the wrong customer deserves closer attention even if it appeared only once. Ask whoever carries the consequence to accept the workaround, set a limit on its use and say what would trigger a repair."
          },
          {
            "type": "heading",
            "text": "What makes the estimate credible?"
          },
          {
            "type": "text",
            "text": "Ask the supplier to separate understood tasks from open questions. Beside each estimate, record the build it covers, the people and access it assumes, and the check that marks completion. If nobody knows whether old records contain a customer identifier, ask for a small review of representative records first. Agree what it costs to answer that question and how the result changes the estimate before authorising the migration."
          }
        ]
      },
      {
        "heading": "Should you change development teams or rebuild?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Continue with the current team when it can reproduce the fault, preserve working steps and demonstrate a bounded repair. If the missing piece is a decision your business owns, give the team that decision and review the result. Reduce scope when the intended user can still complete the essential task and the operations owner accepts what will wait."
          },
          {
            "type": "text",
            "text": "Replace a specific component when the evidence points to it. If a delivery service drops notifications, test an alternative against the same input and check what the recipient receives. Include the effort to switch credentials, monitor delivery and handle messages already queued. Pause when access or an unknown dependency prevents even a reliable test."
          },
          {
            "type": "text",
            "text": "Consider changing teams if an agreed demonstration repeatedly goes undelivered after the team has the decision, access and time it requested. Before a handover, have the incoming lead retrieve the source code and deploy a test build from it. Account for setup time, ongoing support and the knowledge you would lose during the change."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/rescue-project/blog-01.webp",
              "width": 1200,
              "height": 580,
              "alt": "Decide what to do when a project stalls: keep the workflow if it works, resolve undecided rules, repair known failures, or pause for assessment if the cause is unknown.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "Figure 1. The reason a demonstration stops determines which action is worth funding."
          },
          {
            "type": "heading",
            "text": "When is a wider rebuild worth considering?"
          },
          {
            "type": "text",
            "text": "A rebuild deserves consideration when tests show that several essential workflows need the same underlying change and isolated repairs would leave those workflows unreliable. Ask for the strongest repair option alongside the replacement proposal. Have both teams explain how they would reproduce the behaviour users already depend on, move existing records, check them after migration and keep the business running during the switch."
          },
          {
            "type": "text",
            "text": "If neither proposal can account for a working billing handoff or explain who controls deployment, fund a limited technical assessment first. Its deliverable might be a test deployment, a map of where records live and a comparison of two ways forward. Give the assessment its own spending limit and review point. That gives your partner a decision they can approve without committing to a whole rebuild."
          }
        ]
      },
      {
        "heading": "A recovery worksheet for your supplier meeting",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Use one row for each observed problem. Ask the person named in the third column to confirm they can make the decision or obtain the evidence. Replace the sample roles with names and fill the final row with the first break you saw in your own walkthrough."
          },
          {
            "type": "table",
            "caption": "Supplier meeting recovery worksheet",
            "rows": [
              [
                {
                  "text": "Observed problem"
                },
                {
                  "text": "Evidence to request"
                },
                {
                  "text": "Decision owner"
                },
                {
                  "text": "What would prove progress?"
                }
              ],
              [
                {
                  "text": "Saved visit vanishes on reopening."
                },
                {
                  "text": "Visit ID and steps on the test build."
                },
                {
                  "text": "Technical lead"
                },
                {
                  "text": "Dispatcher reopens the same signed visit."
                }
              ],
              [
                {
                  "text": "Refunds wait for a second approver."
                },
                {
                  "text": "Two sample refunds and the proposed approval limit."
                },
                {
                  "text": "Operations lead"
                },
                {
                  "text": "Owner agrees the rule. Both examples reach the intended approver."
                }
              ],
              [
                {
                  "text": "Provider test account is pending."
                },
                {
                  "text": "Provider ticket, contact and access status."
                },
                {
                  "text": "Integration lead"
                },
                {
                  "text": "Provider grants access and a test transaction receives a receipt."
                }
              ],
              [
                {
                  "text": ""
                },
                {
                  "text": ""
                },
                {
                  "text": ""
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
        "heading": "How Eldotz would handle it: define what the first milestone must prove",
        "paragraphs": [],
        "blocks": [
          {
            "type": "heading",
            "text": "Hypothetical example: an approval app loses a returned request"
          },
          {
            "type": "text",
            "text": "We’d begin with the client and the existing team looking at the same build. A requester submits a new request and a manager approves it. On a second request, the manager asks for edits. The requester has to start again, and the earlier decision disappears from view. We’d keep both record numbers and ask the team to trace what happened to them."
          },
          {
            "type": "text",
            "text": "We’d agree on what launch requires. Who sends requests back? Can a customer sign off without seeing which revision the manager approved? We’d ask the person responsible for sign-off to walk through a recent example with identifying details removed. If they need to show why a change was requested, the missing history blocks launch for that customer."
          },
          {
            "type": "text",
            "text": "We’ve seen new submissions reach a manager and straight approvals succeed. We’d keep that path and include it in the next demonstration. We still need to learn whether the earlier decision was erased, attached to another record or hidden from these two users. We’d ask the developer to inspect the saved records before estimating the repair. Each explanation calls for different work."
          },
          {
            "type": "text",
            "text": "If history is essential, we’d repair the return path and defer extras such as bulk approval. If the pilot can safely run on straight approvals alone, we’d ask the client to agree who qualifies for that pilot and how staff will route exceptions through their existing process. We’d disable the return action for that group and demonstrate the handoff to staff. If nobody can own those exceptions, we’d revisit the pilot scope."
          },
          {
            "type": "heading",
            "text": "What would we put in the next milestone?"
          },
          {
            "type": "text",
            "text": "We’d name the existing team’s technical lead as repair owner and record their name on the milestone. The dependency is the operations manager’s decision about which earlier comments each role must be able to retrieve. We’d agree that rule on one sample record before work begins."
          },
          {
            "type": "text",
            "text": "Our acceptance check would read: “A requester opens the returned request, edits it and resubmits it under the same number. The manager sees the revision. Both people can reopen the request and retrieve the earlier decision.” At the review, we’d have the client choose the edit and watch both accounts complete the check."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/rescue-project/blog-02.webp",
              "width": 1200,
              "height": 410,
              "alt": "Define the next milestone: record the failure, assign an owner, repeat the acceptance check, and decide whether to proceed or pause.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "Figure 2. Agree on the release decision while defining the test, so everyone knows what a failed check will trigger."
          },
          {
            "type": "text",
            "text": "We’d ask the operations manager to approve the next phase only if that check and the original straight-approval path both pass. If either fails, the technical lead owns the investigation. We’d bring back the failing record, what the test ruled out and any change in effort or scope. The client can then fund a specific repair, narrow the pilot or pause. We’d make that decision before asking for another sprint."
          }
        ]
      },
      {
        "heading": "What to do at your next project meeting",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Ask the team to demonstrate the most important customer workflow and record the first point where the expected outcome breaks down. Read that observation back to the people doing the work so they can correct it. Before approving another milestone, ask: “What will we be able to see, test, or decide at the next review that we cannot today?”"
          },
          {
            "type": "text",
            "text": "If you’d like to talk it through with Eldotz, share what you’re building, what currently works and where progress has stalled. A few sentences about the last walkthrough are enough to start the conversation."
          }
        ]
      }
    ],
    "shortVersion": {
      "title": "Your team says the app is 90% complete. Can someone show you a customer completing the one task it was built for?",
      "paragraphs": [],
      "blocks": [
        {
          "type": "text",
          "text": "A missed deadline tells you the schedule slipped. It says little about which parts you can keep or whether more spending will help. Seeing where the task breaks down gives you a basis for that decision."
        }
      ],
      "sections": [
        {
          "heading": "Key factors and limitations",
          "paragraphs": [],
          "blocks": [
            {
              "type": "list",
              "items": [
                "Feature counts can hide gaps between steps. Which customer workflow can we demonstrate from start to finish, including the handoff from one person to the next?",
                "The same milestone keeps moving. Which decision or dependency is holding it up, and who has the authority or access to resolve it?",
                "Each new request adds work before launch. Which requests can wait while still letting customers complete the task the first release promises?"
              ]
            }
          ]
        },
        {
          "heading": "How Eldotz would handle it",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "We’d walk through the current build with you and your existing team and agree on the one outcome the first release must deliver."
            },
            {
              "type": "text",
              "text": "Suppose a request can be submitted and approved, but a returned request loses its history. We’d keep submission and approval. If reviewers need to see what changed before they can approve a resubmission, we’d fix the history gap before launch. Extra reporting could wait."
            },
            {
              "type": "text",
              "text": "At the next milestone, you’d see a named owner and a live demonstration against a test you agreed to. For the history fix, we’d show a reviewer opening a resubmitted request, checking what changed and completing the approval."
            },
            {
              "type": "text",
              "text": "Today, ask for a live walkthrough of your most important workflow and record the first point where it breaks down. If you’d like a second perspective, message Eldotz with what you’re building, what currently works and where progress has stalled."
            }
          ]
        }
      ]
    },
    "socialImage": {
      "src": "/images/social/rescue-project-linkedin.png",
      "alt": "How to Rescue a Failing Software Development Project. Three checks for a stalled software project: what works today, where the critical workflow breaks, and what the next milestone will prove."
    },
    "twitterImage": {
      "src": "/images/social/rescue-project-x.png",
      "alt": "How to Rescue a Failing Software Development Project. Three checks for a stalled software project: what works today, where the critical workflow breaks, and what the next milestone will prove."
    }
  },
  {
    "slug": "software-maintenance-and-support",
    "category": "Operations & software",
    "label": "FIELD GUIDE 19",
    "title": "Software Maintenance and Support: A Complete Guide for Businesses",
    "excerpt": "The app is online. Is the work getting done?",
    "readTime": "8 min read",
    "image": {
      "src": "/images/blog/software-maintenance/linkedin-01.webp",
      "width": 1080,
      "height": 1080,
      "alt": "After launch, check that the app is reachable, the customer can complete the task, and the business receives the result. Decide who gets alerted if the final step fails."
    },
    "intro": "Imagine a customer submits a request through your app and sees a confirmation. The request never reaches the employee who should act on it. Your first sign of trouble is a customer asking why nobody has replied.",
    "introBlocks": [
      {
        "type": "text",
        "text": "Software maintenance keeps an application dependable as its code, dependencies and operating environment change. Support gives users and business teams a way to report problems, get help and recover interrupted work. In this case, support could get the missed request to the right employee. Maintenance could fix the handoff and add a check that catches the next failure."
      },
      {
        "type": "text",
        "text": "Before launch, or before renewing an existing plan, follow one important task all the way to the person who relies on the result. If it stopped today, who would notice, who could act and how long could the business reasonably wait? Those answers give a founder and a supplier something concrete to price."
      }
    ],
    "sections": [
      {
        "heading": "What ongoing care and support should a business pay for?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "heading",
            "text": "What needs maintenance after launch?"
          },
          {
            "type": "text",
            "text": "Budget for the work needed to keep today's agreed workflows usable. That includes fixing bugs, updating the software components your app relies on and testing the effects of changes to phones, browsers and connected services. Ask the maintainer to identify which business task each proposed update protects and how someone will check it after release."
          },
          {
            "type": "text",
            "text": "Take a field worker photographing a damaged item. An Android user can deny or revoke a permission an app needs. After a mobile update, try the task with camera access allowed and denied. Can the worker tell what happened and keep the rest of the report?",
            "link": {
              "text": "Android Developers’ permission guidance",
              "url": "https://developer.android.com/training/permissions/requesting"
            }
          },
          {
            "type": "text",
            "text": "An automation needs a different check. Stripe can deliver the same event more than once. If a payment notification triggers a dispatch task, test whether a repeat delivery creates a second job. Record the event already processed and have the warehouse lead confirm that only one dispatch is due.",
            "link": {
              "text": "Stripe’s guidance on duplicate events",
              "url": "https://docs.stripe.com/webhooks#handle-duplicate-events"
            }
          },
          {
            "type": "text",
            "text": "Review who can access production systems, where failures are recorded and who reads those alerts. Specify what gets backed up, who controls the copies and how a recovery check will work. A useful check is to restore a sample into a separate environment and ask an operator to retrieve the record and its attachments."
          },
          {
            "type": "text",
            "text": "Agree where routine care ends. Testing a dependency update is planned maintenance. A queue that has stopped delivering today's jobs is an incident and needs an owner now. Giving supervisors a new way to split jobs across branches is a feature request. It needs a business decision, an estimate and approval of the extra work."
          },
          {
            "type": "heading",
            "text": "How much support does this workflow need?"
          },
          {
            "type": "text",
            "text": "Choose coverage around the longest interruption the business can absorb. Start with operating hours, the next deadline, who is affected and which work might be lost. Then ask the person doing the work to demonstrate the fallback. A manual workaround only buys time if someone is available to use it and can put the records back in order afterwards."
          },
          {
            "type": "text",
            "text": "A weekly internal report could wait for a scheduled maintenance visit if its source records are safe and an analyst can prepare it before the meeting. A customer intake queue used every weekday may justify business-hours incident support. That can be a reasonable choice if overnight submissions are stored safely and someone checks the backlog before the team starts work."
          },
          {
            "type": "text",
            "text": "Volume alone can mislead. One weekly file might authorise an entire dispatch run. If its deadline falls before the office opens and a missed cutoff holds every shipment, discuss coverage for that window. Price the hours around the cutoff and ask who on the business side can approve a workaround then."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/software-maintenance/blog-01.webp",
              "width": 1440,
              "height": 516,
              "alt": "Support coverage depends on whether work can wait or continue manually, and whether help is needed within staffed hours or outside them.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "Figure 1. Follow the deadline through the branches. A workaround buys time only while someone can keep it running."
          },
          {
            "type": "heading",
            "text": "What does a service-level agreement actually promise?"
          },
          {
            "type": "text",
            "text": "A service-level agreement records what help the supplier commits to provide, when it applies and how you can tell whether it was delivered. Read each commitment as an observable action. Acknowledgment means someone confirms receipt of the report. A response should say what a qualified person will do first, such as checking the affected queue. Agree on both meanings in writing."
          },
          {
            "type": "text",
            "text": "Restoration means people can resume the task, possibly through a temporary route. Permanent resolution means the underlying fault has been corrected and the fix tested. A quick acknowledgement can leave every request stuck. Even after new requests start moving, someone still needs to account for the customers who submitted work during the interruption."
          },
          {
            "type": "text",
            "text": "Ask this verbatim: “When does the response clock start, during which hours does it run, and what happens after the first reply?” Test the answer with a report sent just before closing. Who updates the morning shift, what information will they receive and who takes over if the original contact is away?"
          },
          {
            "type": "heading",
            "text": "What changes the cost of maintenance and support?"
          },
          {
            "type": "text",
            "text": "Cost depends on the hours people must be available and the work they must be ready to perform. More integrations mean more handoffs to diagnose. Frequent releases create more opportunities to test critical tasks. An undocumented system with an uncertain backup history needs an initial review before a provider can sensibly estimate recurring effort."
          },
          {
            "type": "text",
            "text": "Pay-as-needed support can suit occasional, deferrable work. Ask how availability is confirmed when you call. A recurring arrangement can reserve time for upkeep and incident handling. Ask whether unused hours expire, carry forward or pay for scheduled checks, and what happens when an incident uses the allowance."
          },
          {
            "type": "text",
            "text": "An internal owner backed by an external specialist can suit a team that knows its daily operations but needs help with code or deployment. Decide what that owner can restore alone and when the specialist takes over. Across all three arrangements, get the after-hours terms, exclusions and approval route for extra work in writing. Ask for a separate estimate when a request changes what the product does."
          },
          {
            "type": "heading",
            "text": "What are the limits of a support agreement?"
          },
          {
            "type": "text",
            "text": "A provider can take responsibility only for actions it has the access and authority to perform. If a messaging service goes down, your provider can trace the failed delivery, collect evidence, escalate it to the service owner and explain the impact to your team. The other company controls its own repair. Agree who will investigate a temporary route and who may authorize it."
          },
          {
            "type": "text",
            "text": "An account still held by a former supplier can delay even a straightforward change. Identify who can open a vendor ticket, restore a backup or approve a production release. Give each owner a deputy. Ask what the provider will do while waiting for access or approval, including when the business will hear from them again."
          }
        ]
      },
      {
        "heading": "What to agree before signing a support plan",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Complete the final column with your supplier. Use a real deadline and the names of the people who will act. If an answer depends on someone outside the meeting, record who will confirm it before you sign."
          },
          {
            "type": "table",
            "caption": "Support plan worksheet",
            "rows": [
              [
                {
                  "text": "Item"
                },
                {
                  "text": "Question to ask"
                },
                {
                  "text": "What a useful written answer contains"
                },
                {
                  "text": "Our decision"
                }
              ],
              [
                {
                  "text": "Coverage hours and time zone"
                },
                {
                  "text": "When is this workflow covered?"
                },
                {
                  "text": "Days, time zone, holidays and exceptions for critical deadlines."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Incident priorities"
                },
                {
                  "text": "What makes this urgent?"
                },
                {
                  "text": "Examples tied to lost work, deadlines and a tested workaround."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Response and updates"
                },
                {
                  "text": "Who replies and when is the next update due?"
                },
                {
                  "text": "Clock start, covered hours, first action, update owner and frequency."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Accounts and backups"
                },
                {
                  "text": "Who can restore data and release a fix?"
                },
                {
                  "text": "Business account owner, authorized deputy, backup access and recovery check."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Third-party escalation"
                },
                {
                  "text": "Who contacts the supplier and follows up?"
                },
                {
                  "text": "Vendor contact, ticket owner, fallback and who briefs operations."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Additional work"
                },
                {
                  "text": "Who can authorize extra spending?"
                },
                {
                  "text": "Scope boundary, estimate, named approver and after-hours terms."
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
        "heading": "How Eldotz would handle it: start with the workflow your business depends on",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "We’d start by asking which task would cause the most disruption if it stopped. We’d ask the person who does it to walk us through a recent example, from the user's first action to the result the business needs. At each handoff, we'd ask who can see that the task has failed and what they could do about it today."
          },
          {
            "type": "heading",
            "text": "Can we support an app built by another team?"
          },
          {
            "type": "text",
            "text": "We’d first review what the client and original team can hand over. We’d ask who owns the code, hosting and connected accounts, how a change gets deployed, which instructions still match the running system and when anyone last tested recovery. We’d invite the existing team to show the awkward steps, including any manual checks that have kept the service running."
          },
          {
            "type": "text",
            "text": "If an account transfer is pending, we’d identify what we can inspect in the meantime and who can obtain the missing access. Our proposed coverage, responsibilities and service commitments would depend on that review. We’d bring the client a list of gaps and the decisions needed to close them before asking them to approve ongoing support."
          },
          {
            "type": "heading",
            "text": "How would we know that a missed request was recovered?"
          },
          {
            "type": "text",
            "text": "In the opening example, loading the app tells us the front screen responds. We’d use the customer’s confirmation number to follow the submission through storage, delivery and the employee’s queue. We’d establish the last known successful handoff and compare submitted records with received records across the affected period. That gives us a list of customers whose requests need attention."
          },
          {
            "type": "text",
            "text": "Before sending anything again, we’d check for delayed deliveries and ask employees which requests they entered manually. We’d set aside ambiguous matches for the operations owner to review. For confirmed omissions, we’d agree who can replay them, keep the original references and check that each appears once. We’d ask an employee to open a recovered request and act on it, then repeat the check with a fresh submission."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/software-maintenance/blog-02.webp",
              "width": 1440,
              "height": 565,
              "alt": "Incident recovery: detect, acknowledge, find affected records, restore service, verify missed work, and test a fix that prevents recurrence.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "Figure 2. A working queue answers one question. Checking earlier records shows whether the people who were waiting have been helped."
          },
          {
            "type": "text",
            "text": "We’d recommend an immediate check for accepted requests that still have no matching entry in the employee queue after the agreed handoff window. It would catch the failure customers are experiencing. We might defer a new management dashboard until the team knows who will act on the alert and which information that person needs."
          },
          {
            "type": "text",
            "text": "We’d leave the client with maintenance priorities, named technical and business owners, one route for reporting incidents and a backup contact for escalation. We’d specify which checks and repairs are included and which changes need a separate estimate. The operations owner could then explain to a colleague exactly whom to call and what evidence would let them close an incident."
          }
        ]
      },
      {
        "heading": "A ten-minute check before you approve a support plan",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Choose one essential workflow and ask the people who use and maintain it three questions. “How would we know it stopped?” “Who has the access and authority to restore it?” “How would we confirm that missed work was recovered?”"
          },
          {
            "type": "text",
            "text": "Each unanswered question points to a different purchase or decision. Missing evidence calls for a check at the handoff. Missing authority calls for an account owner or approval route. An uncertain backlog calls for a way to match submitted work with completed work. Write down the gap that matters most and ask your supplier to address it in the plan."
          },
          {
            "type": "text",
            "text": "If you’re planning support for a mobile app or business automation, tell Eldotz what it runs, when your team relies on it, and what happens if it stops. That gives us a starting point for discussing the coverage you need."
          }
        ]
      }
    ],
    "shortVersion": {
      "title": "What happens after your application goes live?",
      "paragraphs": [],
      "blocks": [
        {
          "type": "text",
          "text": "Imagine a customer calls with a confirmation number and asks when they’ll hear back. The employee who handles requests searches their queue. It’s the first they’ve heard of it. The app accepted the request. The handoff failed."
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
                "Match each confirmed request to an entry in the employee’s queue so operations can spot missing work.",
                "Name someone to assess who’s affected, coordinate the response and tell the business which customers are waiting.",
                "If a connected service plans to retire an integration, schedule maintenance while it still works. Test that the replacement delivers requests to the right employee."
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
              "text": "An uptime check can show the app is reachable while its queue stays empty. If a third party handles delivery, the support team may need that provider’s help to investigate. A promised response time tells you when to expect a reply. It tells you little about when employees can act on the missed requests."
            }
          ]
        },
        {
          "heading": "How Eldotz would resolve it",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "We’d trace the customer’s confirmation number from submission to delivery. Once we found where the handoff failed, we’d compare confirmed submissions with queue entries for the affected period. Before retrying any, we’d check for late arrivals and requests employees had entered by hand."
            },
            {
              "type": "text",
              "text": "We’d ask the receiving team to open the recovered requests and confirm each appeared once. We’d show you what failed, which work was recovered and what still needed attention. Then we’d agree on a check for missing requests and name its owner."
            },
            {
              "type": "text",
              "text": "At your launch review, ask: “Who would know if the next request never arrived?”"
            },
            {
              "type": "text",
              "text": "Message Eldotz with the app you’re launching and the workflow your business most needs to keep running."
            }
          ]
        }
      ]
    },
    "socialImage": {
      "src": "/images/social/software-maintenance-linkedin.png",
      "alt": "Software Maintenance and Support: A Complete Guide for Businesses. After launch, check that the app is reachable, the customer can complete the task, and the business receives the result. Decide who gets alerted if the final step fails."
    },
    "twitterImage": {
      "src": "/images/social/software-maintenance-x.png",
      "alt": "Software Maintenance and Support: A Complete Guide for Businesses. After launch, check that the app is reachable, the customer can complete the task, and the business receives the result. Decide who gets alerted if the final step fails."
    }
  },
  {
    "slug": "legacy-software-modernization",
    "category": "Operations & software",
    "label": "FIELD GUIDE 20",
    "title": "Legacy Software Modernization: Strategy, Benefits and Challenges",
    "excerpt": "The right modernization strategy depends on where the work gets stuck.",
    "readTime": "2 min read",
    "image": {
      "src": "/images/social/legacy-modernization-linkedin.png",
      "alt": "Legacy Software Modernization: Strategy, Benefits and Challenges. Maintain what works. Connect the tools. Upgrade one component. Replace in phases.",
      "width": 1200,
      "height": 630
    },
    "intro": "“We need to replace this system.”",
    "introBlocks": [
      {
        "type": "text",
        "text": "“Please don’t change the one part that always works.”"
      },
      {
        "type": "text",
        "text": "A founder could hear both in the same meeting. Imagine a manager approves a request in seconds, but the team doing the work still has to wait for someone to copy it into a second tool. The approval works. The delay starts after the manager clicks “Approve.”"
      }
    ],
    "sections": [
      {
        "heading": "Key factors",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "The right modernization strategy depends on where the work gets stuck."
          },
          {
            "type": "list",
            "items": [
              "Maintain the system if it meets the need, someone can support it, and changing it would offer little measurable benefit.",
              "Connect the tools if copying causes the delay and both systems can reliably exchange the request ID, approval status, and required details.",
              "Upgrade one component if the problem is isolated. A faster reporting module could help if the data is ready but the report arrives after the morning planning meeting.",
              "Replace in phases if core rules no longer fit the business or several essential components are becoming hard to maintain. Start with one request type to test the replacement."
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
            "text": "Watch what happens when an unusual request comes through. The employee copying it may also spot a missing approval and call the manager. Automating that handoff could let incomplete work through. When estimating the benefit, subtract the time those checks will still take."
          }
        ]
      },
      {
        "heading": "How Eldotz would resolve it",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "We’d follow one request with the person handling it, document what they check, and confirm which details each tool can exchange. Then we’d pilot one workflow using routine requests, corrections, and incomplete approvals."
          },
          {
            "type": "text",
            "text": "Before expanding, we’d ask the team to verify that each approved request arrived once with the right details, each exception reached a named reviewer, and every submission could be accounted for. We’d also check that staff could return open requests to the existing process without repeating completed work."
          },
          {
            "type": "text",
            "text": "At your next operations meeting, ask, “What slows us down, what must keep working, and how would we know the change helped?”"
          },
          {
            "type": "text",
            "text": "Message Eldotz with one workflow your team works around and what you’d like to improve."
          }
        ]
      }
    ],
    "socialImage": {
      "src": "/images/social/legacy-modernization-linkedin.png",
      "alt": "Legacy Software Modernization: Strategy, Benefits and Challenges. Maintain what works. Connect the tools. Upgrade one component. Replace in phases."
    },
    "twitterImage": {
      "src": "/images/social/legacy-modernization-x.png",
      "alt": "Legacy Software Modernization: Strategy, Benefits and Challenges. Maintain what works. Connect the tools. Upgrade one component. Replace in phases."
    }
  },
  {
    "slug": "fixed-price-vs-time-and-materials-software-development",
    "category": "Software & delivery",
    "label": "FIELD GUIDE 21",
    "title": "Fixed-Price vs Time and Materials Software Development: Which Model Fits Your Project?",
    "excerpt": "What does the quoted price actually tell you?",
    "readTime": "7 min read",
    "image": {
      "src": "/images/blog/fixed-price-vs-tm/linkedin-01.webp",
      "width": 1122,
      "height": 1402,
      "alt": "Fixed price fits testable, stable scope. Time and materials can fit changing priorities if spending is reviewed. Verify uncertain integrations first."
    },
    "intro": "One team offers to build your app for $30,000. Another estimates $24,000 and bills for time used. Which proposal gives you better control of your budget?",
    "introBlocks": [
      {
        "type": "text",
        "text": "Both offers are hypothetical. In fixed-price development, you agree on a price for defined work, subject to the proposal’s terms and assumptions. With time and materials (T&M), you pay for agreed time and applicable expenses at agreed rates. Changing the scope can change a fixed price because it changes what the supplier must deliver, while a T&M estimate limits spending only if you expressly agree on a cap."
      },
      {
        "type": "text",
        "text": "Give both teams the same customer request, expense claim or stock adjustment to walk through. Where does it start? Who acts on it? What record should exist when it ends? If one team stops at a confirmation screen and the other includes an update to your accounts system, you are pricing two different jobs."
      }
    ],
    "sections": [
      {
        "heading": "Key factors when choosing a model",
        "paragraphs": [],
        "blocks": [
          {
            "type": "table",
            "caption": "Fixed-price vs time and materials comparison",
            "rows": [
              [
                {
                  "text": "Factor"
                },
                {
                  "text": "Fixed price"
                },
                {
                  "text": "Time and materials"
                }
              ],
              [
                {
                  "text": "Scope clarity"
                },
                {
                  "text": "Describe the result closely enough to test it."
                },
                {
                  "text": "Rank the essentials so the team knows what to finish first."
                }
              ],
              [
                {
                  "text": "Estimate or commitment"
                },
                {
                  "text": "Check which deliverables the price commits the team to."
                },
                {
                  "text": "Ask which assumptions could move the estimated hours."
                }
              ],
              [
                {
                  "text": "Changes"
                },
                {
                  "text": "Get the price and schedule impact before authorising a change."
                },
                {
                  "text": "Ask what a new priority displaces and how it affects the forecast."
                }
              ],
              [
                {
                  "text": "Invoicing"
                },
                {
                  "text": "Check payment dates and whether each payment depends on acceptance."
                },
                {
                  "text": "Check the billing interval, hours by role and itemised expenses."
                }
              ],
              [
                {
                  "text": "Buyer involvement"
                },
                {
                  "text": "Name someone to supply inputs and sign off the agreed work."
                },
                {
                  "text": "Give someone authority to reorder or stop work between reviews."
                }
              ],
              [
                {
                  "text": "Evidence of progress"
                },
                {
                  "text": "Run the acceptance checks for each deliverable."
                },
                {
                  "text": "See working software and ask what the remaining budget will buy."
                }
              ]
            ],
            "header": true
          },
          {
            "type": "heading",
            "text": "Can we define “done” well enough to price it?"
          },
          {
            "type": "text",
            "text": "A mobile form is a good candidate for a fixed price if both sides can run the same checks. Agree on the fields, which are required, and where a submission goes. A supervisor should be able to submit a valid form, find the saved record, and see an error when a required field is blank."
          },
          {
            "type": "text",
            "text": "“Send approved forms to operations” sounds equally clear. But if the connection is undocumented, the team may know the business rule without knowing whether the receiving system acknowledges an update or silently drops it. A working screen proves little about that last step."
          },
          {
            "type": "heading",
            "text": "Can someone on our side make timely decisions?"
          },
          {
            "type": "text",
            "text": "Name a decision-maker and a backup. If test data or account access arrives late, a fixed-price milestone may move. The proposal should say whether a delay also attracts a restart charge. Under T&M, ask whether waiting time is billable and whether the team can switch to another agreed task while it waits. Get the same answers for a delayed approval."
          },
          {
            "type": "heading",
            "text": "Which part of the project is uncertain?"
          },
          {
            "type": "text",
            "text": "Separate discovery makes sense when one answer could materially change the build. Scope it around a question such as “Can we write an approval to the test system and read it back?” Agree what evidence you will receive. If the connection already works and the remaining task is a form with clear checks, pricing that task directly may be enough."
          },
          {
            "type": "heading",
            "text": "Which pricing conversation should you have?"
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/fixed-price-vs-tm/blog-01.webp",
              "width": 1300,
              "height": 495,
              "alt": "Pricing-model decision tree: clarify acceptance, test unknown dependencies, then discuss capped time and materials when priorities may change or a fixed price for agreed deliverables.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "Start with the first question. After clarifying scope or testing a dependency, run through the questions again."
          },
          {
            "type": "heading",
            "text": "Which model works for an MVP?"
          },
          {
            "type": "text",
            "text": "Either can work. If the minimum viable product is one agreed workflow, ask for a price to build and test that workflow. If the point is to learn which workflow people will use, consider funding one short T&M phase. Decide what users will try and what evidence would justify paying for another round."
          }
        ]
      },
      {
        "heading": "What happens to the price as hours change?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Assume both proposals cover the same deliverables. The T&M estimate is 240 hours at a single blended rate of $100 per hour. The fixed quote is $30,000. Assume no additional expenses in either figure. All figures are illustrative and do not represent Eldotz pricing."
          },
          {
            "type": "text",
            "text": "How the two proposals compare as hours change."
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/fixed-price-vs-tm/blog-02.webp",
              "width": 1300,
              "height": 530,
              "alt": "Illustrative chart: at $100 per hour, time and materials matches the $30,000 fixed quote at 300 hours.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "The fixed line assumes unchanged scope. Both proposals and all figures are hypothetical."
          },
          {
            "type": "text",
            "text": "At 200 hours, T&M costs $20,000. At 240 hours, it costs $24,000. The $6,000 difference from the fixed quote buys another 60 hours at the illustrative rate. At 300 hours, both prices are $30,000. At 340 hours, T&M costs $34,000, or $4,000 more than the fixed quote."
          },
          {
            "type": "text",
            "text": "That crossing point compares price only. Ask each team to identify who tests the release, what access and instructions you receive at handover, which expenses are extra and what post-launch support covers. If one proposal includes help with the first live run and the other ends at delivery, ask for the cost of bringing both to the same finish line."
          }
        ]
      },
      {
        "heading": "Limitations that can leave the buyer exposed",
        "paragraphs": [],
        "blocks": [
          {
            "type": "heading",
            "text": "Can a fixed-price software project go over budget?"
          },
          {
            "type": "text",
            "text": "Yes. Your total spend can rise if a necessary task was excluded or you approve a change. Ambiguous acceptance criteria make it harder to tell when a change is genuinely additional. Suppose “approval workflow” covers approving and declining a request. Your supervisors also need to return it for edits without losing its history. Ask, “Can we demonstrate all three outcomes, including resubmission of the same request, as part of acceptance?”"
          },
          {
            "type": "text",
            "text": "For exclusions, ask, “What would we still have to buy or do ourselves before the first supervisor can use this?” For change requests, ask, “If a check fails, how will we decide whether it is a defect covered by the quote or a change, and who signs off any extra price before work starts?”"
          },
          {
            "type": "heading",
            "text": "How can I control costs on a time and materials project?"
          },
          {
            "type": "text",
            "text": "Agree on a spending cap, a forecast at each review, and someone who can stop work. A forecast can drift while every invoice looks reasonable. Ask, “Given what you learned this week, how many hours remain for the essential workflow, and what changed since the last estimate?”"
          },
          {
            "type": "text",
            "text": "A timesheet can account for hours spent on approval screens while leaving you unsure whether anyone can complete an approval. Ask, “What can our supervisor try today using a sample request?” Then ask, “Who accepts the result, and where will we record any failed checks separately from approval of the hours?”"
          },
          {
            "type": "text",
            "text": "A cap limits authorised spending under the agreed terms. It leaves open how much will be usable when the money runs out. Ask, “How early will you warn us that the feature may be unfinished, and who can choose to stop, narrow the release or authorise more work?” Decide what you would keep first. A complete approval path may be worth more to operations than several half-built screens."
          }
        ]
      },
      {
        "heading": "Questions to send both suppliers",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Send the same example request with these six questions. Paste the replies side by side, keeping the suppliers’ wording. Use the last column to flag anything that would change the comparison or needs to go into the proposal."
          },
          {
            "type": "table",
            "caption": "Questions to compare supplier proposals",
            "rows": [
              [
                {
                  "text": "Question"
                },
                {
                  "text": "Fixed-price answer"
                },
                {
                  "text": "T&M answer"
                },
                {
                  "text": "What we still need clarified"
                }
              ],
              [
                {
                  "text": "Which steps will you deliver for this request, which steps are excluded, and what test will we run to accept it?"
                },
                {
                  "text": ""
                },
                {
                  "text": ""
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "What triggers an extra charge, how is it calculated, and whose written approval do you need before incurring it?"
                },
                {
                  "text": ""
                },
                {
                  "text": ""
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "At each review, what can our staff try, with what sample data, and how will you show which checks passed?"
                },
                {
                  "text": ""
                },
                {
                  "text": ""
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "How will you forecast the cost to finish the agreed workflow, including expenses, and explain changes since the previous review?"
                },
                {
                  "text": ""
                },
                {
                  "text": ""
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "What access, data and decisions do you need from us, by when, and what does a delay do to price and schedule?"
                },
                {
                  "text": ""
                },
                {
                  "text": ""
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "At our budget limit, what happens to unfinished work, what will you hand over, and who decides whether to stop, narrow scope or spend more?"
                },
                {
                  "text": ""
                },
                {
                  "text": ""
                },
                {
                  "text": ""
                }
              ]
            ],
            "header": true
          },
          {
            "type": "text",
            "text": "Read the answers as a pair. If one supplier promises a demonstration and the other promises a tested release, ask both whether your staff can run the same sample request themselves. That answer gives a colleague something concrete to compare at sign-off."
          }
        ]
      },
      {
        "heading": "How Eldotz would match the commercial model to the work",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "We’re a startup focused on B2B mobile apps and workflow automation. Suppose you ask us for a mobile approval app connected to your operations system. You have agreed the screens and approval rules. Nobody has checked whether the existing system reliably receives the final decision."
          },
          {
            "type": "text",
            "text": "We’d ask to see one request from submission to completion, the agreed screen designs, a sample operations record and any integration notes. We’d document who provides test access, which system owns the final status and what a supervisor should see when delivery fails."
          },
          {
            "type": "text",
            "text": "With permission, we’d send one approval to a test account and read back the status against the original request ID. Then we’d repeat the update after a simulated lost acknowledgement and check for a duplicate. We’d record what arrived and what the app could confirm. A successful trial would give us evidence for those cases. We’d still identify any important differences between test and live conditions."
          },
          {
            "type": "text",
            "text": "If the connection is verified and the acceptance checks are stable, we could propose a fixed price for that workflow. If supervisors still need to try different ways of returning a request, we could instead discuss a time-boxed T&M phase with an agreed spending limit. We’d demonstrate the options with a sample request and ask users to try them before deciding together whether to build one, revise it or stop."
          },
          {
            "type": "text",
            "text": "You’d receive a scope summary naming the screens, rules and update we had priced, plus exclusions and open questions with owners. We’d recommend a review point tied to the evidence, such as the first end-to-end test with a supervisor. If the update failed, the open question would be how to deliver it reliably. Quoting the full build would have to wait."
          }
        ]
      },
      {
        "heading": "What to ask before choosing a proposal",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "The hypothetical $30,000 quote offers useful certainty if it buys a result your staff can accept and the assumptions hold. The $24,000 estimate could justify proceeding if you can review working software, see the cost to finish and intervene before spending exceeds your authority. If neither team can say whether a successful update in the operations system is part of delivery, neither price is ready for a decision."
          },
          {
            "type": "text",
            "text": "Send both suppliers the same core workflow and ask, “What can you commit to today, what are you estimating, and what would require my approval before the cost increases?”"
          },
          {
            "type": "text",
            "text": "If you’d like to discuss it with Eldotz, share the workflow you want to build, the budget constraint you need to respect and the part you’re least certain about. A short description of one real request is enough to start."
          }
        ]
      }
    ],
    "shortVersion": {
      "title": "One team offers to build your app for $30,000. Another estimates $24,000 and bills for time used. Which proposal gives you better control of your budget?",
      "paragraphs": [],
      "blocks": [
        {
          "type": "text",
          "text": "Both figures are hypothetical. A fixed price gives you an agreed price for defined work, subject to the proposal’s assumptions. With time and materials (T&M), you pay for time used and agreed expenses. A scope change can move the fixed price. A T&M estimate becomes a spending limit only when you agree to a cap."
        },
        {
          "type": "text",
          "text": "Suppose both proposals cover the same deliverables, with no extra expenses. At $100 an hour, the $24,000 estimate buys 240 hours. At 300 hours, the two prices meet. At 340 hours, T&M costs $34,000. Before drawing a conclusion, check that both offers include the same testing, handover, and post-launch support."
        }
      ],
      "sections": [
        {
          "heading": "I’d start the decision with three questions:",
          "paragraphs": [],
          "blocks": [
            {
              "type": "list",
              "items": [
                "Can we test what “done” means? An “approval workflow” might let a manager approve or decline a request. If your team also needs to return it for edits, ask both suppliers to include that step in the acceptance test.",
                "What do we still need to learn? If the screens are agreed but nobody knows whether your operations system reliably receives an update, test that connection before pricing the full build. If users still need to try different workflows, a short T&M phase with a cap and a demonstration can give you evidence for the next decision.",
                "Who can act before the money runs out? At each review, ask to see a working request, the spend to date and the forecast to finish. Agree who can stop work, narrow the scope or approve more spending if a feature is unfinished."
              ]
            },
            {
              "type": "text",
              "text": "The $30,000 quote offers useful certainty when everyone agrees what will pass acceptance. The $24,000 estimate could make sense when you can review progress and adjust priorities within your budget."
            },
            {
              "type": "text",
              "text": "Send both suppliers the same workflow and ask: “What can you commit to today, what are you estimating, and what would require my approval before the cost increases?”"
            },
            {
              "type": "text",
              "text": "If you’d like to talk it through with Eldotz, share one real workflow, your budget constraint and the part you’re least sure about."
            }
          ]
        }
      ]
    },
    "socialImage": {
      "src": "/images/social/fixed-price-vs-tm-linkedin.png",
      "alt": "Fixed-Price vs Time and Materials Software Development: Which Model Fits Your Project?. Fixed price fits testable, stable scope. Time and materials can fit changing priorities if spending is reviewed. Verify uncertain integrations first."
    },
    "twitterImage": {
      "src": "/images/social/fixed-price-vs-tm-x.png",
      "alt": "Fixed-Price vs Time and Materials Software Development: Which Model Fits Your Project?. Fixed price fits testable, stable scope. Time and materials can fit changing priorities if spending is reviewed. Verify uncertain integrations first."
    }
  },
  {
    "slug": "api-integration-and-business-system-automation",
    "category": "Operations & software",
    "label": "FIELD GUIDE 22",
    "title": "API Integration and Business System Automation: A Complete Guide",
    "excerpt": "Two systems are connected. What work can the team actually stop doing?",
    "readTime": "7 min read",
    "image": {
      "src": "/images/blog/api-integration/linkedin-01.webp",
      "width": 1254,
      "height": 1254,
      "alt": "A record is approved, details are checked, and the next system receives and confirms the result. Exceptions go to human review."
    },
    "intro": "If an approved order already contains the customer, amount, and payment terms, why does someone have to type them into the finance system again?",
    "introBlocks": [
      {
        "type": "text",
        "text": "An application programming interface (API) is a set of rules one system can use to request information or an action from another. In this hypothetical workflow, integration lets the CRM send order details to finance. Automation decides when to create a draft invoice, which details to check and who gets the order if a check fails."
      },
      {
        "type": "text",
        "text": "Watch the person doing the typing. They may recognize that a customer reference is missing or that a familiar buyer has requested unusual payment terms. A connector might copy every field faithfully and still lose that judgment. The job worth removing is re-entry. Finance still needs a person to resolve exceptions and approve the invoice before it is issued."
      }
    ],
    "sections": [
      {
        "heading": "What happens between a trigger and a completed handoff?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "image",
            "image": {
              "src": "/images/blog/api-integration/blog-01.webp",
              "width": 1300,
              "height": 312,
              "alt": "Integration handoff: trigger, validate fields, check for duplicates, perform the action, confirm, and reconcile. Send missing fields to a finance reviewer.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "A handoff ends when the source and destination agree. Decide who takes over when a record fails a check."
          }
        ]
      },
      {
        "heading": "Key factors when designing the first automation",
        "paragraphs": [],
        "blocks": [
          {
            "type": "heading",
            "text": "Which handoff is worth automating?"
          },
          {
            "type": "text",
            "text": "Start with frequent work whose rules the team can explain and whose mistakes it can catch before they affect a customer. Sample a normal week. Count approved orders, time the handoff and mark each order someone sets aside. Ask what would happen if the wrong customer were billed or an exception sat overnight."
          },
          {
            "type": "text",
            "text": "A high count helps only if enough records can follow the same path. If finance sees a handful of orders each month and most delays come from sales leaving the customer reference blank, make that field mandatory on a shared order template. Check whether the delay disappears before commissioning software."
          },
          {
            "type": "heading",
            "text": "Illustrative calculation: how much staff time could this recover?"
          },
          {
            "type": "text",
            "text": "Start with 300 orders a month × 6 minutes of current handling, including review, or 1,800 minutes. With automation, allow 2 minutes per order for routine review (600 minutes), an extra 10 minutes for each of 30 exceptions (300 minutes), and 120 minutes for monthly reconciliation. That leaves 780 minutes, or 13 hours a month, available for other work."
          },
          {
            "type": "text",
            "text": "In this estimate, the time spent reviewing every order matters most. One extra review minute per order cuts the result to 8 hours a month. Time a representative batch with finance. Recovered hours describe capacity. Budget separately for one-off implementation and for recurring platform fees, monitoring and support. Only count cash savings if an actual expense will fall."
          },
          {
            "type": "heading",
            "text": "How quickly must the data move?"
          },
          {
            "type": "text",
            "text": "Work backwards from the last moment finance can review a draft. If approvals close at 3 p.m. and finance issues invoices at 5 p.m., an hourly transfer could leave an hour for review. Agree which run picks up orders approved at the boundary. If orders approved at 4:45 p.m. must go out that day, the next hourly run may arrive too late."
          },
          {
            "type": "text",
            "text": "A webhook is a notification sent when an event occurs. It can start the handoff as soon as the CRM reports approval. Agree how finance will find a missed notification and what happens after the cut-off. Faster delivery still leaves someone responsible for the review.",
            "link": {
              "text": "GitHub’s guide to webhooks",
              "url": "https://docs.github.com/en/webhooks/about-webhooks"
            }
          },
          {
            "type": "heading",
            "text": "Which system owns each field and decision?"
          },
          {
            "type": "text",
            "text": "Assign one authority to each value. Here the CRM owns the order reference and the approved commercial terms. Finance owns the billing customer identifier and assigns the invoice number when its process calls for one. Keep a verified link between the CRM account and the finance customer. Copy the approved payment terms onto the draft and route any conflict with finance rules for review."
          },
          {
            "type": "text",
            "text": "If sales changes an approved order after a draft exists, flag that draft and show finance the old and new values. In this workflow, the sales manager reapproves changed commercial terms and the finance lead authorizes the draft correction. Preserve the link to the original order. Issuing the invoice remains a separate human decision."
          },
          {
            "type": "heading",
            "text": "When do we need a custom API integration?"
          },
          {
            "type": "text",
            "text": "Consider custom work when the authorized APIs support the handoff but available tools cannot carry out a required check or give staff a safe way to resolve failures. Ask each supplier to walk one rejected order all the way back to a correct draft. A field-mapping demonstration covers only the easy part."
          },
          {
            "type": "table",
            "caption": "Integration options and ownership",
            "rows": [
              [
                {
                  "text": "Approach"
                },
                {
                  "text": "Best fit"
                },
                {
                  "text": "What to verify"
                },
                {
                  "text": "Ongoing responsibility"
                }
              ],
              [
                {
                  "text": "Built-in connector"
                },
                {
                  "text": "Standard draft creation with little configuration."
                },
                {
                  "text": "Rule it out if finance cannot see and resolve failed records."
                },
                {
                  "text": "Finance owns the queue. An administrator maintains settings and access."
                }
              ],
              [
                {
                  "text": "Automation platform"
                },
                {
                  "text": "Several explicit rules that staff can maintain."
                },
                {
                  "text": "Rule it out if a repeated event can create a second draft with no reliable check."
                },
                {
                  "text": "Name an owner for rules, usage costs and recovery."
                }
              ],
              [
                {
                  "text": "Custom integration"
                },
                {
                  "text": "A required check or recovery step needs dedicated logic."
                },
                {
                  "text": "Rule it out if the necessary write action is unavailable even with approved access."
                },
                {
                  "text": "Assign a technical owner for code, monitoring and vendor changes."
                }
              ]
            ],
            "header": true
          },
          {
            "type": "heading",
            "text": "Which integration approach fits this workflow?"
          },
          {
            "type": "image",
            "image": {
              "src": "/images/blog/api-integration/blog-02.webp",
              "width": 1300,
              "height": 438,
              "alt": "Choose a built-in connector, automation platform, or custom integration after confirming access, assigning owners, and testing failure handling.",
              "diagram": true
            }
          },
          {
            "type": "text",
            "text": "Start with what your account can do. At each tool decision, require proof that the earlier checks still hold."
          }
        ]
      },
      {
        "heading": "Limitations when both APIs are working",
        "paragraphs": [],
        "blocks": [
          {
            "type": "heading",
            "text": "Can our account perform the exact action?"
          },
          {
            "type": "text",
            "text": "Prove that the intended account can create a draft and leave it unissued. Seeing a list of invoices proves only that the account can read them. Check current vendor documentation for the subscription, permissions, vendor approval and usage limits that apply. Then test with authorized access and representative test data. Ask, “Can you show our finance lead the resulting draft and the permission used to create it?”"
          },
          {
            "type": "heading",
            "text": "What if customer names or identifiers disagree?"
          },
          {
            "type": "text",
            "text": "Hold the order for review if its billing identity is uncertain. Two branches can share a trading name while paying from different accounts. Matching the first name in a search could put a draft on the wrong ledger. Ask, “Who may confirm a new customer match, and where is that decision recorded for next time?” In this workflow the finance reviewer verifies the billing account before releasing the order."
          },
          {
            "type": "heading",
            "text": "How will we tell the difference between a missing invoice and a missing confirmation?"
          },
          {
            "type": "text",
            "text": "Look for the draft under the original order reference before retrying. Finance may have saved it just before the connection dropped. Repeating the create request without checking can leave two apparently valid drafts. Where the destination supports it, use the same unique request key on retries so it can recognize the original action. If the outcome remains unclear, hold the order for investigation.",
            "link": {
              "text": "Amazon Builders’ Library on safe retries",
              "url": "https://aws.amazon.com/builders-library/making-retries-safe-with-idempotent-APIs/"
            }
          },
          {
            "type": "heading",
            "text": "How do we know an integration is working?"
          },
          {
            "type": "text",
            "text": "Reconcile each approved order to one draft or one visible exception. A dashboard of successful requests cannot tell finance which approved order never entered the queue. Show the last successful run, oldest unresolved record, failure reason and assigned reviewer. Ask, “Who learns about an expired credential, a vendor change or a usage limit before the backlog misses cut-off?”"
          },
          {
            "type": "text",
            "text": "Send technical alerts to the integration owner and overdue records to the finance lead. A routine alert can carry a case reference, reason and a link that requires sign-in. Keep customer details, payment terms and credentials out of email and chat notifications."
          }
        ]
      },
      {
        "heading": "Map one handoff before you automate it",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "Fill in the last column with the person who prepares drafts and the person who approves them. If they give different answers, take one real order and ask each person to show where they would stop."
          },
          {
            "type": "table",
            "caption": "Business handoff worksheet",
            "rows": [
              [
                {
                  "text": "Decision"
                },
                {
                  "text": "Example answer"
                },
                {
                  "text": "Our workflow"
                }
              ],
              [
                {
                  "text": "Trigger"
                },
                {
                  "text": "An order of the agreed type changes to approved in the CRM."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Source of truth"
                },
                {
                  "text": "CRM owns the order and terms. Finance owns the billing account and invoice number."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Required fields"
                },
                {
                  "text": "Order reference, verified customer ID, amount, currency and approved payment terms."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Approval owner"
                },
                {
                  "text": "Finance lead reviews the draft and authorizes issue."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Duplicate check"
                },
                {
                  "text": "Link the order reference to one finance draft ID. Investigate uncertain outcomes before retrying."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Exception owner"
                },
                {
                  "text": "Maya, the designated finance reviewer, resolves missing references before cut-off."
                },
                {
                  "text": ""
                }
              ],
              [
                {
                  "text": "Evidence of completion"
                },
                {
                  "text": "The approved order matches one correct draft. Exceptions have an owner and a recorded disposition."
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
        "heading": "How Eldotz would take a workflow from review to pilot",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "We’re a startup focused on B2B mobile apps and workflow automation. For this CRM-to-finance handoff, we’d begin at the desk where someone prepares the draft."
          },
          {
            "type": "heading",
            "text": "Discovery and feasibility"
          },
          {
            "type": "text",
            "text": "We’d watch a straightforward order and ask to see one the operator would refuse. Both might have a payment-terms field filled in, yet only one has approval for extended terms. We’d turn that distinction into a workflow map showing the decision, its owner and where the order waits."
          },
          {
            "type": "text",
            "text": "We’d check documentation, account permissions and limits, then test the most uncertain assumption with authorized test data. Can the finance account create a draft under an external order reference and retrieve it afterwards? Our short feasibility assessment would record the evidence and any remaining unknowns. If a built-in connector passes the same checks, we’d recommend using it. If nobody can verify customer matches, we’d postpone automation until finance assigns an owner."
          },
          {
            "type": "heading",
            "text": "What should the pilot demonstrate before launch?"
          },
          {
            "type": "text",
            "text": "We’d limit the pilot to one agreed order type and create drafts only. We’d ask finance to run three acceptance checks with us and keep the order reference and observed result for each."
          },
          {
            "type": "text",
            "text": "Approve a complete order. Find exactly one draft with the expected customer, amount, currency and terms. Confirm it remains unissued."
          },
          {
            "type": "text",
            "text": "Deliver the same approval notification again. Find the original draft under the same reference and confirm the draft count stays at one."
          },
          {
            "type": "text",
            "text": "Approve an order with its customer reference missing. Find it in Maya’s review queue with the reason, and confirm no draft was created."
          },
          {
            "type": "heading",
            "text": "Rollout and support"
          },
          {
            "type": "text",
            "text": "We’d name the post-launch owners and agree when finance compares approved orders with draft IDs. An unexplained duplicate would pause new automated writes. Finance could claim each outstanding order in a shared register, check for an existing draft and record any draft it creates manually. Before restarting, we’d reconcile that register and exclude completed orders from replay."
          },
          {
            "type": "text",
            "text": "We’d propose expanding to another order type only after finance can explain every pilot order at cut-off and resolve exceptions without developer help."
          }
        ]
      },
      {
        "heading": "What should a business do first?",
        "paragraphs": [],
        "blocks": [
          {
            "type": "text",
            "text": "This week, sit with the person who transfers the data and ask, “Which record would you refuse to process, and how do you know?” Write their answer beside the field or approval they check. That gives you a rule to test, a reason to stop and a person to consult when the next order breaks the rule."
          },
          {
            "type": "text",
            "text": "If you’d like to discuss a handoff with Eldotz, share the two systems involved, what your team copies between them and one exception someone handles manually today. That’s enough to start the conversation."
          }
        ]
      }
    ],
    "shortVersion": {
      "title": "Why your business tools should talk to each other",
      "paragraphs": [],
      "blocks": [
        {
          "type": "text",
          "text": "If sales has already entered the customer, amount, and payment terms, why does finance have to type them again?"
        },
        {
          "type": "text",
          "text": "Suppose an approved CRM order needs to become a draft invoice. An API lets the tools exchange information. Automation determines when to create the draft, which checks it must pass, and who handles an exception."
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
                "Value. Multiply monthly order volume by the minutes finance spends on each handoff today. Subtract the time finance will still need to review drafts and resolve exceptions.",
                "Ownership and timing. Agree which system owns the approved order details. Would a scheduled transfer leave finance enough review time before its daily cut-off, or must each approval arrive immediately?",
                "Choice of tool. Check whether the built-in connector can create drafts and show failed records. Consider an automation platform for extra rules or a custom integration if neither tool handles a required check."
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
              "text": "With a missing customer reference, guessing a match by name could put the draft on the wrong account. A different problem arises if finance creates the draft but its confirmation never reaches the CRM. Retrying blindly could create a duplicate."
            },
            {
              "type": "text",
              "text": "Ask: “How will we tell the difference between a missing invoice and a missing confirmation?”"
            }
          ]
        },
        {
          "heading": "How Eldotz would handle it",
          "paragraphs": [],
          "blocks": [
            {
              "type": "text",
              "text": "We’d watch the handoff and ask finance to show us one order they’d refuse to process. We’d check API permissions and test the uncertain step before recommending a tool."
            },
            {
              "type": "text",
              "text": "In a small pilot, we’d show finance three results. One approved order creates one correct draft. Repeating the notification creates no second draft. An order with a missing reference goes to a named reviewer. Finance keeps control of issuing the invoice."
            },
            {
              "type": "text",
              "text": "After launch, finance would compare approved order references with draft IDs at cut-off. Any order without a matching draft or an open exception needs investigation."
            },
            {
              "type": "text",
              "text": "Today, ask the person copying the data what they check before passing it on. If you’d like to discuss that workflow, message Eldotz with the two tools involved and the handoff you want to improve."
            }
          ]
        }
      ]
    },
    "socialImage": {
      "src": "/images/social/api-integration-linkedin.png",
      "alt": "API Integration and Business System Automation: A Complete Guide. A record is approved, details are checked, and the next system receives and confirms the result. Exceptions go to human review."
    },
    "twitterImage": {
      "src": "/images/social/api-integration-x.png",
      "alt": "API Integration and Business System Automation: A Complete Guide. A record is approved, details are checked, and the next system receives and confirms the result. Exceptions go to human review."
    }
  }
];
