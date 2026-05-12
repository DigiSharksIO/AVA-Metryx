import { useState, useEffect } from "react";

const reportData = {
  company: "Nexus AI",
  project: "Atlas LLM",
  date: "May 12, 2026",
  assessor: "AVA Metryx Intelligence Engine",
  standard: "ISO/IEC 42001:2023",
  overallScore: 71,
  riskTier: "HIGH",
  pillars: [
    {
      id: "P1",
      name: "Data Privacy & Security",
      score: 82,
      tier: "HIGH",
      icon: "⚠",
      findings: [
        {
          severity: "CRITICAL",
          title: "No Data Processing Agreements with Third-Party APIs",
          detail: "Atlas LLM routes customer success data through external API endpoints. No formal DPAs are in place with any vendor. Under ISO 42001 Clause 8.4 and applicable data protection law, this represents an immediate compliance gap.",
          clause: "ISO 42001 § 8.4",
          action: "Execute DPAs with all third-party AI vendors before next production deployment cycle."
        },
        {
          severity: "HIGH",
          title: "Data Protection Impact Assessment Not Completed",
          detail: "No DPIA has been conducted or planned for Atlas despite the system processing confidential customer churn data. This is a foundational requirement under modern AI governance frameworks.",
          clause: "ISO 42001 § 6.1",
          action: "Initiate DPIA within 30 days. Assign a Data Protection Lead to own this process."
        }
      ]
    },
    {
      id: "P2",
      name: "Bias Mitigation & Fairness",
      score: 65,
      tier: "HIGH",
      icon: "◈",
      findings: [
        {
          severity: "CRITICAL",
          title: "No Disparate Impact Testing Conducted",
          detail: "Atlas has not been tested for disparate impact across customer segments, company sizes, or industry verticals. Biased churn predictions could systematically disadvantage certain customer profiles, creating both ethical and legal exposure.",
          clause: "ISO 42001 Annex A.6",
          action: "Commission a formal bias audit of Atlas outputs segmented by customer profile. Document results and remediation actions."
        },
        {
          severity: "HIGH",
          title: "No Post-Deployment Bias Monitoring Process",
          detail: "There is no defined process for ongoing monitoring of Atlas outputs for emerging bias patterns. Model behavior can drift post-deployment, and without monitoring, bias may compound undetected over time.",
          clause: "ISO 42001 § 6.1.2",
          action: "Implement automated bias monitoring dashboards with monthly human review checkpoints."
        }
      ]
    },
    {
      id: "P3",
      name: "Transparency & Explainability",
      score: 58,
      tier: "HIGH",
      icon: "◎",
      findings: [
        {
          severity: "HIGH",
          title: "No Model Card or Technical Documentation Published",
          detail: "Atlas operates without a Model Card or equivalent documentation covering training data sources, intended use cases, known limitations, and performance benchmarks. This creates significant opacity for internal stakeholders and external auditors.",
          clause: "ISO 42001 Annex A.7",
          action: "Develop and publish a Model Card for Atlas covering all ISO 42001 Annex A.7 requirements within 60 days."
        },
        {
          severity: "MEDIUM",
          title: "Partial Explainability for High-Stakes Outputs",
          detail: "Customer success reps receiving churn risk flags from Atlas cannot access explanations for why a customer was flagged. This reduces trust in the system and creates accountability gaps when customers dispute outcomes.",
          clause: "ISO 42001 § 7.3",
          action: "Implement confidence scores and top contributing factors in Atlas output interface."
        }
      ]
    },
    {
      id: "P4",
      name: "Human Oversight",
      score: 74,
      tier: "MEDIUM",
      icon: "◉",
      findings: [
        {
          severity: "HIGH",
          title: "No Documented Escalation Path for Anomalous Outputs",
          detail: "When Atlas generates a low-confidence or anomalous churn prediction, there is no formal escalation protocol. Customer success reps are left to use personal judgment with no documented fallback process.",
          clause: "ISO 42001 § 8.5",
          action: "Define and document a formal escalation matrix for Atlas edge cases. Assign ownership to Customer Success leadership."
        }
      ]
    },
    {
      id: "P5",
      name: "Third-Party & Supply Chain Risk",
      score: 78,
      tier: "HIGH",
      icon: "◆",
      findings: [
        {
          severity: "HIGH",
          title: "No Formal Vendor Security Assessment Completed",
          detail: "Nexus AI has not conducted formal security assessments of the third-party AI vendors powering Atlas. Informal reviews are insufficient under ISO 42001 supply chain requirements, particularly given the sensitivity of customer data processed.",
          clause: "ISO 42001 Annex A.10",
          action: "Complete formal vendor security assessments for all Atlas dependencies within 45 days. Establish annual reassessment cadence."
        }
      ]
    }
  ],
  topActions: [
    { priority: 1, action: "Execute Data Processing Agreements with all third-party vendors", timeline: "Immediate", severity: "CRITICAL" },
    { priority: 2, action: "Commission disparate impact bias audit of Atlas outputs", timeline: "30 days", severity: "CRITICAL" },
    { priority: 3, action: "Initiate Data Protection Impact Assessment", timeline: "30 days", severity: "HIGH" },
    { priority: 4, action: "Publish Model Card for Atlas LLM", timeline: "60 days", severity: "HIGH" },
    { priority: 5, action: "Define escalation protocol for anomalous Atlas outputs", timeline: "45 days", severity: "HIGH" }
  ]
};

const severityColors = {
  CRITICAL: { bg: "#FF2D2D", text: "#FF2D2D", light: "rgba(255,45,45,0.08)" },
  HIGH: { bg: "#FF8C00", text: "#FF8C00", light: "rgba(255,140,0,0.08)" },
  MEDIUM: { bg: "#F5C518", text: "#C49A00", light: "rgba(245,197,24,0.08)" },
  LOW: { bg: "#22C55E", text: "#16A34A", light: "rgba(34,197,94,0.08)" }
};

const tierColors = {
  CRITICAL: "#FF2D2D",
  HIGH: "#FF8C00",
  MEDIUM: "#F5C518",
  LOW: "#22C55E"
};

function ScoreRing({ score, tier, size = 120 }) {
  const [animated, setAnimated] = useState(0);
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const progress = (animated / 100) * circumference;

  useEffect(() => {
    const timer = setTimeout(() => {
      let start = 0;
      const step = () => {
        start += 2;
        if (start <= score) {
          setAnimated(start);
          requestAnimationFrame(step);
        }
      };
      requestAnimationFrame(step);
    }, 400);
    return () => clearTimeout(timer);
  }, [score]);

  const color = tierColors[tier];

  return (
    <div style={{ position: "relative", width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: "rotate(-90deg)" }}>
        <circle cx={size/2} cy={size/2} r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
        <circle
          cx={size/2} cy={size/2} r={radius}
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          strokeLinecap="round"
          style={{ transition: "stroke-dashoffset 0.05s linear", filter: `drop-shadow(0 0 8px ${color})` }}
        />
      </svg>
      <div style={{
        position: "absolute", inset: 0, display: "flex",
        flexDirection: "column", alignItems: "center", justifyContent: "center"
      }}>
        <span style={{ fontSize: size * 0.22, fontWeight: 800, color, fontFamily: "'DM Mono', monospace", lineHeight: 1 }}>{animated}</span>
        <span style={{ fontSize: size * 0.1, color: "rgba(255,255,255,0.4)", fontFamily: "'DM Mono', monospace", marginTop: 2 }}>/ 100</span>
      </div>
    </div>
  );
}

function FindingCard({ finding, index }) {
  const [open, setOpen] = useState(false);
  const colors = severityColors[finding.severity];

  return (
    <div
      onClick={() => setOpen(!open)}
      style={{
        background: open ? colors.light : "rgba(255,255,255,0.02)",
        border: `1px solid ${open ? colors.bg + "40" : "rgba(255,255,255,0.06)"}`,
        borderRadius: 10,
        padding: "14px 18px",
        cursor: "pointer",
        transition: "all 0.2s ease",
        marginBottom: 8
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{
          background: colors.light,
          color: colors.text,
          border: `1px solid ${colors.bg}30`,
          borderRadius: 4,
          padding: "2px 8px",
          fontSize: 10,
          fontWeight: 700,
          fontFamily: "'DM Mono', monospace",
          letterSpacing: "0.08em",
          whiteSpace: "nowrap"
        }}>{finding.severity}</span>
        <span style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.85)", flex: 1 }}>{finding.title}</span>
        <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 12, transform: open ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>▼</span>
      </div>
      {open && (
        <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid rgba(255,255,255,0.06)" }}>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.6)", lineHeight: 1.7, margin: "0 0 12px" }}>{finding.detail}</p>
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <span style={{
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 4, padding: "4px 10px", fontSize: 11, color: "rgba(255,255,255,0.4)",
              fontFamily: "'DM Mono', monospace"
            }}>{finding.clause}</span>
          </div>
          <div style={{
            marginTop: 12, background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)", borderRadius: 8,
            padding: "10px 14px"
          }}>
            <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Mono', monospace", display: "block", marginBottom: 4 }}>RECOMMENDED ACTION</span>
            <span style={{ fontSize: 13, color: "rgba(255,255,255,0.7)", lineHeight: 1.6 }}>{finding.action}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AVAReport() {
  const [activeTab, setActiveTab] = useState("overview");
  const [activePillar, setActivePillar] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setTimeout(() => setLoaded(true), 100);
  }, []);

  const totalFindings = reportData.pillars.reduce((sum, p) => sum + p.findings.length, 0);
  const criticalCount = reportData.pillars.flatMap(p => p.findings).filter(f => f.severity === "CRITICAL").length;
  const highCount = reportData.pillars.flatMap(p => p.findings).filter(f => f.severity === "HIGH").length;

  return (
    <div style={{
      minHeight: "100vh",
      background: "#080B10",
      fontFamily: "'DM Sans', system-ui, sans-serif",
      color: "white",
      opacity: loaded ? 1 : 0,
      transition: "opacity 0.4s ease"
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(180deg, #0D1117 0%, #080B10 100%)",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        padding: "20px 32px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 100,
        backdropFilter: "blur(12px)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{
            width: 36, height: 36,
            background: "linear-gradient(135deg, #00D4FF, #0066FF)",
            borderRadius: 8,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 16, fontWeight: 800,
            boxShadow: "0 0 20px rgba(0,212,255,0.3)"
          }}>A</div>
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.02em" }}>AVA Metryx</div>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.35)", fontFamily: "'DM Mono', monospace" }}>AI GOVERNANCE INTELLIGENCE</div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)" }}>Assessment Date</div>
            <div style={{ fontSize: 13, fontWeight: 600, fontFamily: "'DM Mono', monospace" }}>{reportData.date}</div>
          </div>
          <div style={{
            background: "rgba(255,140,0,0.1)",
            border: "1px solid rgba(255,140,0,0.3)",
            borderRadius: 6,
            padding: "6px 14px",
            fontSize: 12,
            fontWeight: 700,
            color: "#FF8C00",
            fontFamily: "'DM Mono', monospace",
            letterSpacing: "0.08em"
          }}>
            CONFIDENTIAL
          </div>
        </div>
      </div>

      <div style={{ maxWidth: 960, margin: "0 auto", padding: "32px 24px" }}>

        {/* Hero Section */}
        <div style={{
          background: "linear-gradient(135deg, #0D1117 0%, #0A0E16 100%)",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: 16,
          padding: "32px",
          marginBottom: 24,
          position: "relative",
          overflow: "hidden"
        }}>
          <div style={{
            position: "absolute", top: -60, right: -60,
            width: 200, height: 200,
            background: "radial-gradient(circle, rgba(255,140,0,0.08) 0%, transparent 70%)",
            borderRadius: "50%"
          }} />
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 24 }}>
            <div style={{ flex: 1, minWidth: 280 }}>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", marginBottom: 8 }}>
                AI RISK ASSESSMENT REPORT
              </div>
              <h1 style={{ fontSize: 28, fontWeight: 800, margin: "0 0 4px", letterSpacing: "-0.02em" }}>
                {reportData.company}
              </h1>
              <div style={{ fontSize: 16, color: "rgba(255,255,255,0.5)", marginBottom: 20 }}>
                {reportData.project} — Customer Success Intelligence System
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {[
                  { label: "Standard", value: "ISO 42001:2023" },
                  { label: "Scope", value: "AI System Operations" },
                  { label: "Type", value: "Full Assessment" }
                ].map(tag => (
                  <span key={tag.label} style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 6,
                    padding: "4px 12px",
                    fontSize: 12,
                    color: "rgba(255,255,255,0.5)"
                  }}>
                    <span style={{ color: "rgba(255,255,255,0.25)" }}>{tag.label}: </span>{tag.value}
                  </span>
                ))}
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
              <ScoreRing score={reportData.overallScore} tier={reportData.riskTier} size={130} />
              <div style={{
                background: "rgba(255,140,0,0.1)",
                border: "1px solid rgba(255,140,0,0.25)",
                borderRadius: 6, padding: "4px 16px",
                fontSize: 12, fontWeight: 700, color: "#FF8C00",
                fontFamily: "'DM Mono', monospace", letterSpacing: "0.08em"
              }}>
                {reportData.riskTier} RISK
              </div>
            </div>
          </div>

          {/* Stats Row */}
          <div style={{
            display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(120px, 1fr))",
            gap: 12, marginTop: 28, paddingTop: 28,
            borderTop: "1px solid rgba(255,255,255,0.06)"
          }}>
            {[
              { label: "Total Findings", value: totalFindings, color: "rgba(255,255,255,0.8)" },
              { label: "Critical", value: criticalCount, color: "#FF2D2D" },
              { label: "High Risk", value: highCount, color: "#FF8C00" },
              { label: "Pillars Assessed", value: 5, color: "rgba(255,255,255,0.5)" },
              { label: "Clauses Mapped", value: 8, color: "rgba(255,255,255,0.5)" }
            ].map(stat => (
              <div key={stat.label} style={{ textAlign: "center" }}>
                <div style={{ fontSize: 26, fontWeight: 800, color: stat.color, fontFamily: "'DM Mono', monospace", lineHeight: 1 }}>{stat.value}</div>
                <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", marginTop: 4, fontFamily: "'DM Mono', monospace", letterSpacing: "0.06em" }}>{stat.label.toUpperCase()}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Executive Summary */}
        <div style={{
          background: "rgba(255,45,45,0.04)",
          border: "1px solid rgba(255,45,45,0.15)",
          borderRadius: 12,
          padding: "20px 24px",
          marginBottom: 24
        }}>
          <div style={{ fontSize: 11, color: "#FF2D2D", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", marginBottom: 10 }}>
            EXECUTIVE SUMMARY
          </div>
          <p style={{ fontSize: 14, lineHeight: 1.8, color: "rgba(255,255,255,0.7)", margin: 0 }}>
            The Atlas LLM system operated by Nexus AI presents a <strong style={{ color: "#FF8C00" }}>HIGH overall risk posture</strong> with a readiness score of <strong style={{ color: "#FF8C00" }}>71/100</strong> against ISO/IEC 42001:2023. The assessment identified <strong style={{ color: "#FF2D2D" }}>{criticalCount} critical findings</strong> and <strong style={{ color: "#FF8C00" }}>{highCount} high-severity gaps</strong> across {reportData.pillars.length} governance pillars. The most urgent exposure is the absence of Data Processing Agreements with third-party vendors and the complete lack of disparate impact testing — both of which represent immediate audit liabilities. AVA Metryx recommends initiating remediation on all critical findings within 30 days prior to any external compliance review.
          </p>
        </div>

        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, marginBottom: 20, background: "rgba(255,255,255,0.03)", borderRadius: 10, padding: 4 }}>
          {["overview", "findings", "actions"].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                flex: 1,
                background: activeTab === tab ? "rgba(255,255,255,0.08)" : "transparent",
                border: activeTab === tab ? "1px solid rgba(255,255,255,0.1)" : "1px solid transparent",
                borderRadius: 8,
                padding: "10px 16px",
                color: activeTab === tab ? "white" : "rgba(255,255,255,0.4)",
                fontSize: 13,
                fontWeight: activeTab === tab ? 600 : 400,
                cursor: "pointer",
                transition: "all 0.15s ease",
                fontFamily: "'DM Mono', monospace",
                letterSpacing: "0.04em",
                textTransform: "uppercase"
              }}
            >
              {tab === "overview" ? "Pillar Overview" : tab === "findings" ? "All Findings" : "Action Plan"}
            </button>
          ))}
        </div>

        {/* Overview Tab */}
        {activeTab === "overview" && (
          <div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginBottom: 20 }}>
              {reportData.pillars.map((pillar, i) => (
                <div
                  key={pillar.id}
                  onClick={() => { setActivePillar(i); setActiveTab("findings"); }}
                  style={{
                    background: activePillar === i ? "rgba(255,255,255,0.06)" : "rgba(255,255,255,0.02)",
                    border: `1px solid ${activePillar === i ? "rgba(255,255,255,0.15)" : "rgba(255,255,255,0.06)"}`,
                    borderRadius: 12,
                    padding: "18px 16px",
                    cursor: "pointer",
                    transition: "all 0.15s ease"
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
                    <span style={{ fontSize: 20, opacity: 0.6 }}>{pillar.icon}</span>
                    <span style={{
                      fontSize: 10, fontWeight: 700, fontFamily: "'DM Mono', monospace",
                      color: tierColors[pillar.tier],
                      background: `${tierColors[pillar.tier]}15`,
                      border: `1px solid ${tierColors[pillar.tier]}30`,
                      borderRadius: 4, padding: "2px 6px", letterSpacing: "0.06em"
                    }}>{pillar.tier}</span>
                  </div>
                  <div style={{ fontSize: 24, fontWeight: 800, fontFamily: "'DM Mono', monospace", color: tierColors[pillar.tier], lineHeight: 1 }}>{pillar.score}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginTop: 4, lineHeight: 1.4 }}>{pillar.name}</div>
                  <div style={{ fontSize: 11, color: "rgba(255,255,255,0.25)", marginTop: 6, fontFamily: "'DM Mono', monospace" }}>{pillar.findings.length} finding{pillar.findings.length !== 1 ? "s" : ""}</div>
                </div>
              ))}
            </div>

            {/* Score Bar Chart */}
            <div style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 12, padding: "24px"
            }}>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", marginBottom: 20 }}>RISK SCORE BY PILLAR</div>
              {reportData.pillars.map((pillar, i) => (
                <div key={pillar.id} style={{ marginBottom: 16 }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
                    <span style={{ fontSize: 12, color: "rgba(255,255,255,0.6)" }}>{pillar.name}</span>
                    <span style={{ fontSize: 12, fontFamily: "'DM Mono', monospace", color: tierColors[pillar.tier], fontWeight: 700 }}>{pillar.score}</span>
                  </div>
                  <div style={{ height: 6, background: "rgba(255,255,255,0.05)", borderRadius: 3, overflow: "hidden" }}>
                    <div style={{
                      height: "100%",
                      width: `${pillar.score}%`,
                      background: `linear-gradient(90deg, ${tierColors[pillar.tier]}80, ${tierColors[pillar.tier]})`,
                      borderRadius: 3,
                      boxShadow: `0 0 8px ${tierColors[pillar.tier]}40`,
                      transition: "width 1s ease"
                    }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Findings Tab */}
        {activeTab === "findings" && (
          <div>
            <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
              {reportData.pillars.map((pillar, i) => (
                <button
                  key={pillar.id}
                  onClick={() => setActivePillar(i)}
                  style={{
                    background: activePillar === i ? "rgba(255,255,255,0.1)" : "rgba(255,255,255,0.03)",
                    border: `1px solid ${activePillar === i ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.06)"}`,
                    borderRadius: 8, padding: "6px 14px",
                    color: activePillar === i ? "white" : "rgba(255,255,255,0.4)",
                    fontSize: 12, cursor: "pointer", transition: "all 0.15s ease",
                    fontWeight: activePillar === i ? 600 : 400
                  }}
                >
                  {pillar.icon} {pillar.name}
                </button>
              ))}
            </div>

            <div style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.06)",
              borderRadius: 12, padding: "20px"
            }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 700 }}>{reportData.pillars[activePillar].name}</div>
                  <div style={{ fontSize: 12, color: "rgba(255,255,255,0.4)", marginTop: 2, fontFamily: "'DM Mono', monospace" }}>
                    {reportData.pillars[activePillar].findings.length} findings · Score: {reportData.pillars[activePillar].score}/100
                  </div>
                </div>
                <span style={{
                  fontSize: 12, fontWeight: 700, fontFamily: "'DM Mono', monospace",
                  color: tierColors[reportData.pillars[activePillar].tier],
                  background: `${tierColors[reportData.pillars[activePillar].tier]}15`,
                  border: `1px solid ${tierColors[reportData.pillars[activePillar].tier]}30`,
                  borderRadius: 6, padding: "4px 12px", letterSpacing: "0.08em"
                }}>{reportData.pillars[activePillar].tier} RISK</span>
              </div>
              {reportData.pillars[activePillar].findings.map((finding, i) => (
                <FindingCard key={i} finding={finding} index={i} />
              ))}
            </div>
          </div>
        )}

        {/* Action Plan Tab */}
        {activeTab === "actions" && (
          <div style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: 12, padding: "24px"
          }}>
            <div style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontFamily: "'DM Mono', monospace", letterSpacing: "0.1em", marginBottom: 20 }}>
              PRIORITIZED REMEDIATION PLAN
            </div>
            {reportData.topActions.map((item, i) => {
              const colors = severityColors[item.severity];
              return (
                <div key={i} style={{
                  display: "flex", gap: 16, alignItems: "flex-start",
                  padding: "16px 0",
                  borderBottom: i < reportData.topActions.length - 1 ? "1px solid rgba(255,255,255,0.05)" : "none"
                }}>
                  <div style={{
                    width: 32, height: 32, borderRadius: "50%",
                    background: `${colors.bg}15`,
                    border: `1px solid ${colors.bg}30`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: 13, fontWeight: 800, color: colors.text,
                    fontFamily: "'DM Mono', monospace", flexShrink: 0
                  }}>{item.priority}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13, fontWeight: 600, color: "rgba(255,255,255,0.85)", marginBottom: 6, lineHeight: 1.4 }}>{item.action}</div>
                    <div style={{ display: "flex", gap: 8 }}>
                      <span style={{
                        fontSize: 11, color: colors.text,
                        background: colors.light,
                        border: `1px solid ${colors.bg}30`,
                        borderRadius: 4, padding: "2px 8px",
                        fontFamily: "'DM Mono', monospace", fontWeight: 700, letterSpacing: "0.06em"
                      }}>{item.severity}</span>
                      <span style={{
                        fontSize: 11, color: "rgba(255,255,255,0.35)",
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.08)",
                        borderRadius: 4, padding: "2px 8px",
                        fontFamily: "'DM Mono', monospace"
                      }}>⏱ {item.timeline}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Disclaimer */}
        <div style={{
          marginTop: 24,
          padding: "16px 20px",
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.05)",
          borderRadius: 10
        }}>
          <p style={{ fontSize: 11, color: "rgba(255,255,255,0.2)", lineHeight: 1.7, margin: 0, fontFamily: "'DM Mono', monospace" }}>
            DISCLAIMER: This report was generated by AVA Metryx and is intended for internal audit-readiness purposes only. It does not constitute legal advice, guarantee certification outcomes, or replace the judgment of accredited auditors, qualified legal counsel, or certified ISO consultants. All findings should be reviewed by appropriate internal or external experts before action is taken. AVA Metryx analyzes documentation for readiness indicators and does not make final compliance determinations.
          </p>
        </div>

      </div>
    </div>
  );
}