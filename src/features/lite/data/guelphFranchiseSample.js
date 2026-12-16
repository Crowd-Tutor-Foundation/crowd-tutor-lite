import ep2M1HookAudio from '../assets/audio/ep2-m1-hook.mp3';
import ep2TrailerAudio from '../assets/audio/ep2-trailer.mp3';
// Auto-generated via gemini-4-hydrogen Writers' Room + 3x3 difficulty bank + gemini-3.8-flash-tts (en-CA)
export const GUELPH_FRANCHISE_DEMO = {
  "schemaVersion": "2.1.0",
  "locale": "en-CA",
  "targetAge": "University undergraduate (18+)",
  "contentRating": "PG",
  "contentWarnings": [
    "Colonial land displacement",
    "Historical executions & sectarian conflict (referenced)",
    "Alcohol & Prohibition smuggling lore"
  ],
  "packageId": "guelph-radial-gamble-demo",
  "version": 1,
  "title": "The Radial Gamble: Power, Limestone & Secrets of Downtown Guelph",
  "subtitle": "2 Flagship Episodes · Grounded Documentary Demo (en-CA)",
  "isDemo": true,
  "overviewTrailer": {
    "audioUrl": ep2TrailerAudio,
    "headline": "Why Gamble Everything on a European Fan in the Bush?",
    "hookQuestion": "How did one unauthorized 1827 tree-felling spark downtown Guelph's street geometry—and separate hard history from Al Capone tunnel legends?",
    "teaserBeats": [
      "Walk Wyndham Street's daring radial spine from the Speed River to St. George's Square.",
      "Test your eye on the blind map before uncovering what London never approved.",
      "Separate verified archives from local Prohibition smuggling rumours beneath the Albion."
    ],
    "keyTakeaways": [
      "Trace John Galt's 1827 fan blueprint and the power struggle behind Wyndham Street.",
      "Distinguish confirmed historical evidence from unverified local legends."
    ],
    "estimatedMinutes": 12,
    "cliffhanger": "Step into April 23, 1827—the rain is falling, and the axe is already swinging."
  },
  "dropboxUrl": null,
  "telemetryRecipients": [],
  "concepts": [
    {
      "id": "ent-john-galt",
      "nodeKind": "micro",
      "entityType": "person",
      "title": "John Galt",
      "summary": "Scottish novelist and Canada Company superintendent who founded Guelph in 1827 with bold, artistic ambition.",
      "activities": [
        {
          "id": "ent-john-galt-m1",
          "conceptId": "ent-john-galt",
          "phase": "meaningful",
          "type": "info",
          "title": "Meet John Galt",
          "prompt": "Before stepping into muddy Upper Canada bush in 1827, John Galt was already a celebrated Scottish novelist with a storyteller's eye for drama. Acting as superintendent for a British land firm, he pictured a grand, European-style town rising out of the forest rather than a rough timber camp.",
          "callouts": [
            "Scottish novelist and town founder",
            "Founded Guelph on April 23, 1827"
          ]
        },
        {
          "id": "ent-john-galt-a1",
          "conceptId": "ent-john-galt",
          "phase": "active",
          "type": "quiz",
          "title": "Quick Check: John Galt",
          "prompt": "What unusual background did John Galt bring to founding Guelph?",
          "options": [
            {
              "id": "a",
              "label": "He was a celebrated novelist who envisioned a grand, scenic town."
            },
            {
              "id": "b",
              "label": "He was a lifelong military engineer trained in frontier forts."
            },
            {
              "id": "c",
              "label": "He was a local fur trader born along the Speed River."
            }
          ],
          "correctOptionId": "a",
          "feedbackByOptionId": {
            "a": "Spot on! Galt's literary imagination shaped how he pictured Guelph before a single street was cleared.",
            "b": "Not quite—Galt was a writer and company administrator, not a military fort engineer.",
            "c": "Actually, Galt came from Scotland to oversee British settlement in Upper Canada."
          }
        }
      ]
    },
    {
      "id": "ent-canada-company",
      "nodeKind": "micro",
      "entityType": "org",
      "title": "The Canada Company",
      "summary": "A British-backed land development firm that bought vast tracts of Upper Canada to sell to settlers.",
      "activities": [
        {
          "id": "ent-canada-company-m1",
          "conceptId": "ent-canada-company",
          "phase": "meaningful",
          "type": "info",
          "title": "Meet the Canada Company",
          "prompt": "Imagine a private British real estate venture buying over a million acres of forest in Upper Canada to turn wilderness into profitable towns and farms. The Canada Company hired agents like John Galt to survey roads, clear lots, and attract new settlers—while its London directors watched the budget closely.",
          "callouts": [
            "British-backed land development firm",
            "Expected practical, profitable settlement plans"
          ]
        },
        {
          "id": "ent-canada-company-a1",
          "conceptId": "ent-canada-company",
          "phase": "active",
          "type": "quiz",
          "title": "Quick Check: The Canada Company",
          "prompt": "Why did the Canada Company send John Galt to Upper Canada?",
          "options": [
            {
              "id": "a",
              "label": "To establish a royal naval shipyard on Lake Ontario."
            },
            {
              "id": "b",
              "label": "To survey land, build towns, and attract settlers for the company."
            },
            {
              "id": "c",
              "label": "To map Indigenous trade routes without building settlements."
            }
          ],
          "correctOptionId": "b",
          "feedbackByOptionId": {
            "a": "No—the Canada Company was a land settlement business focused inland, not a naval operation.",
            "b": "Exactly! The company needed thriving towns and farms to turn a profit on its Upper Canada land.",
            "c": "Not quite—its whole mission was clearing lots and bringing in settlers."
          }
        }
      ]
    },
    {
      "id": "ent-speed-river",
      "nodeKind": "micro",
      "entityType": "place",
      "title": "The Speed River",
      "summary": "The winding river that gave early Guelph water power, natural drainage, and a scenic edge for its street plan.",
      "activities": [
        {
          "id": "ent-speed-river-m1",
          "conceptId": "ent-speed-river",
          "phase": "meaningful",
          "type": "info",
          "title": "Meet the Speed River",
          "prompt": "Long before stone buildings stood in Guelph, the Speed River carved a clear path through thick cedar and hardwood forest. For early builders, that flowing current meant water to power sawmills and gristmills, plus a natural landmark to anchor a brand-new town.",
          "callouts": [
            "Anchored Guelph's 1827 founding site",
            "Provided essential water power for early mills"
          ]
        },
        {
          "id": "ent-speed-river-a1",
          "conceptId": "ent-speed-river",
          "phase": "active",
          "type": "quiz",
          "title": "Quick Check: The Speed River",
          "prompt": "Why was the Speed River so important to Guelph's founding site?",
          "options": [
            {
              "id": "a",
              "label": "It offered water power for mills and a natural anchor for the town."
            },
            {
              "id": "b",
              "label": "It froze year-round, making winter sledding easier."
            },
            {
              "id": "c",
              "label": "It was deep enough for transatlantic ocean ships."
            }
          ],
          "correctOptionId": "a",
          "feedbackByOptionId": {
            "a": "Right! Flowing water powered the mills that turned logs into lumber and grain into flour.",
            "b": "Not at all—flowing water for mills and transport was the real draw.",
            "c": "The Speed is a modest inland river, far too small for ocean vessels."
          }
        }
      ]
    },
    {
      "id": "ent-st-georges-square",
      "nodeKind": "micro",
      "entityType": "place",
      "title": "St. George's Square",
      "summary": "The central civic hub of downtown Guelph where major streets converge like spokes on a wheel.",
      "activities": [
        {
          "id": "ent-st-georges-square-m1",
          "conceptId": "ent-st-georges-square",
          "phase": "meaningful",
          "type": "info",
          "title": "Meet St. George's Square",
          "prompt": "Stand in St. George's Square today and you can still feel the heart of John Galt's original vision: streets angle inward toward a lively open gathering space instead of passing in rigid, identical boxes. Designed as Guelph's civic stage, it linked the riverbanks to the town's public buildings and shops.",
          "callouts": [
            "Central focal point of downtown Guelph",
            "Meeting place where radial streets converge"
          ]
        },
        {
          "id": "ent-st-georges-square-a1",
          "conceptId": "ent-st-georges-square",
          "phase": "active",
          "type": "quiz",
          "title": "Quick Check: St. George's Square",
          "prompt": "What role does St. George's Square play in Guelph's layout?",
          "options": [
            {
              "id": "a",
              "label": "It sits at the far edge of town as an industrial railway yard."
            },
            {
              "id": "b",
              "label": "It serves as the central hub where Guelph's angled streets meet."
            },
            {
              "id": "c",
              "label": "It is a quiet side alley built decades after the town was gridded."
            }
          ],
          "correctOptionId": "b",
          "feedbackByOptionId": {
            "a": "Not quite—it sits right at the historic heart of downtown Guelph.",
            "b": "You got it! Everything in the downtown fan radiates outward from St. George's Square.",
            "c": "Actually, it was planned from the very beginning as the town's centrepiece."
          }
        }
      ]
    },
    {
      "id": "ent-radial-street-plan",
      "nodeKind": "micro",
      "entityType": "principle",
      "title": "Radial Street Plan vs. Frontier Grid",
      "summary": "An urban layout that fans streets outward from a central focal point rather than using a uniform checkerboard grid.",
      "activities": [
        {
          "id": "ent-radial-street-plan-m1",
          "conceptId": "ent-radial-street-plan",
          "phase": "meaningful",
          "type": "info",
          "title": "Meet the Radial Street Plan",
          "prompt": "Most pioneer towns in North America used a simple checkerboard grid because straight, square blocks were fast to survey and easy to sell. A radial plan takes the opposite approach, fanning avenues out from a central plaza like sunlight or a handheld fan to create dramatic views and a grand European feel.",
          "callouts": [
            "Checkerboard grids prioritized speed and uniform lots",
            "Radial fans prioritized sightlines and a central gathering hub"
          ]
        },
        {
          "id": "ent-radial-street-plan-a1",
          "conceptId": "ent-radial-street-plan",
          "phase": "active",
          "type": "quiz",
          "title": "Quick Check: Radial vs. Grid",
          "prompt": "Why did frontier companies usually prefer a checkerboard grid over a radial fan?",
          "options": [
            {
              "id": "a",
              "label": "Uniform square lots were simpler and cheaper to survey and sell."
            },
            {
              "id": "b",
              "label": "Checkerboard grids prevented horses from turning corners."
            },
            {
              "id": "c",
              "label": "Radial streets could only be built on mountaintops."
            }
          ],
          "correctOptionId": "a",
          "feedbackByOptionId": {
            "a": "Exactly! Practical, uniform grids saved surveying time and made every lot an easy rectangle to price.",
            "b": "Not quite—horses handled angled corners fine; the real reason was cost and surveying simplicity.",
            "c": "Radial plans work on flat or gently sloping ground too—they just take extra surveying care."
          }
        }
      ]
    },
    {
      "id": "ep-wyndham-street",
      "prerequisites": ["ent-john-galt","ent-canada-company","ent-speed-river","ent-st-georges-square","ent-radial-street-plan"],
      "title": "Wyndham Street: The Novelist's Unauthorized Fan Blueprint",
      "season": 1,
      "tier": 1,
      "legendOrMysteryTag": "disputed"
    },
    {
      "id": "ep-prohibition-tunnels-albion",
      "title": "Underground Rumors: Smuggling Tunnels, Al Capone, and the Albion Ghost",
      "season": 2,
      "tier": 2,
      "legendOrMysteryTag": "local_legend_unverified",
      "prerequisites": [
        "ep-wyndham-street"
      ]
    }
  ],
  "episodes": [
    {
      "id": "ep-wyndham-street",
      "season": 1,
      "title": "Wyndham Street: The Novelist's Unauthorized Fan Blueprint",
      "coldOpen": "On April 23, 1827, rain-soaked axes felled a Speed River maple as John Galt defied London, pacing out an unauthorized radial boulevard and crescent Market Square.",
      "cliffhanger": "Even if Charles Prior's hand-on-the-stump legend is disputed, Galt's unauthorized radial hub left one urgent question: how would wagons and settlers cross the river to reach it?",
      "legendOrMysteryTag": "disputed",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=Wyndham%20Street%20North%20Guelph%20Ontario",
      "sources": [
        {
          "title": "City of Guelph Downtown Heritage Conservation District Study",
          "uri": "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEc_8p1UVbYgN0eHycRRn3_afxle5XfT76Rlx0al9qhloKmBDCA5vakxFPUPxGdUZKYwB4pnFhCr-ny6C0-D4mBxcxWiJDB9lHJxDi1gE9yRzC7jf-7fsY3OnE0equNj28X9d1NyWKfzqFRfsAILrA9PcqqbXef0d0lERM9ViKBngHoKnRz2ptW7Vj01_Mms7vAHjHa"
        },
        {
          "title": "Cameron Shelley (citing Gilbert Stelter) — Planning of Guelph",
          "uri": "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGKA6yeEjM7W-uP7pC_lVK7DKGGSO2_nCiujTzJqHGjmuDFZ73HSLvuaRjeAVT0SMVIHX_AG1c2GWxYMJXXoMRvRd-SfagDY3PlSdX6BQKEWk0XrWPi40YsRxmH45UgckLKygYg9RNA1Y-wPYzJAycpaXVAUeqZfXpdeSydWngY1dL0CvW3ZHkg0sDwcLUhVYWzKxz5u_XNDRiURyk102H9tx4KT2NGo68QcPIV6Ve-JnkKz3B4AbHzWYcbdMTvN3suDuLM-LS9a7sdhLr7"
        },
        {
          "title": "City of Guelph Staff Report on Guelph's Founding Plan",
          "uri": "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEpCXECAVrm5uX93gAbMcH4ym0M8SqLhlaNAxqBhOWNnWoyr5Y5n8-WTPqhc7WAtxuSGNnPjIVwuAPQQQWRGBZwpO8V43FM14pOlZQEC2Ui7EHpPx9n6Z2SgZTTrPn1i4KvKgh-M_pIzfpfdPNPXpG3bUEJScTZw_XZ_EFb0A=="
        },
        {
          "title": "GuelphToday — Historic Downtown Lore & Evidence",
          "uri": "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGLudgE0gzLl13mLbosMZxZjY6ciXBITeEvPbvsVkeZrsTG7y1pd5D12pYVPxqjz5jC1mxK1jDR55YNWGZPfi-0WFemhFBvvoDqmGsfSQzykP6kc9VIXaUehoAWNEeWjUq1FyQyyoJTv3MM_KTznF3CyKwowS43qJiJ2QiP_NRbQNofHfQsse4mXDJ-fevX9ofjWGUSPiEX-A=="
        }
      ],
      "activities": [
        {
          "id": "ep-wyndham-street-m2",
          "conceptId": "ep-wyndham-street",
          "phase": "motivational",
          "type": "micro_sprint",
          "title": "St. George's Day Gamble",
          "prompt": "London commissioners never approved a town plan. Why risk your career felling a maple on St. George's Day?",
          "options": [
            {
              "id": "a",
              "label": "To establish an unmistakable Canada Company capital before rival officials or settlers reshaped the tract"
            },
            {
              "id": "b",
              "label": "Because Upper Canada law mandated a tree-felling ceremony before any survey could be recorded"
            },
            {
              "id": "c",
              "label": "To clear timber specifically for the Grand Trunk Railway viaduct across Market Square"
            }
          ],
          "correctOptionId": "a",
          "feedbackByOptionId": {
            "a": "Spot on. Acting on April 23, 1827 without London's sign-off let Galt plant Guelph as the Canada Company's Canadian headquarters—a bold move that later fuelled London's fury.",
            "b": "Not so. Galt staged the St. George's Day ceremony as theatrical town-founding, not a legal requirement, and he lacked prior authorization from London.",
            "c": "Wrong century's infrastructure. The Grand Trunk Railway viaduct arrived nearly thirty years later, between 1853 and 1856."
          },
          "narrationText": "On April twenty-third, 1827, rain-soaked axes bit into towering hardwood near the Speed River. Scottish novelist John Galt was carving an audacious European fan street plan out of the Ontario bush—without waiting for permission from his London bosses. Here is the paradox: why risk ruin building a Renaissance capital in the mud?",
          "audioUrl": ep2M1HookAudio
        },
        {
          "id": "ep-wyndham-street-m1",
          "conceptId": "ep-wyndham-street",
          "phase": "multisensory",
          "type": "video_concept_map",
          "videoId": "SFsRCw83f9M",
          "title": "Evolution of Guelph: 1827 Plan to Modern Grid",
          "prompt": "Explore the full documentary freely or click any verified concept node below to jump straight to how Indigenous Speed River homelands, John Galt's 1827 plan, the railway, and the street grid connect.",
          "timelinePrompts": [
            {
              "label": "1:34",
              "seconds": 94,
              "concept": "Before Guelph (pre-1827)",
              "prompt": "Indigenous homelands along the Speed River — traditional territory of the Mississaugas of the Credit First Nation."
            },
            {
              "label": "2:21",
              "seconds": 141,
              "concept": "The Planned Town (1827–1855)",
              "prompt": "John Galt's 1827 Canada Company founding layout and early downtown spine."
            },
            {
              "label": "3:22",
              "seconds": 202,
              "concept": "Railway & Limestone (1856–1878)",
              "prompt": "How the Grand Trunk Railway reshaped the waterfront and downtown."
            },
            {
              "label": "7:26",
              "seconds": 446,
              "concept": "Guelph on the Move",
              "prompt": "Animated evolution of wagon roads, railways, and streetcars across the city."
            }
          ],
          "conceptEdges": [
            { "fromIndex": 0, "toIndex": 1, "label": "sets site for" },
            { "fromIndex": 1, "toIndex": 2, "label": "reshaped by" },
            { "fromIndex": 2, "toIndex": 3, "label": "expands into" }
          ]
        },
        {
          "id": "ep-wyndham-street-m3",
          "conceptId": "ep-wyndham-street",
          "phase": "meaningful",
          "type": "story_cloze",
          "title": "Why Angle a Wilderness Street?",
          "etymology": "Carving John Galt's European-inspired plan out of stump-choked limestone ridges fell to Land Surveyor John McDonald. As his heavy iron chains clinked taut against rough cedar bark, distant London financiers demanded fast, uniform square lots they could sell sight unseen. Dr. William \"Tiger\" Dunlop, Warden of the Woods and Forests, also pushed back, arguing settlers needed practical supply roads before grand civic flourishes. Think of Galt's radial layout like the sweeping foyer of a civic theatre rather than a checkerboard of storage stalls.",
          "sentence": "Why did John Galt insist on anchoring Wyndham Street as an angled radial spine rather than accepting the simple frontier grid favoured by London financiers and Dr. William \"Tiger\" Dunlop?",
          "options": [
            {
              "id": "a",
              "label": "He wanted the town to open like a welcoming civic centre, using angled sightlines from the Speed River to draw people naturally up into St. George's Square."
            },
            {
              "id": "b",
              "label": "Limestone bedrock near the Speed River made ninety-degree corners impossible for John McDonald's iron survey chains to measure accurately."
            },
            {
              "id": "c",
              "label": "A tilted diagonal corridor offered incoming supply wagons the gentlest grade for hauling freshly cut timber away from the damp river flats."
            },
            {
              "id": "d",
              "label": "Wedge-shaped radial lots around St. George's Square could be priced and auctioned faster to British investors than uniform rectangular plots."
            }
          ],
          "correctOptionId": "a",
          "feedbackByOptionId": {
            "a": "Spot on. Like a grand theatre foyer, Galt's radial gamble traded quick grid profits for a deliberate civic focal point linking the river to the central square.",
            "b": "Not quite. Rough bush and slopes challenged McDonald's crew, but a standard grid was still possible—the angled plan was Galt's intentional European-inspired choice.",
            "c": "Good frontier thinking, yet Dunlop actually pushed back against Galt's steep uphill vista because practical supply routes were not Galt's main priority.",
            "d": "Actually, the opposite created the friction: London financiers wanted predictable, uniform square lots precisely so they could sell frontier land quickly."
          }
        },
        {
          "id": "ep-wyndham-street-a1",
          "conceptId": "ep-wyndham-street",
          "phase": "active",
          "type": "rapid_match",
          "title": "Blueprint vs. Erasure",
          "prompt": "Match each clue to the real historical or spatial anchor.",
          "pairs": [
            {
              "cue": "Wyndham Street's original spatial role",
              "answer": "Central radial spine running northeast from the Speed River through St. George's Square toward Woolwich Street"
            },
            {
              "cue": "Charles Prior's hand on the maple stump (1877 Annals)",
              "answer": "Disputed local legend that obscures Galt's deliberate Buffalo and European radial design"
            },
            {
              "cue": "Post-1829 Canada Company sell-offs & 1856 railway abutment",
              "answer": "Altered The Priory square, left Woolwich jutting like a 'thumb', and erased the radial focal point"
            }
          ]
        },
        {
          "id": "ep-wyndham-street-a2",
          "conceptId": "ep-wyndham-street",
          "phase": "applied",
          "type": "scaffold_tree",
          "title": "Audit the Radial Gamble",
          "prompt": "No hints — wrong answers drop you down one step to rebuild the proof.",
          "rootQuestion": {
            "id": "root",
            "prompt": "If an urban history seminar cites C. Acton Burrows's 1877 'hand-on-the-stump' tale as proof Guelph grew by improvisation, what evidence refutes it?",
            "options": [
              {
                "id": "a",
                "label": "No maple tree was ever felled on April 23, 1827 near the Speed River"
              },
              {
                "id": "b",
                "label": "Galt intentionally adapted Buffalo and European radial plans, while later square sales and the 1856 railway masked his symmetry"
              },
              {
                "id": "c",
                "label": "Wyndham Street was surveyed decades later only after the Grand Trunk Railway forced commercial shops uphill"
              }
            ],
            "correctOptionId": "b",
            "feedbackByOptionId": {
              "a": "Careful: the April 23, 1827 maple-felling ceremony is confirmed; it is Prior's hand-on-stump origin story for the street fan that is disputed. Step down to check the design proof.",
              "b": "Exact historical synthesis. Galt's fan was calculated civic theatre, and later alterations made the improvised handprint story seem plausible.",
              "c": "The railway shifted commerce up onto Wyndham in the 1850s, but Wyndham was already the spine of Galt's 1827 plan. Drop down to trace the spine."
            },
            "subQuestions": [
              {
                "id": "sub-1",
                "prompt": "First, separate legend from plan: what did urban historian Gilbert Stelter show inspired Galt's five-street fan converging toward The Priory?",
                "options": [
                  {
                    "id": "a",
                    "label": "Disciplined radial planning drawn from European city centres and Galt's 1825 study of Buffalo"
                  },
                  {
                    "id": "b",
                    "label": "A spontaneous survey traced from Charles Prior's palm after London rejected a grid"
                  }
                ],
                "correctOptionId": "a",
                "feedbackByOptionId": {
                  "a": "Yes—Galt deliberately aligned streets like Wyndham, Quebec, and Macdonell with vistas and hilltop church reserves.",
                  "b": "No—Prior's handprint is a disputed 1877 folkloric explanation, not a documented survey method. Step down once more."
                },
                "subQuestions": [
                  {
                    "id": "leaf-1",
                    "prompt": "Why did later residents find the 'thumb-and-fingers' handprint story so believable on the ground?",
                    "options": [
                      {
                        "id": "a",
                        "label": "After Galt's 1829 dismissal, the Canada Company sold off square land around The Priory—making Woolwich jut like a 'thumb'—and an 1856 railway abutment cut the focal point"
                      },
                      {
                        "id": "b",
                        "label": "The founding maple stump remained untouched in the centre of St. George's Square until 1926"
                      }
                    ],
                    "correctOptionId": "a",
                    "feedbackByOptionId": {
                      "a": "Locked in. Once the Canada Company carved up public square lots and the Grand Trunk abutment buried part of the maple site, the original geometry looked strangely distorted.",
                      "b": "No—the 1856 Grand Trunk Railway bridge abutment actually claimed part of the founding maple-tree site."
                    }
                  }
                ]
              },
              {
                "id": "sub-2",
                "prompt": "Now lock in the spatial axis: how does Wyndham Street relate to St. George's Square and Market Square?",
                "options": [
                  {
                    "id": "a",
                    "label": "Wyndham runs northwest-southeast along the Grand Trunk tracks, bypassing St. George's Square"
                  },
                  {
                    "id": "b",
                    "label": "Wyndham forms the central radial spine running northeast from the Speed River and Market Square area through St. George's Square toward Woolwich Street"
                  }
                ],
                "correctOptionId": "b",
                "feedbackByOptionId": {
                  "a": "Incorrect—the railway sliced east-west across Market Square between Carden and Farquhar, driving business uphill onto Wyndham.",
                  "b": "Precisely. Wyndham is the central spine connecting the riverfront market crescent through St. George's Square into the radiating fan."
                }
              }
            ]
          }
        },
        {
          "id": "ep-wyndham-street-p1",
          "conceptId": "ep-wyndham-street",
          "phase": "peer",
          "type": "peer_commons",
          "title": "The Square's Verdict: Grid Profit vs. Radial Civic Centre",
          "narrationText": "Standing in the bustling five-point hub of St. George's Square in downtown Guelph, you can trace the cool cedar-scented mist drifting off the Speed River below and follow the broad, tilted corridor of warm buff limestone storefronts along Wyndham Street up toward the brisk, windswept crest of Catholic Hill. Back on April 23, 1827, John Galt risked his career to carve this unapproved, European-inspired radial fan out of dense bush while spending funds from the Canada Company—a British land firm whose distant London directors expected fast, cheap, uniform grid lots for quick profit. While Land Surveyor John McDonald wrestled heavy iron chains over stump-choked limestone ridges to hold Galt's uphill sightline, Dr. William \"Tiger\" Dunlop pressed for practical frontier supply roads over theatrical civic vistas.",
          "prompt": "A classmate posts: \"John Galt's angled Wyndham Street plan was just expensive showmanship—Dr. William 'Tiger' Dunlop and the London directors were right that a flat grid would have served early Guelph better.\" Write a concise 3 to 4 sentence reply that builds on their point and lifts the discussion to a higher synthesis: how did Galt's radial gamble balance—or clash with—frontier survival, surveying reality, and lasting civic life?",
          "rubric": [
            "Builds on the classmate's critique by crediting why the Canada Company's London directors wanted uniform, fast-selling grid lots and why Dr. William \"Tiger\" Dunlop prioritized practical supply roads.",
            "Grounds the geometry in terrain by linking John McDonald's uphill chainwork to the physical river-to-hilltop sightline connecting the Speed River, St. George's Square, Wyndham Street, and Catholic Hill.",
            "Creates a rise-above synthesis that moves past picking a winner, explaining how Galt's unauthorized radial hub reshaped both daily movement and Guelph's enduring civic centre."
          ]
        }
      ]
    },
    {
      "id": "ep-prohibition-tunnels-albion",
      "season": 2,
      "title": "Underground Rumors: Smuggling Tunnels, Al Capone, and the Albion Ghost",
      "coldOpen": "Down darkened stairs at 49 Norfolk Street near Douglas, locals still trade whispered stories of Prohibition smuggling tunnels, Al Capone, and a restless apparition upstairs.",
      "cliffhanger": "While folklore kept Guelph's Victorian brick and limestone blocks alive in memory, what happened when postwar bulldozers warmed up to erase them in broad daylight?",
      "legendOrMysteryTag": "local_legend_unverified",
      "googleMapsUrl": "https://www.google.com/maps/search/?api=1&query=49%20Norfolk%20Street%20Guelph%20Ontario%20Albion%20Hotel",
      "sources": [
        {
          "title": "GuelphToday — Underground Tunnels, Al Capone & The Albion",
          "uri": "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQGLudgE0gzLl13mLbosMZxZjY6ciXBITeEvPbvsVkeZrsTG7y1pd5D12pYVPxqjz5jC1mxK1jDR55YNWGZPfi-0WFemhFBvvoDqmGsfSQzykP6kc9VIXaUehoAWNEeWjUq1FyQyyoJTv3MM_KTznF3CyKwowS43qJiJ2QiP_NRbQNofHfQsse4mXDJ-fevX9ofjWGUSPiEX-A=="
        },
        {
          "title": "City of Guelph — Downtown Heritage Conservation District Study",
          "uri": "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEc_8p1UVbYgN0eHycRRn3_afxle5XfT76Rlx0al9qhloKmBDCA5vakxFPUPxGdUZKYwB4pnFhCr-ny6C0-D4mBxcxWiJDB9lHJxDi1gE9yRzC7jf-7fsY3OnE0equNj28X9d1NyWKfzqFRfsAILrA9PcqqbXef0d0lERM9ViKBngHoKnRz2ptW7Vj01_Mms7vAHjHa"
        },
        {
          "title": "City of Guelph Staff Report on George Sleeman (2024)",
          "uri": "https://vertexaisearch.cloud.google.com/grounding-api-redirect/AUZIYQEpCXECAVrm5uX93gAbMcH4ym0M8SqLhlaNAxqBhOWNnWoyr5Y5n8-WTPqhc7WAtxuSGNnPjIVwuAPQQQWRGBZwpO8V43FM14pOlZQEC2Ui7EHpPx9n6Z2SgZTTrPn1i4KvKgh-M_pIzfpfdPNPXpG3bUEJScTZw_XZ_EFb0A=="
        }
      ],
      "activities": [
        {
          "id": "ep-prohibition-tunnels-albion-m2",
          "conceptId": "ep-prohibition-tunnels-albion",
          "phase": "motivational",
          "type": "micro_sprint",
          "title": "Basement Inspection at 49 Norfolk",
          "prompt": "In 2015, historian Susan Ratcliffe inspects the Albion Hotel's fabled Prohibition escape tunnel at 49 Norfolk Street. What does she find?",
          "options": [
            {
              "id": "a",
              "label": "A dinner-plate-sized 1856 water pipe bringing Catholic Hill spring water for brewing"
            },
            {
              "id": "b",
              "label": "A vaulted brick bootlegger corridor wide enough for rolling Sleeman beer kegs to the Ward"
            },
            {
              "id": "c",
              "label": "A hidden staircase leading directly beneath Wyndham Street into Al Capone's private vault"
            }
          ],
          "correctOptionId": "a",
          "feedbackByOptionId": {
            "a": "Spot on. Ratcliffe's 2015 inspection found a narrow 1856 water pipe built to channel spring water from beneath Catholic Hill to brew beer—disputing the walkable tunnel lore.",
            "b": "That is local folklore, not physical evidence. Shallow limestone bedrock long prevented deep underground construction, and the passage was far too small for people or kegs.",
            "c": "No such vault or walkable passage exists under Wyndham Street; the romanticized Capone connection remains unverified legend."
          }
        },
        {
          "id": "ep-prohibition-tunnels-albion-m1",
          "conceptId": "ep-prohibition-tunnels-albion",
          "phase": "multisensory",
          "type": "video_concept_map",
          "videoId": "9LFSVhmIOeA",
          "title": "Cold Limestone, Hot Rumours",
          "prompt": "Watch how shallow bedrock and Victorian utility lines collide with bootlegger legends—where does hard evidence split from tavern folklore?",
          "timelinePrompts": [
            {
              "label": "0:30",
              "prompt": "Notice the streetscape around 49 Norfolk Street near Douglas—not Carden—and track how shallow bedrock limits deep digging downtown."
            },
            {
              "label": "1:30",
              "prompt": "Compare verified industrial and brewing pipes beneath Baker Street and Catholic Hill against the myth of walkable Prohibition escape tunnels."
            }
          ],
          "startSeconds": 0,
          "endSeconds": 80
        },
        {
          "id": "ep-prohibition-tunnels-albion-m3",
          "conceptId": "ep-prohibition-tunnels-albion",
          "phase": "meaningful",
          "type": "story_cloze",
          "title": "Licence Versus Legend",
          "etymology": "Archival records confirm the Sleeman brothers smuggled beer toward Detroit until 1933, while Mary Thompson's Albion held an early Ontario liquor licence—yet romanticized tales of Al Capone and an upstairs ghost remain unverified folklore.",
          "sentence": "Between verified 1933 Sleeman cross-border smuggling and Mary Thompson's legitimate 1922 tavern trade, claims of Al Capone's Albion Hotel hideout stand as ___.",
          "options": [
            {
              "id": "a",
              "label": "unverified local legend lacking primary archival evidence"
            },
            {
              "id": "b",
              "label": "confirmed municipal court testimony from Wellington County"
            },
            {
              "id": "c",
              "label": "documented railway freight logs from Carden Street"
            }
          ],
          "correctOptionId": "a",
          "feedbackByOptionId": {
            "a": "Exactly. Historians distinguish documented Sleeman smuggling and the Albion's real liquor licence from unproven Capone and ghost legends.",
            "b": "Incorrect. Court records document the Sleemans' 1933 smuggling conviction, not any appearance or hideout by Al Capone in Guelph.",
            "c": "Incorrect. The 1856 Grand Trunk Railway severed Market Square along Carden Street, but no freight or archival logs place Capone at the Albion."
          }
        },
        {
          "id": "ep-prohibition-tunnels-albion-a1",
          "conceptId": "ep-prohibition-tunnels-albion",
          "phase": "active",
          "type": "rapid_match",
          "title": "Separating Brick From Myth",
          "prompt": "Match each clue to the real historical or spatial anchor.",
          "pairs": [
            {
              "cue": "49 Norfolk Street near Douglas Street",
              "answer": "1863 Albion Hotel, licensed under Mary Thompson from 1922 (unverified Capone & ghost lore)"
            },
            {
              "cue": "Baker Street parking lot excavations",
              "answer": "Cramped factory conveyor passages & 1827–1854 pioneer burying ground remains"
            },
            {
              "cue": "Catholic Hill to Albion basement",
              "answer": "1856 dinner-plate-sized spring-water brewing pipe, too narrow for bootleggers"
            }
          ]
        },
        {
          "id": "ep-prohibition-tunnels-albion-a2",
          "conceptId": "ep-prohibition-tunnels-albion",
          "phase": "applied",
          "type": "scaffold_tree",
          "title": "Audit the Underground File",
          "prompt": "No hints — wrong answers drop you down one step to rebuild the proof.",
          "rootQuestion": {
            "id": "root",
            "prompt": "A downtown walking tour claims Guelph's Wyndham–Baker–Norfolk triangle hides walkable Prohibition tunnels used by Al Capone and the Sleemans. Which historical assessment is strictly grounded?",
            "options": [
              {
                "id": "a",
                "label": "Confirmed: 1933 court files prove Capone met the Sleemans in a brick tunnel linking 49 Norfolk Street to Baker Street."
              },
              {
                "id": "b",
                "label": "Split verdict: Sleeman smuggling and cramped 19th-century utility pipes are verified, while walkable tunnels, Capone visits, and the ghost remain disputed or unverified."
              },
              {
                "id": "c",
                "label": "Pure invention: neither Prohibition smuggling nor any underground structures ever existed anywhere near Baker or Norfolk Street."
              }
            ],
            "correctOptionId": "b",
            "feedbackByOptionId": {
              "a": "Archival records never place Al Capone in Guelph, and the underground passages were not walkable bootlegger corridors. Step down to inspect the physical evidence.",
              "b": "Rigorous analysis. You separated documented Prohibition smuggling and narrow 19th-century infrastructure from unverified ghost-walk embellishment.",
              "c": "Overcorrection! Underground pipes, factory conveyor channels, pioneer graves, and real Sleeman smuggling are all documented. Step down to review what actually lay underground."
            },
            "subQuestions": [
              {
                "id": "sub-1",
                "prompt": "Start with the physical structures beneath downtown Guelph. What prevents a sprawling walkable Prohibition tunnel network—and what actually sits below?",
                "options": [
                  {
                    "id": "a",
                    "label": "Shallow bedrock limits deep excavation; inspected passages were an 1856 spring-water brewing pipe and narrow factory conveyor channels."
                  },
                  {
                    "id": "b",
                    "label": "Deep clay soil allowed wide hand-dug bootlegger corridors beneath Wyndham Street until the 1856 railway collapsed them."
                  }
                ],
                "correctOptionId": "a",
                "feedbackByOptionId": {
                  "a": "Confirmed: shallow bedrock and narrow utility geometry rule out walkable bootlegger tunnels. Now check what else surfaced beneath Baker Street.",
                  "b": "Incorrect: Guelph rests on shallow bedrock, and the Grand Trunk Railway cut across Market Square (Carden and Farquhar Streets) decades before Prohibition."
                },
                "subQuestions": [
                  {
                    "id": "leaf-1",
                    "prompt": "Excavations under the Baker Street parking lot did uncover genuine tunnels and human bones. Which verified pairing explains them?",
                    "options": [
                      {
                        "id": "a",
                        "label": "Cramped conveyor-belt tunnels between Raymond Sewing Machine and Guelph Creamery, plus the 1827–1854 pioneer burying ground."
                      },
                      {
                        "id": "b",
                        "label": "Bootlegger escape shafts dug during Prohibition and secret victims of 1847 Woolwich Hill gallows riots."
                      }
                    ],
                    "correctOptionId": "a",
                    "feedbackByOptionId": {
                      "a": "Exact. Real industrial passages and early pioneer graves explain the Baker Street finds without invoking Prohibition mob tunnels.",
                      "b": "Disputed folklore: the 1847 execution of Charles Coghlin happened under heavy guard at 74 Woolwich Street, while Baker Street's bones came from Guelph's 1827–1854 cemetery."
                    }
                  }
                ]
              },
              {
                "id": "sub-2",
                "prompt": "Now audit the Prohibition and Albion Hotel claims at 49 Norfolk Street near Douglas. Which distinction holds up in primary records?",
                "options": [
                  {
                    "id": "a",
                    "label": "Al Capone funded Mary Thompson's 1922 liquor licence and stayed upstairs during Sleeman beer shipments."
                  },
                  {
                    "id": "b",
                    "label": "The Sleeman brothers were convicted of smuggling beer toward Detroit in 1933 and the Albion held an early liquor licence, but Capone and the ghost lack archival proof."
                  }
                ],
                "correctOptionId": "b",
                "feedbackByOptionId": {
                  "a": "Unverified legend: Mary Thompson operated the Albion from 1922 with an early Ontario liquor licence, yet no primary source links Al Capone to the hotel.",
                  "b": "Correct. Verified Sleeman smuggling and legitimate Albion licensing gave later storytellers real scaffolding on which to hang Capone and ghost rumours."
                }
              }
            ]
          }
        },
        {
          "id": "ep-prohibition-tunnels-albion-p1",
          "conceptId": "ep-prohibition-tunnels-albion",
          "phase": "peer",
          "type": "peer_commons",
          "title": "Why Folklore Outlives Concrete",
          "prompt": "Why do myths of Al Capone and walkable tunnels beneath 49 Norfolk Street stick in public memory more readily than 1856 water pipes and factory conveyors? Debate whether ghost-walk folklore protects heritage buildings—or distorts the real working-class history underneath them.",
          "rubric": [
            "Distinguish verified history (1933 Sleeman smuggling conviction, Mary Thompson's Albion licence, 1856 Catholic Hill pipe, Baker Street factory passages & 1827–1854 cemetery) from unverified/disputed lore (Capone, walkable tunnels, ghost).",
            "Anchor the Albion Hotel accurately at 49 Norfolk Street near Douglas Street and explain how Guelph's shallow bedrock shapes what could exist underground.",
            "Weigh the civic trade-off: does dramatic folklore help preserve Victorian streetscapes, or does it overshadow Guelph's actual industrial and brewing past?"
          ]
        }
      ]
    }
  ],
  "activities": [
    {
      "id": "ent-john-galt-m1",
      "conceptId": "ent-john-galt",
      "phase": "meaningful",
      "type": "info",
      "title": "Meet John Galt",
      "prompt": "Before stepping into muddy Upper Canada bush in 1827, John Galt was already a celebrated Scottish novelist with a storyteller's eye for drama. Acting as superintendent for a British land firm, he pictured a grand, European-style town rising out of the forest rather than a rough timber camp.",
      "callouts": [
        "Scottish novelist and town founder",
        "Founded Guelph on April 23, 1827"
      ]
    },
    {
      "id": "ent-john-galt-a1",
      "conceptId": "ent-john-galt",
      "phase": "active",
      "type": "quiz",
      "title": "Quick Check: John Galt",
      "prompt": "What unusual background did John Galt bring to founding Guelph?",
      "options": [
        {
          "id": "a",
          "label": "He was a celebrated novelist who envisioned a grand, scenic town."
        },
        {
          "id": "b",
          "label": "He was a lifelong military engineer trained in frontier forts."
        },
        {
          "id": "c",
          "label": "He was a local fur trader born along the Speed River."
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Spot on! Galt's literary imagination shaped how he pictured Guelph before a single street was cleared.",
        "b": "Not quite—Galt was a writer and company administrator, not a military fort engineer.",
        "c": "Actually, Galt came from Scotland to oversee British settlement in Upper Canada."
      }
    },
    {
      "id": "ent-canada-company-m1",
      "conceptId": "ent-canada-company",
      "phase": "meaningful",
      "type": "info",
      "title": "Meet the Canada Company",
      "prompt": "Imagine a private British real estate venture buying over a million acres of forest in Upper Canada to turn wilderness into profitable towns and farms. The Canada Company hired agents like John Galt to survey roads, clear lots, and attract new settlers—while its London directors watched the budget closely.",
      "callouts": [
        "British-backed land development firm",
        "Expected practical, profitable settlement plans"
      ]
    },
    {
      "id": "ent-canada-company-a1",
      "conceptId": "ent-canada-company",
      "phase": "active",
      "type": "quiz",
      "title": "Quick Check: The Canada Company",
      "prompt": "Why did the Canada Company send John Galt to Upper Canada?",
      "options": [
        {
          "id": "a",
          "label": "To establish a royal naval shipyard on Lake Ontario."
        },
        {
          "id": "b",
          "label": "To survey land, build towns, and attract settlers for the company."
        },
        {
          "id": "c",
          "label": "To map Indigenous trade routes without building settlements."
        }
      ],
      "correctOptionId": "b",
      "feedbackByOptionId": {
        "a": "No—the Canada Company was a land settlement business focused inland, not a naval operation.",
        "b": "Exactly! The company needed thriving towns and farms to turn a profit on its Upper Canada land.",
        "c": "Not quite—its whole mission was clearing lots and bringing in settlers."
      }
    },
    {
      "id": "ent-speed-river-m1",
      "conceptId": "ent-speed-river",
      "phase": "meaningful",
      "type": "info",
      "title": "Meet the Speed River",
      "prompt": "Long before stone buildings stood in Guelph, the Speed River carved a clear path through thick cedar and hardwood forest. For early builders, that flowing current meant water to power sawmills and gristmills, plus a natural landmark to anchor a brand-new town.",
      "callouts": [
        "Anchored Guelph's 1827 founding site",
        "Provided essential water power for early mills"
      ]
    },
    {
      "id": "ent-speed-river-a1",
      "conceptId": "ent-speed-river",
      "phase": "active",
      "type": "quiz",
      "title": "Quick Check: The Speed River",
      "prompt": "Why was the Speed River so important to Guelph's founding site?",
      "options": [
        {
          "id": "a",
          "label": "It offered water power for mills and a natural anchor for the town."
        },
        {
          "id": "b",
          "label": "It froze year-round, making winter sledding easier."
        },
        {
          "id": "c",
          "label": "It was deep enough for transatlantic ocean ships."
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Right! Flowing water powered the mills that turned logs into lumber and grain into flour.",
        "b": "Not at all—flowing water for mills and transport was the real draw.",
        "c": "The Speed is a modest inland river, far too small for ocean vessels."
      }
    },
    {
      "id": "ent-st-georges-square-m1",
      "conceptId": "ent-st-georges-square",
      "phase": "meaningful",
      "type": "info",
      "title": "Meet St. George's Square",
      "prompt": "Stand in St. George's Square today and you can still feel the heart of John Galt's original vision: streets angle inward toward a lively open gathering space instead of passing in rigid, identical boxes. Designed as Guelph's civic stage, it linked the riverbanks to the town's public buildings and shops.",
      "callouts": [
        "Central focal point of downtown Guelph",
        "Meeting place where radial streets converge"
      ]
    },
    {
      "id": "ent-st-georges-square-a1",
      "conceptId": "ent-st-georges-square",
      "phase": "active",
      "type": "quiz",
      "title": "Quick Check: St. George's Square",
      "prompt": "What role does St. George's Square play in Guelph's layout?",
      "options": [
        {
          "id": "a",
          "label": "It sits at the far edge of town as an industrial railway yard."
        },
        {
          "id": "b",
          "label": "It serves as the central hub where Guelph's angled streets meet."
        },
        {
          "id": "c",
          "label": "It is a quiet side alley built decades after the town was gridded."
        }
      ],
      "correctOptionId": "b",
      "feedbackByOptionId": {
        "a": "Not quite—it sits right at the historic heart of downtown Guelph.",
        "b": "You got it! Everything in the downtown fan radiates outward from St. George's Square.",
        "c": "Actually, it was planned from the very beginning as the town's centrepiece."
      }
    },
    {
      "id": "ent-radial-street-plan-m1",
      "conceptId": "ent-radial-street-plan",
      "phase": "meaningful",
      "type": "info",
      "title": "Meet the Radial Street Plan",
      "prompt": "Most pioneer towns in North America used a simple checkerboard grid because straight, square blocks were fast to survey and easy to sell. A radial plan takes the opposite approach, fanning avenues out from a central plaza like sunlight or a handheld fan to create dramatic views and a grand European feel.",
      "callouts": [
        "Checkerboard grids prioritized speed and uniform lots",
        "Radial fans prioritized sightlines and a central gathering hub"
      ]
    },
    {
      "id": "ent-radial-street-plan-a1",
      "conceptId": "ent-radial-street-plan",
      "phase": "active",
      "type": "quiz",
      "title": "Quick Check: Radial vs. Grid",
      "prompt": "Why did frontier companies usually prefer a checkerboard grid over a radial fan?",
      "options": [
        {
          "id": "a",
          "label": "Uniform square lots were simpler and cheaper to survey and sell."
        },
        {
          "id": "b",
          "label": "Checkerboard grids prevented horses from turning corners."
        },
        {
          "id": "c",
          "label": "Radial streets could only be built on mountaintops."
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Exactly! Practical, uniform grids saved surveying time and made every lot an easy rectangle to price.",
        "b": "Not quite—horses handled angled corners fine; the real reason was cost and surveying simplicity.",
        "c": "Radial plans work on flat or gently sloping ground too—they just take extra surveying care."
      }
    },
    {
      "id": "ep-wyndham-street-m2",
      "conceptId": "ep-wyndham-street",
      "phase": "motivational",
      "type": "micro_sprint",
      "title": "St. George's Day Gamble",
      "prompt": "London commissioners never approved a town plan. Why risk your career felling a maple on St. George's Day?",
      "options": [
        {
          "id": "a",
          "label": "To establish an unmistakable Canada Company capital before rival officials or settlers reshaped the tract"
        },
        {
          "id": "b",
          "label": "Because Upper Canada law mandated a tree-felling ceremony before any survey could be recorded"
        },
        {
          "id": "c",
          "label": "To clear timber specifically for the Grand Trunk Railway viaduct across Market Square"
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Spot on. Acting on April 23, 1827 without London's sign-off let Galt plant Guelph as the Canada Company's Canadian headquarters—a bold move that later fuelled London's fury.",
        "b": "Not so. Galt staged the St. George's Day ceremony as theatrical town-founding, not a legal requirement, and he lacked prior authorization from London.",
        "c": "Wrong century's infrastructure. The Grand Trunk Railway viaduct arrived nearly thirty years later, between 1853 and 1856."
      },
      "narrationText": "On April twenty-third, 1827, rain-soaked axes bit into towering hardwood near the Speed River. Scottish novelist John Galt was carving an audacious European fan street plan out of the Ontario bush—without waiting for permission from his London bosses. Here is the paradox: why risk ruin building a Renaissance capital in the mud?",
      "audioUrl": ep2M1HookAudio,
      "byDifficulty": {
        "easy": [
          {
            "id": "wyndham-easy-1",
            "title": "The Fan's Central Spine",
            "prompt": "Which street forms the central spine through St. George's Square in John Galt's unauthorized 1827 fan blueprint?",
            "options": [
              {
                "id": "a",
                "label": "Macdonell Street"
              },
              {
                "id": "b",
                "label": "Wyndham Street"
              },
              {
                "id": "c",
                "label": "Quebec Street"
              }
            ],
            "correctOptionId": "b",
            "feedbackByOptionId": {
              "a": "Macdonell Street is a vital radiating rib of the fan, not its central axis. Keep tracing back to the street cutting straight through St. George's Square!",
              "b": "Spot on! Wyndham Street acts as the bold central spine anchoring St. George's Square and organizing Galt's daring vision.",
              "c": "Quebec Street fans out alongside the central axis rather than forming the spine itself. Let's pinpoint which street anchors the very centre."
            },
            "subQuestionsByOptionId": {
              "a": [
                {
                  "id": "fix-wyndham-easy-1-a",
                  "prompt": "In Galt's radial plan, how does Macdonell Street relate to Wyndham Street?",
                  "options": [
                    {
                      "id": "x",
                      "label": "It fans out as a flanking avenue off the central Wyndham Street spine."
                    },
                    {
                      "id": "y",
                      "label": "It replaces Wyndham Street as the central line through St. George's Square."
                    }
                  ],
                  "correctOptionId": "x",
                  "feedbackByOptionId": {
                    "x": "Exactly right—Macdonell Street radiates outward while Wyndham Street holds the centre through St. George's Square.",
                    "y": "Not quite: Wyndham Street is the central axis, and Macdonell Street is one of the flanking streets radiating from the fan."
                  }
                }
              ],
              "c": [
                {
                  "id": "fix-wyndham-easy-1-c",
                  "prompt": "Why is Quebec Street confused with Wyndham Street in the downtown fan?",
                  "options": [
                    {
                      "id": "x",
                      "label": "It radiates from the same focal hub, flanking Wyndham Street rather than forming the central spine."
                    },
                    {
                      "id": "y",
                      "label": "It was the only street John Galt laid out on April 23, 1827."
                    }
                  ],
                  "correctOptionId": "x",
                  "feedbackByOptionId": {
                    "x": "Yes! Seeing how Quebec Street flanks the main axis makes Wyndham Street's role as the central spine stand out clearly.",
                    "y": "Close, but Galt's April 23, 1827 launch anchored the entire radial blueprint around Wyndham Street as the central spine."
                  }
                }
              ]
            },
            "type": "scaffold_tree",
            "rootQuestion": {
              "id": "wyndham-easy-1",
              "prompt": "Which street forms the central spine through St. George's Square in John Galt's unauthorized 1827 fan blueprint?",
              "options": [
                {
                  "id": "a",
                  "label": "Macdonell Street"
                },
                {
                  "id": "b",
                  "label": "Wyndham Street"
                },
                {
                  "id": "c",
                  "label": "Quebec Street"
                }
              ],
              "correctOptionId": "b",
              "feedbackByOptionId": {
                "a": "Macdonell Street is a vital radiating rib of the fan, not its central axis. Keep tracing back to the street cutting straight through St. George's Square!",
                "b": "Spot on! Wyndham Street acts as the bold central spine anchoring St. George's Square and organizing Galt's daring vision.",
                "c": "Quebec Street fans out alongside the central axis rather than forming the spine itself. Let's pinpoint which street anchors the very centre."
              },
              "subQuestionsByOptionId": {
                "a": [
                  {
                    "id": "fix-wyndham-easy-1-a",
                    "prompt": "In Galt's radial plan, how does Macdonell Street relate to Wyndham Street?",
                    "options": [
                      {
                        "id": "x",
                        "label": "It fans out as a flanking avenue off the central Wyndham Street spine."
                      },
                      {
                        "id": "y",
                        "label": "It replaces Wyndham Street as the central line through St. George's Square."
                      }
                    ],
                    "correctOptionId": "x",
                    "feedbackByOptionId": {
                      "x": "Exactly right—Macdonell Street radiates outward while Wyndham Street holds the centre through St. George's Square.",
                      "y": "Not quite: Wyndham Street is the central axis, and Macdonell Street is one of the flanking streets radiating from the fan."
                    }
                  }
                ],
                "c": [
                  {
                    "id": "fix-wyndham-easy-1-c",
                    "prompt": "Why is Quebec Street confused with Wyndham Street in the downtown fan?",
                    "options": [
                      {
                        "id": "x",
                        "label": "It radiates from the same focal hub, flanking Wyndham Street rather than forming the central spine."
                      },
                      {
                        "id": "y",
                        "label": "It was the only street John Galt laid out on April 23, 1827."
                      }
                    ],
                    "correctOptionId": "x",
                    "feedbackByOptionId": {
                      "x": "Yes! Seeing how Quebec Street flanks the main axis makes Wyndham Street's role as the central spine stand out clearly.",
                      "y": "Close, but Galt's April 23, 1827 launch anchored the entire radial blueprint around Wyndham Street as the central spine."
                    }
                  }
                ]
              }
            }
          },
          {
            "id": "wyndham-easy-2",
            "title": "The Priory Land Ripple",
            "prompt": "Which street juts out awkwardly today because the Canada Company sold the Priory land after firing Galt in 1829?",
            "options": [
              {
                "id": "a",
                "label": "Carden Street"
              },
              {
                "id": "b",
                "label": "Quebec Street"
              },
              {
                "id": "c",
                "label": "Woolwich Street"
              }
            ],
            "correctOptionId": "c",
            "feedbackByOptionId": {
              "a": "Carden Street runs along the edge of the downtown core rather than jutting out from the Priory land sale. Let's look closer at the 1829 disruption.",
              "b": "Quebec Street stayed true to the original fan radiating from St. George's Square. Another nearby street took the brunt of the Priory land sale.",
              "c": "Right on! When the Canada Company dismissed Galt in 1829 and sold off the Priory land, Woolwich Street was left jutting out from the fan's clean symmetry."
            },
            "subQuestionsByOptionId": {
              "a": [
                {
                  "id": "fix-wyndham-easy-2-a",
                  "prompt": "Which event directly caused Woolwich Street, rather than Carden Street, to jut out awkwardly?",
                  "options": [
                    {
                      "id": "x",
                      "label": "The 1829 sale of the Priory land after the Canada Company fired Galt."
                    },
                    {
                      "id": "y",
                      "label": "John Galt's decision to spare the maple tree on April 23, 1827."
                    }
                  ],
                  "correctOptionId": "x",
                  "feedbackByOptionId": {
                    "x": "You've got it! That 1829 Priory land sale distorted the edge of the fan, leaving Woolwich Street with its distinctive jut.",
                    "y": "Actually, Galt felled the maple tree on April 23, 1827—and it was the 1829 Priory sale after his firing that made Woolwich Street jut out."
                  }
                }
              ],
              "b": [
                {
                  "id": "fix-wyndham-easy-2-b",
                  "prompt": "How did the 1829 Priory land sale affect Quebec Street compared to Woolwich Street?",
                  "options": [
                    {
                      "id": "x",
                      "label": "Quebec Street kept its radial alignment, whereas Woolwich Street was forced to jut out."
                    },
                    {
                      "id": "y",
                      "label": "Quebec Street was erased entirely while Woolwich Street became the central spine."
                    }
                  ],
                  "correctOptionId": "x",
                  "feedbackByOptionId": {
                    "x": "Nicely done! Separating the intact fan ribs like Quebec Street from Woolwich Street's awkward jut shows how clearly you can read the streetscape.",
                    "y": "Not quite—Quebec Street survived intact in the fan, Wyndham Street remained the central spine, and Woolwich Street jutted out due to the Priory sale."
                  }
                }
              ]
            },
            "type": "scaffold_tree",
            "rootQuestion": {
              "id": "wyndham-easy-2",
              "prompt": "Which street juts out awkwardly today because the Canada Company sold the Priory land after firing Galt in 1829?",
              "options": [
                {
                  "id": "a",
                  "label": "Carden Street"
                },
                {
                  "id": "b",
                  "label": "Quebec Street"
                },
                {
                  "id": "c",
                  "label": "Woolwich Street"
                }
              ],
              "correctOptionId": "c",
              "feedbackByOptionId": {
                "a": "Carden Street runs along the edge of the downtown core rather than jutting out from the Priory land sale. Let's look closer at the 1829 disruption.",
                "b": "Quebec Street stayed true to the original fan radiating from St. George's Square. Another nearby street took the brunt of the Priory land sale.",
                "c": "Right on! When the Canada Company dismissed Galt in 1829 and sold off the Priory land, Woolwich Street was left jutting out from the fan's clean symmetry."
              },
              "subQuestionsByOptionId": {
                "a": [
                  {
                    "id": "fix-wyndham-easy-2-a",
                    "prompt": "Which event directly caused Woolwich Street, rather than Carden Street, to jut out awkwardly?",
                    "options": [
                      {
                        "id": "x",
                        "label": "The 1829 sale of the Priory land after the Canada Company fired Galt."
                      },
                      {
                        "id": "y",
                        "label": "John Galt's decision to spare the maple tree on April 23, 1827."
                      }
                    ],
                    "correctOptionId": "x",
                    "feedbackByOptionId": {
                      "x": "You've got it! That 1829 Priory land sale distorted the edge of the fan, leaving Woolwich Street with its distinctive jut.",
                      "y": "Actually, Galt felled the maple tree on April 23, 1827—and it was the 1829 Priory sale after his firing that made Woolwich Street jut out."
                    }
                  }
                ],
                "b": [
                  {
                    "id": "fix-wyndham-easy-2-b",
                    "prompt": "How did the 1829 Priory land sale affect Quebec Street compared to Woolwich Street?",
                    "options": [
                      {
                        "id": "x",
                        "label": "Quebec Street kept its radial alignment, whereas Woolwich Street was forced to jut out."
                      },
                      {
                        "id": "y",
                        "label": "Quebec Street was erased entirely while Woolwich Street became the central spine."
                      }
                    ],
                    "correctOptionId": "x",
                    "feedbackByOptionId": {
                      "x": "Nicely done! Separating the intact fan ribs like Quebec Street from Woolwich Street's awkward jut shows how clearly you can read the streetscape.",
                      "y": "Not quite—Quebec Street survived intact in the fan, Wyndham Street remained the central spine, and Woolwich Street jutted out due to the Priory sale."
                    }
                  }
                ]
              }
            }
          },
          {
            "id": "wyndham-easy-3",
            "title": "Fact Over Folklore",
            "prompt": "Whose supposed handprint inspired the famous myth about Wyndham Street's fan layout that Gilbert Stelter later disputed?",
            "options": [
              {
                "id": "a",
                "label": "Charles Prior"
              },
              {
                "id": "b",
                "label": "John Galt"
              },
              {
                "id": "c",
                "label": "Gilbert Stelter"
              }
            ],
            "correctOptionId": "a",
            "feedbackByOptionId": {
              "a": "Well done! The colourful legend credits Charles Prior's handprint for the splayed avenues, though historian Gilbert Stelter challenges that folklore.",
              "b": "John Galt was the visionary novelist behind the unauthorized blueprint, not the figure in the handprint myth. Let's untangle who belongs to the legend.",
              "c": "Gilbert Stelter is the historian who disputed the handprint story rather than its originator! Let's check whose handprint sparked the myth."
            },
            "subQuestionsByOptionId": {
              "b": [
                {
                  "id": "fix-wyndham-easy-3-b",
                  "prompt": "How do John Galt and Charles Prior differ in the story of Wyndham Street's fan blueprint?",
                  "options": [
                    {
                      "id": "x",
                      "label": "Galt launched the unauthorized plan by felling the maple tree, whereas Prior is linked to the disputed handprint myth."
                    },
                    {
                      "id": "y",
                      "label": "Galt invented the handprint myth in 1829 after Charles Prior fired him from the Canada Company."
                    }
                  ],
                  "correctOptionId": "x",
                  "feedbackByOptionId": {
                    "x": "Great distinction! Remembering Galt as the bold planner and Prior as the figure in the disputed myth keeps history and legend cleanly separated.",
                    "y": "In fact, the Canada Company fired Galt in 1829; Galt initiated the blueprint, while Charles Prior is the figure behind the disputed handprint myth."
                  }
                }
              ],
              "c": [
                {
                  "id": "fix-wyndham-easy-3-c",
                  "prompt": "What role does Gilbert Stelter play in our understanding of Wyndham Street's radiating plan?",
                  "options": [
                    {
                      "id": "x",
                      "label": "He is the historian who disputes the Charles Prior handprint myth."
                    },
                    {
                      "id": "y",
                      "label": "He was Galt's surveyor who pressed his handprint into the 1827 map."
                    }
                  ],
                  "correctOptionId": "x",
                  "feedbackByOptionId": {
                    "x": "Exactly! Stelter's research reminds us to look beyond charming folklore to appreciate intentional urban design.",
                    "y": "Not quite—Gilbert Stelter is a modern historian who questioned the Charles Prior handprint story."
                  }
                }
              ]
            },
            "type": "scaffold_tree",
            "rootQuestion": {
              "id": "wyndham-easy-3",
              "prompt": "Whose supposed handprint inspired the famous myth about Wyndham Street's fan layout that Gilbert Stelter later disputed?",
              "options": [
                {
                  "id": "a",
                  "label": "Charles Prior"
                },
                {
                  "id": "b",
                  "label": "John Galt"
                },
                {
                  "id": "c",
                  "label": "Gilbert Stelter"
                }
              ],
              "correctOptionId": "a",
              "feedbackByOptionId": {
                "a": "Well done! The colourful legend credits Charles Prior's handprint for the splayed avenues, though historian Gilbert Stelter challenges that folklore.",
                "b": "John Galt was the visionary novelist behind the unauthorized blueprint, not the figure in the handprint myth. Let's untangle who belongs to the legend.",
                "c": "Gilbert Stelter is the historian who disputed the handprint story rather than its originator! Let's check whose handprint sparked the myth."
              },
              "subQuestionsByOptionId": {
                "b": [
                  {
                    "id": "fix-wyndham-easy-3-b",
                    "prompt": "How do John Galt and Charles Prior differ in the story of Wyndham Street's fan blueprint?",
                    "options": [
                      {
                        "id": "x",
                        "label": "Galt launched the unauthorized plan by felling the maple tree, whereas Prior is linked to the disputed handprint myth."
                      },
                      {
                        "id": "y",
                        "label": "Galt invented the handprint myth in 1829 after Charles Prior fired him from the Canada Company."
                      }
                    ],
                    "correctOptionId": "x",
                    "feedbackByOptionId": {
                      "x": "Great distinction! Remembering Galt as the bold planner and Prior as the figure in the disputed myth keeps history and legend cleanly separated.",
                      "y": "In fact, the Canada Company fired Galt in 1829; Galt initiated the blueprint, while Charles Prior is the figure behind the disputed handprint myth."
                    }
                  }
                ],
                "c": [
                  {
                    "id": "fix-wyndham-easy-3-c",
                    "prompt": "What role does Gilbert Stelter play in our understanding of Wyndham Street's radiating plan?",
                    "options": [
                      {
                        "id": "x",
                        "label": "He is the historian who disputes the Charles Prior handprint myth."
                      },
                      {
                        "id": "y",
                        "label": "He was Galt's surveyor who pressed his handprint into the 1827 map."
                      }
                    ],
                    "correctOptionId": "x",
                    "feedbackByOptionId": {
                      "x": "Exactly! Stelter's research reminds us to look beyond charming folklore to appreciate intentional urban design.",
                      "y": "Not quite—Gilbert Stelter is a modern historian who questioned the Charles Prior handprint story."
                    }
                  }
                ]
              }
            }
          }
        ],
        "medium": [
          {
            "id": "wyndham-med-1",
            "title": "Anchoring an Audacious Plan",
            "prompt": "On April 23, 1827, John Galt felled a maple tree without London's permission to launch a daring fan blueprint. How does Wyndham Street anchor that vision?",
            "options": [
              {
                "id": "a",
                "label": "It runs horizontally along the southern edge like Carden Street to frame the outer boundary."
              },
              {
                "id": "b",
                "label": "It serves as the central spine cutting straight through St. George's Square to organize the radiating avenues."
              },
              {
                "id": "c",
                "label": "It bends sharply around the Priory grounds like Woolwich Street to protect early company lots."
              }
            ],
            "correctOptionId": "b",
            "feedbackByOptionId": {
              "a": "That describes an edge street rather than the heart of Galt's radial geometry. Think about which street commands the focal square.",
              "b": "Brilliant! Galt turned an unauthorized moment in the forest into an enduring civic centrepiece, using Wyndham Street to carry the eye straight through St. George's Square.",
              "c": "Bending around the Priory land describes Woolwich Street's later distortion, not Wyndham Street's purposeful central line."
            },
            "subQuestionsByOptionId": {
              "a": [
                {
                  "id": "fix-wyndham-med-1-a",
                  "prompt": "Why is comparing Wyndham Street to Carden Street misleading when mapping Galt's fan?",
                  "options": [
                    {
                      "id": "x",
                      "label": "Wyndham Street cuts directly through St. George's Square as the central spine, unlike outer streets such as Carden Street."
                    },
                    {
                      "id": "y",
                      "label": "Carden Street was the unauthorized axis felled on April 23, 1827, while Wyndham Street came later."
                    }
                  ],
                  "correctOptionId": "x",
                  "feedbackByOptionId": {
                    "x": "Spot on! Recognizing Wyndham Street as the central spine through St. George's Square brings the whole radial blueprint into focus.",
                    "y": "Actually, Wyndham Street was the heart of Galt's April 23, 1827 radial design through St. George's Square."
                  }
                }
              ],
              "c": [
                {
                  "id": "fix-wyndham-med-1-c",
                  "prompt": "Which street actually shows the awkward bend caused by the Priory land, rather than anchoring the fan's centre?",
                  "options": [
                    {
                      "id": "x",
                      "label": "Woolwich Street, which juts out because the Canada Company sold the Priory land in 1829."
                    },
                    {
                      "id": "y",
                      "label": "Macdonell Street, which was redirected around St. George's Square by London directors."
                    }
                  ],
                  "correctOptionId": "x",
                  "feedbackByOptionId": {
                    "x": "Right! Once you separate Woolwich Street's 1829 detour from Wyndham Street's central spine, the town plan tells a crystal-clear story.",
                    "y": "Not quite—Macdonell Street remained a radiating fan rib, whereas Woolwich Street jutted out after the 1829 Priory land sale."
                  }
                }
              ]
            },
            "type": "scaffold_tree",
            "rootQuestion": {
              "id": "wyndham-med-1",
              "prompt": "On April 23, 1827, John Galt felled a maple tree without London's permission to launch a daring fan blueprint. How does Wyndham Street anchor that vision?",
              "options": [
                {
                  "id": "a",
                  "label": "It runs horizontally along the southern edge like Carden Street to frame the outer boundary."
                },
                {
                  "id": "b",
                  "label": "It serves as the central spine cutting straight through St. George's Square to organize the radiating avenues."
                },
                {
                  "id": "c",
                  "label": "It bends sharply around the Priory grounds like Woolwich Street to protect early company lots."
                }
              ],
              "correctOptionId": "b",
              "feedbackByOptionId": {
                "a": "That describes an edge street rather than the heart of Galt's radial geometry. Think about which street commands the focal square.",
                "b": "Brilliant! Galt turned an unauthorized moment in the forest into an enduring civic centrepiece, using Wyndham Street to carry the eye straight through St. George's Square.",
                "c": "Bending around the Priory land describes Woolwich Street's later distortion, not Wyndham Street's purposeful central line."
              },
              "subQuestionsByOptionId": {
                "a": [
                  {
                    "id": "fix-wyndham-med-1-a",
                    "prompt": "Why is comparing Wyndham Street to Carden Street misleading when mapping Galt's fan?",
                    "options": [
                      {
                        "id": "x",
                        "label": "Wyndham Street cuts directly through St. George's Square as the central spine, unlike outer streets such as Carden Street."
                      },
                      {
                        "id": "y",
                        "label": "Carden Street was the unauthorized axis felled on April 23, 1827, while Wyndham Street came later."
                      }
                    ],
                    "correctOptionId": "x",
                    "feedbackByOptionId": {
                      "x": "Spot on! Recognizing Wyndham Street as the central spine through St. George's Square brings the whole radial blueprint into focus.",
                      "y": "Actually, Wyndham Street was the heart of Galt's April 23, 1827 radial design through St. George's Square."
                    }
                  }
                ],
                "c": [
                  {
                    "id": "fix-wyndham-med-1-c",
                    "prompt": "Which street actually shows the awkward bend caused by the Priory land, rather than anchoring the fan's centre?",
                    "options": [
                      {
                        "id": "x",
                        "label": "Woolwich Street, which juts out because the Canada Company sold the Priory land in 1829."
                      },
                      {
                        "id": "y",
                        "label": "Macdonell Street, which was redirected around St. George's Square by London directors."
                      }
                    ],
                    "correctOptionId": "x",
                    "feedbackByOptionId": {
                      "x": "Right! Once you separate Woolwich Street's 1829 detour from Wyndham Street's central spine, the town plan tells a crystal-clear story.",
                      "y": "Not quite—Macdonell Street remained a radiating fan rib, whereas Woolwich Street jutted out after the 1829 Priory land sale."
                    }
                  }
                ]
              }
            }
          },
          {
            "id": "wyndham-med-2",
            "title": "Fallout of 1829",
            "prompt": "Why did the Canada Company's decision to fire John Galt in 1829 leave a lasting mark on the street geometry surrounding Wyndham Street?",
            "options": [
              {
                "id": "a",
                "label": "Selling the Priory land broke the planned symmetry, causing Woolwich Street to jut out irregularly."
              },
              {
                "id": "b",
                "label": "London directors immediately erased Macdonell Street and Quebec Street from the fan to punish Galt's ambition."
              },
              {
                "id": "c",
                "label": "Surveyors shifted St. George's Square onto Carden Street to honour the company's new leadership."
              }
            ],
            "correctOptionId": "a",
            "feedbackByOptionId": {
              "a": "Spot on! Even after corporate pushback fired Galt and sold the Priory land—making Woolwich Street jut out—his core fan centred on Wyndham Street endured.",
              "b": "Thankfully, Macdonell and Quebec Streets remained intact as classic ribs of Galt's fan! The real geometric disruption happened elsewhere.",
              "c": "St. George's Square stayed anchored squarely on Wyndham Street rather than moving to Carden Street. Let's trace where the 1829 sale actually left its scar."
            },
            "subQuestionsByOptionId": {
              "b": [
                {
                  "id": "fix-wyndham-med-2-b",
                  "prompt": "What actually happened to Macdonell Street and Quebec Street versus Woolwich Street after Galt was fired in 1829?",
                  "options": [
                    {
                      "id": "x",
                      "label": "Macdonell and Quebec Streets kept radiating from Wyndham Street, while the Priory sale made Woolwich Street jut out."
                    },
                    {
                      "id": "y",
                      "label": "Macdonell and Quebec Streets were closed off and merged into Carden Street."
                    }
                  ],
                  "correctOptionId": "x",
                  "feedbackByOptionId": {
                    "x": "Yes! Seeing how Galt's core fan survived while Woolwich Street absorbed the impact of the Priory sale shows real mastery of the layout.",
                    "y": "Actually, Macdonell and Quebec Streets both survived in the radial fan; it was Woolwich Street that jutted out after the Priory land sale."
                  }
                }
              ],
              "c": [
                {
                  "id": "fix-wyndham-med-2-c",
                  "prompt": "Which street remained the home of St. George's Square despite Galt's 1829 dismissal?",
                  "options": [
                    {
                      "id": "x",
                      "label": "Wyndham Street, while the Priory sale instead forced Woolwich Street to jut out."
                    },
                    {
                      "id": "y",
                      "label": "Carden Street, after London directors dismantled Wyndham Street's fan."
                    }
                  ],
                  "correctOptionId": "x",
                  "feedbackByOptionId": {
                    "x": "Exactly! Galt's bold centrepiece on Wyndham Street outlasted his firing, leaving Woolwich Street as the telltale quirk from the Priory sale.",
                    "y": "Not quite—Wyndham Street kept St. George's Square as its hub, while the 1829 Priory sale altered Woolwich Street."
                  }
                }
              ]
            },
            "type": "scaffold_tree",
            "rootQuestion": {
              "id": "wyndham-med-2",
              "prompt": "Why did the Canada Company's decision to fire John Galt in 1829 leave a lasting mark on the street geometry surrounding Wyndham Street?",
              "options": [
                {
                  "id": "a",
                  "label": "Selling the Priory land broke the planned symmetry, causing Woolwich Street to jut out irregularly."
                },
                {
                  "id": "b",
                  "label": "London directors immediately erased Macdonell Street and Quebec Street from the fan to punish Galt's ambition."
                },
                {
                  "id": "c",
                  "label": "Surveyors shifted St. George's Square onto Carden Street to honour the company's new leadership."
                }
              ],
              "correctOptionId": "a",
              "feedbackByOptionId": {
                "a": "Spot on! Even after corporate pushback fired Galt and sold the Priory land—making Woolwich Street jut out—his core fan centred on Wyndham Street endured.",
                "b": "Thankfully, Macdonell and Quebec Streets remained intact as classic ribs of Galt's fan! The real geometric disruption happened elsewhere.",
                "c": "St. George's Square stayed anchored squarely on Wyndham Street rather than moving to Carden Street. Let's trace where the 1829 sale actually left its scar."
              },
              "subQuestionsByOptionId": {
                "b": [
                  {
                    "id": "fix-wyndham-med-2-b",
                    "prompt": "What actually happened to Macdonell Street and Quebec Street versus Woolwich Street after Galt was fired in 1829?",
                    "options": [
                      {
                        "id": "x",
                        "label": "Macdonell and Quebec Streets kept radiating from Wyndham Street, while the Priory sale made Woolwich Street jut out."
                      },
                      {
                        "id": "y",
                        "label": "Macdonell and Quebec Streets were closed off and merged into Carden Street."
                      }
                    ],
                    "correctOptionId": "x",
                    "feedbackByOptionId": {
                      "x": "Yes! Seeing how Galt's core fan survived while Woolwich Street absorbed the impact of the Priory sale shows real mastery of the layout.",
                      "y": "Actually, Macdonell and Quebec Streets both survived in the radial fan; it was Woolwich Street that jutted out after the Priory land sale."
                    }
                  }
                ],
                "c": [
                  {
                    "id": "fix-wyndham-med-2-c",
                    "prompt": "Which street remained the home of St. George's Square despite Galt's 1829 dismissal?",
                    "options": [
                      {
                        "id": "x",
                        "label": "Wyndham Street, while the Priory sale instead forced Woolwich Street to jut out."
                      },
                      {
                        "id": "y",
                        "label": "Carden Street, after London directors dismantled Wyndham Street's fan."
                      }
                    ],
                    "correctOptionId": "x",
                    "feedbackByOptionId": {
                      "x": "Exactly! Galt's bold centrepiece on Wyndham Street outlasted his firing, leaving Woolwich Street as the telltale quirk from the Priory sale.",
                      "y": "Not quite—Wyndham Street kept St. George's Square as its hub, while the 1829 Priory sale altered Woolwich Street."
                    }
                  }
                ]
              }
            }
          },
          {
            "id": "wyndham-med-3",
            "title": "Separating Legend from Design",
            "prompt": "As a researcher explaining how Wyndham Street's radiating fan took shape, why is it important to cite historian Gilbert Stelter?",
            "options": [
              {
                "id": "a",
                "label": "Stelter proved that Charles Prior pressed his hand into wet clay to map Wyndham, Macdonell, and Quebec Streets."
              },
              {
                "id": "b",
                "label": "Stelter confirmed that London directors quietly approved Galt's April 23, 1827 maple-felling ceremony in advance."
              },
              {
                "id": "c",
                "label": "Stelter disputed the Charles Prior handprint myth, pointing toward deliberate civic planning rather than folk legend."
              }
            ],
            "correctOptionId": "c",
            "feedbackByOptionId": {
              "a": "Careful—Stelter actually challenges that very story rather than proving it! Let's revisit what his scholarship argues.",
              "b": "In reality, Galt felled the maple tree on April 23, 1827 without London's permission, which fueled the later corporate conflict.",
              "c": "Sharp thinking! Honouring Galt's achievement means replacing the catchy Charles Prior handprint myth with Stelter's evidence-based look at intentional planning."
            },
            "subQuestionsByOptionId": {
              "a": [
                {
                  "id": "fix-wyndham-med-3-a",
                  "prompt": "What stance does Gilbert Stelter actually take toward the Charles Prior handprint story?",
                  "options": [
                    {
                      "id": "x",
                      "label": "He disputes the handprint myth as an explanation for the fan centred on Wyndham Street."
                    },
                    {
                      "id": "y",
                      "label": "He treats the handprint story as the primary blueprint Galt followed on April 23, 1827."
                    }
                  ],
                  "correctOptionId": "x",
                  "feedbackByOptionId": {
                    "x": "Exactly right—Stelter pushes back against the Charles Prior myth so we credit deliberate planning instead.",
                    "y": "Not quite: Stelter explicitly disputes the Charles Prior handprint myth rather than endorsing it."
                  }
                }
              ],
              "b": [
                {
                  "id": "fix-wyndham-med-3-b",
                  "prompt": "How did London's Canada Company directors view Galt's April 23, 1827 blueprint launch?",
                  "options": [
                    {
                      "id": "x",
                      "label": "Galt acted without London's permission, and the company later fired him in 1829."
                    },
                    {
                      "id": "y",
                      "label": "London pre-approved the fan blueprint and celebrated it alongside Charles Prior."
                    }
                  ],
                  "correctOptionId": "x",
                  "feedbackByOptionId": {
                    "x": "Bingo! Galt's willingness to act without permission in 1827—and his firing in 1829—are key to appreciating why Wyndham Street still stands as his bold legacy.",
                    "y": "Actually, Galt had no London permission when he felled the maple tree on April 23, 1827, and tensions led to his 1829 dismissal."
                  }
                }
              ]
            },
            "type": "scaffold_tree",
            "rootQuestion": {
              "id": "wyndham-med-3",
              "prompt": "As a researcher explaining how Wyndham Street's radiating fan took shape, why is it important to cite historian Gilbert Stelter?",
              "options": [
                {
                  "id": "a",
                  "label": "Stelter proved that Charles Prior pressed his hand into wet clay to map Wyndham, Macdonell, and Quebec Streets."
                },
                {
                  "id": "b",
                  "label": "Stelter confirmed that London directors quietly approved Galt's April 23, 1827 maple-felling ceremony in advance."
                },
                {
                  "id": "c",
                  "label": "Stelter disputed the Charles Prior handprint myth, pointing toward deliberate civic planning rather than folk legend."
                }
              ],
              "correctOptionId": "c",
              "feedbackByOptionId": {
                "a": "Careful—Stelter actually challenges that very story rather than proving it! Let's revisit what his scholarship argues.",
                "b": "In reality, Galt felled the maple tree on April 23, 1827 without London's permission, which fueled the later corporate conflict.",
                "c": "Sharp thinking! Honouring Galt's achievement means replacing the catchy Charles Prior handprint myth with Stelter's evidence-based look at intentional planning."
              },
              "subQuestionsByOptionId": {
                "a": [
                  {
                    "id": "fix-wyndham-med-3-a",
                    "prompt": "What stance does Gilbert Stelter actually take toward the Charles Prior handprint story?",
                    "options": [
                      {
                        "id": "x",
                        "label": "He disputes the handprint myth as an explanation for the fan centred on Wyndham Street."
                      },
                      {
                        "id": "y",
                        "label": "He treats the handprint story as the primary blueprint Galt followed on April 23, 1827."
                      }
                    ],
                    "correctOptionId": "x",
                    "feedbackByOptionId": {
                      "x": "Exactly right—Stelter pushes back against the Charles Prior myth so we credit deliberate planning instead.",
                      "y": "Not quite: Stelter explicitly disputes the Charles Prior handprint myth rather than endorsing it."
                    }
                  }
                ],
                "b": [
                  {
                    "id": "fix-wyndham-med-3-b",
                    "prompt": "How did London's Canada Company directors view Galt's April 23, 1827 blueprint launch?",
                    "options": [
                      {
                        "id": "x",
                        "label": "Galt acted without London's permission, and the company later fired him in 1829."
                      },
                      {
                        "id": "y",
                        "label": "London pre-approved the fan blueprint and celebrated it alongside Charles Prior."
                      }
                    ],
                    "correctOptionId": "x",
                    "feedbackByOptionId": {
                      "x": "Bingo! Galt's willingness to act without permission in 1827—and his firing in 1829—are key to appreciating why Wyndham Street still stands as his bold legacy.",
                      "y": "Actually, Galt had no London permission when he felled the maple tree on April 23, 1827, and tensions led to his 1829 dismissal."
                    }
                  }
                ]
              }
            }
          }
        ],
        "hard": [
          {
            "id": "wyndham-hard-1",
            "title": "Reading the Streetscape Narrative",
            "prompt": "Imagine leading a heritage walking tour celebrating Galt's audacity. How should you contrast Wyndham Street with Macdonell, Quebec, and Woolwich Streets to tell the complete story?",
            "options": [
              {
                "id": "a",
                "label": "Present Woolwich Street as Galt's primary axial spine, while treating Wyndham, Macdonell, and Quebec Streets as accidental deviations from the 1829 Priory sale."
              },
              {
                "id": "b",
                "label": "Position Wyndham Street as the central spine through St. George's Square flanked by Macdonell and Quebec Streets, while Woolwich Street's jut reflects the 1829 Priory sale after Galt's firing."
              },
              {
                "id": "c",
                "label": "Highlight Carden Street and Woolwich Street as the original 1827 handprint lines designed by Charles Prior before Galt joined the Canada Company."
              }
            ],
            "correctOptionId": "b",
            "feedbackByOptionId": {
              "a": "That reverses the streetscape's real drama: Wyndham—not Woolwich—anchors the fan, and Woolwich's awkward angle is the telltale trace of the 1829 Priory sale.",
              "b": "Masterful synthesis! Your tour honours Galt's unauthorized 1827 blueprint at Wyndham Street while showing how Macdonell, Quebec, and Woolwich Streets each record a different chapter of ambition and corporate fallout.",
              "c": "Careful not to blend folklore with the wrong streets: Charles Prior's handprint is a disputed myth, and Galt initiated the fan centred on Wyndham Street on April 23, 1827."
            },
            "subQuestionsByOptionId": {
              "a": [
                {
                  "id": "fix-wyndham-hard-1-a",
                  "prompt": "Which pair of streets accurately pairs Galt's intact central spine with the street distorted by the 1829 Priory sale?",
                  "options": [
                    {
                      "id": "x",
                      "label": "Wyndham Street is the central spine; Woolwich Street is the one that juts out from the Priory sale."
                    },
                    {
                      "id": "y",
                      "label": "Woolwich Street is the central spine; Wyndham Street is the one that juts out from the Priory sale."
                    }
                  ],
                  "correctOptionId": "x",
                  "feedbackByOptionId": {
                    "x": "Locked in! Keeping Wyndham as the central axis and Woolwich as the 1829 Priory distortion makes the entire street map legible.",
                    "y": "Flip those two around: Wyndham Street runs straight through St. George's Square as the spine, whereas Woolwich Street juts out after the 1829 Priory sale."
                  }
                }
              ],
              "c": [
                {
                  "id": "fix-wyndham-hard-1-c",
                  "prompt": "Why does attributing the 1827 fan to Charles Prior's handprint on Carden and Woolwich Streets miss the mark?",
                  "options": [
                    {
                      "id": "x",
                      "label": "Galt initiated the fan around Wyndham Street on April 23, 1827, and Gilbert Stelter disputes the Prior handprint myth."
                    },
                    {
                      "id": "y",
                      "label": "Charles Prior actually designed St. George's Square in 1829 after buying the Priory land from Galt."
                    }
                  ],
                  "correctOptionId": "x",
                  "feedbackByOptionId": {
                    "x": "Right on! You've separated Galt's unauthorized 1827 initiative around Wyndham Street from both the disputed Prior myth and the later Priory sale.",
                    "y": "Actually, the Canada Company fired Galt in 1829 and sold the Priory land (affecting Woolwich Street), while Stelter disputes the Prior handprint myth."
                  }
                }
              ]
            },
            "type": "scaffold_tree",
            "rootQuestion": {
              "id": "wyndham-hard-1",
              "prompt": "Imagine leading a heritage walking tour celebrating Galt's audacity. How should you contrast Wyndham Street with Macdonell, Quebec, and Woolwich Streets to tell the complete story?",
              "options": [
                {
                  "id": "a",
                  "label": "Present Woolwich Street as Galt's primary axial spine, while treating Wyndham, Macdonell, and Quebec Streets as accidental deviations from the 1829 Priory sale."
                },
                {
                  "id": "b",
                  "label": "Position Wyndham Street as the central spine through St. George's Square flanked by Macdonell and Quebec Streets, while Woolwich Street's jut reflects the 1829 Priory sale after Galt's firing."
                },
                {
                  "id": "c",
                  "label": "Highlight Carden Street and Woolwich Street as the original 1827 handprint lines designed by Charles Prior before Galt joined the Canada Company."
                }
              ],
              "correctOptionId": "b",
              "feedbackByOptionId": {
                "a": "That reverses the streetscape's real drama: Wyndham—not Woolwich—anchors the fan, and Woolwich's awkward angle is the telltale trace of the 1829 Priory sale.",
                "b": "Masterful synthesis! Your tour honours Galt's unauthorized 1827 blueprint at Wyndham Street while showing how Macdonell, Quebec, and Woolwich Streets each record a different chapter of ambition and corporate fallout.",
                "c": "Careful not to blend folklore with the wrong streets: Charles Prior's handprint is a disputed myth, and Galt initiated the fan centred on Wyndham Street on April 23, 1827."
              },
              "subQuestionsByOptionId": {
                "a": [
                  {
                    "id": "fix-wyndham-hard-1-a",
                    "prompt": "Which pair of streets accurately pairs Galt's intact central spine with the street distorted by the 1829 Priory sale?",
                    "options": [
                      {
                        "id": "x",
                        "label": "Wyndham Street is the central spine; Woolwich Street is the one that juts out from the Priory sale."
                      },
                      {
                        "id": "y",
                        "label": "Woolwich Street is the central spine; Wyndham Street is the one that juts out from the Priory sale."
                      }
                    ],
                    "correctOptionId": "x",
                    "feedbackByOptionId": {
                      "x": "Locked in! Keeping Wyndham as the central axis and Woolwich as the 1829 Priory distortion makes the entire street map legible.",
                      "y": "Flip those two around: Wyndham Street runs straight through St. George's Square as the spine, whereas Woolwich Street juts out after the 1829 Priory sale."
                    }
                  }
                ],
                "c": [
                  {
                    "id": "fix-wyndham-hard-1-c",
                    "prompt": "Why does attributing the 1827 fan to Charles Prior's handprint on Carden and Woolwich Streets miss the mark?",
                    "options": [
                      {
                        "id": "x",
                        "label": "Galt initiated the fan around Wyndham Street on April 23, 1827, and Gilbert Stelter disputes the Prior handprint myth."
                      },
                      {
                        "id": "y",
                        "label": "Charles Prior actually designed St. George's Square in 1829 after buying the Priory land from Galt."
                      }
                    ],
                    "correctOptionId": "x",
                    "feedbackByOptionId": {
                      "x": "Right on! You've separated Galt's unauthorized 1827 initiative around Wyndham Street from both the disputed Prior myth and the later Priory sale.",
                      "y": "Actually, the Canada Company fired Galt in 1829 and sold the Priory land (affecting Woolwich Street), while Stelter disputes the Prior handprint myth."
                    }
                  }
                ]
              }
            }
          },
          {
            "id": "wyndham-hard-2",
            "title": "Vision Versus Bureaucracy",
            "prompt": "Why does Wyndham Street serve as an inspiring case study in bold initiative colliding with corporate bureaucracy?",
            "options": [
              {
                "id": "a",
                "label": "Galt compromised his radial plan on April 23, 1827 to appease London, making Carden Street the main spine and leaving Wyndham Street unfinished."
              },
              {
                "id": "b",
                "label": "The Canada Company rewarded Galt in 1829 by naming St. George's Square after him and extending Macdonell Street cleanly through the Priory lands."
              },
              {
                "id": "c",
                "label": "Galt launched the fan blueprint centred on Wyndham Street without London's permission, creating an enduring civic hub even though he was fired in 1829 and Woolwich Street's edge was fragmented."
              }
            ],
            "correctOptionId": "c",
            "feedbackByOptionId": {
              "a": "Galt didn't compromise on April 23, 1827—he boldly felled the maple tree without permission and kept Wyndham Street as the uncompromising central spine.",
              "b": "Far from rewarding him, the Canada Company fired Galt in 1829 and sold the Priory land, leaving Woolwich Street jutting out.",
              "c": "Spot on! That tension—taking an unauthorized creative leap in 1827, paying the career price in 1829, yet leaving a timeless centrepiece on Wyndham Street—is what makes this story so compelling."
            },
            "subQuestionsByOptionId": {
              "a": [
                {
                  "id": "fix-wyndham-hard-2-a",
                  "prompt": "How did Galt treat London's authority when he felled the maple tree on April 23, 1827?",
                  "options": [
                    {
                      "id": "x",
                      "label": "He proceeded without London's permission, centering his radial plan on Wyndham Street rather than yielding to Carden Street."
                    },
                    {
                      "id": "y",
                      "label": "He waited for London's written licence before laying out Macdonell and Quebec Streets."
                    }
                  ],
                  "correctOptionId": "x",
                  "feedbackByOptionId": {
                    "x": "Exactly! His refusal to wait for distant approval turned Wyndham Street into a lasting symbol of creative nerve.",
                    "y": "Actually, acting without London's permission on April 23, 1827 is the defining feature of Galt's unauthorized blueprint."
                  }
                }
              ],
              "b": [
                {
                  "id": "fix-wyndham-hard-2-b",
                  "prompt": "What actually happened between Galt and the Canada Company in 1829?",
                  "options": [
                    {
                      "id": "x",
                      "label": "The company fired Galt and sold the Priory land, causing Woolwich Street to jut out."
                    },
                    {
                      "id": "y",
                      "label": "The company promoted Galt after Gilbert Stelter validated Charles Prior's handprint map."
                    }
                  ],
                  "correctOptionId": "x",
                  "feedbackByOptionId": {
                    "x": "That's it! Understanding the 1829 firing and Priory sale explains both Galt's personal sacrifice and Woolwich Street's quirk.",
                    "y": "Not quite—Galt was fired in 1829, the Priory land was sold, and historian Gilbert Stelter disputes the Prior handprint myth."
                  }
                }
              ]
            },
            "type": "scaffold_tree",
            "rootQuestion": {
              "id": "wyndham-hard-2",
              "prompt": "Why does Wyndham Street serve as an inspiring case study in bold initiative colliding with corporate bureaucracy?",
              "options": [
                {
                  "id": "a",
                  "label": "Galt compromised his radial plan on April 23, 1827 to appease London, making Carden Street the main spine and leaving Wyndham Street unfinished."
                },
                {
                  "id": "b",
                  "label": "The Canada Company rewarded Galt in 1829 by naming St. George's Square after him and extending Macdonell Street cleanly through the Priory lands."
                },
                {
                  "id": "c",
                  "label": "Galt launched the fan blueprint centred on Wyndham Street without London's permission, creating an enduring civic hub even though he was fired in 1829 and Woolwich Street's edge was fragmented."
                }
              ],
              "correctOptionId": "c",
              "feedbackByOptionId": {
                "a": "Galt didn't compromise on April 23, 1827—he boldly felled the maple tree without permission and kept Wyndham Street as the uncompromising central spine.",
                "b": "Far from rewarding him, the Canada Company fired Galt in 1829 and sold the Priory land, leaving Woolwich Street jutting out.",
                "c": "Spot on! That tension—taking an unauthorized creative leap in 1827, paying the career price in 1829, yet leaving a timeless centrepiece on Wyndham Street—is what makes this story so compelling."
              },
              "subQuestionsByOptionId": {
                "a": [
                  {
                    "id": "fix-wyndham-hard-2-a",
                    "prompt": "How did Galt treat London's authority when he felled the maple tree on April 23, 1827?",
                    "options": [
                      {
                        "id": "x",
                        "label": "He proceeded without London's permission, centering his radial plan on Wyndham Street rather than yielding to Carden Street."
                      },
                      {
                        "id": "y",
                        "label": "He waited for London's written licence before laying out Macdonell and Quebec Streets."
                      }
                    ],
                    "correctOptionId": "x",
                    "feedbackByOptionId": {
                      "x": "Exactly! His refusal to wait for distant approval turned Wyndham Street into a lasting symbol of creative nerve.",
                      "y": "Actually, acting without London's permission on April 23, 1827 is the defining feature of Galt's unauthorized blueprint."
                    }
                  }
                ],
                "b": [
                  {
                    "id": "fix-wyndham-hard-2-b",
                    "prompt": "What actually happened between Galt and the Canada Company in 1829?",
                    "options": [
                      {
                        "id": "x",
                        "label": "The company fired Galt and sold the Priory land, causing Woolwich Street to jut out."
                      },
                      {
                        "id": "y",
                        "label": "The company promoted Galt after Gilbert Stelter validated Charles Prior's handprint map."
                      }
                    ],
                    "correctOptionId": "x",
                    "feedbackByOptionId": {
                      "x": "That's it! Understanding the 1829 firing and Priory sale explains both Galt's personal sacrifice and Woolwich Street's quirk.",
                      "y": "Not quite—Galt was fired in 1829, the Priory land was sold, and historian Gilbert Stelter disputes the Prior handprint myth."
                    }
                  }
                ]
              }
            }
          },
          {
            "id": "wyndham-hard-3",
            "title": "Rebutting the Myth",
            "prompt": "Suppose a classmate argues that Guelph's downtown fan was purely a lucky accident from Charles Prior's handprint and that Woolwich Street's angle proves nobody had a plan. Which evidence-based rebuttal best honours the historical record?",
            "options": [
              {
                "id": "a",
                "label": "Gilbert Stelter disputes the Prior handprint myth, and Woolwich Street's irregular jut stems from the 1829 Priory land sale after Galt's firing—not from a lack of structure around Wyndham Street's central spine."
              },
              {
                "id": "b",
                "label": "Charles Prior's handprint actually shaped Carden Street rather than Wyndham Street, while Macdonell and Quebec Streets were added decades later without Galt's involvement."
              },
              {
                "id": "c",
                "label": "Galt's April 23, 1827 maple felling was sanctioned by London specifically to test Prior's handprint layout before expanding Woolwich Street into the central spine."
              }
            ],
            "correctOptionId": "a",
            "feedbackByOptionId": {
              "a": "Outstanding! You dismantle both halves of the misconception at once—using Gilbert Stelter's critique of the Prior myth and showing how the 1829 Priory sale explains Woolwich Street without diminishing Galt's intentional design on Wyndham Street.",
              "b": "Careful: attributing the handprint to Carden Street still treats the myth as fact, and Macdonell and Quebec Streets belong right at the heart of Galt's radiating fan.",
              "c": "Remember that Galt acted without London's permission on April 23, 1827, and Wyndham Street—not Woolwich Street—is the central spine through St. George's Square."
            },
            "subQuestionsByOptionId": {
              "b": [
                {
                  "id": "fix-wyndham-hard-3-b",
                  "prompt": "How should you address the Charles Prior handprint claim directly instead of moving it to Carden Street?",
                  "options": [
                    {
                      "id": "x",
                      "label": "Point out that historian Gilbert Stelter disputes the handprint myth altogether, highlighting intentional planning around Wyndham Street."
                    },
                    {
                      "id": "y",
                      "label": "Argue that Macdonell and Quebec Streets were never part of Galt's 1827 blueprint."
                    }
                  ],
                  "correctOptionId": "x",
                  "feedbackByOptionId": {
                    "x": "Exactly! Challenging the myth directly with Stelter's research gives credit where it's due: deliberate urban vision centred on Wyndham Street.",
                    "y": "Actually, Macdonell and Quebec Streets are classic ribs flanking Wyndham Street; the stronger rebuttal is citing Stelter's critique of the Prior myth."
                  }
                }
              ],
              "c": [
                {
                  "id": "fix-wyndham-hard-3-c",
                  "prompt": "Why does Woolwich Street's irregular angle NOT prove that Galt's 1827 fan lacked a deliberate plan?",
                  "options": [
                    {
                      "id": "x",
                      "label": "Because Woolwich Street's jut was caused later in 1829 when the Canada Company fired Galt and sold the Priory land."
                    },
                    {
                      "id": "y",
                      "label": "Because London directors forced Galt to make Woolwich Street the central spine through St. George's Square."
                    }
                  ],
                  "correctOptionId": "x",
                  "feedbackByOptionId": {
                    "x": "Spot on! Separating Galt's 1827 vision from the 1829 Priory land sale lets you defend the clarity of the Wyndham Street blueprint with confidence.",
                    "y": "Not quite—Wyndham Street remained the central spine through St. George's Square, and Woolwich Street's jut came from the 1829 Priory sale after Galt's firing."
                  }
                }
              ]
            },
            "type": "scaffold_tree",
            "rootQuestion": {
              "id": "wyndham-hard-3",
              "prompt": "Suppose a classmate argues that Guelph's downtown fan was purely a lucky accident from Charles Prior's handprint and that Woolwich Street's angle proves nobody had a plan. Which evidence-based rebuttal best honours the historical record?",
              "options": [
                {
                  "id": "a",
                  "label": "Gilbert Stelter disputes the Prior handprint myth, and Woolwich Street's irregular jut stems from the 1829 Priory land sale after Galt's firing—not from a lack of structure around Wyndham Street's central spine."
                },
                {
                  "id": "b",
                  "label": "Charles Prior's handprint actually shaped Carden Street rather than Wyndham Street, while Macdonell and Quebec Streets were added decades later without Galt's involvement."
                },
                {
                  "id": "c",
                  "label": "Galt's April 23, 1827 maple felling was sanctioned by London specifically to test Prior's handprint layout before expanding Woolwich Street into the central spine."
                }
              ],
              "correctOptionId": "a",
              "feedbackByOptionId": {
                "a": "Outstanding! You dismantle both halves of the misconception at once—using Gilbert Stelter's critique of the Prior myth and showing how the 1829 Priory sale explains Woolwich Street without diminishing Galt's intentional design on Wyndham Street.",
                "b": "Careful: attributing the handprint to Carden Street still treats the myth as fact, and Macdonell and Quebec Streets belong right at the heart of Galt's radiating fan.",
                "c": "Remember that Galt acted without London's permission on April 23, 1827, and Wyndham Street—not Woolwich Street—is the central spine through St. George's Square."
              },
              "subQuestionsByOptionId": {
                "b": [
                  {
                    "id": "fix-wyndham-hard-3-b",
                    "prompt": "How should you address the Charles Prior handprint claim directly instead of moving it to Carden Street?",
                    "options": [
                      {
                        "id": "x",
                        "label": "Point out that historian Gilbert Stelter disputes the handprint myth altogether, highlighting intentional planning around Wyndham Street."
                      },
                      {
                        "id": "y",
                        "label": "Argue that Macdonell and Quebec Streets were never part of Galt's 1827 blueprint."
                      }
                    ],
                    "correctOptionId": "x",
                    "feedbackByOptionId": {
                      "x": "Exactly! Challenging the myth directly with Stelter's research gives credit where it's due: deliberate urban vision centred on Wyndham Street.",
                      "y": "Actually, Macdonell and Quebec Streets are classic ribs flanking Wyndham Street; the stronger rebuttal is citing Stelter's critique of the Prior myth."
                    }
                  }
                ],
                "c": [
                  {
                    "id": "fix-wyndham-hard-3-c",
                    "prompt": "Why does Woolwich Street's irregular angle NOT prove that Galt's 1827 fan lacked a deliberate plan?",
                    "options": [
                      {
                        "id": "x",
                        "label": "Because Woolwich Street's jut was caused later in 1829 when the Canada Company fired Galt and sold the Priory land."
                      },
                      {
                        "id": "y",
                        "label": "Because London directors forced Galt to make Woolwich Street the central spine through St. George's Square."
                      }
                    ],
                    "correctOptionId": "x",
                    "feedbackByOptionId": {
                      "x": "Spot on! Separating Galt's 1827 vision from the 1829 Priory land sale lets you defend the clarity of the Wyndham Street blueprint with confidence.",
                      "y": "Not quite—Wyndham Street remained the central spine through St. George's Square, and Woolwich Street's jut came from the 1829 Priory sale after Galt's firing."
                    }
                  }
                ]
              }
            }
          }
        ]
      }
    },
    {
      "id": "ep-wyndham-street-m1",
      "conceptId": "ep-wyndham-street",
      "phase": "multisensory",
      "type": "video_concept_map",
      "videoId": "SFsRCw83f9M",
      "title": "Evolution of Guelph: 1827 Plan to Modern Grid",
      "prompt": "Explore the full documentary freely or click any verified concept node below to jump straight to how Indigenous Speed River homelands, John Galt's 1827 plan, the railway, and the street grid connect.",
      "timelinePrompts": [
        {
          "label": "1:34",
          "seconds": 94,
          "concept": "Before Guelph (pre-1827)",
          "prompt": "Indigenous homelands along the Speed River — traditional territory of the Mississaugas of the Credit First Nation."
        },
        {
          "label": "2:21",
          "seconds": 141,
          "concept": "The Planned Town (1827–1855)",
          "prompt": "John Galt's 1827 Canada Company founding layout and early downtown spine."
        },
        {
          "label": "3:22",
          "seconds": 202,
          "concept": "Railway & Limestone (1856–1878)",
          "prompt": "How the Grand Trunk Railway reshaped the waterfront and downtown."
        },
        {
          "label": "7:26",
          "seconds": 446,
          "concept": "Guelph on the Move",
          "prompt": "Animated evolution of wagon roads, railways, and streetcars across the city."
        }
      ],
      "conceptEdges": [
        { "fromIndex": 0, "toIndex": 1, "label": "sets site for" },
        { "fromIndex": 1, "toIndex": 2, "label": "reshaped by" },
        { "fromIndex": 2, "toIndex": 3, "label": "expands into" }
      ],
      "dyads": [
        {
          "id": "dyad-pre-1827-speed-river",
          "center": "Speed River Valley (pre-1827)",
          "relationLabel": "stewarded as living homelands prior to town surveying by",
          "left": "Mississaugas of the Credit First Nation",
          "right": "Early colonial farmsteads and river mills",
          "correctSide": "left",
          "startSeconds": 94,
          "endSeconds": 141,
          "feedback": "Before 1827, the Speed River valley was not an empty frontier—it was living Indigenous homeland stewarded by the Mississaugas of the Credit First Nation."
        },
        {
          "id": "dyad-1827-planned-town",
          "center": "1827 Downtown Spine",
          "relationLabel": "structured to radiate outward from a central hub by",
          "left": "Piecemeal riverbank mill cottages without a central plan",
          "right": "John Galt and the Canada Company's radial survey",
          "correctSide": "right",
          "startSeconds": 141,
          "endSeconds": 202,
          "feedback": "Unlike organic mill villages that grew piecemeal, John Galt and the Canada Company surveyed Guelph in 1827 around a deliberate radial plan and central downtown spine."
        },
        {
          "id": "dyad-1856-waterfront-rail",
          "center": "1856–1878 Riverfront & Core Shift",
          "relationLabel": "accelerated commercial density and stone building because of",
          "left": "Grand Trunk Railway freight access and local limestone",
          "right": "Horse-drawn wagon plank roads without rail connections",
          "correctSide": "left",
          "startSeconds": 202,
          "endSeconds": 446,
          "feedback": "The arrival of the Grand Trunk Railway in 1856 turned the Speed River waterfront into a freight corridor and fuelled durable limestone construction across downtown."
        },
        {
          "id": "dyad-expanding-network",
          "center": "City-Wide Urban Expansion",
          "relationLabel": "enabled neighbourhoods to grow beyond walking distance through",
          "left": "Freight-only rail spurs without local passenger transit",
          "right": "Layered wagon roads, rail corridors, and streetcars",
          "correctSide": "right",
          "startSeconds": 446,
          "endSeconds": 520,
          "feedback": "Successive layers of wagon roads, regional railways, and streetcars connected outlying districts back to the downtown core, turning an early town plan into an interconnected city."
        }
      ]
    },
    {
      "id": "ep-wyndham-street-aerial",
      "conceptId": "ep-wyndham-street",
      "phase": "multisensory",
      "type": "geo_map",
      "title": "Aerial Tour & Trace: Wyndham Street's Radial Spine",
      "prompt": "Step through the narrated aerial tour to see how Wyndham Street links the Speed River to St. George's Square and the hilltop Basilica—then toggle Draw Route to trace the spine yourself.",
      "defaultLayer": "aerial",
      "center": { "lat": 43.5450, "lng": -80.2485 },
      "zoom": 15,
      "allowDraw": true,
      "drawPrompt": "Tap along Wyndham Street from St. George's Square down toward Market Square and the Speed River.",
      "pins": [
        { "id": "river", "label": "John Galt Park (Speed River)", "lat": 43.547934, "lng": -80.245634, "note": "Historic Speed River park near the early 1827 landing and Priory site." },
        { "id": "market", "label": "Market Square (City Hall)", "lat": 43.543218, "lng": -80.248736, "note": "Guelph City Hall at 1 Carden Street beside the historic Market Square." },
        { "id": "square", "label": "St. George's Square", "lat": 43.545934, "lng": -80.249271, "note": "Focal hub where Wyndham meets Quebec and Douglas Streets." },
        { "id": "basilica", "label": "Basilica of Our Lady", "lat": 43.543029, "lng": -80.251643, "note": "28 Norfolk Street — hilltop limestone spire anchoring the axial vista along Macdonell Street." }
      ],
      "paths": [
        {
          "id": "wyndham-spine",
          "kind": "polyline",
          "label": "Wyndham Street Spine",
          "color": "#14b8a6",
          "weight": 5,
          "points": [
            [43.542484, -80.242855],
            [43.543218, -80.248736],
            [43.545934, -80.249271],
            [43.546682, -80.250222]
          ]
        },
        {
          "id": "hilltop-vista",
          "kind": "polyline",
          "label": "Macdonell–Basilica Vista",
          "color": "#f59e0b",
          "weight": 4,
          "dashed": true,
          "points": [
            [43.543218, -80.248736],
            [43.543029, -80.251643]
          ]
        }
      ],
      "steps": [
        {
          "id": "s1",
          "label": "John Galt Park (Speed River)",
          "center": { "lat": 43.547934, "lng": -80.245634 },
          "zoom": 16,
          "highlightPinIds": ["river"],
          "highlightPathIds": ["wyndham-spine"],
          "narrationText": "Start near John Galt Park along the Speed River, where Guelph's 1827 survey oriented downtown's main spine away from a plain frontier grid."
        },
        {
          "id": "s2",
          "label": "St. George's Square",
          "center": { "lat": 43.545934, "lng": -80.249271 },
          "zoom": 17,
          "highlightPinIds": ["square", "market"],
          "highlightPathIds": ["wyndham-spine"],
          "narrationText": "Follow Wyndham Street to St. George's Square, the central hub linking Market Square and radiating avenues."
        },
        {
          "id": "s3",
          "label": "Hilltop Sightline",
          "center": { "lat": 43.543123, "lng": -80.250190 },
          "zoom": 16,
          "highlightPinIds": ["market", "basilica"],
          "highlightPathIds": ["hilltop-vista"],
          "narrationText": "Look west from City Hall and Macdonell Street toward the Basilica of Our Lady at 28 Norfolk Street—a deliberate European-inspired hilltop vista."
        }
      ]
    },
    {
      "id": "ep-wyndham-street-map",
      "conceptId": "ep-wyndham-street",
      "phase": "multisensory",
      "type": "map_label",
      "title": "Blind Map: Spot St. George’s Square",
      "prompt": "Street labels are hidden. Find the focal hub where Wyndham meets Quebec & Douglas.",
      "mapPrompt": "Tap the pin marking St. George’s Square (Wyndham & Quebec):",
      "center": {
        "lat": 43.5446,
        "lng": -80.2498
      },
      "zoom": 16,
      "targetPinId": "st-georges",
      "pins": [
        {
          "id": "st-georges",
          "label": "St. George’s Square",
          "lat": 43.545934,
          "lng": -80.249271,
          "note": "The hub of Galt’s 1827 radial fan where Wyndham meets Quebec & Douglas."
        },
        {
          "id": "city-hall",
          "label": "City Hall / Carden St",
          "lat": 43.543218,
          "lng": -80.248736,
          "note": "1 Carden Street — borders Market Square where the 1856 railway cut the square in two."
        },
        {
          "id": "albion",
          "label": "Albion Hotel (49 Norfolk St)",
          "lat": 43.54391,
          "lng": -80.250386,
          "note": "Historic 1863 hotel near Norfolk & Douglas — site of the 1856 water pipe."
        },
        {
          "id": "basilica",
          "label": "Basilica (Catholic Hill)",
          "lat": 43.543029,
          "lng": -80.251643,
          "note": "28 Norfolk Street — Joseph Connolly’s limestone spire overlooking the radial core."
        }
      ]
    },
    {
      "id": "ep-wyndham-street-m3",
      "conceptId": "ep-wyndham-street",
      "phase": "meaningful",
      "type": "story_cloze",
      "title": "Why Angle a Wilderness Street?",
      "etymology": "Carving John Galt's European-inspired plan out of stump-choked limestone ridges fell to Land Surveyor John McDonald. As his heavy iron chains clinked taut against rough cedar bark, distant London financiers demanded fast, uniform square lots they could sell sight unseen. Dr. William \"Tiger\" Dunlop, Warden of the Woods and Forests, also pushed back, arguing settlers needed practical supply roads before grand civic flourishes. Think of Galt's radial layout like the sweeping foyer of a civic theatre rather than a checkerboard of storage stalls.",
      "sentence": "Why did John Galt insist on anchoring Wyndham Street as an angled radial spine rather than accepting the simple frontier grid favoured by London financiers and Dr. William \"Tiger\" Dunlop?",
      "options": [
        {
          "id": "a",
          "label": "He wanted the town to open like a welcoming civic centre, using angled sightlines from the Speed River to draw people naturally up into St. George's Square."
        },
        {
          "id": "b",
          "label": "Limestone bedrock near the Speed River made ninety-degree corners impossible for John McDonald's iron survey chains to measure accurately."
        },
        {
          "id": "c",
          "label": "A tilted diagonal corridor offered incoming supply wagons the gentlest grade for hauling freshly cut timber away from the damp river flats."
        },
        {
          "id": "d",
          "label": "Wedge-shaped radial lots around St. George's Square could be priced and auctioned faster to British investors than uniform rectangular plots."
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Spot on. Like a grand theatre foyer, Galt's radial gamble traded quick grid profits for a deliberate civic focal point linking the river to the central square.",
        "b": "Not quite. Rough bush and slopes challenged McDonald's crew, but a standard grid was still possible—the angled plan was Galt's intentional European-inspired choice.",
        "c": "Good frontier thinking, yet Dunlop actually pushed back against Galt's steep uphill vista because practical supply routes were not Galt's main priority.",
        "d": "Actually, the opposite created the friction: London financiers wanted predictable, uniform square lots precisely so they could sell frontier land quickly."
      }
    },
    {
      "id": "ep-wyndham-street-a1",
      "conceptId": "ep-wyndham-street",
      "phase": "active",
      "type": "rapid_match",
      "title": "Blueprint vs. Erasure",
      "prompt": "Match each clue to the real historical or spatial anchor.",
      "pairs": [
        {
          "cue": "Wyndham Street's original spatial role",
          "answer": "Central radial spine running northeast from the Speed River through St. George's Square toward Woolwich Street"
        },
        {
          "cue": "Charles Prior's hand on the maple stump (1877 Annals)",
          "answer": "Disputed local legend that obscures Galt's deliberate Buffalo and European radial design"
        },
        {
          "cue": "Post-1829 Canada Company sell-offs & 1856 railway abutment",
          "answer": "Altered The Priory square, left Woolwich jutting like a 'thumb', and erased the radial focal point"
        }
      ]
    },
    {
      "id": "ep-wyndham-street-a2",
      "conceptId": "ep-wyndham-street",
      "phase": "applied",
      "type": "scaffold_tree",
      "title": "Audit the Radial Gamble",
      "prompt": "No hints — wrong answers drop you down one step to rebuild the proof.",
      "rootQuestion": {
        "id": "root",
        "prompt": "If an urban history seminar cites C. Acton Burrows's 1877 'hand-on-the-stump' tale as proof Guelph grew by improvisation, what evidence refutes it?",
        "options": [
          {
            "id": "a",
            "label": "No maple tree was ever felled on April 23, 1827 near the Speed River"
          },
          {
            "id": "b",
            "label": "Galt intentionally adapted Buffalo and European radial plans, while later square sales and the 1856 railway masked his symmetry"
          },
          {
            "id": "c",
            "label": "Wyndham Street was surveyed decades later only after the Grand Trunk Railway forced commercial shops uphill"
          }
        ],
        "correctOptionId": "b",
        "feedbackByOptionId": {
          "a": "Careful: the April 23, 1827 maple-felling ceremony is confirmed; it is Prior's hand-on-stump origin story for the street fan that is disputed. Step down to check the design proof.",
          "b": "Exact historical synthesis. Galt's fan was calculated civic theatre, and later alterations made the improvised handprint story seem plausible.",
          "c": "The railway shifted commerce up onto Wyndham in the 1850s, but Wyndham was already the spine of Galt's 1827 plan. Drop down to trace the spine."
        },
        "subQuestions": [
          {
            "id": "sub-1",
            "prompt": "First, separate legend from plan: what did urban historian Gilbert Stelter show inspired Galt's five-street fan converging toward The Priory?",
            "options": [
              {
                "id": "a",
                "label": "Disciplined radial planning drawn from European city centres and Galt's 1825 study of Buffalo"
              },
              {
                "id": "b",
                "label": "A spontaneous survey traced from Charles Prior's palm after London rejected a grid"
              }
            ],
            "correctOptionId": "a",
            "feedbackByOptionId": {
              "a": "Yes—Galt deliberately aligned streets like Wyndham, Quebec, and Macdonell with vistas and hilltop church reserves.",
              "b": "No—Prior's handprint is a disputed 1877 folkloric explanation, not a documented survey method. Step down once more."
            },
            "subQuestions": [
              {
                "id": "leaf-1",
                "prompt": "Why did later residents find the 'thumb-and-fingers' handprint story so believable on the ground?",
                "options": [
                  {
                    "id": "a",
                    "label": "After Galt's 1829 dismissal, the Canada Company sold off square land around The Priory—making Woolwich jut like a 'thumb'—and an 1856 railway abutment cut the focal point"
                  },
                  {
                    "id": "b",
                    "label": "The founding maple stump remained untouched in the centre of St. George's Square until 1926"
                  }
                ],
                "correctOptionId": "a",
                "feedbackByOptionId": {
                  "a": "Locked in. Once the Canada Company carved up public square lots and the Grand Trunk abutment buried part of the maple site, the original geometry looked strangely distorted.",
                  "b": "No—the 1856 Grand Trunk Railway bridge abutment actually claimed part of the founding maple-tree site."
                }
              }
            ]
          },
          {
            "id": "sub-2",
            "prompt": "Now lock in the spatial axis: how does Wyndham Street relate to St. George's Square and Market Square?",
            "options": [
              {
                "id": "a",
                "label": "Wyndham runs northwest-southeast along the Grand Trunk tracks, bypassing St. George's Square"
              },
              {
                "id": "b",
                "label": "Wyndham forms the central radial spine running northeast from the Speed River and Market Square area through St. George's Square toward Woolwich Street"
              }
            ],
            "correctOptionId": "b",
            "feedbackByOptionId": {
              "a": "Incorrect—the railway sliced east-west across Market Square between Carden and Farquhar, driving business uphill onto Wyndham.",
              "b": "Precisely. Wyndham is the central spine connecting the riverfront market crescent through St. George's Square into the radiating fan."
            }
          }
        ]
      }
    },
    {
      "id": "ep-wyndham-street-p1",
      "conceptId": "ep-wyndham-street",
      "phase": "peer",
      "type": "peer_commons",
      "title": "The Square's Verdict: Grid Profit vs. Radial Civic Centre",
      "narrationText": "Standing in the bustling five-point hub of St. George's Square in downtown Guelph, you can trace the cool cedar-scented mist drifting off the Speed River below and follow the broad, tilted corridor of warm buff limestone storefronts along Wyndham Street up toward the brisk, windswept crest of Catholic Hill. Back on April 23, 1827, John Galt risked his career to carve this unapproved, European-inspired radial fan out of dense bush while spending funds from the Canada Company—a British land firm whose distant London directors expected fast, cheap, uniform grid lots for quick profit. While Land Surveyor John McDonald wrestled heavy iron chains over stump-choked limestone ridges to hold Galt's uphill sightline, Dr. William \"Tiger\" Dunlop pressed for practical frontier supply roads over theatrical civic vistas.",
      "prompt": "A classmate posts: \"John Galt's angled Wyndham Street plan was just expensive showmanship—Dr. William 'Tiger' Dunlop and the London directors were right that a flat grid would have served early Guelph better.\" Write a concise 3 to 4 sentence reply that builds on their point and lifts the discussion to a higher synthesis: how did Galt's radial gamble balance—or clash with—frontier survival, surveying reality, and lasting civic life?",
      "rubric": [
        "Builds on the classmate's critique by crediting why the Canada Company's London directors wanted uniform, fast-selling grid lots and why Dr. William \"Tiger\" Dunlop prioritized practical supply roads.",
        "Grounds the geometry in terrain by linking John McDonald's uphill chainwork to the physical river-to-hilltop sightline connecting the Speed River, St. George's Square, Wyndham Street, and Catholic Hill.",
        "Creates a rise-above synthesis that moves past picking a winner, explaining how Galt's unauthorized radial hub reshaped both daily movement and Guelph's enduring civic centre."
      ]
    },
    {
      "id": "ep-prohibition-tunnels-albion-m2",
      "conceptId": "ep-prohibition-tunnels-albion",
      "phase": "motivational",
      "type": "micro_sprint",
      "title": "Basement Inspection at 49 Norfolk",
      "prompt": "In 2015, historian Susan Ratcliffe inspects the Albion Hotel's fabled Prohibition escape tunnel at 49 Norfolk Street. What does she find?",
      "options": [
        {
          "id": "a",
          "label": "A dinner-plate-sized 1856 water pipe bringing Catholic Hill spring water for brewing"
        },
        {
          "id": "b",
          "label": "A vaulted brick bootlegger corridor wide enough for rolling Sleeman beer kegs to the Ward"
        },
        {
          "id": "c",
          "label": "A hidden staircase leading directly beneath Wyndham Street into Al Capone's private vault"
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Spot on. Ratcliffe's 2015 inspection found a narrow 1856 water pipe built to channel spring water from beneath Catholic Hill to brew beer—disputing the walkable tunnel lore.",
        "b": "That is local folklore, not physical evidence. Shallow limestone bedrock long prevented deep underground construction, and the passage was far too small for people or kegs.",
        "c": "No such vault or walkable passage exists under Wyndham Street; the romanticized Capone connection remains unverified legend."
      }
    },
    {
      "id": "ep-prohibition-tunnels-albion-m1",
      "conceptId": "ep-prohibition-tunnels-albion",
      "phase": "multisensory",
      "type": "video_concept_map",
      "videoId": "9LFSVhmIOeA",
      "title": "Cold Limestone, Hot Rumours",
      "prompt": "Watch how shallow bedrock and Victorian utility lines collide with bootlegger legends—where does hard evidence split from tavern folklore?",
      "timelinePrompts": [
        {
          "label": "0:30",
          "prompt": "Notice the streetscape around 49 Norfolk Street near Douglas—not Carden—and track how shallow bedrock limits deep digging downtown."
        },
        {
          "label": "1:30",
          "prompt": "Compare verified industrial and brewing pipes beneath Baker Street and Catholic Hill against the myth of walkable Prohibition escape tunnels."
        }
      ],
      "startSeconds": 0,
      "endSeconds": 80
    },
    {
      "id": "ep-prohibition-tunnels-albion-m3",
      "conceptId": "ep-prohibition-tunnels-albion",
      "phase": "meaningful",
      "type": "story_cloze",
      "title": "Licence Versus Legend",
      "etymology": "Archival records confirm the Sleeman brothers smuggled beer toward Detroit until 1933, while Mary Thompson's Albion held an early Ontario liquor licence—yet romanticized tales of Al Capone and an upstairs ghost remain unverified folklore.",
      "sentence": "Between verified 1933 Sleeman cross-border smuggling and Mary Thompson's legitimate 1922 tavern trade, claims of Al Capone's Albion Hotel hideout stand as ___.",
      "options": [
        {
          "id": "a",
          "label": "unverified local legend lacking primary archival evidence"
        },
        {
          "id": "b",
          "label": "confirmed municipal court testimony from Wellington County"
        },
        {
          "id": "c",
          "label": "documented railway freight logs from Carden Street"
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Exactly. Historians distinguish documented Sleeman smuggling and the Albion's real liquor licence from unproven Capone and ghost legends.",
        "b": "Incorrect. Court records document the Sleemans' 1933 smuggling conviction, not any appearance or hideout by Al Capone in Guelph.",
        "c": "Incorrect. The 1856 Grand Trunk Railway severed Market Square along Carden Street, but no freight or archival logs place Capone at the Albion."
      }
    },
    {
      "id": "ep-prohibition-tunnels-albion-a1",
      "conceptId": "ep-prohibition-tunnels-albion",
      "phase": "active",
      "type": "rapid_match",
      "title": "Separating Brick From Myth",
      "prompt": "Match each clue to the real historical or spatial anchor.",
      "pairs": [
        {
          "cue": "49 Norfolk Street near Douglas Street",
          "answer": "1863 Albion Hotel, licensed under Mary Thompson from 1922 (unverified Capone & ghost lore)"
        },
        {
          "cue": "Baker Street parking lot excavations",
          "answer": "Cramped factory conveyor passages & 1827–1854 pioneer burying ground remains"
        },
        {
          "cue": "Catholic Hill to Albion basement",
          "answer": "1856 dinner-plate-sized spring-water brewing pipe, too narrow for bootleggers"
        }
      ]
    },
    {
      "id": "ep-prohibition-tunnels-albion-a2",
      "conceptId": "ep-prohibition-tunnels-albion",
      "phase": "applied",
      "type": "scaffold_tree",
      "title": "Audit the Underground File",
      "prompt": "No hints — wrong answers drop you down one step to rebuild the proof.",
      "rootQuestion": {
        "id": "root",
        "prompt": "A downtown walking tour claims Guelph's Wyndham–Baker–Norfolk triangle hides walkable Prohibition tunnels used by Al Capone and the Sleemans. Which historical assessment is strictly grounded?",
        "options": [
          {
            "id": "a",
            "label": "Confirmed: 1933 court files prove Capone met the Sleemans in a brick tunnel linking 49 Norfolk Street to Baker Street."
          },
          {
            "id": "b",
            "label": "Split verdict: Sleeman smuggling and cramped 19th-century utility pipes are verified, while walkable tunnels, Capone visits, and the ghost remain disputed or unverified."
          },
          {
            "id": "c",
            "label": "Pure invention: neither Prohibition smuggling nor any underground structures ever existed anywhere near Baker or Norfolk Street."
          }
        ],
        "correctOptionId": "b",
        "feedbackByOptionId": {
          "a": "Archival records never place Al Capone in Guelph, and the underground passages were not walkable bootlegger corridors. Step down to inspect the physical evidence.",
          "b": "Rigorous analysis. You separated documented Prohibition smuggling and narrow 19th-century infrastructure from unverified ghost-walk embellishment.",
          "c": "Overcorrection! Underground pipes, factory conveyor channels, pioneer graves, and real Sleeman smuggling are all documented. Step down to review what actually lay underground."
        },
        "subQuestions": [
          {
            "id": "sub-1",
            "prompt": "Start with the physical structures beneath downtown Guelph. What prevents a sprawling walkable Prohibition tunnel network—and what actually sits below?",
            "options": [
              {
                "id": "a",
                "label": "Shallow bedrock limits deep excavation; inspected passages were an 1856 spring-water brewing pipe and narrow factory conveyor channels."
              },
              {
                "id": "b",
                "label": "Deep clay soil allowed wide hand-dug bootlegger corridors beneath Wyndham Street until the 1856 railway collapsed them."
              }
            ],
            "correctOptionId": "a",
            "feedbackByOptionId": {
              "a": "Confirmed: shallow bedrock and narrow utility geometry rule out walkable bootlegger tunnels. Now check what else surfaced beneath Baker Street.",
              "b": "Incorrect: Guelph rests on shallow bedrock, and the Grand Trunk Railway cut across Market Square (Carden and Farquhar Streets) decades before Prohibition."
            },
            "subQuestions": [
              {
                "id": "leaf-1",
                "prompt": "Excavations under the Baker Street parking lot did uncover genuine tunnels and human bones. Which verified pairing explains them?",
                "options": [
                  {
                    "id": "a",
                    "label": "Cramped conveyor-belt tunnels between Raymond Sewing Machine and Guelph Creamery, plus the 1827–1854 pioneer burying ground."
                  },
                  {
                    "id": "b",
                    "label": "Bootlegger escape shafts dug during Prohibition and secret victims of 1847 Woolwich Hill gallows riots."
                  }
                ],
                "correctOptionId": "a",
                "feedbackByOptionId": {
                  "a": "Exact. Real industrial passages and early pioneer graves explain the Baker Street finds without invoking Prohibition mob tunnels.",
                  "b": "Disputed folklore: the 1847 execution of Charles Coghlin happened under heavy guard at 74 Woolwich Street, while Baker Street's bones came from Guelph's 1827–1854 cemetery."
                }
              }
            ]
          },
          {
            "id": "sub-2",
            "prompt": "Now audit the Prohibition and Albion Hotel claims at 49 Norfolk Street near Douglas. Which distinction holds up in primary records?",
            "options": [
              {
                "id": "a",
                "label": "Al Capone funded Mary Thompson's 1922 liquor licence and stayed upstairs during Sleeman beer shipments."
              },
              {
                "id": "b",
                "label": "The Sleeman brothers were convicted of smuggling beer toward Detroit in 1933 and the Albion held an early liquor licence, but Capone and the ghost lack archival proof."
              }
            ],
            "correctOptionId": "b",
            "feedbackByOptionId": {
              "a": "Unverified legend: Mary Thompson operated the Albion from 1922 with an early Ontario liquor licence, yet no primary source links Al Capone to the hotel.",
              "b": "Correct. Verified Sleeman smuggling and legitimate Albion licensing gave later storytellers real scaffolding on which to hang Capone and ghost rumours."
            }
          }
        ]
      }
    },
    {
      "id": "ep-prohibition-tunnels-albion-p1",
      "conceptId": "ep-prohibition-tunnels-albion",
      "phase": "peer",
      "type": "peer_commons",
      "title": "Why Folklore Outlives Concrete",
      "prompt": "Why do myths of Al Capone and walkable tunnels beneath 49 Norfolk Street stick in public memory more readily than 1856 water pipes and factory conveyors? Debate whether ghost-walk folklore protects heritage buildings—or distorts the real working-class history underneath them.",
      "rubric": [
        "Distinguish verified history (1933 Sleeman smuggling conviction, Mary Thompson's Albion licence, 1856 Catholic Hill pipe, Baker Street factory passages & 1827–1854 cemetery) from unverified/disputed lore (Capone, walkable tunnels, ghost).",
        "Anchor the Albion Hotel accurately at 49 Norfolk Street near Douglas Street and explain how Guelph's shallow bedrock shapes what could exist underground.",
        "Weigh the civic trade-off: does dramatic folklore help preserve Victorian streetscapes, or does it overshadow Guelph's actual industrial and brewing past?"
      ]
    }
  ]
};
