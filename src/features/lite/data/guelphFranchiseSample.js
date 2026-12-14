import ep2M1HookAudio from '../assets/audio/ep2-m1-hook.mp3';
// Auto-generated via gemini-4-hydrogen Writers' Room + gemini-3.8-flash-tts (en-CA)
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
  "dropboxUrl": null,
  "telemetryRecipients": [],
  "concepts": [
    {
      "id": "ep-wyndham-street",
      "title": "Wyndham Street: The Novelist's Unauthorized Fan Blueprint",
      "season": 1,
      "tier": 1,
      "legendOrMysteryTag": "disputed",
      "prerequisites": []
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
          "audioUrl": ep2M1HookAudio
        },
        {
          "id": "ep-wyndham-street-m1",
          "conceptId": "ep-wyndham-street",
          "phase": "multisensory",
          "type": "video_concept_map",
          "videoId": "2RopGW56mEY",
          "title": "Walk the Radial Spine",
          "prompt": "Trace Wyndham Street northeast from the Speed River through St. George's Square. Why defy North American grid conventions?",
          "timelinePrompts": [
            {
              "label": "0:30",
              "prompt": "Watch how Wyndham Street anchors the central axis between the riverfront Market Square site and St. George's Square."
            },
            {
              "label": "1:30",
              "prompt": "Notice where five streets fan outward toward hillside church lots—more European plaza than frontier checkerboard."
            }
          ],
          "startSeconds": 0,
          "endSeconds": 90
        },
        {
          "id": "ep-wyndham-street-m3",
          "conceptId": "ep-wyndham-street",
          "phase": "meaningful",
          "type": "story_cloze",
          "title": "Stump Myth vs. Drawn Plan",
          "etymology": "Disputed folklore says Charles Prior pressed his hand onto Galt's maple stump to trace Guelph's streets. Urban historian Gilbert Stelter argues Galt planned a European-inspired radial fan, later obscured when the Canada Company altered The Priory square.",
          "sentence": "Before drawing Guelph's five-street fan and hilltop vistas, John Galt studied European city centres and the 1825 radial layout of ___.",
          "options": [
            {
              "id": "a",
              "label": "Buffalo and the Holland Land Company"
            },
            {
              "id": "b",
              "label": "York's strict military grid"
            },
            {
              "id": "c",
              "label": "Charles Prior's outstretched glove"
            }
          ],
          "correctOptionId": "a",
          "feedbackByOptionId": {
            "a": "Confirmed. Stelter and Guelph heritage studies trace Galt's deliberate design to European plazas and his 1825 observation of Joseph Ellicott's radial plan for Buffalo.",
            "b": "Incorrect. Galt rejected monotonous North American checkerboards like York in favour of dramatic civic vistas.",
            "c": "That repeats the disputed 1877 anecdote recorded by C. Acton Burrows rather than Galt's actual urban-design influences."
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
          "title": "Why Myths Outlive Blueprints",
          "prompt": "Why do towns remember a dramatic handprint on a tree stump more vividly than an unauthorized European street plan—and what does Galt's firing in 1829 reveal about who controls colonial space?",
          "rubric": [
            "Distinguish the confirmed April 23, 1827 founding from the disputed Charles Prior handprint legend (Gilbert Stelter / C. Acton Burrows).",
            "Explain how Wyndham Street's spine and St. George's Square reflected Buffalo and European radial ideals rather than frontier grids.",
            "Connect the post-1829 Canada Company sell-offs and 1856 railway disruption to how Guelph's original civic logic was obscured."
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
      "audioUrl": ep2M1HookAudio,
      "byDifficulty": {
        "easy": {
          "prompt": "Which street cuts straight through St. George’s Square as downtown Guelph’s main spine?",
          "options": [
            {
              "id": "a",
              "label": "Wyndham Street"
            },
            {
              "id": "b",
              "label": "Carden Street"
            }
          ],
          "correctOptionId": "a",
          "feedbackByOptionId": {
            "a": "Yes! Wyndham Street is the central spine running straight through St. George’s Square.",
            "b": "Carden Street sits east along Market Square beside the railway — Wyndham is the central spine."
          }
        },
        "hard": {
          "prompt": "John Galt felled the maple tree in 1827 without London approval. Why does Woolwich Street jut out awkwardly like a thumb today?",
          "options": [
            {
              "id": "a",
              "label": "Canada Company sold off public Priory square land after firing Galt in 1829"
            },
            {
              "id": "b",
              "label": "Charles Prior traced an accidental crooked thumbprint on the stump"
            },
            {
              "id": "c",
              "label": "The 1980s Eaton Centre moved Woolwich east by two blocks"
            }
          ],
          "correctOptionId": "a",
          "feedbackByOptionId": {
            "a": "Sharp! Selling off The Priory square land after 1829 broke Galt’s symmetry and left Woolwich jutting out.",
            "b": "Urban historian Gilbert Stelter disputes the handprint myth — Galt actually adapted European/Buffalo plans.",
            "c": "The Eaton Centre enclosed Quebec Street, not Woolwich."
          }
        }
      }
    },
    {
      "id": "ep-wyndham-street-m1",
      "conceptId": "ep-wyndham-street",
      "phase": "multisensory",
      "type": "video_concept_map",
      "videoId": "2RopGW56mEY",
      "title": "Walk the Radial Spine",
      "prompt": "Trace Wyndham Street northeast from the Speed River through St. George's Square. Why defy North American grid conventions?",
      "timelinePrompts": [
        {
          "label": "0:30",
          "prompt": "Watch how Wyndham Street anchors the central axis between the riverfront Market Square site and St. George's Square."
        },
        {
          "label": "1:30",
          "prompt": "Notice where five streets fan outward toward hillside church lots—more European plaza than frontier checkerboard."
        }
      ],
      "startSeconds": 0,
      "endSeconds": 90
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
        "lat": 43.5453,
        "lng": -80.2492
      },
      "zoom": 16,
      "targetPinId": "st-georges",
      "pins": [
        {
          "id": "st-georges",
          "label": "St. George’s Square",
          "lat": 43.5453,
          "lng": -80.2492,
          "note": "The hub of Galt’s 1827 radial fan where Wyndham meets Quebec & Douglas."
        },
        {
          "id": "city-hall",
          "label": "City Hall / Carden St",
          "lat": 43.5448,
          "lng": -80.2478,
          "note": "Borders Market Square where the 1856 railway cut the square in two."
        },
        {
          "id": "albion",
          "label": "Albion Hotel (49 Norfolk St)",
          "lat": 43.5458,
          "lng": -80.2512,
          "note": "Historic 1863 hotel near Norfolk & Douglas — site of the 1856 water pipe."
        },
        {
          "id": "basilica",
          "label": "Basilica (Catholic Hill)",
          "lat": 43.5444,
          "lng": -80.2513,
          "note": "Joseph Connolly’s limestone spire overlooking the radial core."
        }
      ]
    },
    {
      "id": "ep-wyndham-street-m3",
      "conceptId": "ep-wyndham-street",
      "phase": "meaningful",
      "type": "story_cloze",
      "title": "Stump Myth vs. Drawn Plan",
      "etymology": "Disputed folklore says Charles Prior pressed his hand onto Galt's maple stump to trace Guelph's streets. Urban historian Gilbert Stelter argues Galt planned a European-inspired radial fan, later obscured when the Canada Company altered The Priory square.",
      "sentence": "Before drawing Guelph's five-street fan and hilltop vistas, John Galt studied European city centres and the 1825 radial layout of ___.",
      "options": [
        {
          "id": "a",
          "label": "Buffalo and the Holland Land Company"
        },
        {
          "id": "b",
          "label": "York's strict military grid"
        },
        {
          "id": "c",
          "label": "Charles Prior's outstretched glove"
        }
      ],
      "correctOptionId": "a",
      "feedbackByOptionId": {
        "a": "Confirmed. Stelter and Guelph heritage studies trace Galt's deliberate design to European plazas and his 1825 observation of Joseph Ellicott's radial plan for Buffalo.",
        "b": "Incorrect. Galt rejected monotonous North American checkerboards like York in favour of dramatic civic vistas.",
        "c": "That repeats the disputed 1877 anecdote recorded by C. Acton Burrows rather than Galt's actual urban-design influences."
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
      "title": "Why Myths Outlive Blueprints",
      "prompt": "Why do towns remember a dramatic handprint on a tree stump more vividly than an unauthorized European street plan—and what does Galt's firing in 1829 reveal about who controls colonial space?",
      "rubric": [
        "Distinguish the confirmed April 23, 1827 founding from the disputed Charles Prior handprint legend (Gilbert Stelter / C. Acton Burrows).",
        "Explain how Wyndham Street's spine and St. George's Square reflected Buffalo and European radial ideals rather than frontier grids.",
        "Connect the post-1829 Canada Company sell-offs and 1856 railway disruption to how Guelph's original civic logic was obscured."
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
