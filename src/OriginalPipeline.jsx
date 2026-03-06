import { useState } from "react";

const pipelineData = [
  {
    id: "phase1",
    type: "phase",
    label: "Phase 1",
    title: "Idea Submission",
    color: "#0A6EBD",
    stepCount: 7,
    steps: [
      { name: "New Submission to PLC Pipeline", description: "Idea enters the system with initial details, category, and business justification." },
      { name: "Category Owner", description: "Category Owner is assigned to review and manage the idea through the pipeline." },
      { name: "Idea Check", description: "Initial check on the idea to confirm it has enough detail to proceed." },
      { name: "Idea Revision by Submitter — Post Submission & Before Reviews", description: "Submitter revises the idea after submission but before formal reviews begin.", isConditional: true },
      { name: "Idea Revision by Idea Owner", description: "Idea Owner revises content if changes are required during the Category Owner stage.", isConditional: true },
    ],
    holdStep: { name: "Ideas on Hold By Category Management", description: "Ideas parked by Category Management due to timing, budget, or strategic fit." },
    exitStep: { name: "Not Pursued", description: "Idea does not meet minimum criteria. Closed with reason documented." },
  },
  {
    id: "phase2",
    type: "phase",
    label: "Phase 2",
    title: "Idea Assessment",
    color: "#12A4D9",
    stepCount: 6,
    steps: [
      { name: "SKU Type", description: "Idea is classified by SKU/idea type: New SKU, LPS, LPN, LPD, LPC, LPP, LPR, Reformulation, or New Raw Material. Determines routing path." },
      { name: "PLC Part A Impact Assessment / Approval", description: "First formal impact document. Captures business case, preliminary feasibility, and initial operational impact. Standard path for LPN, LPB, and New SKU types." },
      { name: "PLC Part A LPR Impact Assessment / Approval", description: "Part A impact assessment for LPR and LPR/LPP idea types. Separate step from standard Part A path." },
      { name: "Part A — R&D by Category", description: "R&D performs initial technical feasibility, formulation review, and resource estimation for standard idea types." },
      { name: "Part A&B — R&D by Category_OtherIdeaTypes", description: "Combined Part A & B R&D evaluation for 'Other' idea types (LPS, LPC, LPD, LPP, LPR, New Raw Material) on the Amsterdam BV / Petrolia shortcut path." },
    ],
    holdStep: { name: "Ideas on Hold — Impact A", description: "Ideas paused during Part A assessment due to incomplete data or resource constraints." },
  },
  {
    id: "gate1",
    type: "gate",
    label: "Gate 1",
    title: "Decision for Development",
    color: "#E8751A",
    stepCount: 8,
    steps: [
      { name: "Approval for Development", description: "Standard approval for development step. Ideas from R&D are reviewed and approved or rejected for development." },
      { name: "Approval for Development / Impact — Others", description: "Approval step for 'Others' category ideas — used when the idea type doesn't fit standard LPN/LPR/LPB routing." },
      { name: "Approval for Development / Impact — Others_OtherPlants", description: "Approval step specifically for Amsterdam BV and Petrolia 'Other' idea types that take the shortcut path." },
      { name: "Mississauga_Top Management Initial Approval", description: "Initial go/no-go approval from Mississauga plant Top Management. Required when cost > $250K or capital investment is needed." },
      { name: "RGO_Top Management Initial Approval", description: "Initial go/no-go approval from RGO plant Top Management." },
      { name: "Petrolia_Top Management Initial Approval", description: "Initial go/no-go approval from Petrolia plant Top Management." },
      { name: "Tulsa_Top Management Initial Approval", description: "Initial go/no-go approval from Tulsa plant Top Management." },
      { name: "AmsterdamBV_Top Management Initial Approval", description: "Initial go/no-go approval from Amsterdam BV plant Top Management." },
    ],
    decision: {
      approve: "→ Phase 3: Product Design & Development",
      reject: "→ Rejected",
      hold: "→ On Hold",
    },
  },
  {
    id: "phase3",
    type: "phase",
    label: "Phase 3",
    title: "Product Design & Development",
    color: "#0A6EBD",
    stepCount: 4,
    steps: [
      { name: "PLC Part B & C1 — Marketing — Impact Assessment", description: "Marketing completes impact assessment covering go-to-market strategy, pricing, positioning, and channel impact. Standard (LPN/LPB) path." },
      { name: "PLC Part B & C1 — LPR Marketing — Impact Assessment", description: "Marketing impact assessment for LPR and LPR/LPP idea types. Separate step from standard Marketing path." },
      { name: "Part B — R&D by Category", description: "R&D performs full product development: formulation, testing specs, stability protocols, and technical documentation." },
    ],
    holdStep: { name: "Ideas on Hold — Impact B", description: "Ideas paused during Part B development due to technical or marketing blockers." },
  },
  {
    id: "phase4",
    type: "phase",
    label: "Phase 4",
    title: "Design Reviews & Verification / Validation",
    color: "#12A4D9",
    stepCount: 34,
    steps: [
      { name: "PLC Team Design Review Check", description: "PLC Team performs design review check for Mississauga, Petrolia, Tulsa, and Amsterdam BV ideas." },
      { name: "RGO PLC Team Design Review Check", description: "Separate design review check step for RGO plant ideas." },
      { name: "Marketing Design Review Response", description: "Marketing responds to design review findings and confirms alignment with go-to-market plan." },
      { name: "PLC Part C1 Impact Assessment", description: "Completion of Part C1 impact documentation covering operational readiness." },
      { name: "PLC Part B & C2 — PLC Team (GSC) Review", description: "Global Supply Chain review — generic step for Mississauga ideas." },
      { name: "PLC Part B & C2 — GSC RGO Review", description: "GSC review step specifically for RGO plant ideas." },
      { name: "PLC PartB&C2 — GSC Tulsa Review", description: "GSC review step specifically for Tulsa plant ideas." },
      { name: "PLC PartB&C2 — GSC Petrolia Review_LPS", description: "GSC review for Petrolia plant, LPS (Label/Pack Size) idea type." },
      { name: "PLC PartB&C2 — GSC Petrolia Review_LPN", description: "GSC review for Petrolia plant, LPN (Label/Pack Name) idea type." },
      { name: "PLC PartB&C2 — GSC Petrolia Review_LPD", description: "GSC review for Petrolia plant, LPD (Label/Pack Design) idea type." },
      { name: "PLC PartB&C2 — GSC Petrolia Review_Reformulation", description: "GSC review for Petrolia plant, Reformulation idea type." },
      { name: "PLC PartB&C2 — GSC Petrolia Review_LPR_LPP", description: "GSC review for Petrolia plant, LPR/LPP combined idea type." },
      { name: "PLC PartB&C2 — GSC Petrolia Review_LPP", description: "GSC review for Petrolia plant, LPP (Label/Pack Price) idea type." },
      { name: "PLC PartB&C2 — GSC Petrolia Review_LPC", description: "GSC review for Petrolia plant, LPC (Label/Pack Content) idea type." },
      { name: "PLC PartB&C2 — GSC AmsterdamBV Review_NewSKU", description: "GSC review for Amsterdam BV plant, New SKU idea type." },
      { name: "PLC PartB&C2 — GSC AmsterdamBV Review_LPS", description: "GSC review for Amsterdam BV plant, LPS idea type." },
      { name: "PLC PartB&C2 — GSC AmsterdamBV Review_LPC", description: "GSC review for Amsterdam BV plant, LPC idea type." },
      { name: "PLC PartB&C2 — GSC AmsterdamBV Review_NewRawMaterial", description: "GSC review for Amsterdam BV plant, New Raw Material idea type." },
      { name: "PLC PartB&C2 — GSC AmsterdamBV Review_Reformulation", description: "GSC review for Amsterdam BV plant, Reformulation idea type." },
      { name: "PLC PartB&C2 — GSC AmsterdamBV Review_LPP", description: "GSC review for Amsterdam BV plant, LPP idea type." },
      { name: "PLC Part C2 — GSC", description: "Additional GSC review step for Part C2 documentation completion." },
      { name: "Part C — R&D by Category", description: "R&D completes final technical evaluation and sign-off on Part C documentation." },
      { name: "PLC Part B & C2 — QC RGO Review", description: "Quality Control review for RGO plant ideas." },
      { name: "PLC Part B & C2 — QC Review", description: "Quality Control review — generic step for Mississauga plant ideas." },
      { name: "PLC B&C2 — QC Petrolia Review", description: "Quality Control review for Petrolia plant ideas." },
      { name: "PLC B&C2 — QC Tulsa Review", description: "Quality Control review for Tulsa plant ideas." },
      { name: "PLC B&C2 — QC AmsterdamBV Review", description: "Quality Control review for Amsterdam BV plant ideas." },
      { name: "PLC Part C2 — GSC Distribution", description: "Logistics and distribution impact review covering warehousing, shipping, and fulfillment." },
    ],
    holdSteps: [
      { name: "Ideas on Hold CM — Impact C", description: "Ideas on hold during Phase 4, managed by Category Management." },
      { name: "Ideas on Hold PLC Team — Impact C", description: "Ideas on hold during Phase 4, managed by the PLC Team." },
      { name: "Ideas on Hold — Impact C", description: "General Phase 4 hold step." },
      { name: "Ideas on Hold — General Issues", description: "Ideas on hold due to general unresolved issues not specific to a phase." },
      { name: "Ideas on Hold PLC Team — From Approval Step", description: "Ideas placed on hold by the PLC Team from an approval step." },
      { name: "Ideas on Hold PLC Team Tulsa, Petrolia & Amsterdam — From Approval Step", description: "Plant-specific hold for Tulsa, Petrolia, and Amsterdam BV ideas from approval steps." },
    ],
  },
  {
    id: "phase5",
    type: "phase",
    label: "Phase 5",
    title: "Final Impact Assessment",
    color: "#0A6EBD",
    stepCount: 2,
    steps: [
      { name: "Approval for Final Impact Assessment Review", description: "All impact assessments (Parts A, B, C) are compiled and reviewed for completeness and accuracy before Gate 2." },
      { name: "Approval for Final Impact Assessment Review & Implementation", description: "Final combined review step covering both impact assessment approval and readiness for implementation. Used on the shortcut path (BV / Petrolia Other idea types)." },
    ],
  },
  {
    id: "gate2",
    type: "gate",
    label: "Gate 2",
    title: "Decision for Implementation",
    color: "#E8751A",
    stepCount: 15,
    steps: [
      { name: "RGO_Top Management Final Approval", description: "Final go/no-go from RGO plant Top Management." },
      { name: "Mississauga_Top Management Final Approval", description: "Final go/no-go from Mississauga plant Top Management." },
      { name: "Petrolia_Top Management Final Approval", description: "Final go/no-go from Petrolia plant Top Management." },
      { name: "Tulsa_Top Management Final Approval", description: "Final go/no-go from Tulsa plant Top Management." },
      { name: "AmsterdamBV_Top Management Final Approval", description: "Final go/no-go from Amsterdam BV plant Top Management." },
      { name: "PLC Team Approval to Implement", description: "PLC Team operational implementation approval — generic/Mississauga step." },
      { name: "PLC Team Approval to Implement..", description: "Duplicate step with dot suffix — Mississauga variant 2." },
      { name: "PLC Team Approval to Implement...", description: "Duplicate step with dot suffix — Mississauga variant 3." },
      { name: "PLC Team Approval to Implement....", description: "Duplicate step with dot suffix — variant 4." },
      { name: "PLC Team Approval to Implement.....", description: "Duplicate step with dot suffix — variant 5." },
      { name: "PLC Team Approval to Implement.", description: "Duplicate step with single dot suffix — variant 6." },
      { name: "PLC Team RGO Approval to Implement", description: "PLC Team implementation approval specifically for RGO plant." },
      { name: "PLC Team Petrolia Approval to Implement", description: "PLC Team implementation approval specifically for Petrolia plant." },
      { name: "PLC Team Tulsa Approval to Implement", description: "PLC Team implementation approval specifically for Tulsa plant." },
      { name: "PLC Team AmsterdamBV Approval to Implement", description: "PLC Team implementation approval specifically for Amsterdam BV plant." },
    ],
    decision: {
      approve: "→ Phase 6: Implementation",
      reject: "→ Rejected",
      hold: "→ On Hold",
    },
  },
  {
    id: "phase6",
    type: "phase",
    label: "Phase 6",
    title: "Implementation",
    color: "#12A4D9",
    stepCount: 7,
    steps: [
      { name: "Approved Ideas for Implementation", description: "Ideas approved at Gate 2 land here before SAP setup begins." },
      { name: "Approved~ Amsterdam BV Ideas", description: "Separate holding step for Amsterdam BV ideas that have been approved for implementation." },
      { name: "Ideas Undergoing SAP PLC", description: "Product is being set up in SAP: material masters, BOMs, pricing, routing, and all ERP configuration." },
      { name: "Update Idea Completion Data", description: "Final data updates: completion date, and closure documentation." },
      { name: "Update BV Idea Category for Amsterdam", description: "Amsterdam BV-specific step: update the idea category before marking as completed." },
      { name: "Approved Ideas for Implementation_Specialists_Check", description: "Cross-functional specialists verify SAP setup, data accuracy, and readiness to go live." },
      { name: "Completed", description: "Idea is fully implemented and live. Product is available for sale.", isTerminal: true },
    ],
  },
  {
    id: "exit",
    type: "exit",
    label: "Exit",
    title: "Rejected / Discontinued",
    color: "#C62828",
    stepCount: 3,
    steps: [
      { name: "Rejected", description: "Idea failed at a gate or review. Reason and phase documented." },
      { name: "Discontinued", description: "Idea was in progress but pulled due to changing priorities, feasibility issues, or business decision." },
      { name: "UAT Test Ideas Closed", description: "Ideas created for UAT/testing purposes. Closed separately from real pipeline ideas." },
    ],
  },
];

export default function OriginalPipeline() {
  const [selectedPhase, setSelectedPhase] = useState(null);

  const selectedData = pipelineData.find((p) => p.id === selectedPhase);

  return (
    <div style={{ fontFamily: "'IBM Plex Sans', 'Segoe UI', sans-serif", background: "#0B1120", color: "#E2E8F0", minHeight: "100vh" }}>

      {/* Header */}
      <div style={{ background: "linear-gradient(135deg, #0B1120 0%, #1a2744 100%)", borderBottom: "1px solid #1E3A5F", padding: "24px 32px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "16px" }}>
          <div>
            <div style={{ fontSize: "11px", letterSpacing: "2px", color: "#EF5350", textTransform: "uppercase", marginBottom: "6px", fontWeight: 600 }}>
              HF Sinclair — Brightidea
            </div>
            <h1 style={{ fontSize: "22px", fontWeight: 700, margin: 0, color: "#F8FAFC" }}>
              PLC Pipeline — Original (91 Steps)
            </h1>
            <p style={{ fontSize: "13px", color: "#94A3B8", margin: "4px 0 0 0" }}>
              Current state as-built — all steps exactly as they exist in Brightidea today
            </p>
          </div>
          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            {[
              { label: "91", sub: "Total Steps", color: "#EF5350" },
              { label: "6+2", sub: "Phases + Gates", color: "#64B5F6" },
              { label: "13", sub: "Hold / Exit Steps", color: "#FFB74D" },
            ].map((s, i) => (
              <div key={i} style={{ background: "#111827", border: "1px solid #1E3A5F", borderRadius: "8px", padding: "8px 14px", textAlign: "center" }}>
                <div style={{ fontSize: "18px", fontWeight: 700, color: s.color }}>{s.label}</div>
                <div style={{ fontSize: "10px", color: "#64748B" }}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: "24px 32px" }}>
        <div style={{ display: "flex", gap: "24px" }}>

          {/* Left: Pipeline Flow */}
          <div style={{ flex: "1", minWidth: 0 }}>
            {pipelineData.map((phase, idx) => (
              <div key={phase.id} style={{ marginBottom: "4px" }}>
                {idx > 0 && phase.type !== "exit" && (
                  <div style={{ display: "flex", justifyContent: "center", padding: "2px 0" }}>
                    <div style={{ width: "2px", height: "16px", background: "#1E3A5F" }} />
                  </div>
                )}
                {phase.type === "exit" && (
                  <div style={{ margin: "20px 0 8px 0", borderTop: "1px dashed #C62828", paddingTop: "8px" }} />
                )}

                <div
                  onClick={() => setSelectedPhase(selectedPhase === phase.id ? null : phase.id)}
                  style={{
                    background: selectedPhase === phase.id
                      ? "#1a2744"
                      : phase.type === "gate"
                      ? "linear-gradient(135deg, #1a1a0a, #2a2010)"
                      : phase.type === "exit"
                      ? "#1a0a0a"
                      : "#111827",
                    border: `1px solid ${
                      selectedPhase === phase.id
                        ? phase.color
                        : phase.type === "gate"
                        ? "#3d2e0a"
                        : phase.type === "exit"
                        ? "#3d0a0a"
                        : "#1E3A5F"
                    }`,
                    borderRadius: "8px",
                    padding: "14px 18px",
                    cursor: "pointer",
                    transition: "all 0.2s ease",
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                    <div style={{ background: phase.color, borderRadius: "6px", padding: "4px 10px", fontSize: "11px", fontWeight: 700, color: "#fff", whiteSpace: "nowrap", letterSpacing: "0.5px" }}>
                      {phase.label}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: "14px", fontWeight: 600, color: "#F8FAFC" }}>{phase.title}</div>
                    </div>
                    <div style={{ fontSize: "12px", color: "#64748B", whiteSpace: "nowrap" }}>
                      {phase.stepCount} steps
                    </div>
                    <div style={{ fontSize: "16px", color: "#64748B", transform: selectedPhase === phase.id ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>
                      ▾
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Detail Panel */}
          <div style={{ width: "420px", flexShrink: 0, position: "sticky", top: "24px", alignSelf: "flex-start" }}>
            {selectedData ? (
              <div style={{ background: "#111827", border: `1px solid ${selectedData.color}40`, borderRadius: "10px", overflow: "hidden" }}>
                <div style={{ background: `${selectedData.color}15`, borderBottom: `1px solid ${selectedData.color}30`, padding: "16px 20px" }}>
                  <div style={{ fontSize: "11px", color: selectedData.color, fontWeight: 700, letterSpacing: "1.5px", textTransform: "uppercase" }}>
                    {selectedData.label}
                  </div>
                  <div style={{ fontSize: "17px", fontWeight: 700, color: "#F8FAFC", marginTop: "2px" }}>
                    {selectedData.title}
                  </div>
                  <div style={{ fontSize: "11px", color: "#64748B", marginTop: "4px" }}>
                    {selectedData.stepCount} steps total
                  </div>
                </div>

                <div style={{ padding: "16px 20px", maxHeight: "65vh", overflowY: "auto" }}>

                  {/* Main Steps */}
                  {selectedData.steps.map((step, i) => (
                    <div
                      key={i}
                      style={{
                        marginBottom: "10px",
                        padding: "10px 12px",
                        background: step.isTerminal ? "#0a1a0a" : "#0B1120",
                        borderRadius: "8px",
                        border: step.isTerminal ? "1px solid #4CAF5030" : "1px solid #1E3A5F",
                      }}
                    >
                      <div style={{ display: "flex", alignItems: "flex-start", gap: "8px", marginBottom: "4px" }}>
                        <span style={{ background: "#1E3A5F", color: "#94A3B8", fontSize: "10px", fontWeight: 700, borderRadius: "4px", padding: "2px 6px", fontFamily: "monospace", flexShrink: 0, marginTop: "1px" }}>
                          {i + 1}
                        </span>
                        <span style={{ fontSize: "13px", fontWeight: 600, color: "#E2E8F0", lineHeight: 1.3 }}>
                          {step.name}
                        </span>
                      </div>
                      <div style={{ fontSize: "11px", color: "#94A3B8", lineHeight: "1.5", paddingLeft: "30px" }}>
                        {step.description}
                      </div>
                      {step.isConditional && (
                        <div style={{ paddingLeft: "30px", marginTop: "5px" }}>
                          <span style={{ fontSize: "10px", padding: "2px 8px", borderRadius: "10px", background: "#1a1a2a", color: "#B39DDB" }}>
                            Conditional
                          </span>
                        </div>
                      )}
                    </div>
                  ))}

                  {/* Single Hold Step */}
                  {selectedData.holdStep && (
                    <div style={{ marginTop: "12px", padding: "10px 14px", background: "#1a1a0a", borderRadius: "8px", border: "1px dashed #FFB74D40" }}>
                      <div style={{ fontSize: "10px", fontWeight: 700, color: "#FFB74D", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "4px" }}>
                        ⏸ Hold Step
                      </div>
                      <div style={{ fontSize: "12px", fontWeight: 600, color: "#E2E8F0" }}>{selectedData.holdStep.name}</div>
                      <div style={{ fontSize: "11px", color: "#94A3B8", marginTop: "2px" }}>{selectedData.holdStep.description}</div>
                    </div>
                  )}

                  {/* Multiple Hold Steps (Phase 4) */}
                  {selectedData.holdSteps && (
                    <div style={{ marginTop: "12px" }}>
                      <div style={{ fontSize: "10px", fontWeight: 700, color: "#FFB74D", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "6px" }}>
                        ⏸ Hold Steps ({selectedData.holdSteps.length})
                      </div>
                      {selectedData.holdSteps.map((hs, i) => (
                        <div key={i} style={{ padding: "8px 12px", background: "#1a1a0a", borderRadius: "6px", border: "1px dashed #FFB74D30", marginBottom: "6px" }}>
                          <div style={{ fontSize: "12px", fontWeight: 600, color: "#E2E8F0" }}>{hs.name}</div>
                          <div style={{ fontSize: "11px", color: "#94A3B8", marginTop: "2px" }}>{hs.description}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Exit Step */}
                  {selectedData.exitStep && (
                    <div style={{ marginTop: "8px", padding: "10px 14px", background: "#1a0a0a", borderRadius: "8px", border: "1px dashed #EF535040" }}>
                      <div style={{ fontSize: "10px", fontWeight: 700, color: "#EF5350", letterSpacing: "1px", textTransform: "uppercase", marginBottom: "4px" }}>
                        ✕ Exit
                      </div>
                      <div style={{ fontSize: "12px", fontWeight: 600, color: "#E2E8F0" }}>{selectedData.exitStep.name}</div>
                      <div style={{ fontSize: "11px", color: "#94A3B8", marginTop: "2px" }}>{selectedData.exitStep.description}</div>
                    </div>
                  )}

                  {/* Gate Decision */}
                  {selectedData.decision && (
                    <div style={{ marginTop: "12px", padding: "10px 14px", background: "#0a1a0a", borderRadius: "8px", border: "1px solid #1E3A5F" }}>
                      <div style={{ fontSize: "10px", fontWeight: 700, color: "#4CAF50", letterSpacing: "1px", marginBottom: "6px" }}>
                        GATE OUTCOMES
                      </div>
                      {Object.entries(selectedData.decision).map(([key, val]) => (
                        <div key={key} style={{ fontSize: "12px", color: "#B0BEC5", padding: "2px 0" }}>
                          <span style={{ color: key === "approve" ? "#4CAF50" : key === "reject" ? "#EF5350" : "#FFB74D", fontWeight: 600, textTransform: "capitalize" }}>
                            {key}:
                          </span>{" "}
                          {val}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div style={{ background: "#111827", border: "1px solid #1E3A5F", borderRadius: "10px", padding: "40px 24px", textAlign: "center" }}>
                <div style={{ fontSize: "32px", marginBottom: "12px", opacity: 0.5 }}>←</div>
                <div style={{ fontSize: "14px", color: "#64748B" }}>
                  Click a phase or gate to see all steps with descriptions
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
