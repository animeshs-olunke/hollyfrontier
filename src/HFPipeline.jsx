import { useState } from "react";

const pipelineData = [
  {
    id: "phase1",
    type: "phase",
    label: "Phase 1",
    title: "Idea Submission",
    color: "#0A6EBD",
    steps: [
      {
        name: "New Submission to PLC Pipeline",
        owner: "Submitter",
        description: "Idea enters the system with initial details, category, and business justification.",
        action: "Submit",
      },
      {
        name: "Category Owner Assignment",
        owner: "System / Category Manager",
        description: "System auto-assigns or Category Manager manually assigns the appropriate Category Owner.",
        action: "Route",
      },
      {
        name: "Idea Screening",
        owner: "Category Owner",
        description: "Initial feasibility and relevance check. Determines if the idea is worth pursuing.",
        action: "Review",
      },
      {
        name: "Idea Revision",
        owner: "Submitter / Idea Owner",
        description: "If revisions needed, idea is returned to Submitter or Idea Owner for updates before proceeding.",
        action: "Revise",
        isConditional: true,
      },
    ],
    holdStep: {
      name: "On Hold — Category Management",
      description: "Ideas parked by Category Management due to timing, budget, or strategic fit.",
    },
    exitStep: {
      name: "Not Pursued",
      description: "Idea does not meet minimum criteria. Closed with reason documented.",
    },
  },
  {
    id: "phase2",
    type: "phase",
    label: "Phase 2",
    title: "Idea Assessment",
    color: "#12A4D9",
    steps: [
      {
        name: "SKU Type Classification",
        owner: "Category Owner / System",
        description:
          "Idea is classified by type: New SKU, Label/Pack Size (LPS), Label/Pack Name (LPN), Label/Pack Design (LPD), Label/Pack Content (LPC), Label/Pack Price (LPP), Label/Pack Region (LPR), Reformulation, or New Raw Material.",
        action: "Classify",
      },
      {
        name: "Part A — Impact Assessment",
        owner: "Category Owner / Cross-functional",
        description:
          "First formal impact document. Captures business case, preliminary feasibility, and initial operational impact. Routing rule determines if standard or LPR path applies.",
        action: "Assess",
      },
      {
        name: "Part A — R&D Evaluation",
        owner: "R&D (by Category)",
        description:
          "R&D performs initial technical feasibility, formulation review, and resource estimation. Covers both standard and 'OtherIdeaTypes' paths via routing.",
        action: "Evaluate",
      },
    ],
    holdStep: {
      name: "On Hold — Impact A",
      description: "Ideas paused during Part A assessment due to incomplete data or resource constraints.",
    },
  },
  {
    id: "gate1",
    type: "gate",
    label: "Gate 1",
    title: "Decision for Development",
    color: "#E8751A",
    steps: [
      {
        name: "Top Management Initial Approval",
        owner: "Plant Top Management",
        description:
          "Each affected plant's leadership reviews and approves. Routed by plant: Mississauga, RGO, Petrolia, Tulsa, or AmsterdamBV. Generic path available for ideas not requiring plant-specific sign-off.",
        action: "Approve / Reject",
        routingNote: "Routed by: Plant Location",
      },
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
    steps: [
      {
        name: "Part B & C1 — Marketing Impact Assessment",
        owner: "Marketing",
        description:
          "Marketing completes impact assessment covering go-to-market strategy, pricing, positioning, and channel impact. Standard and LPR paths handled via routing rules.",
        action: "Assess",
      },
      {
        name: "Part B — R&D Development",
        owner: "R&D (by Category)",
        description:
          "R&D performs full product development: formulation, testing specs, stability protocols, and technical documentation.",
        action: "Develop",
      },
    ],
    holdStep: {
      name: "On Hold — Impact B",
      description: "Ideas paused during Part B development due to technical or marketing blockers.",
    },
  },
  {
    id: "phase4",
    type: "phase",
    label: "Phase 4",
    title: "Design Review & Verification",
    color: "#12A4D9",
    steps: [
      {
        name: "PLC Team Design Review",
        owner: "PLC Team",
        description:
          "PLC Team performs comprehensive design review check. RGO has a separate review track if applicable.",
        action: "Review",
      },
      {
        name: "Marketing Design Review Response",
        owner: "Marketing",
        description: "Marketing responds to design review findings and confirms alignment with go-to-market plan.",
        action: "Respond",
      },
      {
        name: "Part C1 — Impact Assessment",
        owner: "Cross-functional",
        description: "Completion of Part C1 impact documentation covering operational readiness.",
        action: "Assess",
      },
      {
        name: "Part B & C2 — GSC (Supply Chain) Review",
        owner: "GSC Team (per Plant)",
        description:
          "Global Supply Chain review by each affected plant. Single step with routing rules based on Plant (Mississauga, RGO, Petrolia, Tulsa, AmsterdamBV) × Idea Type (NewSKU, LPS, LPN, LPD, LPC, LPP, LPR, Reformulation, NewRawMaterial).",
        action: "Review",
        routingNote: "Routed by: Plant × Idea Type",
        isKeyStep: true,
      },
      {
        name: "Part B & C2 — QC (Quality Control) Review",
        owner: "QC Team (per Plant)",
        description:
          "Quality Control review by each affected plant. Single step routed by plant location: RGO, Mississauga, Petrolia, Tulsa, or AmsterdamBV.",
        action: "Review",
        routingNote: "Routed by: Plant Location",
      },
      {
        name: "Part C2 — GSC Distribution Review",
        owner: "GSC Distribution",
        description: "Logistics and distribution impact review covering warehousing, shipping, and fulfillment.",
        action: "Review",
      },
      {
        name: "Part C — R&D Final Evaluation",
        owner: "R&D (by Category)",
        description: "R&D completes final technical evaluation and sign-off on Part C documentation.",
        action: "Evaluate",
      },
    ],
    holdStep: {
      name: "On Hold — Impact C",
      description:
        "Ideas paused during Phase 4. Tracked by responsible party: Category Management, PLC Team, or General Issues. Single hold step with 'Hold Reason' and 'Responsible Party' fields.",
    },
  },
  {
    id: "phase5",
    type: "phase",
    label: "Phase 5",
    title: "Final Impact Assessment",
    color: "#0A6EBD",
    steps: [
      {
        name: "Final Impact Assessment Compilation & Review",
        owner: "PLC Team / Category Owner",
        description:
          "All impact assessments (Parts A, B, C) are compiled into a final consolidated view. Reviewed for completeness and accuracy before Gate 2 submission.",
        action: "Compile & Review",
      },
    ],
  },
  {
    id: "gate2",
    type: "gate",
    label: "Gate 2",
    title: "Decision for Implementation",
    color: "#E8751A",
    steps: [
      {
        name: "Top Management Final Approval",
        owner: "Plant Top Management",
        description:
          "Final go/no-go from each affected plant's leadership. Routed by plant: Mississauga, RGO, Petrolia, Tulsa, or AmsterdamBV.",
        action: "Approve / Reject",
        routingNote: "Routed by: Plant Location",
      },
      {
        name: "PLC Team Approval to Implement",
        owner: "PLC Team (per Plant)",
        description:
          "PLC Team at each affected plant gives operational implementation approval. Single step routed by plant.",
        action: "Approve",
        routingNote: "Routed by: Plant Location",
      },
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
    steps: [
      {
        name: "SAP PLC Setup",
        owner: "SAP / Operations",
        description:
          "Product is set up in SAP: material masters, BOMs, pricing, routing, and all ERP configuration.",
        action: "Configure",
      },
      {
        name: "Specialist Verification",
        owner: "Specialists",
        description: "Cross-functional specialists verify SAP setup, data accuracy, and readiness to go live.",
        action: "Verify",
      },
      {
        name: "Update Completion Data",
        owner: "Category Owner / PLC Team",
        description:
          "Final data updates: completion date, category assignment (incl. Amsterdam BV specific categorization), and closure documentation.",
        action: "Finalize",
      },
      {
        name: "Completed",
        owner: "System",
        description: "Idea is fully implemented and live. Product is available for sale.",
        action: "Close",
        isTerminal: true,
      },
    ],
  },
  {
    id: "exit",
    type: "exit",
    label: "Exit",
    title: "Rejected / Discontinued",
    color: "#C62828",
    steps: [
      {
        name: "Rejected",
        owner: "System",
        description: "Idea failed at a gate or review. Reason and phase documented.",
      },
      {
        name: "Discontinued",
        owner: "System",
        description: "Idea was in progress but pulled due to changing priorities, feasibility issues, or business decision.",
      },
    ],
  },
];

const statsOriginal = {
  totalSteps: 91,
  phases: 6,
  gates: 2,
  holdSteps: 9,
  duplicates: "~30+",
};
const statsNew = {
  totalSteps: 22,
  phases: 6,
  gates: 2,
  holdSteps: 4,
  duplicates: "0",
};

const routingRules = [
  {
    dimension: "Plant Location",
    values: ["Mississauga", "RGO", "Petrolia", "Tulsa", "AmsterdamBV"],
    appliesTo: "Gate 1, Phase 4 (GSC & QC), Gate 2, Phase 6",
  },
  {
    dimension: "SKU / Idea Type",
    values: [
      "New SKU",
      "LPS",
      "LPN",
      "LPD",
      "LPC",
      "LPP",
      "LPR",
      "Reformulation",
      "New Raw Material",
    ],
    appliesTo: "Phase 2, Phase 4 (GSC Review)",
  },
  {
    dimension: "Assessment Path",
    values: ["Standard", "LPR", "OtherIdeaTypes"],
    appliesTo: "Phase 2 (Part A), Phase 3 (Marketing)",
  },
];

export default function PLCPipelineRedesign() {
  const [selectedPhase, setSelectedPhase] = useState(null);
  const [view, setView] = useState("pipeline");

  const selectedData = pipelineData.find((p) => p.id === selectedPhase);

  return (
    <div
      style={{
        fontFamily: "'IBM Plex Sans', 'Segoe UI', sans-serif",
        background: "#0B1120",
        color: "#E2E8F0",
        minHeight: "100vh",
        padding: "0",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: "linear-gradient(135deg, #0B1120 0%, #1a2744 100%)",
          borderBottom: "1px solid #1E3A5F",
          padding: "24px 32px",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div>
            <div
              style={{
                fontSize: "11px",
                letterSpacing: "2px",
                color: "#64B5F6",
                textTransform: "uppercase",
                marginBottom: "6px",
                fontWeight: 600,
              }}
            >
              HF Sinclair — Brightidea
            </div>
            <h1
              style={{
                fontSize: "22px",
                fontWeight: 700,
                margin: 0,
                color: "#F8FAFC",
              }}
            >
              PLC Pipeline — Redesigned
            </h1>
            <p
              style={{
                fontSize: "13px",
                color: "#94A3B8",
                margin: "4px 0 0 0",
              }}
            >
              Consolidated from ~91 steps → 22 steps using routing rules
            </p>
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            {["pipeline", "comparison", "routing"].map((v) => (
              <button
                key={v}
                onClick={() => setView(v)}
                style={{
                  padding: "8px 16px",
                  fontSize: "12px",
                  fontWeight: 600,
                  borderRadius: "6px",
                  border:
                    view === v ? "1px solid #64B5F6" : "1px solid #1E3A5F",
                  background: view === v ? "#1E3A5F" : "transparent",
                  color: view === v ? "#64B5F6" : "#94A3B8",
                  cursor: "pointer",
                  textTransform: "capitalize",
                }}
              >
                {v}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: "24px 32px" }}>
        {view === "pipeline" && (
          <div style={{ display: "flex", gap: "24px" }}>
            {/* Left: Pipeline Flow */}
            <div style={{ flex: "1", minWidth: 0 }}>
              {pipelineData.map((phase, idx) => (
                <div key={phase.id} style={{ marginBottom: "4px" }}>
                  {/* Connector */}
                  {idx > 0 && phase.type !== "exit" && (
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "center",
                        padding: "2px 0",
                      }}
                    >
                      <div
                        style={{
                          width: "2px",
                          height: "16px",
                          background: "#1E3A5F",
                        }}
                      />
                    </div>
                  )}
                  {phase.type === "exit" && (
                    <div
                      style={{
                        margin: "20px 0 8px 0",
                        borderTop: "1px dashed #C62828",
                        paddingTop: "8px",
                      }}
                    />
                  )}

                  <div
                    onClick={() =>
                      setSelectedPhase(
                        selectedPhase === phase.id ? null : phase.id
                      )
                    }
                    style={{
                      background:
                        selectedPhase === phase.id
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
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "12px",
                      }}
                    >
                      <div
                        style={{
                          background: phase.color,
                          borderRadius: "6px",
                          padding: "4px 10px",
                          fontSize: "11px",
                          fontWeight: 700,
                          color: "#fff",
                          whiteSpace: "nowrap",
                          letterSpacing: "0.5px",
                        }}
                      >
                        {phase.label}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div
                          style={{
                            fontSize: "14px",
                            fontWeight: 600,
                            color: "#F8FAFC",
                          }}
                        >
                          {phase.title}
                        </div>
                      </div>
                      <div
                        style={{
                          fontSize: "12px",
                          color: "#64748B",
                          whiteSpace: "nowrap",
                        }}
                      >
                        {phase.steps.length} step
                        {phase.steps.length !== 1 ? "s" : ""}
                        {phase.holdStep ? " + hold" : ""}
                        {phase.exitStep ? " + exit" : ""}
                      </div>
                      <div
                        style={{
                          fontSize: "16px",
                          color: "#64748B",
                          transform:
                            selectedPhase === phase.id
                              ? "rotate(180deg)"
                              : "rotate(0deg)",
                          transition: "transform 0.2s",
                        }}
                      >
                        ▾
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Right: Detail Panel */}
            <div
              style={{
                width: "420px",
                flexShrink: 0,
                position: "sticky",
                top: "24px",
                alignSelf: "flex-start",
              }}
            >
              {selectedData ? (
                <div
                  style={{
                    background: "#111827",
                    border: `1px solid ${selectedData.color}40`,
                    borderRadius: "10px",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      background: `${selectedData.color}15`,
                      borderBottom: `1px solid ${selectedData.color}30`,
                      padding: "16px 20px",
                    }}
                  >
                    <div
                      style={{
                        fontSize: "11px",
                        color: selectedData.color,
                        fontWeight: 700,
                        letterSpacing: "1.5px",
                        textTransform: "uppercase",
                      }}
                    >
                      {selectedData.label}
                    </div>
                    <div
                      style={{
                        fontSize: "17px",
                        fontWeight: 700,
                        color: "#F8FAFC",
                        marginTop: "2px",
                      }}
                    >
                      {selectedData.title}
                    </div>
                  </div>

                  <div
                    style={{
                      padding: "16px 20px",
                      maxHeight: "60vh",
                      overflowY: "auto",
                    }}
                  >
                    {selectedData.steps.map((step, i) => (
                      <div
                        key={i}
                        style={{
                          marginBottom: "14px",
                          padding: "12px 14px",
                          background: step.isKeyStep
                            ? `${selectedData.color}10`
                            : "#0B1120",
                          borderRadius: "8px",
                          border: step.isKeyStep
                            ? `1px solid ${selectedData.color}30`
                            : "1px solid #1E3A5F",
                        }}
                      >
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "8px",
                            marginBottom: "6px",
                          }}
                        >
                          <span
                            style={{
                              background: "#1E3A5F",
                              color: "#94A3B8",
                              fontSize: "10px",
                              fontWeight: 700,
                              borderRadius: "4px",
                              padding: "2px 6px",
                              fontFamily: "monospace",
                            }}
                          >
                            {i + 1}
                          </span>
                          <span
                            style={{
                              fontSize: "13px",
                              fontWeight: 600,
                              color: "#E2E8F0",
                            }}
                          >
                            {step.name}
                          </span>
                        </div>
                        <div
                          style={{
                            fontSize: "12px",
                            color: "#94A3B8",
                            lineHeight: "1.5",
                          }}
                        >
                          {step.description}
                        </div>
                        <div
                          style={{
                            marginTop: "8px",
                            display: "flex",
                            gap: "6px",
                            flexWrap: "wrap",
                          }}
                        >
                          {step.owner && (
                            <span
                              style={{
                                fontSize: "10px",
                                padding: "2px 8px",
                                borderRadius: "10px",
                                background: "#1E3A5F",
                                color: "#64B5F6",
                              }}
                            >
                              {step.owner}
                            </span>
                          )}
                          {step.action && (
                            <span
                              style={{
                                fontSize: "10px",
                                padding: "2px 8px",
                                borderRadius: "10px",
                                background: "#0a2a1a",
                                color: "#4CAF50",
                              }}
                            >
                              {step.action}
                            </span>
                          )}
                          {step.routingNote && (
                            <span
                              style={{
                                fontSize: "10px",
                                padding: "2px 8px",
                                borderRadius: "10px",
                                background: "#2a1a0a",
                                color: "#FFB74D",
                              }}
                            >
                              {step.routingNote}
                            </span>
                          )}
                          {step.isConditional && (
                            <span
                              style={{
                                fontSize: "10px",
                                padding: "2px 8px",
                                borderRadius: "10px",
                                background: "#1a1a2a",
                                color: "#B39DDB",
                              }}
                            >
                              Conditional
                            </span>
                          )}
                        </div>
                      </div>
                    ))}

                    {selectedData.holdStep && (
                      <div
                        style={{
                          marginTop: "12px",
                          padding: "10px 14px",
                          background: "#1a1a0a",
                          borderRadius: "8px",
                          border: "1px dashed #FFB74D40",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "10px",
                            fontWeight: 700,
                            color: "#FFB74D",
                            letterSpacing: "1px",
                            textTransform: "uppercase",
                            marginBottom: "4px",
                          }}
                        >
                          ⏸ Hold Step
                        </div>
                        <div
                          style={{
                            fontSize: "12px",
                            fontWeight: 600,
                            color: "#E2E8F0",
                          }}
                        >
                          {selectedData.holdStep.name}
                        </div>
                        <div
                          style={{
                            fontSize: "11px",
                            color: "#94A3B8",
                            marginTop: "2px",
                          }}
                        >
                          {selectedData.holdStep.description}
                        </div>
                      </div>
                    )}

                    {selectedData.exitStep && (
                      <div
                        style={{
                          marginTop: "8px",
                          padding: "10px 14px",
                          background: "#1a0a0a",
                          borderRadius: "8px",
                          border: "1px dashed #EF535040",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "10px",
                            fontWeight: 700,
                            color: "#EF5350",
                            letterSpacing: "1px",
                            textTransform: "uppercase",
                            marginBottom: "4px",
                          }}
                        >
                          ✕ Exit
                        </div>
                        <div
                          style={{
                            fontSize: "12px",
                            fontWeight: 600,
                            color: "#E2E8F0",
                          }}
                        >
                          {selectedData.exitStep.name}
                        </div>
                        <div
                          style={{
                            fontSize: "11px",
                            color: "#94A3B8",
                            marginTop: "2px",
                          }}
                        >
                          {selectedData.exitStep.description}
                        </div>
                      </div>
                    )}

                    {selectedData.decision && (
                      <div
                        style={{
                          marginTop: "12px",
                          padding: "10px 14px",
                          background: "#0a1a0a",
                          borderRadius: "8px",
                          border: "1px solid #1E3A5F",
                        }}
                      >
                        <div
                          style={{
                            fontSize: "10px",
                            fontWeight: 700,
                            color: "#4CAF50",
                            letterSpacing: "1px",
                            marginBottom: "6px",
                          }}
                        >
                          GATE OUTCOMES
                        </div>
                        {Object.entries(selectedData.decision).map(
                          ([key, val]) => (
                            <div
                              key={key}
                              style={{
                                fontSize: "12px",
                                color: "#B0BEC5",
                                padding: "2px 0",
                              }}
                            >
                              <span
                                style={{
                                  color:
                                    key === "approve"
                                      ? "#4CAF50"
                                      : key === "reject"
                                      ? "#EF5350"
                                      : "#FFB74D",
                                  fontWeight: 600,
                                  textTransform: "capitalize",
                                }}
                              >
                                {key}:
                              </span>{" "}
                              {val}
                            </div>
                          )
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    background: "#111827",
                    border: "1px solid #1E3A5F",
                    borderRadius: "10px",
                    padding: "40px 24px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{
                      fontSize: "32px",
                      marginBottom: "12px",
                      opacity: 0.5,
                    }}
                  >
                    ←
                  </div>
                  <div style={{ fontSize: "14px", color: "#64748B" }}>
                    Click a phase or gate to see step details, owners, and
                    routing rules
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {view === "comparison" && (
          <div>
            <h2
              style={{
                fontSize: "17px",
                fontWeight: 700,
                marginBottom: "20px",
                color: "#F8FAFC",
              }}
            >
              Before vs After Comparison
            </h2>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "20px",
                marginBottom: "28px",
              }}
            >
              {/* Original */}
              <div
                style={{
                  background: "#1a0a0a",
                  border: "1px solid #3d1a1a",
                  borderRadius: "10px",
                  padding: "20px",
                }}
              >
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "#EF5350",
                    letterSpacing: "1.5px",
                    marginBottom: "12px",
                  }}
                >
                  ORIGINAL PIPELINE
                </div>
                {Object.entries(statsOriginal).map(([k, v]) => (
                  <div
                    key={k}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "8px 0",
                      borderBottom: "1px solid #1E1E1E",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "13px",
                        color: "#94A3B8",
                        textTransform: "capitalize",
                      }}
                    >
                      {k.replace(/([A-Z])/g, " $1")}
                    </span>
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: 700,
                        color: "#EF5350",
                      }}
                    >
                      {v}
                    </span>
                  </div>
                ))}
              </div>

              {/* New */}
              <div
                style={{
                  background: "#0a1a0a",
                  border: "1px solid #1a3d1a",
                  borderRadius: "10px",
                  padding: "20px",
                }}
              >
                <div
                  style={{
                    fontSize: "11px",
                    fontWeight: 700,
                    color: "#4CAF50",
                    letterSpacing: "1.5px",
                    marginBottom: "12px",
                  }}
                >
                  REDESIGNED PIPELINE
                </div>
                {Object.entries(statsNew).map(([k, v]) => (
                  <div
                    key={k}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      padding: "8px 0",
                      borderBottom: "1px solid #1E1E1E",
                    }}
                  >
                    <span
                      style={{
                        fontSize: "13px",
                        color: "#94A3B8",
                        textTransform: "capitalize",
                      }}
                    >
                      {k.replace(/([A-Z])/g, " $1")}
                    </span>
                    <span
                      style={{
                        fontSize: "14px",
                        fontWeight: 700,
                        color: "#4CAF50",
                      }}
                    >
                      {v}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <h3
              style={{
                fontSize: "14px",
                fontWeight: 700,
                color: "#F8FAFC",
                marginBottom: "12px",
              }}
            >
              Key Changes
            </h3>
            {[
              {
                title: "Eliminated ~70 duplicate steps",
                detail:
                  "Plant × Idea Type combinations now handled by routing rules instead of separate steps. Phase 4 alone went from 34 steps to 7.",
              },
              {
                title: "Removed dot-suffix duplicates",
                detail:
                  'The 7 "PLC Team Approval to Implement" / "Implement." / "Implement.." steps consolidated into 1 step with plant-based routing.',
              },
              {
                title: "Standardized naming",
                detail:
                  "Consistent use of em-dashes, proper spacing, and clear Part references (A, B, C1, C2) throughout.",
              },
              {
                title: "Consolidated hold steps",
                detail:
                  "9 hold steps reduced to 4 (one per assessment phase). Hold reason and responsible party tracked as fields, not separate steps.",
              },
              {
                title: "Unified exit states",
                detail:
                  '"Not Pursued" kept as Phase 1 exit. "Rejected" and "Discontinued" as terminal states. "UAT Test Ideas Closed" removed.',
              },
              {
                title: "Phase 5 simplified",
                detail:
                  "Two near-identical steps merged into one clear compilation and review step.",
              },
            ].map((item, i) => (
              <div
                key={i}
                style={{
                  background: "#111827",
                  border: "1px solid #1E3A5F",
                  borderRadius: "8px",
                  padding: "12px 16px",
                  marginBottom: "8px",
                }}
              >
                <div
                  style={{
                    fontSize: "13px",
                    fontWeight: 600,
                    color: "#64B5F6",
                  }}
                >
                  {item.title}
                </div>
                <div
                  style={{
                    fontSize: "12px",
                    color: "#94A3B8",
                    marginTop: "4px",
                  }}
                >
                  {item.detail}
                </div>
              </div>
            ))}
          </div>
        )}

        {view === "routing" && (
          <div>
            <h2
              style={{
                fontSize: "17px",
                fontWeight: 700,
                marginBottom: "8px",
                color: "#F8FAFC",
              }}
            >
              Routing Rules (Replace Step Duplication)
            </h2>
            <p
              style={{
                fontSize: "13px",
                color: "#94A3B8",
                marginBottom: "20px",
              }}
            >
              These routing dimensions replace the need for plant-specific and
              type-specific step clones. Configure these in Brightidea's rules
              engine.
            </p>

            {routingRules.map((rule, i) => (
              <div
                key={i}
                style={{
                  background: "#111827",
                  border: "1px solid #1E3A5F",
                  borderRadius: "10px",
                  padding: "18px 20px",
                  marginBottom: "14px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "12px",
                  }}
                >
                  <div
                    style={{
                      fontSize: "15px",
                      fontWeight: 700,
                      color: "#F8FAFC",
                    }}
                  >
                    {rule.dimension}
                  </div>
                  <div
                    style={{
                      fontSize: "11px",
                      color: "#FFB74D",
                      background: "#2a1a0a",
                      padding: "3px 10px",
                      borderRadius: "10px",
                    }}
                  >
                    {rule.appliesTo}
                  </div>
                </div>
                <div
                  style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}
                >
                  {rule.values.map((v) => (
                    <span
                      key={v}
                      style={{
                        fontSize: "12px",
                        padding: "4px 12px",
                        borderRadius: "6px",
                        background: "#1E3A5F",
                        color: "#B0BEC5",
                      }}
                    >
                      {v}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            <div
              style={{
                background: "#0a1a2a",
                border: "1px solid #1E3A5F",
                borderRadius: "10px",
                padding: "18px 20px",
                marginTop: "20px",
              }}
            >
              <div
                style={{
                  fontSize: "13px",
                  fontWeight: 700,
                  color: "#64B5F6",
                  marginBottom: "8px",
                }}
              >
                How This Works in Brightidea
              </div>
              <div
                style={{
                  fontSize: "12px",
                  color: "#94A3B8",
                  lineHeight: "1.7",
                }}
              >
                Instead of creating a separate step for every Plant × Idea Type
                combination (which gave you ~91 steps), you create one step and
                add routing rules that assign different reviewers, forms, or
                workflows based on the idea's metadata fields. For example, the
                "GSC Review" step would have rules like: IF Plant = Petrolia AND
                Type = LPS → assign to Petrolia GSC LPS reviewer group. This
                keeps the pipeline clean while preserving all the routing logic
                in the rules engine where it belongs.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}