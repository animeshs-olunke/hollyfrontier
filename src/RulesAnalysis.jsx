import { useState } from "react";

const rules = [
  {id:0,name:"Sales PLC Idea Submission to Category Owner",event:"Idea Submitted",lastRun:"10/02/2020",status:"Inactive",category:"submission",phase:"Phase 1",action:"step_change",description:"Change Step to Category Owner_1"},
  {id:1,name:"Sales PLC Idea Submission (2) to Category Owner",event:"Added to Step",lastRun:"02/26/2026",status:"Active",category:"submission",phase:"Phase 1",action:"step_change",description:"Change Step to Category Owner_1"},
  {id:2,name:"Change to Update Idea Category for Amsterdam BV Step",event:"Added to Step",lastRun:"02/17/2026",status:"Active",category:"amsterdam_special",phase:"Phase 6",action:"step_change",description:"Status Is CRF Implementation Completed → Change Step to Update Idea Category for Amsterdam BV"},
  {id:3,name:"LPN to SKU & PLC Part A Impact & Global Segment Manager Heads-Up Email",event:"Action Item Completed",lastRun:"02/26/2026",status:"Active",category:"routing_catowner",phase:"Phase 2",action:"step_change+email",description:"Category Owner → Part A Impact (LPN type). Emails Brad Palmer"},
  {id:4,name:"Director Marketing Heads-Up Email",event:"Action Item Completed",lastRun:"02/26/2026",status:"Active",category:"notification",phase:"Phase 2",action:"email_only",description:"Category Owner + LPN → Email Brad Palmer. DUPLICATE of Rule 3's email"},
  {id:5,name:"Escalation Email for Consumer Specialties",event:"Days in Current Status",lastRun:"07/31/2024",status:"Inactive",category:"escalation",phase:"Multi",action:"email_only",description:"Time-based escalation for specialty categories across multiple steps. Emails de Koff, Mark"},
  {id:6,name:"Amsterdam BV Email for Completed Ideas",event:"Added to Step",lastRun:"02/17/2026",status:"Active",category:"amsterdam_special",phase:"Phase 6",action:"email_only",description:"Completed + Amsterdam BV + Launched → Email de Koff, Mark"},
  {id:7,name:"Idea Edits Conclusion Confirmation Email_Idea Owner",event:"Action Item Completed",lastRun:"04/24/2025",status:"Active",category:"revision",phase:"Phase 1",action:"email_only",description:"Idea Owner confirms edits → Email Olowoyeye, Larry"},
  {id:8,name:"Idea Edits Conclusion Confirmation Email_Idea Submitter",event:"Action Item Completed",lastRun:"04/25/2025",status:"Active",category:"revision",phase:"Phase 1",action:"email_only",description:"Submitter confirms edits → Email Olowoyeye, Larry"},
  {id:9,name:"Move to PLC Assessment LPR",event:"Action Item Completed",lastRun:"02/12/2026",status:"Active",category:"routing_catowner",phase:"Phase 2",action:"step_change+email",description:"Category Owner → Part A LPR Impact (LPR type). Emails Segments_Manager_Director"},
  {id:10,name:"Move to PLC Assessment LPR/LPP",event:"Action Item Completed",lastRun:"11/06/2025",status:"Active",category:"routing_catowner",phase:"Phase 2",action:"step_change+email",description:"Category Owner → Part A LPR Impact (LPR/LPP type). Emails Segments_Manager_Director"},
  {id:11,name:"Segment Director Heads-Up Email (LPR)",event:"Action Item Completed",lastRun:"02/12/2026",status:"Active",category:"notification",phase:"Phase 2",action:"email_only",description:"DUPLICATE email of Rule 9"},
  {id:12,name:"Segment Director Heads-Up Email (LPR/LPP)",event:"Action Item Completed",lastRun:"11/06/2025",status:"Active",category:"notification",phase:"Phase 2",action:"email_only",description:"DUPLICATE email of Rule 10"},
  {id:13,name:"LPB to PLC Part A Impact",event:"Action Item Completed",lastRun:"11/05/2025",status:"Active",category:"routing_catowner",phase:"Phase 2",action:"step_change+email",description:"Category Owner → Part A Impact (LPB type). Emails Segments_Manager_Director"},
  {id:14,name:"Segment Director Heads-Up Email (LPB)",event:"Action Item Completed",lastRun:"11/05/2025",status:"Active",category:"notification",phase:"Phase 2",action:"email_only",description:"DUPLICATE email of Rule 13"},
  {id:15,name:"UAT_Approval for Dev Others_UATCategory",event:"Action Item Completed",lastRun:"11/15/2025",status:"Active",category:"uat_test",phase:"N/A",action:"step_change+email",description:"UAT TEST RULE - routes UAT category to Others_OtherPlants"},
  {id:48,name:"Approval for Dev Others_Mississauga",event:"Action Item Completed",lastRun:"02/13/2026",status:"Active",category:"routing_catowner",phase:"Gate 1",action:"step_change+email",description:"Category Owner → Approval for Dev / Impact - Others (Mississauga). Emails Segments_Manager_Director"},
  {id:46,name:"Approval for Dev Others_RGO",event:"Action Item Completed",lastRun:"05/21/2025",status:"Inactive",category:"routing_catowner",phase:"Gate 1",action:"step_change+email",description:"INACTIVE catch-all for RGO 'Others' routing. No category filter!"},
  {id:50,name:"Global Segment Manager Heads-Up Email (Others rule)",event:"Action Item Completed",lastRun:"02/13/2026",status:"Active",category:"notification",phase:"Gate 1",action:"email_only",description:"DUPLICATE email for 'Others' routing. Note: uses 'LPN' not 'LPN/Raw Material' in condition"},
  {id:59,name:"On Hold - Category Owner Step",event:"Action Item Completed",lastRun:"04/16/2025",status:"Active",category:"hold",phase:"Phase 1",action:"step_change",description:"Place on Hold from Category Owner → Ideas on Hold By Category Management"},
  {id:227,name:"Approval for Development - NO",event:"Action Item Completed",lastRun:"04/16/2025",status:"Active",category:"rejection",phase:"Gate 1",action:"step_change",description:"Not approved → Not Pursued + Archived"},
  {id:232,name:"Approval for Development - On Hold",event:"Action Item Completed",lastRun:"04/16/2025",status:"Active",category:"hold",phase:"Gate 1",action:"step_change",description:"Place on Hold from Approval for Dev → Ideas on Hold - Impact A"},
  {id:236,name:"Approval for Dev / Impact - Others - NO",event:"Action Item Completed",lastRun:"04/16/2025",status:"Active",category:"rejection",phase:"Gate 1",action:"step_change",description:"Others path: Not approved → Rejected"},
  {id:354,name:"Approval of Final Impact Assessment - No",event:"Action Item Completed",lastRun:"04/16/2025",status:"Active",category:"rejection",phase:"Phase 5",action:"step_change",description:"Final Impact not approved → Rejected"},
  {id:331,name:"Approval of Final Impact Assessment - On Hold",event:"Action Item Completed",lastRun:"04/16/2025",status:"Active",category:"hold",phase:"Phase 5",action:"step_change",description:"Final Impact on hold → Ideas on Hold CM - Impact C"},
  {id:361,name:"Category Owner Step Status Change to Rejected",event:"Added to Step",lastRun:"04/25/2025",status:"Active",category:"rejection",phase:"Phase 1",action:"status_change",description:"Added to Not Pursued → Change Status to Rejected"},
  {id:391,name:"Change Status to Not Selected",event:"Added to Step",lastRun:"06/16/2025",status:"Active",category:"rejection",phase:"Exit",action:"status_change",description:"Added to Rejected → Change Status to Archived"},
  {id:230,name:"END OF A",event:"Vote Submitted",lastRun:"Never",status:"Inactive",category:"legacy_junk",phase:"N/A",action:"visibility",description:"Votes > 100000 → Show. JUNK RULE - never runs"},
  {id:392,name:"End of B",event:"Vote Submitted",lastRun:"Never",status:"Inactive",category:"legacy_junk",phase:"N/A",action:"visibility",description:"Votes = 100000 → Show. JUNK RULE - never runs"},
  {id:253,name:"PLC Part B - GSC to QA Impact",event:"Action Item Completed",lastRun:"04/29/2019",status:"Inactive",category:"legacy_junk",phase:"N/A",action:"step_change",description:"Empty step reference. BROKEN RULE"},
  {id:298,name:"PLC Part B - Marketing to GSC",event:"Action Item Completed",lastRun:"04/29/2019",status:"Inactive",category:"legacy_junk",phase:"N/A",action:"step_change",description:"References old step names. LEGACY"},
  {id:393,name:"Move Idea to Completed from Update Idea Category for Amsterdam BV",event:"Action Item Completed",lastRun:"02/17/2026",status:"Active",category:"amsterdam_special",phase:"Phase 6",action:"step_change",description:"Amsterdam BV category update → Completed + Launched"},
];

const issueCategories = [
  {
    id: "duplicates",
    title: "Duplicate Rules",
    severity: "high",
    count: 28,
    description: "Rules that do the exact same thing as another rule, or send the same email that's already being sent by the parent rule.",
    examples: [
      { rules: "3 & 4", detail: "Rule 3 already sends email to Brad Palmer when routing LPN. Rule 4 sends the same email with the same conditions. The email action in Rule 3 makes Rule 4 redundant." },
      { rules: "9 & 11", detail: "Rule 9 routes LPR ideas AND sends email to Segments_Manager_Director. Rule 11 sends the same email under the same conditions." },
      { rules: "10 & 12", detail: "Same pattern — Rule 10 already sends the email that Rule 12 duplicates." },
      { rules: "13 & 14", detail: "Same pattern — LPB routing rule already sends the email." },
      { rules: "125, 126, 129", detail: "Three rules all do the exact same thing: 'Approved for Dev = Place on Hold' at Part A Impact → move to Hold. Only difference is suffixes ~Approved2, ~Approved3." },
      { rules: "127, 131, 133", detail: "Same duplication pattern for Part A LPR Impact hold rules." },
      { rules: "205 & 208", detail: "Both route Mississauga 'Others' to Top Management Final Approval. Rule 205 checks cost > $250K, Rule 208 checks 'need capital = yes'. These could overlap or conflict." },
      { rules: "212 & 213", detail: "Tulsa 'Others' to Top Management — one checks cost > $250K, other checks capital needed. Same destination, overlapping triggers." },
      { rules: "218 & 219", detail: "Petrolia 'Others' to Top Management — same overlap pattern." },
      { rules: "235 & 241", detail: "Both put 'Others' on hold. Rule 241 adds 'All Action Items Complete' condition, Rule 235 doesn't. Could fire at different times for the same idea." },
      { rules: "350 & 351", detail: "Rule 350 tries to match ~30 categories with AND logic (impossible). Rule 351 is a catch-all with no category filter. Rule 350 is broken, Rule 351 does the work." },
    ]
  },
  {
    id: "inactive_legacy",
    title: "Inactive & Legacy Rules",
    severity: "medium",
    count: 52,
    description: "Rules that are inactive but still sitting in the engine, creating clutter and confusion. Many reference old step names that no longer exist.",
    examples: [
      { rules: "0", detail: "Original submission rule from 2020, replaced by Rule 1. Still sitting in position 0." },
      { rules: "49", detail: "Approval for Dev Others (In Part A Step) — inactive since 03/2020. References old step name 'PLC Part A Impact Assessment / Approval'." },
      { rules: "53", detail: "SKU NO move to PLC Impact Part A — inactive since 11/2019. Moves idea to the SAME step it's already on." },
      { rules: "79, 80, 97", detail: "Old Part A routing rules from 2019, replaced by newer versions (93, 94, 95). Still cluttering the engine." },
      { rules: "119, 120", detail: "Petrolia QC Review rules, inactive since 06/2024. Replaced by newer routing." },
      { rules: "121, 122", detail: "LPR/LPP routing rules from 2020 referencing old step 'PLC Part A LPR Impact Assessment' (without '/ Approval')." },
      { rules: "199", detail: "Generic 'Others' approval from 2019. Was the original catch-all before plant-specific rules were added." },
      { rules: "230, 392", detail: "END OF A / End of B — vote-triggered visibility rules that require 100,000 votes. Never fired. Likely test/placeholder junk." },
      { rules: "253", detail: "References empty 'Step Is' condition. Completely broken." },
      { rules: "254, 255, 266", detail: "Cloned Petrolia rules marked inactive. Originals exist elsewhere." },
      { rules: "298", detail: "References 'PLC Part B - Marketing - Impact Assessment' — old step name from 2019." },
      { rules: "376", detail: "GSC to GSC Distribution transition from 2019. This whole step may be deprecated." },
    ]
  },
  {
    id: "naming",
    title: "Naming Chaos",
    severity: "medium",
    count: 15,
    description: "Inconsistent naming makes rules nearly impossible to audit or maintain.",
    examples: [
      { rules: "37", detail: "'Tula_AromaticOils' — typo, should be 'Tulsa'" },
      { rules: "29", detail: "'Petrolia_Refigeration' — typo, should be 'Refrigeration'" },
      { rules: "35", detail: "'Petrolia_Ashphalt' — typo, should be 'Asphalt'" },
      { rules: "41", detail: "'Tulsa_Miscelaneous' — typo, should be 'Miscellaneous'" },
      { rules: "183, 198", detail: "Use '~~TopMgt' (double tilde) instead of '~TopMgt'. Inconsistent suffixes." },
      { rules: "Various", detail: "Suffixes like ~TopMgt, ~Approved2, ~Approved3 used to differentiate otherwise identical rule names instead of proper descriptions." },
      { rules: "50", detail: "Uses 'New Product/Package SKU - LPN' while most others use 'New Product/Package/Raw Material SKU - LPN'. Missing '/Raw Material' could cause routing gaps for RGO." },
    ]
  },
  {
    id: "logic_conflicts",
    title: "Logic Conflicts & Overlaps",
    severity: "critical",
    count: 22,
    description: "Rules that could fire simultaneously with conflicting actions, or where the cost threshold / capital question creates two paths to the same destination.",
    examples: [
      { rules: "154 & 161", detail: "Both route Mississauga LPN to Top Management. Rule 154 checks 'capital needed = yes', Rule 161 checks 'cost > $250K'. An idea with both conditions TRUE would match both rules. Which fires first?" },
      { rules: "155 & 157", detail: "RGO LPN: Rule 155 checks 'capital/significant changes', Rule 157 checks 'cost > $250K'. Both go to Mississauga_Top Management (not RGO!). Rule 157 routes RGO to Mississauga — is this intentional?" },
      { rules: "159 & 168", detail: "Tulsa LPR: Rule 159 checks 'capital needed', Rule 168 checks 'cost > $250K'. Both go to Tulsa_Top Management. Overlapping triggers." },
      { rules: "169 & 176", detail: "Petrolia LPR: Same overlap — 'capital needed' vs 'cost > $250K'." },
      { rules: "181 & 184", detail: "Petrolia LPB: Rule 181 checks 'capital needed', Rule 184 checks 'cost > $250K'. Both go to same destination. Could double-fire." },
      { rules: "191 & 193", detail: "Tulsa LPB: Same pattern. Two paths to same destination." },
      { rules: "197 & 200", detail: "Amsterdam LPB: 'cost > $250K' vs 'capital needed'. Both to Amsterdam Top Mgt." },
      { rules: "145 & 324", detail: "GSC to QC routing: Rule 145 checks '3PL + Mississauga', Rule 324 checks '3PL + Mississauga Production'. Overlapping conditions." },
      { rules: "350", detail: "Uses AND logic across ~30 categories. AND means ALL must match simultaneously — a single idea can't be in 30 categories at once. This rule NEVER fires correctly." },
    ]
  },
  {
    id: "missing_coverage",
    title: "Missing Coverage / Gaps",
    severity: "critical",
    count: 12,
    description: "Scenarios where no rule exists to handle a particular combination, leaving ideas potentially stuck.",
    examples: [
      { rules: "N/A", detail: "Amsterdam BV LPN (non-Raw Material) 'Others' path: Rules 82-86 handle BV for LPP, LPS, LPR, LPR/LPP, LPN-Raw Material. But what about LPN that's NOT a raw material at Amsterdam BV? No rule handles this." },
      { rules: "N/A", detail: "Tulsa 'Others' to R&D: No rules route Tulsa category ideas from 'Approval for Dev / Impact - Others' to the R&D step. Only BV and Petrolia have these rules (82-92)." },
      { rules: "N/A", detail: "Mississauga 'Others' to R&D: Same gap — no rules route Mississauga 'Others' to R&D for non-LPN/LPR/LPP types." },
      { rules: "N/A", detail: "RGO 'Others' to R&D: Same gap." },
      { rules: "137, 139", detail: "RGO and Miss Raw Material rules have NEVER fired (Last Run = Never) despite being Active. Either the conditions are too restrictive or the scenario never occurs." },
      { rules: "265 (NewRawMaterial)", detail: "Amsterdam BV Part B R&D to GSC NewRawMaterial review — has NEVER fired. The generic Rule 265 catches everything first." },
      { rules: "N/A", detail: "No LPB-specific rules exist for the 'Others' path at ANY plant. If an LPB idea somehow enters the Others path, there's no routing." },
      { rules: "N/A", detail: "Petrolia LPN at Part B Marketing → GSC: Rule 245 routes to 'GSC Petrolia Review' (generic, no _LPN suffix). But Rule 337 expects ideas in 'GSC Petrolia Review_LPN'. Mismatch between the step being routed TO and the step checked FROM." },
    ]
  },
  {
    id: "cost_capital_overlap",
    title: "Cost vs Capital Double-Routing",
    severity: "high",
    count: 40,
    description: "The pipeline uses TWO different questions to determine if Top Management approval is needed: 'Confirm Total Cost > $250K' and 'Do we need Capital?' These create parallel rules that can overlap.",
    examples: [
      { rules: "Gate 1 pattern", detail: "For EACH plant × idea type combination, there are typically 3 rules: (1) Cost < $250K → go to Marketing, (2) Cost > $250K → go to Top Mgt, (3) Capital needed → go to Top Mgt. Rules 2 and 3 overlap when an idea is BOTH > $250K AND needs capital." },
      { rules: "Mississauga LPN", detail: "Rule 164 (cost < $250K → Marketing), Rule 161 (cost > $250K → Top Mgt), Rule 154 (capital needed → Top Mgt). If cost is $300K AND capital is needed, Rules 161 and 154 both fire." },
      { rules: "Gate 2 pattern", detail: "Same issue repeats: Rules 205/208 (Miss), 206/209 (RGO), 212/213 (Tulsa), 218/219 (Petrolia), 223/231 (Amsterdam). Each has cost and capital versions." },
      { rules: "Impact", detail: "This pattern accounts for ~40 rules that could be consolidated to ~20 by combining the cost/capital check into a single condition." },
    ]
  },
  {
    id: "plant_email_routing",
    title: "Plant Impact Email Notifications",
    severity: "low",
    count: 52,
    description: "Notification emails that alert plant contacts when specific conditions are met. These are repetitive (same email × 5 plants × 2 steps) but functionally necessary.",
    examples: [
      { rules: "60-78", detail: "Part A impact emails for 'Base Oil spec changes' and 'Basestock/Process Oil test specs'. 5 plants × 2 questions × 2 steps (Part A and Part A LPR) = 20 rules. Each sends to the plant's designated contact." },
      { rules: "128-132, 148-149", detail: "R&D escalation emails when project timing exceeds 6 months. Uses 6 NOT conditions to detect '>6 months'. One rule per plant. Could be 1 rule with dynamic recipient." },
      { rules: "261, 268, 279, 281, 284, 287, 293, 295, 312", detail: "Distribution special handling emails. Same pattern: 5 plants × 2 steps (Marketing and LPR Marketing)." },
      { rules: "269-304, 315-316, 335-336, 343, 352, 355, 366, 408, 411, 422, 442-444", detail: "Customs team emails for 3PL production/packaging locations. Multiple rules per plant per location type (USA, Outside NA, Europe, Outside NA/Europe)." },
    ]
  },
  {
    id: "catowner_routing",
    title: "Category Owner Routing (Rules 16-48)",
    severity: "medium",
    count: 33,
    description: "One rule per product category to route from Category Owner to the correct 'Approval for Development' step. All follow the exact same pattern.",
    examples: [
      { rules: "16-22", detail: "Amsterdam BV categories (7 rules): Compressor Lubricants, Petroleum Jellies, Sodium Sulfonates, White Mineral Oils, Calcium Sulfonates, Miscellaneous, OxPet → all go to Others_OtherPlants, email de Koff, Mark" },
      { rules: "23-35", detail: "Petrolia categories (13 rules): Barium, Petrolatum, White Oils, Wax Blends, Wax, Sodium, Refrigeration, Packaging, Light Hydrocarbons, Emollients, Compressors, Cable, Asphalt → all go to Others_OtherPlants, email de Koff + Atwood + DeWaele" },
      { rules: "36-45", detail: "Tulsa categories (10 rules): Ag Sciences, Aromatic Oils, Base Oils, C&I Synergy, Hydrolene, Miscellaneous, Process Oils, Pseudoraffinates, Specialty Brand Paraffinics, Waxes → all go to Others, email Brad Palmer" },
      { rules: "48", detail: "Mississauga catch-all (1 rule): No category filter, just 'all action items complete'. This means ANY Mississauga idea that doesn't match LPN/LPR/LPP gets caught here." },
      { rules: "Impact", detail: "These 33 rules could be 3 rules (one per plant group) using category-based routing in Brightidea's rules engine, or 1 rule with dynamic assignment." },
    ]
  },
  {
    id: "gate1_routing",
    title: "Gate 1 Approval Routing (Rules 134-202)",
    severity: "high",
    count: 70,
    description: "The largest rule cluster. Routes approved ideas from 'Approval for Development' to either Marketing (cost < $250K) or Top Management (cost > $250K / capital needed). Pattern: 5 plants × 5 idea types × 2-3 cost thresholds.",
    examples: [
      { rules: "Pattern", detail: "For each combination of Plant (Miss/RGO/Tulsa/Petrolia/Amsterdam) × Idea Type (LPN/LPR/LPR-LPP/LPB) × Cost Level (< $250K / > $250K / Capital Needed), there's a separate rule." },
      { rules: "Miss LPN", detail: "Rule 164 (<$250K → Marketing), Rule 161 (>$250K → Top Mgt), Rule 154 (Capital → Top Mgt) = 3 rules" },
      { rules: "Miss LPR", detail: "Rule 147 (<$250K → LPR Marketing), Rule 166 (>$250K → Top Mgt), Rule 163 (Capital → Top Mgt) = 3 rules" },
      { rules: "Packaging", detail: "Rules 224, 229, 233 — special handling for Packaging category, always routes to Mississauga regardless of plant." },
      { rules: "Amsterdam LPN", detail: "Rule 140 (<$250K → Marketing), Rule 134 (>$250K → Top Mgt), Rule 192 (Capital → Top Mgt) = 3 rules" },
      { rules: "Consolidation", detail: "These ~70 rules follow the same logic. Could be reduced to ~15 rules using plant and idea type as conditions within fewer rules, or ~5 rules using dynamic routing." },
    ]
  },
  {
    id: "bv_petrolia_shortcut",
    title: "BV & Petrolia Shortcut Path (Rules 82-118)",
    severity: "medium",
    count: 37,
    description: "Amsterdam BV and Petrolia have a special 'shortcut' path for non-LPN/LPR ideas: they skip the standard Marketing/Design Review flow and go directly from R&D to GSC Review to Final Impact Assessment.",
    examples: [
      { rules: "82-92", detail: "Routing FROM 'Others_OtherPlants' TO 'R&D by Category_OtherIdeaTypes' — one rule per idea type per plant." },
      { rules: "100-108", detail: "Routing FROM 'R&D OtherIdeaTypes' TO specific GSC Review steps — one rule per idea type per plant (BV: LPS→LPS, LPR→Reformulation, LPP→LPP, etc.)" },
      { rules: "105-118", detail: "Routing FROM GSC Review TO 'Final Impact Assessment Review & Implementation' — one rule per idea type per plant." },
      { rules: "Key insight", detail: "This shortcut path exists because BV/Petrolia 'Other' idea types (LPS, LPC, LPD, LPP, LPR, LPR/LPP, New Raw Material) don't need the full Marketing → Design Review → GSC → QC flow." },
    ]
  },
  {
    id: "implementation",
    title: "Implementation & Completion (Rules 348-458)",
    severity: "low",
    count: 65,
    description: "Rules handling the final stages: approval to implement, SAP setup, completion, and Amsterdam CRF pipeline handoff.",
    examples: [
      { rules: "348-420", detail: "Approval to Implement: YES/NO/Hold for each plant, plus 'moved to step' triggers and SAP PLC routing. ~30 rules." },
      { rules: "350-362, 373, 414-418, 427, 431, 440-441, 445", detail: "Category-specific completion rules from 2023. Many are INACTIVE — replaced by the generic Rule 351/386. Still cluttering the engine." },
      { rules: "452-458", detail: "Amsterdam BV CRF pipeline handoff: one rule per BV category (7 rules). Moves completed BV ideas to a separate Amsterdam CRF pipeline." },
      { rules: "397-398", detail: "Two different paths for BV 'approved for implementation' — one from PLC Team step, one from Final Impact step. Both go to 'Approved~ Amsterdam BV Ideas'." },
    ]
  },
  {
    id: "paper_sku",
    title: "Paper/Transactional SKU Fast-Track",
    severity: "low",
    count: 8,
    description: "Special shortcut for paper/transactional SKUs (ICT & DCT suffix) that skip most of the pipeline and go straight to implementation.",
    examples: [
      { rules: "51-58", detail: "If Paper SKU = Yes AND Approved for Dev = Yes AND Approved for Final Impact = Yes → skip to plant-specific 'Approval to Implement'. One rule per plant (Miss, Petrolia, Tulsa, Amsterdam, RGO) plus one for LPR path." },
      { rules: "52", detail: "Paper SKU from Part A Impact → Approval for Development. Uses old step name 'PLC Part A Impact Assessment' (without '/ Approval')." },
      { rules: "203", detail: "Paper SKU from 'Others' path — inactive, never fired. Would go to 'Implement.' (dot suffix)." },
    ]
  },
];

const summaryStats = {
  totalRules: 459,
  activeRules: 339,
  inactiveRules: 120,
  neverFired: 18,
  duplicateRules: 28,
  brokenRules: 5,
  typos: 5,
  logicConflicts: 22,
  coverageGaps: 12,
};

export default function RulesAnalysis() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [view, setView] = useState("overview");

  const selectedIssue = issueCategories.find(c => c.id === selectedCategory);

  return (
    <div style={{ fontFamily: "'IBM Plex Sans', sans-serif", background: "#0B1120", color: "#E2E8F0", minHeight: "100vh" }}>
      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #0B1120, #1a2744)", borderBottom: "1px solid #1E3A5F", padding: "20px 28px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <div style={{ fontSize: "11px", letterSpacing: "2px", color: "#EF5350", textTransform: "uppercase", fontWeight: 600, marginBottom: "4px" }}>
              Rules Engine Audit
            </div>
            <h1 style={{ fontSize: "20px", fontWeight: 700, margin: 0, color: "#F8FAFC" }}>
              PLC BI Pipeline — 459 Rules Analysis
            </h1>
            <p style={{ fontSize: "12px", color: "#94A3B8", margin: "4px 0 0" }}>
              Complete breakdown of every rule, categorized by function, with all issues flagged
            </p>
          </div>
          <div style={{ display: "flex", gap: "6px" }}>
            {["overview", "issues", "rule_map"].map(v => (
              <button key={v} onClick={() => { setView(v); setSelectedCategory(null); }} style={{
                padding: "7px 14px", fontSize: "11px", fontWeight: 600, borderRadius: "6px",
                border: view === v ? "1px solid #64B5F6" : "1px solid #1E3A5F",
                background: view === v ? "#1E3A5F" : "transparent",
                color: view === v ? "#64B5F6" : "#94A3B8", cursor: "pointer", textTransform: "capitalize"
              }}>
                {v.replace("_", " ")}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: "20px 28px" }}>
        {view === "overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: "10px", marginBottom: "24px" }}>
              {Object.entries(summaryStats).map(([k, v]) => {
                const colors = { totalRules: "#64B5F6", activeRules: "#4CAF50", inactiveRules: "#FFB74D", neverFired: "#FF8A65",
                  duplicateRules: "#EF5350", brokenRules: "#EF5350", typos: "#FFB74D", logicConflicts: "#EF5350", coverageGaps: "#EF5350" };
                return (
                  <div key={k} style={{ background: "#111827", border: "1px solid #1E3A5F", borderRadius: "8px", padding: "12px 14px" }}>
                    <div style={{ fontSize: "22px", fontWeight: 700, color: colors[k] || "#64B5F6" }}>{v}</div>
                    <div style={{ fontSize: "11px", color: "#94A3B8", textTransform: "capitalize" }}>
                      {k.replace(/([A-Z])/g, " $1").trim()}
                    </div>
                  </div>
                );
              })}
            </div>

            <h2 style={{ fontSize: "15px", fontWeight: 700, color: "#F8FAFC", marginBottom: "12px" }}>How the Rules Engine Works</h2>
            <div style={{ background: "#111827", border: "1px solid #1E3A5F", borderRadius: "10px", padding: "18px 20px", marginBottom: "20px" }}>
              <div style={{ fontSize: "13px", color: "#B0BEC5", lineHeight: 1.8 }}>
                The rules engine is the brain of this pipeline. Every time an action item is completed, a step changes, or a timer fires, Brightidea evaluates ALL active rules top-to-bottom (by Order number). Rules do three things: <strong style={{color:"#64B5F6"}}>move ideas between steps</strong> (routing), <strong style={{color:"#4CAF50"}}>change statuses</strong>, and <strong style={{color:"#FFB74D"}}>send notification emails</strong>. The rules evaluate conditions like idea type, plant, category, cost thresholds, and form field answers to determine which path an idea takes.
              </div>
            </div>

            <h2 style={{ fontSize: "15px", fontWeight: 700, color: "#F8FAFC", marginBottom: "12px" }}>Rule Categories by Function</h2>
            {[
              { name: "Category Owner Routing", count: 33, pct: "7%", desc: "Route from Category Owner to correct assessment path based on product category", color: "#64B5F6" },
              { name: "Plant Impact Email Notifications", count: 52, pct: "11%", desc: "Alert plant contacts when base oil specs, test specs, distribution, customs, QC, or R&D timelines are impacted", color: "#4CAF50" },
              { name: "Gate 1 Approval Routing", count: 70, pct: "15%", desc: "Route approved ideas to Marketing or Top Management based on plant × idea type × cost threshold", color: "#FF9800" },
              { name: "BV & Petrolia Shortcut Path", count: 37, pct: "8%", desc: "Special routing for BV/Petrolia non-LPN ideas through R&D → GSC → Final Impact (skipping Marketing/Design Review)", color: "#AB47BC" },
              { name: "Top Management Scorecards", count: 15, pct: "3%", desc: "Route ideas after Top Management scorecard approval (score = 100) to next step", color: "#26A69A" },
              { name: "Design Review Routing", count: 14, pct: "3%", desc: "Route through PLC Design Review Check → Marketing Design Review → GSC based on yes/no responses", color: "#5C6BC0" },
              { name: "GSC → QC → Final Impact", count: 25, pct: "5%", desc: "Standard flow from GSC review to QC review to Final Impact Assessment", color: "#78909C" },
              { name: "Final Impact → Implementation", count: 30, pct: "7%", desc: "Route from Final Impact Assessment to plant-specific Top Mgt or PLC Team approval", color: "#8D6E63" },
              { name: "Implementation & Completion", count: 65, pct: "14%", desc: "Approve/reject implementation, SAP PLC setup, completion, and Amsterdam CRF handoff", color: "#EF5350" },
              { name: "Hold/Rejection/On Hold", count: 15, pct: "3%", desc: "Handle on-hold, rejection, and not-pursued outcomes", color: "#FFCA28" },
              { name: "Paper SKU Fast-Track", count: 8, pct: "2%", desc: "Shortcut for paper/transactional SKUs to skip most steps", color: "#66BB6A" },
              { name: "Duplicate/Redundant Emails", count: 28, pct: "6%", desc: "Email-only rules that duplicate emails already sent by routing rules", color: "#EF5350" },
              { name: "Inactive/Legacy/Broken", count: 52, pct: "11%", desc: "Dead rules from 2019-2023 that should be deleted", color: "#616161" },
              { name: "Other (UAT, Escalation, Misc)", count: 15, pct: "3%", desc: "UAT test rules, time-based escalations, vote visibility junk", color: "#90A4AE" },
            ].map((cat, i) => (
              <div key={i} style={{ background: "#111827", border: "1px solid #1E3A5F", borderRadius: "8px", padding: "12px 16px", marginBottom: "6px", display: "flex", alignItems: "center", gap: "14px" }}>
                <div style={{ width: "6px", height: "36px", borderRadius: "3px", background: cat.color, flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{ fontSize: "13px", fontWeight: 600, color: "#E2E8F0" }}>{cat.name}</span>
                    <span style={{ fontSize: "11px", color: cat.color, fontWeight: 700, whiteSpace: "nowrap" }}>{cat.count} rules ({cat.pct})</span>
                  </div>
                  <div style={{ fontSize: "11px", color: "#94A3B8", marginTop: "2px" }}>{cat.desc}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        {view === "issues" && (
          <div style={{ display: "flex", gap: "20px" }}>
            <div style={{ width: "320px", flexShrink: 0 }}>
              <h2 style={{ fontSize: "15px", fontWeight: 700, color: "#F8FAFC", marginBottom: "12px" }}>Issues Found</h2>
              {issueCategories.map(cat => {
                const sevColors = { critical: "#EF5350", high: "#FF9800", medium: "#FFB74D", low: "#64B5F6" };
                return (
                  <div key={cat.id} onClick={() => setSelectedCategory(cat.id)} style={{
                    background: selectedCategory === cat.id ? "#1a2744" : "#111827",
                    border: `1px solid ${selectedCategory === cat.id ? sevColors[cat.severity] + "80" : "#1E3A5F"}`,
                    borderRadius: "8px", padding: "12px 14px", marginBottom: "6px", cursor: "pointer"
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                      <span style={{ fontSize: "13px", fontWeight: 600, color: "#E2E8F0" }}>{cat.title}</span>
                      <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
                        <span style={{ fontSize: "10px", padding: "2px 8px", borderRadius: "10px", background: sevColors[cat.severity] + "20", color: sevColors[cat.severity], fontWeight: 700, textTransform: "uppercase" }}>{cat.severity}</span>
                        <span style={{ fontSize: "12px", fontWeight: 700, color: sevColors[cat.severity] }}>{cat.count}</span>
                      </div>
                    </div>
                    <div style={{ fontSize: "11px", color: "#94A3B8" }}>{cat.description.substring(0, 80)}...</div>
                  </div>
                );
              })}
            </div>

            <div style={{ flex: 1, minWidth: 0 }}>
              {selectedIssue ? (
                <div style={{ background: "#111827", border: "1px solid #1E3A5F", borderRadius: "10px", overflow: "hidden" }}>
                  <div style={{ background: "#1a2744", padding: "16px 20px", borderBottom: "1px solid #1E3A5F" }}>
                    <div style={{ fontSize: "16px", fontWeight: 700, color: "#F8FAFC" }}>{selectedIssue.title}</div>
                    <div style={{ fontSize: "12px", color: "#94A3B8", marginTop: "4px" }}>{selectedIssue.description}</div>
                  </div>
                  <div style={{ padding: "16px 20px", maxHeight: "60vh", overflowY: "auto" }}>
                    {selectedIssue.examples.map((ex, i) => (
                      <div key={i} style={{ background: "#0B1120", borderRadius: "8px", border: "1px solid #1E3A5F", padding: "12px 14px", marginBottom: "8px" }}>
                        <div style={{ fontSize: "11px", fontWeight: 700, color: "#64B5F6", letterSpacing: "0.5px", marginBottom: "4px" }}>
                          Rule(s): {ex.rules}
                        </div>
                        <div style={{ fontSize: "12px", color: "#B0BEC5", lineHeight: 1.6 }}>{ex.detail}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div style={{ background: "#111827", border: "1px solid #1E3A5F", borderRadius: "10px", padding: "40px 24px", textAlign: "center" }}>
                  <div style={{ fontSize: "14px", color: "#64748B" }}>Select an issue category to see details and affected rules</div>
                </div>
              )}
            </div>
          </div>
        )}

        {view === "rule_map" && (
          <div>
            <h2 style={{ fontSize: "15px", fontWeight: 700, color: "#F8FAFC", marginBottom: "8px" }}>Rule Flow Map — How Ideas Move</h2>
            <p style={{ fontSize: "12px", color: "#94A3B8", marginBottom: "16px" }}>Each box shows a pipeline step and which rules route ideas INTO and OUT OF it.</p>

            {[
              { step: "New Submission to PLC Pipeline", rulesIn: "External submission", rulesOut: "Rule 1 → Category Owner_1, Rule 2 → Update Idea Category (Amsterdam BV completed ideas)", color: "#0A6EBD" },
              { step: "Category Owner_1", rulesIn: "Rule 1", rulesOut: "Rule 3 (LPN → Part A Impact), Rule 9 (LPR → Part A LPR Impact), Rule 10 (LPR/LPP → Part A LPR Impact), Rule 13 (LPB → Part A Impact), Rules 16-45 (Others by category → Approval for Dev/Others), Rule 48 (Mississauga catch-all → Others), Rule 59 (Hold → On Hold)", color: "#0A6EBD" },
              { step: "PLC Part A Impact Assessment / Approval", rulesIn: "Rule 3 (LPN), Rule 13 (LPB), Rule 144 (Packaging)", rulesOut: "Rules 51-58 (Paper SKU fast-track → Implement), Rule 81 (BV New Raw Material → R&D OtherTypes), Rule 135 (Amsterdam Raw Material → R&D OtherTypes), Rule 138 (Standard → R&D by Category), Rule 144 (Packaging → Approval for Dev), Rules 60-73 (plant impact emails), Rule 123/125 (On Hold)", color: "#12A4D9" },
              { step: "PLC Part A LPR Impact Assessment / Approval", rulesIn: "Rule 9 (LPR), Rule 10 (LPR/LPP)", rulesOut: "Rule 93 (LPR → R&D), Rule 94 (LPR/LPP → R&D), Rule 96 (BV LPS → R&D), Rule 87 (BV LPP → R&D), Rule 51 (Paper SKU → Implement), Rules 65-78 (plant impact emails), Rule 124/127 (On Hold)", color: "#12A4D9" },
              { step: "Part A - R&D by Category", rulesIn: "Rules 93-96, 138, 141", rulesOut: "Rule 146 → Approval for Development", color: "#12A4D9" },
              { step: "Approval for Development", rulesIn: "Rule 146 (from R&D), Rule 52 (Paper SKU)", rulesOut: "Rules 134-202 (Plant × Type × Cost routing to Marketing OR Top Mgt), Rule 227 (NO → Not Pursued), Rule 232 (Hold → On Hold), Rules 128-132 (R&D escalation emails)", color: "#E8751A" },
              { step: "Top Management Initial Approval (×5 plants)", rulesIn: "Rules 134-202 (cost/capital threshold)", rulesOut: "Rules 220-228, 238-247 (Score = 100 → Marketing by idea type: LPN/LPB types → standard Marketing, LPR types → LPR Marketing)", color: "#E8751A" },
              { step: "PLC Part B & C1 - Marketing Impact Assessment", rulesIn: "Rules from Approval for Dev (cost < $250K), Rules from Top Mgt (score=100)", rulesOut: "Rule 251 (Standard → R&D Part B), Rules 221-248 (Package SKU → GSC Review by plant), Rule 292 (Paper Transaction → Final Impact), Rule 434-446 (Packaging → GSC), Rules 261-295 (distribution/handling emails)", color: "#0A6EBD" },
              { step: "Part B - R&D by Category", rulesIn: "Rule 251, 264", rulesOut: "Rules 256-265 (→ GSC Review by plant), Rule 263 (Miss → Design Review Check), Rule 258 (RGO → Design Review Check), Rules 285-296 (BV/Petrolia type-specific GSC), Rules 387-390 (QA agent emails)", color: "#0A6EBD" },
              { step: "GSC Review Steps (per plant)", rulesIn: "Various from R&D, Marketing, Design Review", rulesOut: "→ QC Review (per plant), or → Final Impact (BV/Petrolia shortcut). Plus customs team emails (Rules 269-336)", color: "#12A4D9" },
              { step: "QC Review Steps (per plant)", rulesIn: "From GSC Review", rulesOut: "Rules 311, 332, 342, 346, 356, 364 → Approval for Final Impact Assessment Review", color: "#12A4D9" },
              { step: "Approval for Final Impact Assessment Review", rulesIn: "From QC Review", rulesOut: "Rules 307-365 (Yes + plant + cost → Top Mgt Final or PLC Team Implement), Rule 354 (No → Rejected), Rule 331 (Hold → On Hold)", color: "#E8751A" },
              { step: "PLC Team Approval to Implement (per plant)", rulesIn: "From Final Impact or Top Mgt Final", rulesOut: "Rules 348-420 (Score = 100 → Approved Ideas for Implementation, Score < 100 + No → Rejected, Hold → On Hold)", color: "#E8751A" },
              { step: "Approved Ideas → SAP PLC → Completed", rulesIn: "From PLC Team Approval", rulesOut: "Rules 370-439 (→ SAP PLC by plant), Rules 350-386 (SAP PLC → Completed + Launched), Rules 452-458 (BV → Amsterdam CRF pipeline)", color: "#4CAF50" },
            ].map((item, i) => (
              <div key={i} style={{ background: "#111827", border: "1px solid #1E3A5F", borderRadius: "8px", padding: "14px 16px", marginBottom: "8px" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "8px" }}>
                  <div style={{ width: "5px", height: "24px", borderRadius: "3px", background: item.color, flexShrink: 0 }} />
                  <span style={{ fontSize: "14px", fontWeight: 700, color: "#F8FAFC" }}>{item.step}</span>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", paddingLeft: "15px" }}>
                  <div>
                    <div style={{ fontSize: "10px", fontWeight: 700, color: "#4CAF50", letterSpacing: "1px", marginBottom: "3px" }}>IN</div>
                    <div style={{ fontSize: "11px", color: "#94A3B8", lineHeight: 1.5 }}>{item.rulesIn}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: "10px", fontWeight: 700, color: "#FF9800", letterSpacing: "1px", marginBottom: "3px" }}>OUT</div>
                    <div style={{ fontSize: "11px", color: "#94A3B8", lineHeight: 1.5 }}>{item.rulesOut}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
