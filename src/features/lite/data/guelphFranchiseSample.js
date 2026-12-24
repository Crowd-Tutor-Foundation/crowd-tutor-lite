const AUDIO_BASE = 'https://storage.googleapis.com/crowdtutor-media/audio';
const ep2M1HookAudio = `${AUDIO_BASE}/ep2-m1-hook.mp3`;
const ep2TrailerAudio = `${AUDIO_BASE}/ep2-trailer-gemini.mp3`;
const wyndhamMonologueAudio = `${AUDIO_BASE}/wyndham-monologue-gemini.mp3`;
const wyndhamMeaningfulAudio = `${AUDIO_BASE}/wyndham-meaningful.mp3`;
const wyndhamMotivationalAudio = `${AUDIO_BASE}/wyndham-motivational.mp3`;
const wyndhamMultisensoryAudio = `${AUDIO_BASE}/wyndham-multisensory.mp3`;
const wyndhamActiveAudio = `${AUDIO_BASE}/wyndham-active.mp3`;
const wyndhamAppliedAudio = `${AUDIO_BASE}/wyndham-applied.mp3`;
const wyndhamPeerAudio = `${AUDIO_BASE}/wyndham-peer.mp3`;
const wyndhamCatchupIntroAudio = `${AUDIO_BASE}/wyndham-catchup-intro.mp3`;
const canadaCompanyM1Audio = `${AUDIO_BASE}/canada-company-m1.mp3`;
const canadaCompanyA1Audio = `${AUDIO_BASE}/canada-company-a1.mp3`;
const speedRiverM1Audio = `${AUDIO_BASE}/speed-river-m1.mp3`;
const speedRiverA1Audio = `${AUDIO_BASE}/speed-river-a1.mp3`;
const johnGaltM1Audio = `${AUDIO_BASE}/john-galt-m1.mp3`;
const johnGaltA1Audio = `${AUDIO_BASE}/john-galt-a1.mp3`;
const radialFanM1Audio = `${AUDIO_BASE}/radial-fan-m1.mp3`;
const radialFanA1Audio = `${AUDIO_BASE}/radial-fan-a1.mp3`;
import { EPISODE_1_AUDIO } from './episode1Audio.js';
import { CONCEPT_INTRO_AUDIO } from './conceptIntroAudio.js';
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
  "subtitle": "Season 1 Complete (3 Core Episodes) + Albion Preview · Grounded Documentary Demo (en-CA)",
  "isDemo": true,
  "overviewTrailer": {
    "audioUrl": ep2TrailerAudio,
    "headline": "Grid or Gamble? Building a City from Scratch in the Mud",
    "hookQuestion": "Imagine standing ankle-deep in cold mud inside a dense, rain-soaked forest in 1820s North America. Far away in Britain, investors have bought millions of wild acres here, expecting fast profits from neat, predictable rows of settler cabins. You have one afternoon, a soaked map, and a crew holding axes. Play it safe with a plain grid, or risk your career on a sweeping, European-style fan of streets? That single gamble in the mud will shape a town for centuries—and spark strange legends beneath its stones.",
    "teaserBeats": [
      "Step into a wild 1820s forest clearing before the town, streets, or legends even have names.",
      "Test your eye on the blank river-bend map before uncovering the blueprint investors never approved.",
      "Separate verified archives from underground legends beneath the town's old stone basements."
    ],
    "keyTakeaways": [
      "Discover why an ambitious town plan clashed with distant investors demanding fast, cheap lots.",
      "Distinguish confirmed historical evidence from unverified local legends."
    ],
    "estimatedMinutes": 12,
    "cliffhanger": "First, take 30 seconds to step into the 1820s world—then grab an axe."
  },
  "successCriteria": {
    "requiredMediumCount": 4,
    "requiredHardCount": 0,
    "requireAllConcepts": true,
    "summary": "Complete the 4 foundation cards and all 6 Wyndham Street stages, mastering at least 4 activities at Medium ◆ or Hard ★."
  },
  "remedialActivities": [
    {
      "id": "rem-canada-ledger-vs-fan",
      "conceptId": "ent-canada-company",
      "phase": "meaningful",
      "type": "choice",
      "title": "Refresher: Shareholder Ledgers vs. Civic Showpieces",
      "narrationText": "It is 1826, and you are sitting inside the Canada Company's London boardroom. The directors are not architects or conservationists—they are financiers who owe dividends to shareholders. Every irregular angle or untouched riverlot slows down how fast clerks can price and sell acreage.",
      "prompt": "With shareholders watching the bottom line, what kind of town plan keeps the London board happy?",
      "options": [
        {
          "id": "a",
          "label": "Fast, cheap, uniform rectangular lots that sell predictably on paper"
        },
        {
          "id": "b",
          "label": "Expensive custom European plazas that take extra months to survey"
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Exactly—now return to the frontier camp and apply that ledger logic.",
        "b": "Custom European plazas cost more and slow sales—the exact reason London directors resist them."
      }
    },
    {
      "id": "rem-wyndham-grid-vs-radial",
      "conceptId": "ep-wyndham-street",
      "phase": "meaningful",
      "type": "choice",
      "title": "Refresher: The Folding Fan's Centre Rib",
      "narrationText": "It is April 23, 1827, and rain is soaking Galt's parchment. Picture a handheld folding fan laid over the mud: St. George's Square is the pivot, and Wyndham Street is the thick centre rib pointing straight uphill from the Speed River—not a side lane, and not a square checkerboard.",
      "prompt": "Which role does Wyndham Street play in Galt's soaked drawing?",
      "options": [
        {
          "id": "a",
          "label": "The angled central spine connecting the Speed River through St. George's Square uphill"
        },
        {
          "id": "b",
          "label": "A ninety-degree grid street ordered by London's directors"
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Got it—head back to the main question and lock in your answer.",
        "b": "Remember: London wanted the ninety-degree grid, while Galt is staking an angled radial spine."
      }
    },
    {
      "id": "rem-priory-etymology",
      "conceptId": "ep-speed-river-priory",
      "phase": "meaningful",
      "type": "choice",
      "title": "Refresher: Why Is It Called The Priory?",
      "narrationText": "It is 1827 beside the Speed River. Despite the sound of the word 'Priory,' no monks or abbey stand in this clearing. The squared elm-log headquarters is named in honour of Charles Prior—the Canada Company agent supervising its construction.",
      "prompt": "Who gives Guelph's first major log headquarters, The Priory, its name?",
      "options": [
        {
          "id": "a",
          "label": "Charles Prior, the Canada Company agent overseeing its construction"
        },
        {
          "id": "b",
          "label": "A medieval order of monks who built a stone monastery in 1827"
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Right! It honours Charles Prior—now return to the river bank and lock in your answer.",
        "b": "No monastery stood here—'The Priory' is a playful nod to Canada Company agent Charles Prior."
      }
    },
    {
      "id": "rem-railway-vs-galt",
      "conceptId": "ep-market-square-railway",
      "phase": "meaningful",
      "type": "choice",
      "title": "Refresher: When Iron Tracks Cross a Crescent",
      "narrationText": "It is 1856 in downtown Guelph. John Galt designed Market Square in 1827 as an open civic crescent for settlers and wagons. Now the Grand Trunk Railway refuses to skirt the edge of town—pushing its mainline right through the middle of Galt's public green space along Carden Street.",
      "prompt": "How does the 1856 Grand Trunk Railway interact with Galt's 1827 Market Square?",
      "options": [
        {
          "id": "a",
          "label": "It slices straight through Galt's public green space, forcing a collision between steam and civic design"
        },
        {
          "id": "b",
          "label": "It detours five miles outside the settlement to leave Market Square untouched"
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Spot on—return to Carden Street and finish your call.",
        "b": "The GTR ran straight through downtown along Carden Street, reshaping Market Square permanently."
      }
    }
  ],
  "dropboxUrl": null,
  "telemetryRecipients": [],
  "concepts": [
    {
      "id": "ent-canada-company",
      "nodeKind": "micro",
      "entityType": "org",
      "title": "The Canada Company",
      "summary": "A British-backed land firm racing to turn Upper Canadian forest into fast, predictable settler profits.",
      "activities": [
        {
          "id": "ent-canada-company-m1",
          "conceptId": "ent-canada-company",
          "phase": "meaningful",
          "type": "choice",
          "title": "London Ledgers in the Bush",
          "questionAudioUrl": canadaCompanyM1Audio,
          "narrationText": "It is 1826. Across the Atlantic, Britain is racing to clear and settle the forests of Upper Canada, today's Ontario, and a group of wealthy London investors has just formed a private land company to buy millions of acres. Back in Britain, the directors want quick returns by chopping that bush into uniform, easy-to-sell rectangular town and farm lots as cheaply as possible. Out in the muddy frontier camps, though, the company's own field manager is staring at a blank map—and tossing the plain surveyor's ruler aside.",
          "prompt": "Predict what the London directors care about most when approving a new town plan:",
          "options": [
            {
              "id": "a",
              "label": "Fast, cheap, uniform lots that sold cleanly to settlers on paper"
            },
            {
              "id": "b",
              "label": "Hand-crafted European plazas designed to win architecture prizes"
            },
            {
              "id": "c",
              "label": "Leaving the riverbank untouched as a permanent wildlife reserve"
            }
          ],
          "correctOptionId": "a",
          "feedbackByOptionId": {
            "a": "Spot on. The British-backed Canada Company answered to shareholders who wanted orderly, low-cost land sales—setting up an inevitable clash with a field manager who craved grand design.",
            "b": "Not quite. The London board viewed Upper Canada through ledger books, prioritizing predictable, low-cost lot sales over expensive European showpieces.",
            "c": "Not at all. The Canada Company bought that land specifically to clear, survey, and sell it to incoming settlers as briskly as possible."
          }
        },
        {
          "id": "ent-canada-company-a1",
          "conceptId": "ent-canada-company",
          "phase": "active",
          "type": "quiz",
          "title": "Read the Pattern",
          "questionAudioUrl": canadaCompanyA1Audio,
          "prompt": "It is 1826, and the London board is tracking every acre in tidy ledgers. If the Canada Company measures success in predictable lot sales, what tension erupts when its superintendent builds an angled European street fan?",
          "options": [
            {
              "id": "a",
              "label": "Oddly shaped lots and grand unapproved layouts threatened the board's tidy bookkeeping"
            },
            {
              "id": "b",
              "label": "London would immediately abandon Upper Canada and sell the land back to France"
            },
            {
              "id": "c",
              "label": "Settlers would refuse to buy land anywhere near a town square"
            }
          ],
          "correctOptionId": "a",
          "feedbackByOptionId": {
            "a": "Exactly. An unauthorized radial design meant irregular wedges of land and extra surveying effort, clashing directly with the London office's obsession with uniform profits.",
            "b": "No—France had ceded the territory decades earlier, and the Canada Company had millions of acres on its books.",
            "c": "Actually, a lively central square made a town far more attractive to settlers; the real friction was between frontier flair and London bureaucracy."
          }
        }
      ]
    },
    {
      "id": "ent-speed-river-guelph",
      "nodeKind": "micro",
      "entityType": "place",
      "title": "The Speed River Crossing",
      "summary": "A wooded bend on the Speed River in Upper Canada where rising ground invited a commanding town hub.",
      "activities": [
        {
          "id": "ent-speed-river-guelph-m1",
          "conceptId": "ent-speed-river-guelph",
          "phase": "meaningful",
          "type": "choice",
          "title": "April Stakes in the Cedar Bush",
          "questionAudioUrl": speedRiverM1Audio,
          "narrationText": "It is April 23, 1827. Britain's frontier crews are pushing deeper into the Upper Canadian wilderness, and a small survey party has just hacked through thick maple and cedar to reach a stony bend along the Speed River. Most crews ignore the curve of the water and stamp straight north-south streets across hills and swamps alike. Standing above the rushing spring current, the crew watches their leader drive a stake into a gentle rise overlooking the river—as if pinning down the hub of a giant wheel.",
          "prompt": "Predict what they are marking on that rise above the river:",
          "options": [
            {
              "id": "a",
              "label": "A central public square angled to connect with the river crossing below"
            },
            {
              "id": "b",
              "label": "A hidden timber smuggling dock meant to dodge British customs"
            },
            {
              "id": "c",
              "label": "A temporary army camp designed to be torn down before winter"
            }
          ],
          "correctOptionId": "a",
          "feedbackByOptionId": {
            "a": "Yes. On April 23, 1827, that spot became the anchor of Guelph—centred on St. George's Square overlooking the Speed River rather than ignoring the landscape.",
            "b": "Not here. This was an official Canada Company founding site on April 23, 1827, anchored by a planned town centre overlooking the Speed River.",
            "c": "No—they were laying the permanent foundation of Guelph, starting with St. George's Square on the high ground above the Speed River."
          }
        },
        {
          "id": "ent-speed-river-guelph-a1",
          "conceptId": "ent-speed-river-guelph",
          "phase": "active",
          "type": "quiz",
          "title": "Read the Pattern",
          "questionAudioUrl": speedRiverA1Audio,
          "prompt": "It is April 23, 1827, and the first stake is in the mud above the Speed River. Why does placing St. George's Square on rising ground above the river shape the streets built beside it?",
          "options": [
            {
              "id": "a",
              "label": "Angled avenues like Wyndham Street can link the river crossing straight into the civic heart"
            },
            {
              "id": "b",
              "label": "It forces every street to avoid the water completely for miles"
            },
            {
              "id": "c",
              "label": "It makes the town impossible to survey without building canals first"
            }
          ],
          "correctOptionId": "a",
          "feedbackByOptionId": {
            "a": "Right. Anchoring the square above the bend let Wyndham Street act as a dramatic spine linking the Speed River directly into St. George's Square.",
            "b": "On the contrary, the layout intentionally drew traffic and sightlines from the Speed River straight up to the square.",
            "c": "No canals were needed—just angled street corridors connecting the river crossing to the central rise."
          }
        }
      ]
    },
    {
      "id": "ent-john-galt",
      "nodeKind": "micro",
      "entityType": "person",
      "title": "The Novelist on the Frontier",
      "summary": "A story-obsessed Scottish writer who treated town founding as dramatic stagecraft rather than dry bookkeeping.",
      "activities": [
        {
          "id": "ent-john-galt-m1",
          "conceptId": "ent-john-galt",
          "phase": "meaningful",
          "type": "choice",
          "title": "Stagecraft in the Mud",
          "questionAudioUrl": johnGaltM1Audio,
          "narrationText": "It is the spring of 1827. As Europe pours settlers into Upper Canada's dense timberlands, a restless Scottish novelist is standing ankle-deep in frontier mud, newly hired to oversee a massive British land settlement. Back in London, his bosses expect a dutiful bureaucrat who will copy standard square-grid town maps and keep expenses down. Instead, the writer is pacing the felled maple trees like a theatre director—sketching sweeping angled avenues radiating from a central square like the folds of an open fan.",
          "prompt": "Predict what this superintendent does before asking his London bosses for permission:",
          "options": [
            {
              "id": "a",
              "label": "He cut the angled avenues straight into the forest and named streets after powerful British patrons"
            },
            {
              "id": "b",
              "label": "He mailed three grid drafts back to London and waited six months for approval"
            },
            {
              "id": "c",
              "label": "He abandoned the settlement to write another novel in Montreal"
            }
          ],
          "correctOptionId": "a",
          "feedbackByOptionId": {
            "a": "That restless novelist was John Galt. Treating Guelph like his living stage, Galt carved his unauthorized fan layout into the bush and named Wyndham Street after George Francis Wyndham, 4th Earl of Egremont, to flatter influential patrons back in Britain.",
            "b": "That restless novelist was John Galt, and waiting quietly was never his style. He went straight ahead—cutting his radial plan into the forest and naming Wyndham Street after the 4th Earl of Egremont before London could veto it.",
            "c": "That restless novelist was John Galt, and instead of walking away, he turned the Upper Canadian wilderness into a grand design—laying out St. George's Square and naming Wyndham Street after the 4th Earl of Egremont."
          }
        },
        {
          "id": "ent-john-galt-a1",
          "conceptId": "ent-john-galt",
          "phase": "active",
          "type": "quiz",
          "title": "Read the Pattern",
          "questionAudioUrl": johnGaltA1Audio,
          "prompt": "It is 1827, and John Galt is treating this frontier clearing like a stage for British elites. Knowing he thinks like a storyteller courting powerful patrons, why does he name a flagship avenue Wyndham Street?",
          "options": [
            {
              "id": "a",
              "label": "To honour George Francis Wyndham, 4th Earl of Egremont, lending aristocratic prestige to his new town"
            },
            {
              "id": "b",
              "label": "Because \"Wyndham\" was the local surveyor's term for a straight checkerboard road"
            },
            {
              "id": "c",
              "label": "To obey a strict alphabetical street-naming rule written in London"
            }
          ],
          "correctOptionId": "a",
          "feedbackByOptionId": {
            "a": "Spot on. Naming Wyndham Street after the 4th Earl of Egremont—just as Lower Wyndham was originally Huskisson Street until 1956—tied Galt's frontier showpiece to powerful British names.",
            "b": "Not at all—Wyndham Street was part of an angled radial fan, and its name honoured George Francis Wyndham, 4th Earl of Egremont.",
            "c": "No alphabetical rule existed; Galt chose prominent British aristocratic and political names to elevate his creation."
          }
        }
      ]
    },
    {
      "id": "ent-radial-fan-plan",
      "nodeKind": "micro",
      "entityType": "principle",
      "title": "The Radial Fan Blueprint",
      "summary": "A European street pattern radiating from one dramatic hub instead of repeating a plain frontier grid.",
      "activities": [
        {
          "id": "ent-radial-fan-plan-m1",
          "conceptId": "ent-radial-fan-plan",
          "phase": "meaningful",
          "type": "choice",
          "title": "Throwing Out the Checkerboard",
          "questionAudioUrl": radialFanM1Audio,
          "narrationText": "It is 1827. Across North America, new frontier towns are growing on a simple checkerboard grid of identical square blocks—easy for any clerk to slice up without worrying about hills, rivers, or grand views. Here in Upper Canada, though, one brand-new town plan is throwing out the checkerboard, fanning wide angled avenues out from a central square like spokes toward the river.",
          "prompt": "Predict the biggest practical headache created by swapping a checkerboard grid for a radial fan:",
          "options": [
            {
              "id": "a",
              "label": "Oddly angled wedge lots and tricky corners that complicate standard surveying and lot sales"
            },
            {
              "id": "b",
              "label": "Every avenue becomes a dead end with no path down to the river"
            },
            {
              "id": "c",
              "label": "Shops cannot be built facing onto the central square"
            }
          ],
          "correctOptionId": "a",
          "feedbackByOptionId": {
            "a": "Exactly. A European-inspired radial fan centred on St. George's Square created sweeping sightlines down Wyndham Street to the Speed River, but left surveyors juggling irregular wedge lots instead of neat rectangles.",
            "b": "Actually, the fan's spokes were built specifically to channel movement between the central square and the Speed River.",
            "c": "In fact, St. George's Square became the bustling commercial heart, though buildings had to adapt to unusual angled corners."
          }
        },
        {
          "id": "ent-radial-fan-plan-a1",
          "conceptId": "ent-radial-fan-plan",
          "phase": "active",
          "type": "quiz",
          "title": "Read the Pattern",
          "questionAudioUrl": radialFanA1Audio,
          "prompt": "It is 1827, and the angled spokes are being cut into the bush. As you walk up Wyndham Street toward St. George's Square, what core design idea are you experiencing?",
          "options": [
            {
              "id": "a",
              "label": "A European-inspired radial sightline pulling movement from the Speed River straight into the town's central hub"
            },
            {
              "id": "b",
              "label": "A standard British checkerboard grid meant to hide the river behind identical blocks"
            },
            {
              "id": "c",
              "label": "A 1956 highway project that invented diagonal streets for modern cars"
            }
          ],
          "correctOptionId": "a",
          "feedbackByOptionId": {
            "a": "Yes! You are walking straight along Galt's 1827 radial fan—built to link the Speed River to St. George's Square with unmistakable European drama.",
            "b": "The opposite is true: Galt rejected the plain frontier grid specifically so the river and central square would meet in a sweeping visual fan.",
            "c": "In 1956, Huskisson Street was simply renamed Lower Wyndham; the angled fan itself dates all the way back to April 23, 1827."
          }
        }
      ]
    },
    {
      "id": "ep-wyndham-street",
      "prerequisites": [
        "ent-canada-company",
        "ent-speed-river-guelph",
        "ent-john-galt",
        "ent-radial-fan-plan"
      ],
      "title": "Wyndham Street: The Novelist's Unauthorized Fan Blueprint",
      "season": 1,
      "tier": 1,
      "legendOrMysteryTag": "disputed",
      "activities": [
        {
          "id": "ep-wyndham-street-meaningful",
          "conceptId": "ep-wyndham-street",
          "phase": "meaningful",
          "type": "choice",
          "locale": "en-CA",
          "title": "Wyndham Street: The Fan's Centre Rib",
          "prompt": "Cold April rain hammers the swollen Speed River as John Galt sinks boot-deep into sucking clay at the edge of St. George's Square. Gripping a water-logged draft, the novelist-turned-superintendent waves over chief surveyor John McDonald and points across the scent of freshly cut cedar chips. Forget the monotonous frontier grid, Galt insists—they are staking an open European fan from this clearing before daylight slips away.\n\nWith a muddy glove, Galt traces the thickest ink line on his soaked parchment: a bold diagonal spine running up from the river flats, cutting straight through the clearing, and climbing toward the high ridge. Think of a handheld folding fan, he tells McDonald—this central street is the sturdy centre rib holding every outer slat in place, turning raw bush into a grand town that draws the eye uphill instead of boxing settlers into endless right angles. The Canada Company Court of Directors back in London never approved this layout, and their orders could arrive any day to halt it. To buy political cover, Galt names the avenue Wyndham Street after George Francis Wyndham, 4th Earl of Egremont, betting an English nobleman's prestige will make distant directors hesitate before pulling up his stakes. Rain streams off McDonald's hat brim as the heavy survey chain clinks in the mud—does McDonald trust a writer's bold geometry in ankle-deep swamp?\n\nBased on Galt's soggy blueprint, what is Wyndham Street meant to be?",
          "options": [
            {
              "id": "opt-central-spine",
              "label": "An angled central spine—like a folding fan's centre rib—linking the Speed River through St. George's Square uphill, named for an English earl to shield the unapproved plan."
            },
            {
              "id": "opt-frontier-grid",
              "label": "A standard ninety-degree frontier street ordered by London's directors, dividing the muddy riverside flats into identical rectangular lots."
            },
            {
              "id": "opt-edge-boundary",
              "label": "A flat outer perimeter lane skirting the southern edge of St. George's Square so survey crews can avoid staking straight into the steep ridge."
            },
            {
              "id": "opt-surveyor-tribute",
              "label": "A temporary cedar-hauling track beside the river, named in honour of McDonald's survey crew before any permanent streets are chosen."
            }
          ],
          "correctOptionId": "opt-central-spine",
          "feedbackByOptionId": {
            "opt-central-spine": "Exactly right. Wyndham Street is the angled central radial spine anchoring Galt's fan-shaped plan from the Speed River through St. George's Square toward the hilltop—and naming it after the 4th Earl of Egremont is Galt's calculated gamble to protect his unauthorized layout from London.",
            "opt-frontier-grid": "Not quite. Galt is explicitly rejecting the monotonous ninety-degree frontier grid, and London's Canada Company Court of Directors never approved this radial design.",
            "opt-edge-boundary": "Not quite. Rather than hugging a flat outer edge to dodge the slope, Wyndham Street cuts straight through the heart of St. George's Square and climbs up toward the ridge as the fan's central spine.",
            "opt-surveyor-tribute": "Not quite. Galt is staking a permanent central avenue, not a temporary logging track, and he names it after George Francis Wyndham, 4th Earl of Egremont, to borrow aristocratic prestige."
          },
          "sources": [
            {
              "slideNumber": 1,
              "title": "April 23, 1827 — Rain, Chains & an Unapproved Plan",
              "excerpt": "April 23, 1827 (St. George's Day): John Galt, superintendent of the Canada Company, began laying out Guelph beside the Speed River without approval from London directors. Wyndham Street (named after George Francis Wyndham, 4th Earl of Egremont) was staked as the angled central radial spine meeting St. George's Square, replacing a plain frontier grid."
            }
          ],
          "narrationText": "Cold April rain hammers the swollen Speed River as John Galt sinks boot-deep into sucking clay at the edge of St. George's Square. Gripping a water-logged draft, the novelist-turned-superintendent waves over chief surveyor John McDonald and points across the scent of freshly cut cedar chips. Forget the monotonous frontier grid, Galt insists—they are staking an open European fan from this clearing before daylight slips away.",
          "sceneClock": "Dawn"
        },
        {
          "id": "ep-wyndham-street-motivational",
          "conceptId": "ep-wyndham-street",
          "phase": "motivational",
          "type": "choice",
          "locale": "en-CA",
          "title": "Mud Trap or Fait Accompli?",
          "narrationText": "Before McDonald can unroll his chain, Warden of the Forests Dr. William 'Tiger' Dunlop crashes out of the cedar bush with an axe over one shoulder and rain streaming down his wool coat. He slaps a wet hand onto Galt's bleeding parchment, warning that shivering settlers need dry cabins, not diagonal grandstanding that will turn the clearing into a mud trap. Worse, Dunlop snaps, The Canada Company Court of Directors in London never authorized a single angled street and could strip Galt's command before his ink even dries.",
          "prompt": "Rain is pooling over the bleeding ink, and Dunlop's warning hangs in the wet cedar air. If Galt yields to a plain rectangular frontier grid, he avoids London's anger—yet risks building just another forgettable mud camp. If he stakes the angled spine linking The Speed River through St. George's Square right now, he bets his entire career on an unauthorized plan. What is the decisive gamble that forces both the terrain and distant directors to bend?",
          "options": [
            {
              "id": "opt-stake-spine",
              "label": "Stake the angled central spine from The Speed River through St. George's Square today, turning the rising ground into an irreversible focal point before London can intervene."
            },
            {
              "id": "opt-frontier-grid",
              "label": "Fold up the radial parchment and lay a plain frontier grid along the river flats so cabins rise quickly and London sees no disobedience."
            },
            {
              "id": "opt-wait-london",
              "label": "Halt the survey chains in the downpour and write to The Canada Company Court of Directors for formal approval before cutting a single street."
            },
            {
              "id": "opt-cabin-only",
              "label": "Let settlers clear random cabin plots around St. George's Square this spring and postpone every street alignment until autumn."
            }
          ],
          "correctOptionId": "opt-stake-spine",
          "feedbackByOptionId": {
            "opt-stake-spine": "That is Galt's audacious counter-move. Once cedar stumps are felled and survey stakes lock the diagonal spine into St. George's Square, the town's radial heart becomes a physical fact on the ground—far harder for The Canada Company Court of Directors to erase from across the Atlantic than a line on wet paper.",
            "opt-frontier-grid": "A plain frontier grid satisfies Dunlop's demand for speed and spares Galt a clash with London, yet it surrenders the very asset that makes the settlement stand apart: a commanding central axis climbing away from The Speed River into a true town centre.",
            "opt-wait-london": "Waiting months for mail ships to cross the Atlantic leaves shivering settlers stranded in the mud and gives London bureaucrats every excuse to impose a standard, lifeless grid from afar.",
            "opt-cabin-only": "Scattering unaligned cabins around the clearing guarantees the exact mud-choked chaos Dunlop fears, making it nearly impossible to carve a clean radial centre through St. George's Square later."
          },
          "explanation": "On April 23, 1827, Galt faces a paradox: obeying caution protects his title today, yet only an irreversible physical commitment—staking the angled spine between The Speed River and St. George's Square in the rain—can make his unauthorized radial town real before distant directors shut it down.",
          "transitionLine": "With London's wrath hanging overhead, can Galt answer Dunlop's challenge?",
          "sources": [
            {
              "slideNumber": 1,
              "title": "April 23, 1827 — Rain, Chains & an Unapproved Plan",
              "excerpt": "April 23, 1827 (St. George's Day): John Galt, superintendent of the Canada Company, began laying out Guelph beside the Speed River without approval from London directors. Wyndham Street (named after George Francis Wyndham, 4th Earl of Egremont) was staked as the angled central radial spine meeting St. George's Square, replacing a plain frontier grid."
            }
          ],
          "sceneClock": "Mid-morning"
        },
        {
          "id": "ep-wyndham-street-multisensory",
          "conceptId": "ep-wyndham-street",
          "phase": "multisensory",
          "type": "geo_map",
          "title": "Wyndham Street: Staking the Angled Spine",
          "prompt": "Trace the wet, rising corridor Galt is carving from Speed River Landing through St. George's Square to the Hilltop Vista, and match each relational cue as the April 23, 1827 field dispatch unfolds.",
          "narrationText": "Galt refuses to yield an inch, ordering McDonald's crew to drag their iron survey chains northwest out of St. George's Square toward the steep pine-slick ridge. He shouts over the downpour that this central diagonal spine will be Wyndham Street, named for George Francis Wyndham, 4th Earl of Egremont, whose aristocratic favour can shield this settlement from London's boardroom. Scarlet sighting poles vanish and reappear through the valley mist as the angled line climbs sharply away from the river flats.",
          "monologueScript": "Galt refuses to yield an inch, ordering McDonald's crew to drag their iron survey chains northwest out of St. George's Square toward the steep pine-slick ridge. He shouts over the downpour that this central diagonal spine will be Wyndham Street, named for George Francis Wyndham, 4th Earl of Egremont, whose aristocratic favour can shield this settlement from London's boardroom. Scarlet sighting poles vanish and reappear through the valley mist as the angled line climbs sharply away from the river flats. Chief Surveyor John McDonald plants his boots in glacial gravel, steadying the wet chain up toward the Hilltop Vista while keeping the lower southern edge beside Market Square off to the side. Down at Speed River Landing, Warden of the Forests Dr. William 'Tiger' Dunlop warns that rising April mud could bog settlers down before dry shelters stand, yet Galt locks river, square, and ridge into one defiant radial axis.",
          "dyads": [
            {
              "center": "Wyndham Street Spine",
              "left": "St. George's Square",
              "right": "Plain Frontier Grid",
              "correctSide": "left",
              "relationLabel": "Fans out from",
              "startSeconds": 0,
              "endSeconds": 15,
              "feedback": "Galt's crew drags the iron survey chains straight out of St. George's Square, rejecting a plain frontier grid."
            },
            {
              "center": "Earl of Egremont",
              "left": "London Boardroom Shield",
              "right": "Local Timber Tax",
              "correctSide": "left",
              "relationLabel": "Provides political",
              "startSeconds": 15,
              "endSeconds": 33,
              "feedback": "Naming the corridor for George Francis Wyndham invokes aristocratic favour to shield the unapproved plan from London directors."
            },
            {
              "center": "Scarlet Sighting Poles",
              "left": "Market Square Flats",
              "right": "Hilltop Ridge Vista",
              "correctSide": "right",
              "relationLabel": "Climb toward",
              "startSeconds": 33,
              "endSeconds": 52,
              "feedback": "Instead of staying low beside Market Square, McDonald sights the angled line sharply uphill toward the Hilltop Vista."
            },
            {
              "center": "Speed River Landing",
              "left": "Southern Market Edge",
              "right": "Central Radial Axis",
              "correctSide": "right",
              "relationLabel": "Feeds directly into",
              "startSeconds": 52,
              "endSeconds": 70,
              "feedback": "Despite Dunlop's warning about April mud, the swollen river landing feeds straight into the central radial axis linking water, square, and ridge."
            }
          ],
          "center": {
            "lat": 43.545,
            "lng": -80.2485
          },
          "zoom": 15,
          "interactionMode": "trace_route",
          "markers": [
            {
              "id": "river",
              "label": "Speed River Landing",
              "lat": 43.547934,
              "lng": -80.245634,
              "role": "origin",
              "description": "Swollen brown water and boot-deep clay where Galt's survey begins under cold April rain."
            },
            {
              "id": "square",
              "label": "St. George's Square",
              "lat": 43.545934,
              "lng": -80.249271,
              "role": "hub",
              "description": "Churned clearing of wet stumps and fresh woodchips where the radial streets fan outward."
            },
            {
              "id": "market",
              "label": "Market Square (City Hall)",
              "lat": 43.543218,
              "lng": -80.248736,
              "role": "distractor",
              "description": "Lower southern edge ground off the main diagonal axis."
            },
            {
              "id": "hilltop",
              "label": "Hilltop Vista (28 Norfolk St)",
              "lat": 43.543029,
              "lng": -80.251643,
              "role": "destination",
              "description": "Wind-whipped high ground overlooking the valley mist that anchors the sightline of Wyndham Street."
            }
          ],
          "targetRoute": [
            "river",
            "square",
            "hilltop"
          ],
          "expectedPath": [
            {
              "lat": 43.547934,
              "lng": -80.245634
            },
            {
              "lat": 43.545934,
              "lng": -80.249271
            },
            {
              "lat": 43.543029,
              "lng": -80.251643
            }
          ],
          "feedback": {
            "correct": "You traced the rising radial spine: from Speed River Landing, through the central hub at St. George's Square, straight up to the Hilltop Vista.",
            "incorrect": "Follow the sighting poles uphill: connect Speed River Landing through St. George's Square to the Hilltop Vista, bypassing the lower Market Square flats."
          },
          "sources": [
            {
              "slideNumber": 1,
              "title": "April 23, 1827 — Rain, Chains & an Unapproved Plan",
              "excerpt": "April 23, 1827 (St. George's Day): John Galt, superintendent of the Canada Company, began laying out Guelph beside the Speed River without approval from London directors. Wyndham Street (named after George Francis Wyndham, 4th Earl of Egremont) was staked as the angled central radial spine meeting St. George's Square, replacing a plain frontier grid."
            }
          ],
          "sceneClock": "Late morning",
          "defaultLayer": "aerial",
          "allowDraw": true,
          "pins": [
            {
              "id": "river",
              "label": "Speed River Landing",
              "lat": 43.547934,
              "lng": -80.245634
            },
            {
              "id": "market",
              "label": "Market Square (City Hall)",
              "lat": 43.543218,
              "lng": -80.248736
            },
            {
              "id": "square",
              "label": "St. George's Square",
              "lat": 43.545934,
              "lng": -80.249271
            },
            {
              "id": "hilltop",
              "label": "Hilltop Vista (28 Norfolk St)",
              "lat": 43.543029,
              "lng": -80.251643
            }
          ],
          "paths": [
            {
              "id": "wyndham-spine",
              "kind": "polyline",
              "label": "Wyndham Street Spine",
              "color": "#14b8a6",
              "weight": 5,
              "points": [
                [
                  43.542484,
                  -80.242855
                ],
                [
                  43.543218,
                  -80.248736
                ],
                [
                  43.545934,
                  -80.249271
                ],
                [
                  43.546682,
                  -80.250222
                ]
              ]
            },
            {
              "id": "hilltop-vista",
              "kind": "polyline",
              "label": "Hilltop Vista",
              "color": "#f59e0b",
              "weight": 4,
              "dashed": true,
              "points": [
                [
                  43.543218,
                  -80.248736
                ],
                [
                  43.543029,
                  -80.251643
                ]
              ]
            }
          ],
          "steps": [
            {
              "id": "s1",
              "label": "Speed River Bank",
              "center": {
                "lat": 43.547934,
                "lng": -80.245634
              },
              "zoom": 16,
              "highlightPinIds": [
                "river"
              ],
              "highlightPathIds": [
                "wyndham-spine"
              ],
              "narrationText": "Galt refuses to yield an inch, ordering McDonald's crew to drag their iron survey chains northwest out of St. George's Square toward the steep pine-slick ridge. He shouts over the downpour that this central diagonal spine will be Wyndham Street, named for George Francis Wyndham, 4th Earl of Egremont, whose aristocratic favour can shield this settlement from London's boardroom. Scarlet sighting poles vanish and reappear through the valley mist as the angled line climbs sharply away from the river flats."
            },
            {
              "id": "s2",
              "label": "St. George's Square",
              "center": {
                "lat": 43.545934,
                "lng": -80.249271
              },
              "zoom": 17,
              "highlightPinIds": [
                "square",
                "market"
              ],
              "highlightPathIds": [
                "wyndham-spine"
              ],
              "narrationText": "Mark the central hub of St. George's Square where Wyndham's five avenues meet."
            },
            {
              "id": "s3",
              "label": "Hilltop Sightline",
              "center": {
                "lat": 43.543123,
                "lng": -80.25019
              },
              "zoom": 16,
              "highlightPinIds": [
                "market",
                "hilltop"
              ],
              "highlightPathIds": [
                "hilltop-vista"
              ],
              "narrationText": "Sight west up the rise toward the hilltop crest Galt saved for civic pride."
            }
          ]
        },
        {
          "id": "ep-wyndham-street-active",
          "conceptId": "ep-wyndham-street",
          "phase": "active",
          "type": "quiz",
          "title": "Holding the Diagonal Spine in the Rain",
          "narrationText": "Halfway up the slick incline, brass links groan in chilled hands as McDonald's chainmen slip backward through churning glacial gravel. Dunlop trudges alongside, pressing Galt to abandon this steep diagonal and survey flat, easy rectangular lots near the water instead. Rain blurs the sightline back toward the grey churn of St. George's Square while every lost minute tightens the knot on McDonald's soaked measuring chain.",
          "elaborativeCue": "Galt braces his rain-spotted parchment against the wind and taps the centrepiece of his fan: picture an open hand-fan pinned at St. George's Square. Wyndham Street is the angled central spine ('W' for the Walking Way up the ridge) linking the Speed River straight through the square to the hilltop focal point. Flanking that spine, three neighbouring ribs hold the geometry together: Carden Street along the southern edge near the market clearing, Woolwich Street bending toward the early outer lots, and Macdonell Street acting as a cross-axis framing the hilltop sightline.",
          "prompt": "Galt braces his rain-spotted parchment against the wind and taps the fan's centrepiece: picture an open hand-fan pinned at St. George's Square. Wyndham Street is the angled central spine ('W' for the Walking Way up the ridge) driving from the Speed River through the square toward the hilltop, flanked by Carden Street along the southern edge near the market clearing, Woolwich Street bending toward the early outer lots, and Macdonell Street crossing to frame the hilltop sightline.\n\nAs McDonald's chainmen fight the slipping gravel and Dunlop argues for flat riverfront lots, which line are they straining to hold true—and what role does it play in Galt's plan?",
          "transitionLine": "Step into the mud beside McDonald and hold the diagonal line true.",
          "options": [
            {
              "id": "opt-wyndham",
              "label": "Wyndham Street — the angled central spine of the radial fan, tying the Speed River through St. George's Square to the hilltop instead of a plain frontier grid."
            },
            {
              "id": "opt-carden",
              "label": "Carden Street — the steep central diagonal climbing straight up the ridge from St. George's Square, while Wyndham Street skirts the southern edge near the market clearing."
            },
            {
              "id": "opt-woolwich",
              "label": "Woolwich Street — the main central spine piercing straight up the gravel incline to the hilltop, while Wyndham Street bends away toward the early outer lots."
            },
            {
              "id": "opt-macdonell",
              "label": "Macdonell Street — the angled central spine linking the river to the hilltop, while Wyndham Street serves strictly as a cross-axis framing the sightline."
            }
          ],
          "correctOptionId": "opt-wyndham",
          "sources": [
            {
              "slideNumber": 1,
              "title": "April 23, 1827 — Rain, Chains & an Unapproved Plan",
              "excerpt": "April 23, 1827 (St. George's Day): John Galt, superintendent of the Canada Company, began laying out Guelph beside the Speed River without approval from London directors. Wyndham Street (named after George Francis Wyndham, 4th Earl of Egremont) was staked as the angled central radial spine meeting St. George's Square, replacing a plain frontier grid."
            }
          ],
          "feedbackByOptionId": {
            "opt-wyndham": "Spot on. On April 23, 1827, Galt keeps McDonald's soaked chain climbing the steep ridge along Wyndham Street precisely because it serves as the angled central spine connecting the Speed River, St. George's Square, and the hilltop focal point—defying Dunlop's push for an easy, flat frontier grid.",
            "opt-carden": "Close in geometry, but the roles are swapped. Carden Street anchors the southern edge near the market clearing; it is Wyndham Street ('W' for Walking Way up the ridge) that forms the angled central radial spine climbing from St. George's Square to the hilltop.",
            "opt-woolwich": "That reverses the two corridors on Galt's soaked sketch. Woolwich Street is the adjacent corridor bending toward the early outer lots, whereas Wyndham Street is the central diagonal spine linking the Speed River through St. George's Square to the hilltop.",
            "opt-macdonell": "Not quite—you have flipped the spine and its cross-axis. Macdonell Street cuts across to frame the hilltop sightline, while Wyndham Street is the central diagonal spine McDonald's chainmen are hauling uphill from St. George's Square."
          },
          "sceneClock": "Early afternoon"
        },
        {
          "id": "ep-wyndham-street-applied",
          "conceptId": "ep-wyndham-street",
          "phase": "applied",
          "type": "scaffold_tree",
          "title": "Final Strike at the Hilltop",
          "narrationText": "Gasping through wind-whipped mist, the mud-caked crew hauls the last link onto The Hilltop Focal Point as dusk begins bleeding the light from the sky. Galt stares back down the cleared sightline to verify that the slope locks cleanly onto St. George's Square, while Dunlop points to exhausted, shivering men who cannot swing another axe in the dark. With one iron-shod stake poised over slick limestone and London's next dispatch already sailing toward them, Galt has seconds to call the final strike.",
          "prompt": "Drive the anchor stake in the dying light, or surrender the ridge tonight? Acting as Galt in this final minute of daylight on April 23, 1827, choose the move that secures the Radial Street Plan without losing the crew to the dark.",
          "rootQuestion": {
            "id": "rq-wyndham-hilltop-strike",
            "prompt": "With one stake poised over slick limestone at The Hilltop Focal Point, Dunlop warning that the crew cannot swing another axe in darkness, and London's next dispatch already at sea, what should Galt order right now?",
            "options": [
              {
                "id": "opt-a",
                "label": "Drive the single anchor stake now to lock the angled central spine onto St. George's Square, then stand the soaked crew down until dawn."
              },
              {
                "id": "opt-b",
                "label": "Abandon the ridge and stake a flat, right-angle Frontier Grid along The Speed River flats where torches are easier to hold."
              },
              {
                "id": "opt-c",
                "label": "Keep the crew swinging axes into the night to clear a full cross-axis and southern market-edge lane before driving any hilltop stake."
              },
              {
                "id": "opt-d",
                "label": "Pull the iron-shod stake, wait for dry weather and London's approval, and let wagons wear a curving path around early river lots instead."
              }
            ],
            "correctOptionId": "opt-a",
            "feedbackByOptionId": {
              "opt-a": "Decisive and sound. Driving the single anchor stake locks the angled central spine between The Hilltop Focal Point and St. George's Square before darkness erases the sightline, while halting axe-work honours Dunlop's warning and leaves secondary cross-axes for daylight.",
              "opt-b": "Retreating to a right-angle Frontier Grid along the river flats surrenders the elevated sightline and hands London's directors the plain grid Galt is defying.",
              "opt-c": "Forcing exhausted men to clear secondary cross-axes and edge lanes in the dark risks serious injury and delays the one stake that anchors the entire fan geometry.",
              "opt-d": "Waiting for London's approval forfeits the initiative while an unapproved plan can still be stopped, and a loose curving wagon path breaks the straight sightline back to St. George's Square."
            },
            "subQuestionsByOptionId": {
              "opt-b": {
                "id": "sq-wyndham-grid-vs-radial",
                "prompt": "Look back down the wet slope toward St. George's Square. Why does abandoning the ridge for a right-angle Frontier Grid beside The Speed River defeat Galt's entire day of labour?",
                "options": [
                  {
                    "id": "sq-b-1",
                    "label": "A flat Frontier Grid severs the angled central spine linking The Hilltop Focal Point to St. George's Square, replacing Galt's fan design with the ordinary layout London expects."
                  },
                  {
                    "id": "sq-b-2",
                    "label": "Iron-shod survey stakes cannot hold in clay beside The Speed River, whereas limestone on the ridge requires no chaining."
                  },
                  {
                    "id": "sq-b-3",
                    "label": "A Frontier Grid forces every street to curve around early river lots, making it impossible for wagons to climb the slope."
                  }
                ],
                "correctOptionId": "sq-b-1",
                "feedbackByOptionId": {
                  "sq-b-1": "Exactly right. The Radial Street Plan depends on an angled central spine connecting the river crossing through St. George's Square to The Hilltop Focal Point; swapping it for a flat grid erases the radial sightline.",
                  "sq-b-2": "Not quite—the crew has already chained through the mud up to limestone. The real loss is geometric and political: dropping the radial spine destroys the fan plan itself.",
                  "sq-b-3": "A Frontier Grid runs in straight perpendicular blocks, not curves; its flaw here is that it abandons the radial sightline anchoring the town to the hilltop."
                }
              },
              "opt-c": {
                "id": "sq-wyndham-priority-axis",
                "prompt": "The crew is shivering and cannot safely swing axes after dusk. Which single physical mark must go into the ground tonight so tomorrow's daylight work still radiates from St. George's Square?",
                "options": [
                  {
                    "id": "sq-c-1",
                    "label": "The southern edge lane beside the river flats, because market lots must be fenced before the ridge is measured."
                  },
                  {
                    "id": "sq-c-2",
                    "label": "The single hilltop anchor stake fixing the central angled spine onto St. George's Square, leaving secondary cross-axes for morning light."
                  },
                  {
                    "id": "sq-c-3",
                    "label": "Every cross-axis framing the ridge at once, because a radial fan collapses unless all side streets are cut on the same evening."
                  }
                ],
                "correctOptionId": "sq-c-2",
                "feedbackByOptionId": {
                  "sq-c-1": "Market-edge lanes sit along the southern flank and can be laid off the main survey tomorrow; without the hilltop anchor, the central spine loses its alignment.",
                  "sq-c-2": "Correct. Fixing the central spine between St. George's Square and The Hilltop Focal Point gives tomorrow's rested crew a locked baseline from which every cross-axis can be swung accurately.",
                  "sq-c-3": "Secondary cross-axes depend on the central spine, not the other way around. Protecting the crew at dusk while planting the main anchor keeps both men and geometry intact."
                }
              },
              "opt-d": {
                "id": "sq-wyndham-wait-vs-stake",
                "prompt": "Galt is working without approval from The Canada Company directors in London, and dusk is closing fast. What happens if he pulls the stake to wait for dry weather and London's dispatch?",
                "options": [
                  {
                    "id": "sq-d-1",
                    "label": "London's directors automatically endorse a radial town plan once settlers wear a curving wagon track between early river lots."
                  },
                  {
                    "id": "sq-d-2",
                    "label": "Staking tomorrow leaves the cleared sightline unchanged, because wet limestone preserves footprints just as reliably as an iron-shod stake."
                  },
                  {
                    "id": "sq-d-3",
                    "label": "Delaying lets London's order halt the unapproved plan before it exists on the ground, while an informal curving track destroys the straight central sightline."
                  }
                ],
                "correctOptionId": "sq-d-3",
                "feedbackByOptionId": {
                  "sq-d-1": "London favours a plain, predictable grid; an unapproved radial layout only holds leverage once its central spine is physically staked into the ground.",
                  "sq-d-2": "Rain and mud wash out temporary marks overnight. Only the driven iron-shod stake locks the surveyed sightline down to St. George's Square.",
                  "sq-d-3": "Spot on. Driving the stake tonight establishes the unapproved radial spine as a physical fact on April 23, 1827, before London's dispatch can stop it."
                }
              }
            }
          },
          "sources": [
            {
              "slideNumber": 1,
              "title": "April 23, 1827 — Rain, Chains & an Unapproved Plan",
              "excerpt": "April 23, 1827 (St. George's Day): John Galt, superintendent of the Canada Company, began laying out Guelph beside the Speed River without approval from London directors. Wyndham Street (named after George Francis Wyndham, 4th Earl of Egremont) was staked as the angled central radial spine meeting St. George's Square, replacing a plain frontier grid."
            }
          ],
          "sceneClock": "Late afternoon"
        },
        {
          "id": "ep-wyndham-street-peer",
          "conceptId": "ep-wyndham-street",
          "phase": "peer",
          "type": "peer_commons",
          "title": "Dusk on the Crest: Defending the Radial Gamble",
          "narrationText": "The mallet rings against iron and stone, locking the hilltop anchor into place just as a narrow rift in the dusk clouds spills silver light down the raw corridor. From this high crest, Wyndham Street cuts straight through the timber toward St. George's Square and the silver bend of the Speed River below. Whatever London's directors decide when word crosses the Atlantic, one stubborn day in the pouring rain has already stamped an unyielding fan onto the wilderness.",
          "prompt": "Turn to your partner and write a concise brief (3–5 sentences) explaining why John Galt's angled radial spine along Wyndham Street beats a standard frontier grid on April 23, 1827. Connect the physical terrain from the Speed River through St. George's Square up to this hilltop anchor, weigh one practical risk of defying the Canada Company's London directors in the rain, and end with a question that invites your partner to build a sharper, shared design verdict.",
          "sentenceStarters": [
            "Cutting Wyndham Street at an angle from the Speed River to the hilltop crest beats a plain grid because...",
            "Even with rain-soaked chains and no approval from London, anchoring the fan at St. George's Square solves...",
            "The real risk John Galt still has to overcome tomorrow is..., so how would you strengthen our argument?"
          ],
          "rubric": [
            {
              "id": "rubric-terrain-spine",
              "label": "Grounds the Plan in Physical Terrain",
              "description": "Explains specifically how Wyndham Street's diagonal corridor links the Speed River bend, St. George's Square, and the hilltop focal point rather than treating the radial street plan as an abstract diagram."
            },
            {
              "id": "rubric-grid-tradeoff",
              "label": "Weighs Radial Ambition Against Frontier Risk",
              "description": "Contrasts the visual and civic focus of the radial fan against the practical friction of staking an unapproved layout in pouring rain with distant Canada Company oversight."
            },
            {
              "id": "rubric-rise-above",
              "label": "Invites a Rise-Above Synthesis",
              "description": "Closes with a targeted claim or open tension that pushes a classmate to refine, challenge, or combine both perspectives into a stronger planning principle instead of simply agreeing."
            }
          ],
          "riseAbovePrompt": "Read your partner's brief and synthesize both explanations into one shared two-sentence verdict: keep the strongest spatial advantage from their argument, resolve the biggest terrain or governance risk you both spotted on April 23, 1827, and state what makes this radial fan endure.",
          "sources": [
            {
              "slideNumber": 1,
              "title": "April 23, 1827 — Rain, Chains & an Unapproved Plan",
              "excerpt": "April 23, 1827 (St. George's Day): John Galt, superintendent of the Canada Company, began laying out Guelph beside the Speed River without approval from London directors. Wyndham Street (named after George Francis Wyndham, 4th Earl of Egremont) was staked as the angled central radial spine meeting St. George's Square, replacing a plain frontier grid."
            }
          ],
          "sceneClock": "Dusk"
        }
      ]
    },
    {
      "id": "ep-speed-river-priory",
      "title": "The Priory & Speed River: Elm Logs, Waterpower & Galt's Recall",
      "season": 1,
      "tier": 1,
      "legendOrMysteryTag": "confirmed",
      "prerequisites": [
        "ep-wyndham-street"
      ]
    },
    {
      "id": "ep-market-square-railway",
      "title": "Market Square & The Iron Cut: City Hall Meets the 1856 Railway",
      "season": 1,
      "tier": 1,
      "legendOrMysteryTag": "confirmed",
      "prerequisites": [
        "ep-speed-river-priory"
      ]
    },
    {
      "id": "ep-prohibition-tunnels-albion",
      "title": "Underground Rumors: Smuggling Tunnels, Al Capone, and the Albion Ghost",
      "season": 2,
      "tier": 2,
      "legendOrMysteryTag": "local_legend_unverified",
      "prerequisites": [
        "ep-market-square-railway"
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
            {
              "fromIndex": 0,
              "toIndex": 1,
              "label": "sets site for"
            },
            {
              "fromIndex": 1,
              "toIndex": 2,
              "label": "reshaped by"
            },
            {
              "fromIndex": 2,
              "toIndex": 3,
              "label": "expands into"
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
      "id": "ep-wyndham-catchup-intro",
      "conceptId": "ent-canada-company",
      "targetConceptId": "ep-wyndham-street",
      "phase": "meaningful",
      "type": "info",
      "isMonologue": true,
      "isCatchupIntro": true,
      "locale": "en-CA",
      "title": "Setting the Stage: Before You Reach Wyndham Street",
      "audioUrl": wyndhamCatchupIntroAudio,
      "narrationText": "It is 1827. Europe is engaged in a fierce race to settle Upper Canada—and in the rain beside the Speed River, one unauthorized swing of an axe is about to defy London. Before you step onto Wyndham Street itself, let's catch you up on four quick pieces of the puzzle: the land firm paying the bills, the river bend they've reached, the novelist calling the shots, and the European blueprint he's hiding.",
      "callouts": [
        "Complete the 4 quick foundation cards (The Canada Company, Speed River Crossing, John Galt, and the Radial Fan Blueprint) to unlock the main Wyndham Street episode.",
        "Watch the Foundation Catch-Up bar above to track how close you are to the core concept."
      ]
    },
    {
      "id": "ent-canada-company-m1",
      "conceptId": "ent-canada-company",
      "phase": "meaningful",
      "type": "choice",
      "title": "London Ledgers in the Bush",
      "questionAudioUrl": canadaCompanyM1Audio,
      "narrationText": "It is 1826. Across the Atlantic, Britain is racing to clear and settle the forests of Upper Canada, today's Ontario, and a group of wealthy London investors has just formed a private land company to buy millions of acres. Back in Britain, the directors want quick returns by chopping that bush into uniform, easy-to-sell rectangular town and farm lots as cheaply as possible. Out in the muddy frontier camps, though, the company's own field manager is staring at a blank map—and tossing the plain surveyor's ruler aside.",
      "prompt": "Predict what the London directors care about most when approving a new town plan:",
      "options": [
        {
          "id": "a",
          "label": "Fast, cheap, uniform lots that sold cleanly to settlers on paper"
        },
        {
          "id": "b",
          "label": "Hand-crafted European plazas designed to win architecture prizes"
        },
        {
          "id": "c",
          "label": "Leaving the riverbank untouched as a permanent wildlife reserve"
        }
      ],
      "correctOptionId": "a",
      "remedialByOptionId": {
        "b": "rem-canada-ledger-vs-fan",
        "c": "rem-canada-ledger-vs-fan"
      },
      "misconceptionLabelsByOptionId": {
        "b": "Confusing London profit motives with civic prestige",
        "c": "Assuming a land-sale firm wanted untouched reserves"
      },
      "feedbackByOptionId": {
        "a": "Spot on. The British-backed Canada Company answered to shareholders who wanted orderly, low-cost land sales—setting up an inevitable clash with a field manager who craved grand design.",
        "b": "Not quite. The London board viewed Upper Canada through ledger books, prioritizing predictable, low-cost lot sales over expensive European showpieces.",
        "c": "Not at all. The Canada Company bought that land specifically to clear, survey, and sell it to incoming settlers as briskly as possible."
      }
    },
    {
      "id": "ent-canada-company-a1",
      "conceptId": "ent-canada-company",
      "phase": "active",
      "type": "quiz",
      "title": "Read the Pattern",
      "questionAudioUrl": canadaCompanyA1Audio,
      "prompt": "It is 1826, and the London board is tracking every acre in tidy ledgers. If the Canada Company measures success in predictable lot sales, what tension erupts when its superintendent builds an angled European street fan?",
      "options": [
        {
          "id": "a",
          "label": "Oddly shaped lots and grand unapproved layouts threatened the board's tidy bookkeeping"
        },
        {
          "id": "b",
          "label": "London would immediately abandon Upper Canada and sell the land back to France"
        },
        {
          "id": "c",
          "label": "Settlers would refuse to buy land anywhere near a town square"
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Exactly. An unauthorized radial design meant irregular wedges of land and extra surveying effort, clashing directly with the London office's obsession with uniform profits.",
        "b": "No—France had ceded the territory decades earlier, and the Canada Company had millions of acres on its books.",
        "c": "Actually, a lively central square made a town far more attractive to settlers; the real friction was between frontier flair and London bureaucracy."
      }
    },
    {
      "id": "ent-speed-river-guelph-m1",
      "conceptId": "ent-speed-river-guelph",
      "phase": "meaningful",
      "type": "choice",
      "title": "April Stakes in the Cedar Bush",
      "questionAudioUrl": speedRiverM1Audio,
      "narrationText": "It is April 23, 1827. Britain's frontier crews are pushing deeper into the Upper Canadian wilderness, and a small survey party has just hacked through thick maple and cedar to reach a stony bend along the Speed River. Most crews ignore the curve of the water and stamp straight north-south streets across hills and swamps alike. Standing above the rushing spring current, the crew watches their leader drive a stake into a gentle rise overlooking the river—as if pinning down the hub of a giant wheel.",
      "prompt": "Predict what they are marking on that rise above the river:",
      "options": [
        {
          "id": "a",
          "label": "A central public square angled to connect with the river crossing below"
        },
        {
          "id": "b",
          "label": "A hidden timber smuggling dock meant to dodge British customs"
        },
        {
          "id": "c",
          "label": "A temporary army camp designed to be torn down before winter"
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Yes. On April 23, 1827, that spot became the anchor of Guelph—centred on St. George's Square overlooking the Speed River rather than ignoring the landscape.",
        "b": "Not here. This was an official Canada Company founding site on April 23, 1827, anchored by a planned town centre overlooking the Speed River.",
        "c": "No—they were laying the permanent foundation of Guelph, starting with St. George's Square on the high ground above the Speed River."
      }
    },
    {
      "id": "ent-speed-river-guelph-a1",
      "conceptId": "ent-speed-river-guelph",
      "phase": "active",
      "type": "quiz",
      "title": "Read the Pattern",
      "questionAudioUrl": speedRiverA1Audio,
      "prompt": "It is April 23, 1827, and the first stake is in the mud above the Speed River. Why does placing St. George's Square on rising ground above the river shape the streets built beside it?",
      "options": [
        {
          "id": "a",
          "label": "Angled avenues like Wyndham Street can link the river crossing straight into the civic heart"
        },
        {
          "id": "b",
          "label": "It forces every street to avoid the water completely for miles"
        },
        {
          "id": "c",
          "label": "It makes the town impossible to survey without building canals first"
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Right. Anchoring the square above the bend let Wyndham Street act as a dramatic spine linking the Speed River directly into St. George's Square.",
        "b": "On the contrary, the layout intentionally drew traffic and sightlines from the Speed River straight up to the square.",
        "c": "No canals were needed—just angled street corridors connecting the river crossing to the central rise."
      }
    },
    {
      "id": "ent-john-galt-m1",
      "conceptId": "ent-john-galt",
      "phase": "meaningful",
      "type": "choice",
      "title": "Stagecraft in the Mud",
      "questionAudioUrl": johnGaltM1Audio,
      "narrationText": "It is the spring of 1827. As Europe pours settlers into Upper Canada's dense timberlands, a restless Scottish novelist is standing ankle-deep in frontier mud, newly hired to oversee a massive British land settlement. Back in London, his bosses expect a dutiful bureaucrat who will copy standard square-grid town maps and keep expenses down. Instead, the writer is pacing the felled maple trees like a theatre director—sketching sweeping angled avenues radiating from a central square like the folds of an open fan.",
      "prompt": "Predict what this superintendent does before asking his London bosses for permission:",
      "options": [
        {
          "id": "a",
          "label": "He cut the angled avenues straight into the forest and named streets after powerful British patrons"
        },
        {
          "id": "b",
          "label": "He mailed three grid drafts back to London and waited six months for approval"
        },
        {
          "id": "c",
          "label": "He abandoned the settlement to write another novel in Montreal"
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "That restless novelist was John Galt. Treating Guelph like his living stage, Galt carved his unauthorized fan layout into the bush and named Wyndham Street after George Francis Wyndham, 4th Earl of Egremont, to flatter influential patrons back in Britain.",
        "b": "That restless novelist was John Galt, and waiting quietly was never his style. He went straight ahead—cutting his radial plan into the forest and naming Wyndham Street after the 4th Earl of Egremont before London could veto it.",
        "c": "That restless novelist was John Galt, and instead of walking away, he turned the Upper Canadian wilderness into a grand design—laying out St. George's Square and naming Wyndham Street after the 4th Earl of Egremont."
      }
    },
    {
      "id": "ent-john-galt-a1",
      "conceptId": "ent-john-galt",
      "phase": "active",
      "type": "quiz",
      "title": "Read the Pattern",
      "questionAudioUrl": johnGaltA1Audio,
      "prompt": "It is 1827, and John Galt is treating this frontier clearing like a stage for British elites. Knowing he thinks like a storyteller courting powerful patrons, why does he name a flagship avenue Wyndham Street?",
      "options": [
        {
          "id": "a",
          "label": "To honour George Francis Wyndham, 4th Earl of Egremont, lending aristocratic prestige to his new town"
        },
        {
          "id": "b",
          "label": "Because \"Wyndham\" was the local surveyor's term for a straight checkerboard road"
        },
        {
          "id": "c",
          "label": "To obey a strict alphabetical street-naming rule written in London"
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Spot on. Naming Wyndham Street after the 4th Earl of Egremont—just as Lower Wyndham was originally Huskisson Street until 1956—tied Galt's frontier showpiece to powerful British names.",
        "b": "Not at all—Wyndham Street was part of an angled radial fan, and its name honoured George Francis Wyndham, 4th Earl of Egremont.",
        "c": "No alphabetical rule existed; Galt chose prominent British aristocratic and political names to elevate his creation."
      }
    },
    {
      "id": "ent-radial-fan-plan-m1",
      "conceptId": "ent-radial-fan-plan",
      "phase": "meaningful",
      "type": "choice",
      "title": "Throwing Out the Checkerboard",
      "questionAudioUrl": radialFanM1Audio,
      "narrationText": "It is 1827. Across North America, new frontier towns are growing on a simple checkerboard grid of identical square blocks—easy for any clerk to slice up without worrying about hills, rivers, or grand views. Here in Upper Canada, though, one brand-new town plan is throwing out the checkerboard, fanning wide angled avenues out from a central square like spokes toward the river.",
      "prompt": "Predict the biggest practical headache created by swapping a checkerboard grid for a radial fan:",
      "options": [
        {
          "id": "a",
          "label": "Oddly angled wedge lots and tricky corners that complicate standard surveying and lot sales"
        },
        {
          "id": "b",
          "label": "Every avenue becomes a dead end with no path down to the river"
        },
        {
          "id": "c",
          "label": "Shops cannot be built facing onto the central square"
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Exactly. A European-inspired radial fan centred on St. George's Square created sweeping sightlines down Wyndham Street to the Speed River, but left surveyors juggling irregular wedge lots instead of neat rectangles.",
        "b": "Actually, the fan's spokes were built specifically to channel movement between the central square and the Speed River.",
        "c": "In fact, St. George's Square became the bustling commercial heart, though buildings had to adapt to unusual angled corners."
      }
    },
    {
      "id": "ent-radial-fan-plan-a1",
      "conceptId": "ent-radial-fan-plan",
      "phase": "active",
      "type": "quiz",
      "title": "Read the Pattern",
      "questionAudioUrl": radialFanA1Audio,
      "prompt": "It is 1827, and the angled spokes are being cut into the bush. As you walk up Wyndham Street toward St. George's Square, what core design idea are you experiencing?",
      "options": [
        {
          "id": "a",
          "label": "A European-inspired radial sightline pulling movement from the Speed River straight into the town's central hub"
        },
        {
          "id": "b",
          "label": "A standard British checkerboard grid meant to hide the river behind identical blocks"
        },
        {
          "id": "c",
          "label": "A 1956 highway project that invented diagonal streets for modern cars"
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Yes! You are walking straight along Galt's 1827 radial fan—built to link the Speed River to St. George's Square with unmistakable European drama.",
        "b": "The opposite is true: Galt rejected the plain frontier grid specifically so the river and central square would meet in a sweeping visual fan.",
        "c": "In 1956, Huskisson Street was simply renamed Lower Wyndham; the angled fan itself dates all the way back to April 23, 1827."
      }
    },
    {
      "id": "ep-wyndham-street-monologue",
      "conceptId": "ep-wyndham-street",
      "phase": "meaningful",
      "type": "info",
      "isMonologue": true,
      "locale": "en-CA",
      "title": "Grid or Gamble? Standing in the Mud",
      "narrationText": "Now step into a pouring spring afternoon in that same forest clearing. Cold rain runs off your brim as axes bite into a towering maple beside a bend in the river. Back across the ocean, distant investors expect a straight, cheap checkerboard of lots. Yet the story-obsessed manager standing beside you refuses to draw a plain box—he wants a bold, radiating boulevard climbing toward a central town square.",
      "audioUrl": wyndhamMonologueAudio,
      "callouts": [
        "Notice the human tension before we introduce any names: fast, predictable profit versus an ambitious civic blueprint in the mud.",
        "Next, we will fade in the real company, leader, and street geometry one piece at a time."
      ]
    },
    {
      "id": "ep-wyndham-street-meaningful",
      "conceptId": "ep-wyndham-street",
      "phase": "meaningful",
      "type": "choice",
      "locale": "en-CA",
      "title": "Wyndham Street: The Fan's Centre Rib",
      "questionAudioUrl": wyndhamMeaningfulAudio,
      "prompt": "Cold April rain hammers the swollen Speed River as John Galt sinks boot-deep into sucking clay at the edge of St. George's Square. Gripping a water-logged draft, the novelist-turned-superintendent waves over chief surveyor John McDonald and points across the scent of freshly cut cedar chips. Forget the monotonous frontier grid, Galt insists—they are staking an open European fan from this clearing before daylight slips away.\n\nWith a muddy glove, Galt traces the thickest ink line on his soaked parchment: a bold diagonal spine running up from the river flats, cutting straight through the clearing, and climbing toward the high ridge. Think of a handheld folding fan, he tells McDonald—this central street is the sturdy centre rib holding every outer slat in place, turning raw bush into a grand town that draws the eye uphill instead of boxing settlers into endless right angles. The Canada Company Court of Directors back in London never approved this layout, and their orders could arrive any day to halt it. To buy political cover, Galt names the avenue Wyndham Street after George Francis Wyndham, 4th Earl of Egremont, betting an English nobleman's prestige will make distant directors hesitate before pulling up his stakes. Rain streams off McDonald's hat brim as the heavy survey chain clinks in the mud—does McDonald trust a writer's bold geometry in ankle-deep swamp?\n\nBased on Galt's soggy blueprint, what is Wyndham Street meant to be?",
      "options": [
        {
          "id": "opt-central-spine",
          "label": "An angled central spine—like a folding fan's centre rib—linking the Speed River through St. George's Square uphill, named for an English earl to shield the unapproved plan."
        },
        {
          "id": "opt-frontier-grid",
          "label": "A standard ninety-degree frontier street ordered by London's directors, dividing the muddy riverside flats into identical rectangular lots."
        },
        {
          "id": "opt-edge-boundary",
          "label": "A flat outer perimeter lane skirting the southern edge of St. George's Square so survey crews can avoid staking straight into the steep ridge."
        },
        {
          "id": "opt-surveyor-tribute",
          "label": "A temporary cedar-hauling track beside the river, named in honour of McDonald's survey crew before any permanent streets are chosen."
        }
      ],
      "correctOptionId": "opt-central-spine",
      "remedialByOptionId": {
        "opt-frontier-grid": "rem-wyndham-grid-vs-radial",
        "opt-edge-boundary": "rem-wyndham-grid-vs-radial",
        "opt-surveyor-tribute": "rem-wyndham-grid-vs-radial"
      },
      "misconceptionLabelsByOptionId": {
        "opt-frontier-grid": "Confusing Galt's radial fan with London's grid",
        "opt-edge-boundary": "Mistaking the central spine for a flat perimeter lane",
        "opt-surveyor-tribute": "Mistaking an aristocratic shield for a temporary track"
      },
      "feedbackByOptionId": {
        "opt-central-spine": "Exactly right. Wyndham Street is the angled central radial spine anchoring Galt's fan-shaped plan from the Speed River through St. George's Square toward the hilltop—and naming it after the 4th Earl of Egremont is Galt's calculated gamble to protect his unauthorized layout from London.",
        "opt-frontier-grid": "Not quite. Galt is explicitly rejecting the monotonous ninety-degree frontier grid, and London's Canada Company Court of Directors never approved this radial design.",
        "opt-edge-boundary": "Not quite. Rather than hugging a flat outer edge to dodge the slope, Wyndham Street cuts straight through the heart of St. George's Square and climbs up toward the ridge as the fan's central spine.",
        "opt-surveyor-tribute": "Not quite. Galt is staking a permanent central avenue, not a temporary logging track, and he names it after George Francis Wyndham, 4th Earl of Egremont, to borrow aristocratic prestige."
      },
      "sources": [
        {
          "slideNumber": 1,
          "title": "April 23, 1827 — Rain, Chains & an Unapproved Plan",
          "excerpt": "April 23, 1827 (St. George's Day): John Galt, superintendent of the Canada Company, began laying out Guelph beside the Speed River without approval from London directors. Wyndham Street (named after George Francis Wyndham, 4th Earl of Egremont) was staked as the angled central radial spine meeting St. George's Square, replacing a plain frontier grid."
        }
      ],
      "narrationText": "Cold April rain hammers the swollen Speed River as John Galt sinks boot-deep into sucking clay at the edge of St. George's Square. Gripping a water-logged draft, the novelist-turned-superintendent waves over chief surveyor John McDonald and points across the scent of freshly cut cedar chips. Forget the monotonous frontier grid, Galt insists—they are staking an open European fan from this clearing before daylight slips away.",
      "sceneClock": "Dawn"
    },
    {
      "id": "ep-wyndham-street-motivational",
      "conceptId": "ep-wyndham-street",
      "phase": "motivational",
      "type": "choice",
      "locale": "en-CA",
      "title": "Mud Trap or Fait Accompli?",
      "questionAudioUrl": wyndhamMotivationalAudio,
      "narrationText": "Before McDonald can unroll his chain, Warden of the Forests Dr. William 'Tiger' Dunlop crashes out of the cedar bush with an axe over one shoulder and rain streaming down his wool coat. He slaps a wet hand onto Galt's bleeding parchment, warning that shivering settlers need dry cabins, not diagonal grandstanding that will turn the clearing into a mud trap. Worse, Dunlop snaps, The Canada Company Court of Directors in London never authorized a single angled street and could strip Galt's command before his ink even dries.",
      "prompt": "Rain is pooling over the bleeding ink, and Dunlop's warning hangs in the wet cedar air. If Galt yields to a plain rectangular frontier grid, he avoids London's anger—yet risks building just another forgettable mud camp. If he stakes the angled spine linking The Speed River through St. George's Square right now, he bets his entire career on an unauthorized plan. What is the decisive gamble that forces both the terrain and distant directors to bend?",
      "options": [
        {
          "id": "opt-stake-spine",
          "label": "Stake the angled central spine from The Speed River through St. George's Square today, turning the rising ground into an irreversible focal point before London can intervene."
        },
        {
          "id": "opt-frontier-grid",
          "label": "Fold up the radial parchment and lay a plain frontier grid along the river flats so cabins rise quickly and London sees no disobedience."
        },
        {
          "id": "opt-wait-london",
          "label": "Halt the survey chains in the downpour and write to The Canada Company Court of Directors for formal approval before cutting a single street."
        },
        {
          "id": "opt-cabin-only",
          "label": "Let settlers clear random cabin plots around St. George's Square this spring and postpone every street alignment until autumn."
        }
      ],
      "correctOptionId": "opt-stake-spine",
      "feedbackByOptionId": {
        "opt-stake-spine": "That is Galt's audacious counter-move. Once cedar stumps are felled and survey stakes lock the diagonal spine into St. George's Square, the town's radial heart becomes a physical fact on the ground—far harder for The Canada Company Court of Directors to erase from across the Atlantic than a line on wet paper.",
        "opt-frontier-grid": "A plain frontier grid satisfies Dunlop's demand for speed and spares Galt a clash with London, yet it surrenders the very asset that makes the settlement stand apart: a commanding central axis climbing away from The Speed River into a true town centre.",
        "opt-wait-london": "Waiting months for mail ships to cross the Atlantic leaves shivering settlers stranded in the mud and gives London bureaucrats every excuse to impose a standard, lifeless grid from afar.",
        "opt-cabin-only": "Scattering unaligned cabins around the clearing guarantees the exact mud-choked chaos Dunlop fears, making it nearly impossible to carve a clean radial centre through St. George's Square later."
      },
      "explanation": "On April 23, 1827, Galt faces a paradox: obeying caution protects his title today, yet only an irreversible physical commitment—staking the angled spine between The Speed River and St. George's Square in the rain—can make his unauthorized radial town real before distant directors shut it down.",
      "transitionLine": "With London's wrath hanging overhead, can Galt answer Dunlop's challenge?",
      "sources": [
        {
          "slideNumber": 1,
          "title": "April 23, 1827 — Rain, Chains & an Unapproved Plan",
          "excerpt": "April 23, 1827 (St. George's Day): John Galt, superintendent of the Canada Company, began laying out Guelph beside the Speed River without approval from London directors. Wyndham Street (named after George Francis Wyndham, 4th Earl of Egremont) was staked as the angled central radial spine meeting St. George's Square, replacing a plain frontier grid."
        }
      ],
      "sceneClock": "Mid-morning"
    },
    {
      "id": "ep-wyndham-street-multisensory",
      "conceptId": "ep-wyndham-street",
      "phase": "multisensory",
      "type": "geo_map",
      "title": "Wyndham Street: Staking the Angled Spine",
      "questionAudioUrl": wyndhamMultisensoryAudio,
      "prompt": "Trace the wet, rising corridor Galt is carving from Speed River Landing through St. George's Square to the Hilltop Vista, and match each relational cue as the April 23, 1827 field dispatch unfolds.",
      "narrationText": "Galt refuses to yield an inch, ordering McDonald's crew to drag their iron survey chains northwest out of St. George's Square toward the steep pine-slick ridge. He shouts over the downpour that this central diagonal spine will be Wyndham Street, named for George Francis Wyndham, 4th Earl of Egremont, whose aristocratic favour can shield this settlement from London's boardroom. Scarlet sighting poles vanish and reappear through the valley mist as the angled line climbs sharply away from the river flats.",
      "monologueScript": "Galt refuses to yield an inch, ordering McDonald's crew to drag their iron survey chains northwest out of St. George's Square toward the steep pine-slick ridge. He shouts over the downpour that this central diagonal spine will be Wyndham Street, named for George Francis Wyndham, 4th Earl of Egremont, whose aristocratic favour can shield this settlement from London's boardroom. Scarlet sighting poles vanish and reappear through the valley mist as the angled line climbs sharply away from the river flats. Chief Surveyor John McDonald plants his boots in glacial gravel, steadying the wet chain up toward the Hilltop Vista while keeping the lower southern edge beside Market Square off to the side. Down at Speed River Landing, Warden of the Forests Dr. William 'Tiger' Dunlop warns that rising April mud could bog settlers down before dry shelters stand, yet Galt locks river, square, and ridge into one defiant radial axis.",
      "dyads": [
        {
          "center": "Wyndham Street Spine",
          "left": "St. George's Square",
          "right": "Plain Frontier Grid",
          "correctSide": "left",
          "relationLabel": "Fans out from",
          "startSeconds": 0,
          "endSeconds": 15,
          "feedback": "Galt's crew drags the iron survey chains straight out of St. George's Square, rejecting a plain frontier grid."
        },
        {
          "center": "Earl of Egremont",
          "left": "London Boardroom Shield",
          "right": "Local Timber Tax",
          "correctSide": "left",
          "relationLabel": "Provides political",
          "startSeconds": 15,
          "endSeconds": 33,
          "feedback": "Naming the corridor for George Francis Wyndham invokes aristocratic favour to shield the unapproved plan from London directors."
        },
        {
          "center": "Scarlet Sighting Poles",
          "left": "Market Square Flats",
          "right": "Hilltop Ridge Vista",
          "correctSide": "right",
          "relationLabel": "Climb toward",
          "startSeconds": 33,
          "endSeconds": 52,
          "feedback": "Instead of staying low beside Market Square, McDonald sights the angled line sharply uphill toward the Hilltop Vista."
        },
        {
          "center": "Speed River Landing",
          "left": "Southern Market Edge",
          "right": "Central Radial Axis",
          "correctSide": "right",
          "relationLabel": "Feeds directly into",
          "startSeconds": 52,
          "endSeconds": 70,
          "feedback": "Despite Dunlop's warning about April mud, the swollen river landing feeds straight into the central radial axis linking water, square, and ridge."
        }
      ],
      "center": {
        "lat": 43.545,
        "lng": -80.2485
      },
      "zoom": 15,
      "interactionMode": "trace_route",
      "markers": [
        {
          "id": "river",
          "label": "Speed River Landing",
          "lat": 43.547934,
          "lng": -80.245634,
          "role": "origin",
          "description": "Swollen brown water and boot-deep clay where Galt's survey begins under cold April rain."
        },
        {
          "id": "square",
          "label": "St. George's Square",
          "lat": 43.545934,
          "lng": -80.249271,
          "role": "hub",
          "description": "Churned clearing of wet stumps and fresh woodchips where the radial streets fan outward."
        },
        {
          "id": "market",
          "label": "Market Square (City Hall)",
          "lat": 43.543218,
          "lng": -80.248736,
          "role": "distractor",
          "description": "Lower southern edge ground off the main diagonal axis."
        },
        {
          "id": "hilltop",
          "label": "Hilltop Vista (28 Norfolk St)",
          "lat": 43.543029,
          "lng": -80.251643,
          "role": "destination",
          "description": "Wind-whipped high ground overlooking the valley mist that anchors the sightline of Wyndham Street."
        }
      ],
      "targetRoute": [
        "river",
        "square",
        "hilltop"
      ],
      "expectedPath": [
        {
          "lat": 43.547934,
          "lng": -80.245634
        },
        {
          "lat": 43.545934,
          "lng": -80.249271
        },
        {
          "lat": 43.543029,
          "lng": -80.251643
        }
      ],
      "feedback": {
        "correct": "You traced the rising radial spine: from Speed River Landing, through the central hub at St. George's Square, straight up to the Hilltop Vista.",
        "incorrect": "Follow the sighting poles uphill: connect Speed River Landing through St. George's Square to the Hilltop Vista, bypassing the lower Market Square flats."
      },
      "sources": [
        {
          "slideNumber": 1,
          "title": "April 23, 1827 — Rain, Chains & an Unapproved Plan",
          "excerpt": "April 23, 1827 (St. George's Day): John Galt, superintendent of the Canada Company, began laying out Guelph beside the Speed River without approval from London directors. Wyndham Street (named after George Francis Wyndham, 4th Earl of Egremont) was staked as the angled central radial spine meeting St. George's Square, replacing a plain frontier grid."
        }
      ],
      "sceneClock": "Late morning",
      "defaultLayer": "aerial",
      "allowDraw": true,
      "pins": [
        {
          "id": "river",
          "label": "Speed River Landing",
          "lat": 43.547934,
          "lng": -80.245634
        },
        {
          "id": "market",
          "label": "Market Square (City Hall)",
          "lat": 43.543218,
          "lng": -80.248736
        },
        {
          "id": "square",
          "label": "St. George's Square",
          "lat": 43.545934,
          "lng": -80.249271
        },
        {
          "id": "hilltop",
          "label": "Hilltop Vista (28 Norfolk St)",
          "lat": 43.543029,
          "lng": -80.251643
        }
      ],
      "paths": [
        {
          "id": "wyndham-spine",
          "kind": "polyline",
          "label": "Wyndham Street Spine",
          "color": "#14b8a6",
          "weight": 5,
          "points": [
            [
              43.542484,
              -80.242855
            ],
            [
              43.543218,
              -80.248736
            ],
            [
              43.545934,
              -80.249271
            ],
            [
              43.546682,
              -80.250222
            ]
          ]
        },
        {
          "id": "hilltop-vista",
          "kind": "polyline",
          "label": "Hilltop Vista",
          "color": "#f59e0b",
          "weight": 4,
          "dashed": true,
          "points": [
            [
              43.543218,
              -80.248736
            ],
            [
              43.543029,
              -80.251643
            ]
          ]
        }
      ],
      "steps": [
        {
          "id": "s1",
          "label": "Speed River Bank",
          "center": {
            "lat": 43.547934,
            "lng": -80.245634
          },
          "zoom": 16,
          "highlightPinIds": [
            "river"
          ],
          "highlightPathIds": [
            "wyndham-spine"
          ],
          "narrationText": "Galt refuses to yield an inch, ordering McDonald's crew to drag their iron survey chains northwest out of St. George's Square toward the steep pine-slick ridge. He shouts over the downpour that this central diagonal spine will be Wyndham Street, named for George Francis Wyndham, 4th Earl of Egremont, whose aristocratic favour can shield this settlement from London's boardroom. Scarlet sighting poles vanish and reappear through the valley mist as the angled line climbs sharply away from the river flats."
        },
        {
          "id": "s2",
          "label": "St. George's Square",
          "center": {
            "lat": 43.545934,
            "lng": -80.249271
          },
          "zoom": 17,
          "highlightPinIds": [
            "square",
            "market"
          ],
          "highlightPathIds": [
            "wyndham-spine"
          ],
          "narrationText": "Mark the central hub of St. George's Square where Wyndham's five avenues meet."
        },
        {
          "id": "s3",
          "label": "Hilltop Sightline",
          "center": {
            "lat": 43.543123,
            "lng": -80.25019
          },
          "zoom": 16,
          "highlightPinIds": [
            "market",
            "hilltop"
          ],
          "highlightPathIds": [
            "hilltop-vista"
          ],
          "narrationText": "Sight west up the rise toward the hilltop crest Galt saved for civic pride."
        }
      ]
    },
    {
      "id": "ep-wyndham-street-active",
      "conceptId": "ep-wyndham-street",
      "phase": "active",
      "type": "quiz",
      "title": "Holding the Diagonal Spine in the Rain",
      "questionAudioUrl": wyndhamActiveAudio,
      "narrationText": "Halfway up the slick incline, brass links groan in chilled hands as McDonald's chainmen slip backward through churning glacial gravel. Dunlop trudges alongside, pressing Galt to abandon this steep diagonal and survey flat, easy rectangular lots near the water instead. Rain blurs the sightline back toward the grey churn of St. George's Square while every lost minute tightens the knot on McDonald's soaked measuring chain.",
      "elaborativeCue": "Galt braces his rain-spotted parchment against the wind and taps the centrepiece of his fan: picture an open hand-fan pinned at St. George's Square. Wyndham Street is the angled central spine ('W' for the Walking Way up the ridge) linking the Speed River straight through the square to the hilltop focal point. Flanking that spine, three neighbouring ribs hold the geometry together: Carden Street along the southern edge near the market clearing, Woolwich Street bending toward the early outer lots, and Macdonell Street acting as a cross-axis framing the hilltop sightline.",
      "prompt": "Galt braces his rain-spotted parchment against the wind and taps the fan's centrepiece: picture an open hand-fan pinned at St. George's Square. Wyndham Street is the angled central spine ('W' for the Walking Way up the ridge) driving from the Speed River through the square toward the hilltop, flanked by Carden Street along the southern edge near the market clearing, Woolwich Street bending toward the early outer lots, and Macdonell Street crossing to frame the hilltop sightline.\n\nAs McDonald's chainmen fight the slipping gravel and Dunlop argues for flat riverfront lots, which line are they straining to hold true—and what role does it play in Galt's plan?",
      "transitionLine": "Step into the mud beside McDonald and hold the diagonal line true.",
      "options": [
        {
          "id": "opt-wyndham",
          "label": "Wyndham Street — the angled central spine of the radial fan, tying the Speed River through St. George's Square to the hilltop instead of a plain frontier grid."
        },
        {
          "id": "opt-carden",
          "label": "Carden Street — the steep central diagonal climbing straight up the ridge from St. George's Square, while Wyndham Street skirts the southern edge near the market clearing."
        },
        {
          "id": "opt-woolwich",
          "label": "Woolwich Street — the main central spine piercing straight up the gravel incline to the hilltop, while Wyndham Street bends away toward the early outer lots."
        },
        {
          "id": "opt-macdonell",
          "label": "Macdonell Street — the angled central spine linking the river to the hilltop, while Wyndham Street serves strictly as a cross-axis framing the sightline."
        }
      ],
      "correctOptionId": "opt-wyndham",
      "sources": [
        {
          "slideNumber": 1,
          "title": "April 23, 1827 — Rain, Chains & an Unapproved Plan",
          "excerpt": "April 23, 1827 (St. George's Day): John Galt, superintendent of the Canada Company, began laying out Guelph beside the Speed River without approval from London directors. Wyndham Street (named after George Francis Wyndham, 4th Earl of Egremont) was staked as the angled central radial spine meeting St. George's Square, replacing a plain frontier grid."
        }
      ],
      "feedbackByOptionId": {
        "opt-wyndham": "Spot on. On April 23, 1827, Galt keeps McDonald's soaked chain climbing the steep ridge along Wyndham Street precisely because it serves as the angled central spine connecting the Speed River, St. George's Square, and the hilltop focal point—defying Dunlop's push for an easy, flat frontier grid.",
        "opt-carden": "Close in geometry, but the roles are swapped. Carden Street anchors the southern edge near the market clearing; it is Wyndham Street ('W' for Walking Way up the ridge) that forms the angled central radial spine climbing from St. George's Square to the hilltop.",
        "opt-woolwich": "That reverses the two corridors on Galt's soaked sketch. Woolwich Street is the adjacent corridor bending toward the early outer lots, whereas Wyndham Street is the central diagonal spine linking the Speed River through St. George's Square to the hilltop.",
        "opt-macdonell": "Not quite—you have flipped the spine and its cross-axis. Macdonell Street cuts across to frame the hilltop sightline, while Wyndham Street is the central diagonal spine McDonald's chainmen are hauling uphill from St. George's Square."
      },
      "sceneClock": "Early afternoon"
    },
    {
      "id": "ep-wyndham-street-applied",
      "conceptId": "ep-wyndham-street",
      "phase": "applied",
      "type": "scaffold_tree",
      "title": "Final Strike at the Hilltop",
      "questionAudioUrl": wyndhamAppliedAudio,
      "narrationText": "Gasping through wind-whipped mist, the mud-caked crew hauls the last link onto The Hilltop Focal Point as dusk begins bleeding the light from the sky. Galt stares back down the cleared sightline to verify that the slope locks cleanly onto St. George's Square, while Dunlop points to exhausted, shivering men who cannot swing another axe in the dark. With one iron-shod stake poised over slick limestone and London's next dispatch already sailing toward them, Galt has seconds to call the final strike.",
      "prompt": "Drive the anchor stake in the dying light, or surrender the ridge tonight? Acting as Galt in this final minute of daylight on April 23, 1827, choose the move that secures the Radial Street Plan without losing the crew to the dark.",
      "rootQuestion": {
        "id": "rq-wyndham-hilltop-strike",
        "prompt": "With one stake poised over slick limestone at The Hilltop Focal Point, Dunlop warning that the crew cannot swing another axe in darkness, and London's next dispatch already at sea, what should Galt order right now?",
        "options": [
          {
            "id": "opt-a",
            "label": "Drive the single anchor stake now to lock the angled central spine onto St. George's Square, then stand the soaked crew down until dawn."
          },
          {
            "id": "opt-b",
            "label": "Abandon the ridge and stake a flat, right-angle Frontier Grid along The Speed River flats where torches are easier to hold."
          },
          {
            "id": "opt-c",
            "label": "Keep the crew swinging axes into the night to clear a full cross-axis and southern market-edge lane before driving any hilltop stake."
          },
          {
            "id": "opt-d",
            "label": "Pull the iron-shod stake, wait for dry weather and London's approval, and let wagons wear a curving path around early river lots instead."
          }
        ],
        "correctOptionId": "opt-a",
        "feedbackByOptionId": {
          "opt-a": "Decisive and sound. Driving the single anchor stake locks the angled central spine between The Hilltop Focal Point and St. George's Square before darkness erases the sightline, while halting axe-work honours Dunlop's warning and leaves secondary cross-axes for daylight.",
          "opt-b": "Retreating to a right-angle Frontier Grid along the river flats surrenders the elevated sightline and hands London's directors the plain grid Galt is defying.",
          "opt-c": "Forcing exhausted men to clear secondary cross-axes and edge lanes in the dark risks serious injury and delays the one stake that anchors the entire fan geometry.",
          "opt-d": "Waiting for London's approval forfeits the initiative while an unapproved plan can still be stopped, and a loose curving wagon path breaks the straight sightline back to St. George's Square."
        },
        "subQuestionsByOptionId": {
          "opt-b": {
            "id": "sq-wyndham-grid-vs-radial",
            "prompt": "Look back down the wet slope toward St. George's Square. Why does abandoning the ridge for a right-angle Frontier Grid beside The Speed River defeat Galt's entire day of labour?",
            "options": [
              {
                "id": "sq-b-1",
                "label": "A flat Frontier Grid severs the angled central spine linking The Hilltop Focal Point to St. George's Square, replacing Galt's fan design with the ordinary layout London expects."
              },
              {
                "id": "sq-b-2",
                "label": "Iron-shod survey stakes cannot hold in clay beside The Speed River, whereas limestone on the ridge requires no chaining."
              },
              {
                "id": "sq-b-3",
                "label": "A Frontier Grid forces every street to curve around early river lots, making it impossible for wagons to climb the slope."
              }
            ],
            "correctOptionId": "sq-b-1",
            "feedbackByOptionId": {
              "sq-b-1": "Exactly right. The Radial Street Plan depends on an angled central spine connecting the river crossing through St. George's Square to The Hilltop Focal Point; swapping it for a flat grid erases the radial sightline.",
              "sq-b-2": "Not quite—the crew has already chained through the mud up to limestone. The real loss is geometric and political: dropping the radial spine destroys the fan plan itself.",
              "sq-b-3": "A Frontier Grid runs in straight perpendicular blocks, not curves; its flaw here is that it abandons the radial sightline anchoring the town to the hilltop."
            }
          },
          "opt-c": {
            "id": "sq-wyndham-priority-axis",
            "prompt": "The crew is shivering and cannot safely swing axes after dusk. Which single physical mark must go into the ground tonight so tomorrow's daylight work still radiates from St. George's Square?",
            "options": [
              {
                "id": "sq-c-1",
                "label": "The southern edge lane beside the river flats, because market lots must be fenced before the ridge is measured."
              },
              {
                "id": "sq-c-2",
                "label": "The single hilltop anchor stake fixing the central angled spine onto St. George's Square, leaving secondary cross-axes for morning light."
              },
              {
                "id": "sq-c-3",
                "label": "Every cross-axis framing the ridge at once, because a radial fan collapses unless all side streets are cut on the same evening."
              }
            ],
            "correctOptionId": "sq-c-2",
            "feedbackByOptionId": {
              "sq-c-1": "Market-edge lanes sit along the southern flank and can be laid off the main survey tomorrow; without the hilltop anchor, the central spine loses its alignment.",
              "sq-c-2": "Correct. Fixing the central spine between St. George's Square and The Hilltop Focal Point gives tomorrow's rested crew a locked baseline from which every cross-axis can be swung accurately.",
              "sq-c-3": "Secondary cross-axes depend on the central spine, not the other way around. Protecting the crew at dusk while planting the main anchor keeps both men and geometry intact."
            }
          },
          "opt-d": {
            "id": "sq-wyndham-wait-vs-stake",
            "prompt": "Galt is working without approval from The Canada Company directors in London, and dusk is closing fast. What happens if he pulls the stake to wait for dry weather and London's dispatch?",
            "options": [
              {
                "id": "sq-d-1",
                "label": "London's directors automatically endorse a radial town plan once settlers wear a curving wagon track between early river lots."
              },
              {
                "id": "sq-d-2",
                "label": "Staking tomorrow leaves the cleared sightline unchanged, because wet limestone preserves footprints just as reliably as an iron-shod stake."
              },
              {
                "id": "sq-d-3",
                "label": "Delaying lets London's order halt the unapproved plan before it exists on the ground, while an informal curving track destroys the straight central sightline."
              }
            ],
            "correctOptionId": "sq-d-3",
            "feedbackByOptionId": {
              "sq-d-1": "London favours a plain, predictable grid; an unapproved radial layout only holds leverage once its central spine is physically staked into the ground.",
              "sq-d-2": "Rain and mud wash out temporary marks overnight. Only the driven iron-shod stake locks the surveyed sightline down to St. George's Square.",
              "sq-d-3": "Spot on. Driving the stake tonight establishes the unapproved radial spine as a physical fact on April 23, 1827, before London's dispatch can stop it."
            }
          }
        }
      },
      "sources": [
        {
          "slideNumber": 1,
          "title": "April 23, 1827 — Rain, Chains & an Unapproved Plan",
          "excerpt": "April 23, 1827 (St. George's Day): John Galt, superintendent of the Canada Company, began laying out Guelph beside the Speed River without approval from London directors. Wyndham Street (named after George Francis Wyndham, 4th Earl of Egremont) was staked as the angled central radial spine meeting St. George's Square, replacing a plain frontier grid."
        }
      ],
      "sceneClock": "Late afternoon"
    },
    {
      "id": "ep-wyndham-street-peer",
      "conceptId": "ep-wyndham-street",
      "phase": "peer",
      "type": "peer_commons",
      "title": "Dusk on the Crest: Defending the Radial Gamble",
      "questionAudioUrl": wyndhamPeerAudio,
      "narrationText": "The mallet rings against iron and stone, locking the hilltop anchor into place just as a narrow rift in the dusk clouds spills silver light down the raw corridor. From this high crest, Wyndham Street cuts straight through the timber toward St. George's Square and the silver bend of the Speed River below. Whatever London's directors decide when word crosses the Atlantic, one stubborn day in the pouring rain has already stamped an unyielding fan onto the wilderness.",
      "prompt": "Turn to your partner and write a concise brief (3–5 sentences) explaining why John Galt's angled radial spine along Wyndham Street beats a standard frontier grid on April 23, 1827. Connect the physical terrain from the Speed River through St. George's Square up to this hilltop anchor, weigh one practical risk of defying the Canada Company's London directors in the rain, and end with a question that invites your partner to build a sharper, shared design verdict.",
      "sentenceStarters": [
        "Cutting Wyndham Street at an angle from the Speed River to the hilltop crest beats a plain grid because...",
        "Even with rain-soaked chains and no approval from London, anchoring the fan at St. George's Square solves...",
        "The real risk John Galt still has to overcome tomorrow is..., so how would you strengthen our argument?"
      ],
      "rubric": [
        {
          "id": "rubric-terrain-spine",
          "label": "Grounds the Plan in Physical Terrain",
          "description": "Explains specifically how Wyndham Street's diagonal corridor links the Speed River bend, St. George's Square, and the hilltop focal point rather than treating the radial street plan as an abstract diagram."
        },
        {
          "id": "rubric-grid-tradeoff",
          "label": "Weighs Radial Ambition Against Frontier Risk",
          "description": "Contrasts the visual and civic focus of the radial fan against the practical friction of staking an unapproved layout in pouring rain with distant Canada Company oversight."
        },
        {
          "id": "rubric-rise-above",
          "label": "Invites a Rise-Above Synthesis",
          "description": "Closes with a targeted claim or open tension that pushes a classmate to refine, challenge, or combine both perspectives into a stronger planning principle instead of simply agreeing."
        }
      ],
      "riseAbovePrompt": "Read your partner's brief and synthesize both explanations into one shared two-sentence verdict: keep the strongest spatial advantage from their argument, resolve the biggest terrain or governance risk you both spotted on April 23, 1827, and state what makes this radial fan endure.",
      "sources": [
        {
          "slideNumber": 1,
          "title": "April 23, 1827 — Rain, Chains & an Unapproved Plan",
          "excerpt": "April 23, 1827 (St. George's Day): John Galt, superintendent of the Canada Company, began laying out Guelph beside the Speed River without approval from London directors. Wyndham Street (named after George Francis Wyndham, 4th Earl of Egremont) was staked as the angled central radial spine meeting St. George's Square, replacing a plain frontier grid."
        }
      ],
      "sceneClock": "Dusk"
    },
    {
      "id": "ep-speed-river-priory-monologue",
      "conceptId": "ep-speed-river-priory",
      "phase": "meaningful",
      "type": "info",
      "isMonologue": true,
      "locale": "en-CA",
      "title": "1827–1829: Squared Elm Logs Beside the Speed",
      "narrationText": "It is late 1827. The rain from April has turned to crisp river mist along the west bank of the Speed River. Wagons rattle down the raw stump-cleared track toward a striking new log headquarters—squared elm timbers styled with pseudo-Ionic flair. Inside, settlers trade news, collect mail, and wait for Galt's next move. Outside, bills are piling up fast, and London's directors are losing patience.",
      "callouts": [
        "Listen to the opening scene narration before stepping into the first question.",
        "Watch how Galt's ambition on the Speed River collides with the Canada Company's bottom line in 1829."
      ]
    },
    {
      "id": "ep-speed-river-priory-meaningful",
      "conceptId": "ep-speed-river-priory",
      "phase": "meaningful",
      "type": "choice",
      "locale": "en-CA",
      "title": "The Priory: Headquarters on the West Bank",
      "narrationText": "It is 1827, and you are stepping through the timber doorway of The Priory on the west bank of the Speed River. Fresh elm shavings scent the air. Because this is the only substantial building for miles, it doubles as company offices, living quarters, a meeting hall, a temporary tavern, civic chambers, and Guelph's very first post office. A newly arrived settler blinks at the grand name carved on the ledger and assumes a religious monastery once stood here.",
      "prompt": "Why does John Galt's squared elm-log headquarters bear the name 'The Priory'?",
      "options": [
        {
          "id": "a",
          "label": "It honours Charles Prior, the Canada Company agent supervising its construction"
        },
        {
          "id": "b",
          "label": "It was converted from a seventeenth-century stone abbey standing beside the Speed River"
        },
        {
          "id": "c",
          "label": "It marks the private estate of London's Board of Trade"
        }
      ],
      "correctOptionId": "a",
      "remedialByOptionId": {
        "b": "rem-priory-etymology",
        "c": "rem-priory-etymology"
      },
      "misconceptionLabelsByOptionId": {
        "b": "Assuming 'Priory' refers to a religious monastery",
        "c": "Confusing a company field agent with London's Board of Trade"
      },
      "feedbackByOptionId": {
        "a": "Spot on. Despite the monastic ring, The Priory honours Charles Prior, the Canada Company agent overseeing the build on the west bank of the Speed River.",
        "b": "Not here—no stone abbey stood on the Speed River. 'The Priory' is named for Canada Company agent Charles Prior.",
        "c": "Not quite. It serves as the Canada Company's operational hub on the Speed River and honours field agent Charles Prior."
      }
    },
    {
      "id": "ep-speed-river-priory-motivational",
      "conceptId": "ep-speed-river-priory",
      "phase": "motivational",
      "type": "choice",
      "locale": "en-CA",
      "title": "1829: Grand Building or Grounds for Recall?",
      "narrationText": "It is 1829. Invoices for squared elm timbers, road-clearing crews, and The Priory itself are landing on desks in London. Back on the Speed River, settlers rely on the building for shelter, mail, and civic meetings—yet London directors see an unauthorized radial plan and runaway infrastructure bills.",
      "prompt": "With shareholders demanding tighter spending, how do London's directors respond to Galt's infrastructure push in 1829?",
      "options": [
        {
          "id": "a",
          "label": "They dismiss Galt and recall him to England, ending his superintendency"
        },
        {
          "id": "b",
          "label": "They double his budget and authorize a limestone palace beside the river"
        },
        {
          "id": "c",
          "label": "They abandon the settlement and tear down The Priory immediately"
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Yes. London recalls John Galt in 1829—though The Priory stays standing for nearly a century, serving later as William Allan's residence (1838) and even a railway station before its 1926 demolition.",
        "b": "The opposite happens: London balks at Galt's infrastructure costs and recalls him to England in 1829.",
        "c": "No—The Priory endures long after Galt's 1829 recall, surviving until May 4, 1926."
      }
    },
    {
      "id": "ep-speed-river-priory-active",
      "conceptId": "ep-speed-river-priory",
      "phase": "active",
      "type": "quiz",
      "locale": "en-CA",
      "title": "1838: From Company Hub to Mill Power",
      "prompt": "It is 1838 along the Speed River, and entrepreneur William Allan has just purchased The Priory. Why does the surrounding riverbank matter so much to the town's next chapter?",
      "options": [
        {
          "id": "a",
          "label": "The river's current powers Allan's Mill, turning grain processing into early industrial strength"
        },
        {
          "id": "b",
          "label": "The river is drained to build an underground highway beneath downtown"
        },
        {
          "id": "c",
          "label": "The riverbank is reserved solely for private sailing yachts"
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Exactly. William Allan builds Allan's Mill beside the Speed River, turning Galt's founding riverbank into the engine of Guelph's early agrarian economy.",
        "b": "No highway here—Allan harnesses the rushing Speed River to run Allan's Mill.",
        "c": "The Speed River drives working industry, starting with grain processing at Allan's Mill."
      }
    },
    {
      "id": "ep-speed-river-priory-peer",
      "conceptId": "ep-speed-river-priory",
      "phase": "peer",
      "type": "peer_commons",
      "locale": "en-CA",
      "title": "Defending The Priory's Legacy",
      "narrationText": "It is 1829 as John Galt packs his trunks for England, looking back once more at the squared elm logs of The Priory reflecting in the Speed River.",
      "prompt": "In 2–4 sentences, argue whether Galt's spending on The Priory was reckless overreach or essential nation-building for a brand-new settlement—mentioning at least one role the building played (post office, tavern, hall, or later mill/station link).",
      "rubric": [
        "Names at least one real function of The Priory (post office, meeting hall, tavern, or headquarters).",
        "Weighs London shareholder cost control against frontier survival needs.",
        "Ends with one open question for a classmate."
      ],
      "placeholder": "Galt's spending on The Priory looks bold because..."
    },
    {
      "id": "ep-market-square-railway-monologue",
      "conceptId": "ep-market-square-railway",
      "phase": "meaningful",
      "type": "info",
      "isMonologue": true,
      "locale": "en-CA",
      "title": "1856: Steam, Limestone & The Iron Cut",
      "narrationText": "It is 1856. Twenty-nine years after Galt's rain-soaked stake, downtown Guelph is roaring to life. Masons are hoisting dressed limestone blocks for William Thomas's grand new Renaissance Revival City Hall at Market Square. Just steps away, steel rails of the Grand Trunk Railway are driving straight through the heart of Galt's public green space along Carden Street—forcing civic idealism and steam-age speed into permanent collision.",
      "callouts": [
        "Notice how two 1856 icons rise side by side: limestone City Hall and the Grand Trunk Railway.",
        "Ask yourself: does the railway rescue Galt's town plan or break it?"
      ]
    },
    {
      "id": "ep-market-square-railway-meaningful",
      "conceptId": "ep-market-square-railway",
      "phase": "meaningful",
      "type": "choice",
      "locale": "en-CA",
      "title": "When Iron Slices the Crescent",
      "narrationText": "It is 1856, and you are standing on Carden Street watching railway navvies hammer spikes into wooden ties. Behind you rises the scaffolding of the new limestone City Hall on Market Square—built for council chambers, a marketplace, a fire hall, and a courtroom. Ahead of you, the Grand Trunk Railway's mainline refuses to bend around town, carving straight across Galt's 1827 public green space.",
      "prompt": "As the 1856 Grand Trunk Railway arrives in downtown Guelph, what happens to John Galt's original Market Square layout?",
      "options": [
        {
          "id": "a",
          "label": "The railway cuts straight through downtown's public green space, permanently altering Market Square along Carden Street"
        },
        {
          "id": "b",
          "label": "The railway curves cleanly around the outer farmland five miles from downtown"
        },
        {
          "id": "c",
          "label": "Guelph cancels the railway so the crescent stays completely free of tracks"
        }
      ],
      "correctOptionId": "a",
      "remedialByOptionId": {
        "b": "rem-railway-vs-galt",
        "c": "rem-railway-vs-galt"
      },
      "misconceptionLabelsByOptionId": {
        "b": "Assuming the GTR skirted the edge of town",
        "c": "Assuming civic planners halted the 1856 mainline"
      },
      "feedbackByOptionId": {
        "a": "Exactly. Rather than skirting town, the 1856 Grand Trunk Railway pushes straight through Galt's public green space, redefining Carden Street and Market Square forever.",
        "b": "No—the GTR drives right through the heart of downtown along Carden Street instead of detouring outside town.",
        "c": "Not at all: Guelph welcomes the railway's economic surge, even though its tracks sever parts of Galt's original square."
      }
    },
    {
      "id": "ep-market-square-railway-motivational",
      "conceptId": "ep-market-square-railway",
      "phase": "motivational",
      "type": "choice",
      "locale": "en-CA",
      "title": "1856–1857: Building Civic Pride in Limestone",
      "narrationText": "It is 1857, and scaffolding is coming down around Toronto architect William Thomas's new Renaissance Revival City Hall at Market Square. Locomotives hiss nearby on Carden Street. Town leaders want one unmistakable limestone anchor that proves Guelph is no longer a muddy frontier camp.",
      "prompt": "What combination of civic roles does Guelph's 1856–1857 limestone City Hall bring under one roof at Market Square?",
      "options": [
        {
          "id": "a",
          "label": "Municipal offices, a marketplace, a fire hall, and a courtroom"
        },
        {
          "id": "b",
          "label": "A private railway roundhouse and coal depot only"
        },
        {
          "id": "c",
          "label": "A Canada Company log tavern moved from The Priory"
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Yes! William Thomas designs City Hall as a multi-use civic anchor—offices, market, fire hall, and courtroom—standing proudly beside the new railway corridor.",
        "b": "No—the railway operates from its own station on Carden Street; City Hall is the town's multi-use civic heart.",
        "c": "The Priory stands down by the Speed River; City Hall is a brand-new Renaissance Revival limestone landmark."
      }
    },
    {
      "id": "ep-market-square-railway-active",
      "conceptId": "ep-market-square-railway",
      "phase": "active",
      "type": "quiz",
      "locale": "en-CA",
      "title": "From 1856 Depot to the 1911 Tower",
      "prompt": "It is 1911 on Carden Street, and crowds gather beneath the towering brick-and-granite station replacing the modest 1856 Italianate depot. Why does the Grand Trunk Railway invest in this landmark station at 79 Carden Street?",
      "options": [
        {
          "id": "a",
          "label": "To handle booming passenger and freight volume and project corporate optimism in the urban core"
        },
        {
          "id": "b",
          "label": "To convert downtown Guelph into a quiet residential cul-de-sac"
        },
        {
          "id": "c",
          "label": "To dismantle the tracks running along Carden Street"
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Spot on. By 1911, the modest 1856 station can no longer keep up, so the GTR builds the castle-like Romanesque/Italianate station at 79 Carden Street.",
        "b": "Quite the opposite—it cements Carden Street as a bustling transit and financial corridor.",
        "c": "The tracks stay active right alongside the new 1911 station tower."
      }
    },
    {
      "id": "ep-market-square-railway-peer",
      "conceptId": "ep-market-square-railway",
      "phase": "peer",
      "type": "peer_commons",
      "locale": "en-CA",
      "title": "Forced Coexistence: Galt vs. The Grand Trunk",
      "narrationText": "It is 1857 dusk over downtown Guelph. Steam curls past Carden Street toward the limestone dome of William Thomas's new City Hall.",
      "prompt": "In 2–4 sentences, evaluate the trade-off of letting the 1856 Grand Trunk Railway slice through Market Square. Was the economic boom worth breaking Galt's original 1827 design?",
      "rubric": [
        "Contrasts Galt's 1827 civic design with the 1856 GTR right-of-way along Carden Street.",
        "References City Hall (1856–1857) or the station corridor's commercial impact.",
        "Invites a classmate to weigh in on modern downtown design."
      ],
      "placeholder": "Letting the 1856 railway cut across Market Square meant..."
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

for (const c of GUELPH_FRANCHISE_DEMO.concepts || []) {
  if (CONCEPT_INTRO_AUDIO[c.id]) {
    c.introAudioUrl = CONCEPT_INTRO_AUDIO[c.id];
  }
  for (const act of c.activities || []) {
    if (EPISODE_1_AUDIO[act.id]) {
      Object.assign(act, EPISODE_1_AUDIO[act.id]);
    }
  }
}

for (const list of [GUELPH_FRANCHISE_DEMO.activities, GUELPH_FRANCHISE_DEMO.remedialActivities]) {
  for (const act of list || []) {
    const audio = EPISODE_1_AUDIO[act.id];
    if (!audio) continue;
    Object.assign(act, audio);
  }
}

// Convert Episode 1 to Just-in-Time (JIT) micro-concepts:
// 1. Open directly on the core story (ep-wyndham-street-monologue), no pre-loaded backlog.
// 2. Keep micro-concepts in `concepts[]` and trigger them via `jitMicroIds` right before
//    the specific core activity that requires them.
const JIT_MICRO_IDS = new Set([
  'ent-canada-company',
  'ent-speed-river-guelph',
  'ent-john-galt',
  'ent-radial-fan-plan',
]);
const ep1Concept = (GUELPH_FRANCHISE_DEMO.concepts || []).find((c) => c.id === 'ep-wyndham-street');
if (ep1Concept) {
  ep1Concept.prerequisites = [];
}
// Preserve remedial routing on JIT micro-concept activities moved from top-level activities[]
const topLevelById = new Map((GUELPH_FRANCHISE_DEMO.activities || []).map((a) => [a.id, a]));
for (const c of GUELPH_FRANCHISE_DEMO.concepts || []) {
  if (!JIT_MICRO_IDS.has(c.id)) continue;
  for (const act of c.activities || []) {
    const src = topLevelById.get(act.id);
    if (src?.remedialByOptionId) {
      act.remedialByOptionId = src.remedialByOptionId;
      act.misconceptionLabelsByOptionId = src.misconceptionLabelsByOptionId;
    }
  }
}
GUELPH_FRANCHISE_DEMO.activities = (GUELPH_FRANCHISE_DEMO.activities || []).filter(
  (a) => !a.isCatchupIntro && !JIT_MICRO_IDS.has(a.conceptId)
);
const JIT_ATTACHMENTS = {
  'ep-wyndham-street-meaningful': {
    jitMicroIds: ['ent-canada-company', 'ent-john-galt', 'ent-radial-fan-plan'],
    jitEnterBridges: {
      'ent-canada-company':
        'Quick pause from the rain — before we answer, meet the London firm footing the bill: The Canada Company.',
      'ent-john-galt':
        'One more quick dossier — meet the novelist pacing these felled maples before making your call.',
      'ent-radial-fan-plan':
        'Before locking in your answer, take a quick look at the radial fan blueprint being staked in the mud.',
    },
    jitReturnBridges: {
      'ent-canada-company':
        'Back to April 23, 1827 — now that you know what London wants, step back into Wyndham Street.',
      'ent-john-galt':
        'Back to the mud on Wyndham Street — now make your call on Galt’s soaked blueprint.',
      'ent-radial-fan-plan':
        'Now that you see how the fan works, return to Wyndham Street and make your call.',
    },
  },
  'ep-wyndham-street-multisensory': {
    jitMicroIds: ['ent-speed-river-guelph'],
    jitEnterBridges: {
      'ent-speed-river-guelph':
        'Quick pause before reading the map — zoom in on the Speed River bend where this clearing begins.',
    },
    jitReturnBridges: {
      'ent-speed-river-guelph':
        'Back to Wyndham Street — now trace that angled spine on the aerial map.',
    },
  },
};
for (const act of GUELPH_FRANCHISE_DEMO.activities) {
  if (JIT_ATTACHMENTS[act.id]) {
    Object.assign(act, JIT_ATTACHMENTS[act.id]);
  }
}

// Slow-Fade World-Context Opening Micro-Concept (inserted before ep-wyndham-street-monologue)
const WORLD_CONTEXT_CONCEPT = {
  id: 'world-1820s-upper-canada-rush',
  title: 'The 1820s Bush Gamble',
  role: 'foundation',
  introAudioUrl: CONCEPT_INTRO_AUDIO['world-1820s-upper-canada-rush'],
  summary: 'Grounds newcomers in the 1820s British Atlantic land rush and dense Upper Canada forest before introducing specific names.',
  activities: [],
};
const WORLD_CONTEXT_ACTIVITY = {
  id: 'world-1820s-bush-gamble-intro',
  conceptId: 'world-1820s-upper-canada-rush',
  phase: 'meaningful',
  type: 'info',
  isMonologue: true,
  locale: 'en-CA',
  title: 'The 1820s Bush Gamble',
  narrationText:
    'In the late 1820s, Britain is flooded with restless veterans and families seeking new lives across the Atlantic. In Upper Canada—the dense, unmapped forest that will one day become Ontario—private land companies buy millions of acres to carve into cheap, predictable rectangular farm grids. Out here, trees are timber to be cleared, mud is the enemy, and every wasted day costs investors money.',
  audioUrl: EPISODE_1_AUDIO['world-1820s-bush-gamble-intro']?.audioUrl,
};
if (!GUELPH_FRANCHISE_DEMO.concepts.some((c) => c.id === WORLD_CONTEXT_CONCEPT.id)) {
  GUELPH_FRANCHISE_DEMO.concepts.unshift(WORLD_CONTEXT_CONCEPT);
}
if (!GUELPH_FRANCHISE_DEMO.activities.some((a) => a.id === WORLD_CONTEXT_ACTIVITY.id)) {
  GUELPH_FRANCHISE_DEMO.activities.unshift(WORLD_CONTEXT_ACTIVITY);
}

// 3-Stage In-Browser NLP Peer Collaboration data for Episode 1 (`Talk It Over`)
const PEER_COLLAB_UPGRADES = {
  'ep-wyndham-street-peer': {
    minInitialChars: 40,
    minSynthesisChars: 50,
    themeClusters: [
      {
        id: 'terrain_spine',
        label: 'River Slope & Central Spine',
        keywords: ['slope', 'hill', 'ridge', 'river', 'speed river', 'spine', 'wyndham', 'geometry', 'bend', 'fan', 'radial'],
      },
      {
        id: 'london_ledgers',
        label: 'London Ledgers & Shareholder Speed',
        keywords: ['london', 'ledger', 'shareholder', 'investor', 'profit', 'dividend', 'cheap', 'grid', 'rectangle', 'rectangular', 'fast', 'cost'],
      },
      {
        id: 'settler_morale',
        label: 'Settler Survival & Civic Identity',
        keywords: ['settler', 'morale', 'home', 'future', 'landmark', 'civic', 'square', 'pride', 'community', 'arrival', 'hope', 'permanent'],
      },
      {
        id: 'indigenous_context',
        label: 'Indigenous Land & Colonial Displacement',
        keywords: ['indigenous', 'displacement', 'crown', 'treaty', 'stewardship', 'already', 'before', 'first nations', 'haudenosaunee', 'anishinaabe', 'mississaugas'],
      },
      {
        id: 'aristocratic_shield',
        label: 'Royal Branding & Political Cover',
        keywords: ['royal', 'guelph', 'king', 'name', 'branding', 'european', 'shield', 'authority', 'politics', 'political', 'defy', 'fired'],
      },
    ],
    peerResponses: [
      {
        id: 'peer-priya',
        name: 'Priya N.',
        role: 'Urban Geography',
        themes: ['terrain_spine', 'settler_morale'],
        text: 'Even before politics, the Speed River bend and the climb up to the limestone ridge made a rigid checkerboard feel unnatural. Putting Wyndham Street on an angled spine gave exhausted settlers an instant visual anchor from the crossing up to a shared square.',
      },
      {
        id: 'peer-devon',
        name: 'Devon K.',
        role: 'Economic History',
        themes: ['london_ledgers'],
        text: 'From a shareholder’s desk in London, Galt’s gamble looks reckless. Straight rectangular lots are faster to survey, easier to price in a ledger, and quicker to sell—when cash is tight, a civic showpiece can sink a whole settlement before winter.',
      },
      {
        id: 'peer-amara',
        name: 'Amara T.',
        role: 'Indigenous Studies',
        themes: ['indigenous_context', 'london_ledgers'],
        text: 'Whether the lines were radial fans or cheap London rectangles, both plans treated a living watershed as a blank page on a ledger. The real debate should also ask whose prior presence and stewardship were erased so investors could claim a fresh start.',
      },
      {
        id: 'peer-liam',
        name: 'Liam R.',
        role: 'Political History',
        themes: ['aristocratic_shield', 'settler_morale'],
        text: 'Naming the clearing Guelph after the royal house wasn’t just flattery—it was Galt’s political shield. A dramatic European fan signaled to British officials and incoming families alike that this wasn’t a temporary logging camp, it was a permanent seat of authority.',
      },
    ],
  },
};

for (const act of GUELPH_FRANCHISE_DEMO.activities) {
  if (PEER_COLLAB_UPGRADES[act.id]) {
    Object.assign(act, PEER_COLLAB_UPGRADES[act.id]);
  }
}
for (const concept of GUELPH_FRANCHISE_DEMO.concepts || []) {
  for (const act of concept.activities || []) {
    if (PEER_COLLAB_UPGRADES[act.id]) {
      Object.assign(act, PEER_COLLAB_UPGRADES[act.id]);
    }
  }
}

// Updated MMMAAP Framework metadata for Episode 1 `Remember` (active) & `Try It Out` (applied)
const EP1_MODE_UPGRADES = {
  'ep-wyndham-street-active': {
    recallFormat: 'delayed_cue_mcq',
    hideCueOnRecall: true,
    sequenceSteps: [
      'Anchor at the Speed River crossing',
      'Line the angled central spine (Wyndham Street) up the slope',
      'Pin the hub at St. George’s Square',
      'Swing flanking corridors (Carden, Woolwich) and cross-axis (Macdonell)',
    ],
  },
  'ep-wyndham-street-applied': {
    simulationMeta: {
      role: 'Field Superintendent (April 23, 1827)',
      stakes: 'Lock the unapproved radial spine before dusk and London’s dispatch without breaking an exhausted crew.',
      stageCount: 2,
      iterationPrompt: 'If a decision fails, repair the exact geometric or political misconception and re-commit your order.',
    },
  },
};
for (const act of GUELPH_FRANCHISE_DEMO.activities) {
  if (EP1_MODE_UPGRADES[act.id]) {
    Object.assign(act, EP1_MODE_UPGRADES[act.id]);
  }
}
for (const concept of GUELPH_FRANCHISE_DEMO.concepts || []) {
  for (const act of concept.activities || []) {
    if (EP1_MODE_UPGRADES[act.id]) {
      Object.assign(act, EP1_MODE_UPGRADES[act.id]);
    }
  }
}

// Disputed-tag source-check TTS notes (brief Charon narration explaining what is disputed)
const DISPUTED_AUDIO_NOTES = {
  'ep-wyndham-street': {
    disputedNote:
      'Historians confirm the April 23, 1827 maple-felling ceremony, but dispute whether the radial street fan came from a handprint on a stump or a deliberate European-inspired blueprint.',
    disputedAudioUrl: `${AUDIO_BASE}/disputed-ep-wyndham-street-gemini.mp3`,
  },
  'ep-speed-river-priory': {
    disputedNote:
      'Early archives confirm the Speed River crossing and settlement, while Charles Prior’s 1877 hand-on-the-stump origin story is disputed folklore.',
    disputedAudioUrl: `${AUDIO_BASE}/disputed-ep-speed-river-priory-gemini.mp3`,
  },
};
for (const concept of GUELPH_FRANCHISE_DEMO.concepts || []) {
  if (DISPUTED_AUDIO_NOTES[concept.id]) {
    Object.assign(concept, DISPUTED_AUDIO_NOTES[concept.id]);
  }
}
for (const ep of GUELPH_FRANCHISE_DEMO.episodes || []) {
  if (DISPUTED_AUDIO_NOTES[ep.id]) {
    Object.assign(ep, DISPUTED_AUDIO_NOTES[ep.id]);
  }
}
