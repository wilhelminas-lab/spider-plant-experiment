import { useState } from "react";

const liquids = [
  { id: "water", name: "Water", emoji: "💧", color: "#4fc3f7", bg: "#e1f5fe", note: "The control group — plain tap water or filtered water" },
  { id: "coffee", name: "Coffee", emoji: "☕", color: "#795548", bg: "#efebe9", note: "Cooled to room temperature, no sugar or cream" },
  { id: "pickle", name: "Pickle Juice", emoji: "🥒", color: "#8bc34a", bg: "#f1f8e9", note: "From a jar of dill pickles — high salt & acidity" },
  { id: "oj", name: "Orange Juice", emoji: "🍊", color: "#ff9800", bg: "#fff3e0", note: "100% OJ, no pulp for easier measurement" },
  { id: "sprite", name: "Sprite", emoji: "🫧", color: "#26c6da", bg: "#e0f7fa", note: "Let it go flat first so bubbles don't interfere" },
];

const weeks = [
  { week: 1, task: "Take initial measurements — count any existing root nubs, measure cutting height (cm). Take a photo of each cup. Note the color and smell of each liquid.", icon: "📏" },
  { week: 2, task: "Check for new root growth. Measure root length (mm) with a ruler. Are any roots visible yet? Record observations & photo each cup.", icon: "🔍" },
  { week: 3, task: "Measure root length again. Note color of roots, how many roots per cutting, and leaf health. Are any cuttings showing stress (brown tips, wilting)?", icon: "🌱" },
  { week: 4, task: "Final measurements! Measure total root length, count roots, note leaf condition. Compare all 5. Decide which liquid helped roots grow best.", icon: "🏆" },
];

const tips = [
  { title: "Use Matching Containers", text: "Use 5 identical clear cups or jars so conditions are as equal as possible.", icon: "🥃" },
  { title: "Same Size Cuttings", text: "Try to use cuttings that are similar in size — same number of leaves, similar root nubs.", icon: "✂️" },
  { title: "Equal Liquid Levels", text: "Put the same amount of liquid in each cup (e.g., 1/2 cup). Only submerge the base — not the leaves!", icon: "⚖️" },
  { title: "Same Location", text: "Place all 5 cups in the same spot — same light, same temperature. Don't move them around.", icon: "☀️" },
  { title: "Change Liquids Weekly", text: "Replace each liquid with fresh liquid once a week to prevent bacteria or mold growth.", icon: "🔄" },
  { title: "Only One Variable!", text: "The ONLY thing different between cups is the liquid. Everything else stays the same — that's what makes it science!", icon: "🧪" },
  { title: "Keep a Lab Notebook", text: "Write AND draw observations. Scientists use both words and sketches!", icon: "📓" },
  { title: "Take Photos", text: "Photos are great evidence! Take one photo of each cup on the same day every week.", icon: "📸" },
];

const hypothesis = [
  "Which liquid do you think will make roots grow the fastest?",
  "Why do you think that?",
  "What do you think will happen to the cutting in pickle juice?",
];

export default function SpiderPlantExperiment() {
  const [activeTab, setActiveTab] = useState("overview");
  const [checkedWeeks, setCheckedWeeks] = useState({});
  const [hypothesisAnswers, setHypothesisAnswers] = useState({});

  const toggleWeekCheck = (weekNum) => {
    setCheckedWeeks((prev) => ({ ...prev, [weekNum]: !prev[weekNum] }));
  };

  const tabs = [
    { id: "overview", label: "Overview", icon: "🌿" },
    { id: "setup", label: "Setup", icon: "🔬" },
    { id: "schedule", label: "Schedule", icon: "📅" },
    { id: "tips", label: "Science Tips", icon: "💡" },
    { id: "hypothesis", label: "My Hypothesis", icon: "🤔" },
  ];

  return (
    <div style={{
      fontFamily: "'Georgia', 'Times New Roman', serif",
      minHeight: "100vh",
      background: "linear-gradient(135deg, #e8f5e9 0%, #f1f8e9 40%, #e0f7fa 100%)",
      padding: "0 0 40px 0",
    }}>
      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, #2e7d32, #388e3c, #43a047)",
        padding: "32px 24px 24px",
        textAlign: "center",
        position: "relative",
        overflow: "hidden",
      }}>
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.07) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(255,255,255,0.05) 0%, transparent 40%)",
        }} />
        <div style={{ fontSize: 48, marginBottom: 8 }}>🌱</div>
        <h1 style={{
          color: "white", margin: 0, fontSize: 28, fontWeight: "bold",
          textShadow: "0 2px 8px rgba(0,0,0,0.3)", letterSpacing: "0.5px",
        }}>
          Spider Plant Propagation
        </h1>
        <p style={{
          color: "#c8e6c9", margin: "8px 0 0", fontSize: 16,
          fontStyle: "italic",
        }}>
          Which liquid helps roots grow best?
        </p>
        <div style={{
          display: "inline-block", marginTop: 12, background: "rgba(255,255,255,0.15)",
          borderRadius: 20, padding: "4px 16px", color: "#e8f5e9", fontSize: 13,
        }}>
          3rd Grade Science Experiment · 4 Weeks
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        display: "flex", overflowX: "auto", background: "white",
        borderBottom: "3px solid #c8e6c9", padding: "0 16px", gap: 4,
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
      }}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              border: "none", background: "none", cursor: "pointer",
              padding: "14px 16px", fontSize: 14, fontFamily: "inherit",
              color: activeTab === tab.id ? "#2e7d32" : "#78909c",
              borderBottom: activeTab === tab.id ? "3px solid #2e7d32" : "3px solid transparent",
              marginBottom: -3, fontWeight: activeTab === tab.id ? "bold" : "normal",
              whiteSpace: "nowrap", transition: "color 0.2s",
            }}
          >
            {tab.icon} {tab.label}
          </button>
        ))}
      </div>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: "24px 16px" }}>

        {/* OVERVIEW TAB */}
        {activeTab === "overview" && (
          <div>
            <div style={{
              background: "white", borderRadius: 16, padding: 24, marginBottom: 20,
              boxShadow: "0 2px 12px rgba(46,125,50,0.08)", border: "1px solid #e8f5e9",
            }}>
              <h2 style={{ color: "#2e7d32", marginTop: 0, fontSize: 20 }}>🔬 The Question We're Asking</h2>
              <div style={{
                background: "#f1f8e9", borderLeft: "4px solid #66bb6a",
                padding: "16px 20px", borderRadius: "0 12px 12px 0", fontSize: 16,
                color: "#1b5e20", fontStyle: "italic",
              }}>
                "How does the type of liquid affect the root growth of spider plant cuttings?"
              </div>
            </div>

            <div style={{
              background: "white", borderRadius: 16, padding: 24, marginBottom: 20,
              boxShadow: "0 2px 12px rgba(46,125,50,0.08)", border: "1px solid #e8f5e9",
            }}>
              <h2 style={{ color: "#2e7d32", marginTop: 0, fontSize: 20 }}>🧫 The 5 Test Liquids</h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {liquids.map((liq) => (
                  <div key={liq.id} style={{
                    display: "flex", alignItems: "flex-start", gap: 14,
                    background: liq.bg, borderRadius: 12, padding: "14px 16px",
                    border: `1.5px solid ${liq.color}30`,
                  }}>
                    <span style={{ fontSize: 28 }}>{liq.emoji}</span>
                    <div>
                      <div style={{ fontWeight: "bold", color: liq.color, fontSize: 16 }}>
                        {liq.name}
                        {liq.id === "water" && (
                          <span style={{
                            marginLeft: 8, fontSize: 11, background: liq.color,
                            color: "white", padding: "2px 8px", borderRadius: 10,
                          }}>CONTROL</span>
                        )}
                      </div>
                      <div style={{ color: "#546e7a", fontSize: 14, marginTop: 2 }}>{liq.note}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={{
              background: "white", borderRadius: 16, padding: 24,
              boxShadow: "0 2px 12px rgba(46,125,50,0.08)", border: "1px solid #e8f5e9",
            }}>
              <h2 style={{ color: "#2e7d32", marginTop: 0, fontSize: 20 }}>📊 What We'll Measure</h2>
              {[
                ["📏 Root Length", "Measure with a ruler in millimeters (mm)"],
                ["🔢 Root Count", "Count how many roots are growing from each cutting"],
                ["🍃 Leaf Health", "Note color, wilting, or brown tips"],
                ["📷 Photos", "One photo of each cup per week"],
              ].map(([label, desc]) => (
                <div key={label} style={{
                  display: "flex", gap: 12, alignItems: "flex-start",
                  padding: "10px 0", borderBottom: "1px solid #f1f8e9",
                }}>
                  <div style={{ fontSize: 20, minWidth: 30 }}>{label.split(" ")[0]}</div>
                  <div>
                    <strong style={{ color: "#388e3c" }}>{label.replace(label.split(" ")[0] + " ", "")}</strong>
                    <div style={{ color: "#78909c", fontSize: 14 }}>{desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SETUP TAB */}
        {activeTab === "setup" && (
          <div>
            <div style={{
              background: "white", borderRadius: 16, padding: 24, marginBottom: 20,
              boxShadow: "0 2px 12px rgba(46,125,50,0.08)", border: "1px solid #e8f5e9",
            }}>
              <h2 style={{ color: "#2e7d32", marginTop: 0, fontSize: 20 }}>🛒 What You'll Need</h2>
              {[
                ["🌿", "5 spider plant cuttings (try to pick ones similar in size with visible root nubs)"],
                ["🥃", "5 identical clear cups or jars (Mason jars work great!)"],
                ["💧", "Plain water"],
                ["☕", "Brewed coffee (cooled to room temperature)"],
                ["🥒", "Pickle juice from a jar"],
                ["🍊", "100% orange juice (no pulp)"],
                ["🫧", "Sprite — let it go flat before using"],
                ["📏", "A ruler (metric side — millimeters)"],
                ["📓", "A science notebook or data sheet"],
                ["📸", "A camera or phone for weekly photos"],
                ["🏷️", "Labels or tape to mark each cup"],
              ].map(([icon, item]) => (
                <div key={item} style={{
                  display: "flex", gap: 12, padding: "8px 0",
                  borderBottom: "1px solid #f1f8e9", alignItems: "center",
                }}>
                  <span style={{ fontSize: 20 }}>{icon}</span>
                  <span style={{ color: "#37474f", fontSize: 15 }}>{item}</span>
                </div>
              ))}
            </div>

            <div style={{
              background: "white", borderRadius: 16, padding: 24,
              boxShadow: "0 2px 12px rgba(46,125,50,0.08)", border: "1px solid #e8f5e9",
            }}>
              <h2 style={{ color: "#2e7d32", marginTop: 0, fontSize: 20 }}>📋 Setup Steps</h2>
              {[
                ["Choose your cuttings", "Pick 5 spider plant 'babies' (spiderettes) from the mother plant. Look for ones that have small bumps at the base — those are root nubs!"],
                ["Prep the cuttings", "Use clean scissors. Trim off any leaves that would go into the liquid so they don't rot. Leave the base and root nubs exposed."],
                ["Label your cups", "Write the liquid name on tape and stick it to each cup. You can also draw a small picture!"],
                ["Add equal liquid", "Add the same amount of liquid to each cup (½ cup works well). Only submerge the base of the cutting — not the leaves."],
                ["Take your Day 1 data", "Measure and record the starting root nub length (even if tiny or 0 mm). Take your first photo of all 5 cups together!"],
                ["Find a good spot", "Place all 5 cups in the same place with bright but indirect light. Avoid direct sun — it can harm the cuttings."],
              ].map(([step, detail], i) => (
                <div key={step} style={{
                  display: "flex", gap: 16, padding: "14px 0",
                  borderBottom: i < 5 ? "1px solid #f1f8e9" : "none",
                }}>
                  <div style={{
                    minWidth: 32, height: 32, borderRadius: "50%",
                    background: "#2e7d32", color: "white",
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontWeight: "bold", fontSize: 15, flexShrink: 0,
                  }}>{i + 1}</div>
                  <div>
                    <strong style={{ color: "#2e7d32", fontSize: 16 }}>{step}</strong>
                    <p style={{ color: "#546e7a", margin: "4px 0 0", fontSize: 14, lineHeight: 1.5 }}>{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SCHEDULE TAB */}
        {activeTab === "schedule" && (
          <div>
            <p style={{ color: "#546e7a", marginTop: 0, marginBottom: 20, fontSize: 15 }}>
              Check off each week as you complete your observations!
            </p>
            {weeks.map((w) => (
              <div key={w.week} style={{
                background: "white", borderRadius: 16, padding: 20, marginBottom: 16,
                boxShadow: "0 2px 12px rgba(46,125,50,0.08)", border: "1px solid #e8f5e9",
                opacity: checkedWeeks[w.week] ? 0.7 : 1,
                transition: "opacity 0.3s",
              }}>
                <div style={{ display: "flex", alignItems: "flex-start", gap: 16 }}>
                  <div style={{ fontSize: 32 }}>{w.icon}</div>
                  <div style={{ flex: 1 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <h3 style={{ margin: 0, color: "#2e7d32", fontSize: 18 }}>
                        Week {w.week}
                        {checkedWeeks[w.week] && <span style={{ marginLeft: 8, color: "#66bb6a", fontSize: 14 }}>✅ Done!</span>}
                      </h3>
                      <button
                        onClick={() => toggleWeekCheck(w.week)}
                        style={{
                          background: checkedWeeks[w.week] ? "#66bb6a" : "#f1f8e9",
                          border: "2px solid #66bb6a", borderRadius: 8, padding: "6px 14px",
                          cursor: "pointer", fontSize: 13, color: checkedWeeks[w.week] ? "white" : "#388e3c",
                          fontWeight: "bold", transition: "all 0.2s",
                        }}
                      >
                        {checkedWeeks[w.week] ? "Completed!" : "Mark Done"}
                      </button>
                    </div>
                    <p style={{ color: "#546e7a", margin: "8px 0 12px", fontSize: 15, lineHeight: 1.5 }}>{w.task}</p>
                    <div style={{
                      background: "#f9fbe7", borderRadius: 8, padding: "10px 14px",
                      fontSize: 13, color: "#558b2f",
                    }}>
                      <strong>📝 Data to record:</strong> Root length (mm) per cup · Root count · Leaf color · Any unusual observations
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <div style={{
              background: "linear-gradient(135deg, #e8f5e9, #e0f7fa)",
              borderRadius: 16, padding: 20, border: "2px dashed #81c784",
            }}>
              <h3 style={{ color: "#2e7d32", marginTop: 0 }}>🏆 After Week 4: Draw Your Conclusions!</h3>
              <ul style={{ color: "#37474f", fontSize: 15, lineHeight: 1.8, paddingLeft: 20 }}>
                <li>Which liquid produced the <strong>longest roots</strong>?</li>
                <li>Which liquid produced the <strong>most roots</strong>?</li>
                <li>Did any cutting <strong>fail to root or die</strong>? Why might that be?</li>
                <li>Was your <strong>hypothesis correct</strong>?</li>
                <li>What would you do <strong>differently</strong> next time?</li>
              </ul>
            </div>
          </div>
        )}

        {/* TIPS TAB */}
        {activeTab === "tips" && (
          <div>
            <div style={{
              background: "linear-gradient(135deg, #1b5e20, #2e7d32)",
              borderRadius: 16, padding: 20, marginBottom: 20, color: "white",
            }}>
              <h2 style={{ margin: 0, fontSize: 20 }}>💡 Keeping It Scientific</h2>
              <p style={{ margin: "8px 0 0", color: "#c8e6c9", fontSize: 14 }}>
                Good scientists control their variables. Here's how to make sure your results are fair and trustworthy!
              </p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
              {tips.map((tip) => (
                <div key={tip.title} style={{
                  background: "white", borderRadius: 14, padding: 18,
                  boxShadow: "0 2px 12px rgba(46,125,50,0.08)", border: "1px solid #e8f5e9",
                }}>
                  <div style={{ fontSize: 28, marginBottom: 8 }}>{tip.icon}</div>
                  <h3 style={{ color: "#2e7d32", margin: "0 0 6px", fontSize: 15 }}>{tip.title}</h3>
                  <p style={{ color: "#546e7a", margin: 0, fontSize: 14, lineHeight: 1.5 }}>{tip.text}</p>
                </div>
              ))}
            </div>

            <div style={{
              background: "white", borderRadius: 16, padding: 24, marginTop: 20,
              boxShadow: "0 2px 12px rgba(46,125,50,0.08)", border: "1px solid #e8f5e9",
            }}>
              <h2 style={{ color: "#2e7d32", marginTop: 0, fontSize: 20 }}>🔠 Science Vocabulary</h2>
              {[
                ["Hypothesis", "A smart guess about what will happen, written before you start"],
                ["Variable", "Something that can change in an experiment"],
                ["Independent Variable", "The thing YOU change on purpose — in this case, the TYPE of liquid"],
                ["Dependent Variable", "The thing you MEASURE — in this case, root length and count"],
                ["Control Group", "The 'normal' version for comparison — that's the water cup!"],
                ["Observation", "What you notice using your senses or measuring tools"],
                ["Data", "The numbers and notes you record during the experiment"],
                ["Conclusion", "What the data tells you — did your hypothesis match the results?"],
              ].map(([word, def]) => (
                <div key={word} style={{
                  padding: "10px 0", borderBottom: "1px solid #f1f8e9",
                  display: "flex", gap: 12,
                }}>
                  <strong style={{ color: "#388e3c", minWidth: 160, fontSize: 14 }}>{word}:</strong>
                  <span style={{ color: "#546e7a", fontSize: 14, lineHeight: 1.5 }}>{def}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* HYPOTHESIS TAB */}
        {activeTab === "hypothesis" && (
          <div>
            <div style={{
              background: "white", borderRadius: 16, padding: 24, marginBottom: 20,
              boxShadow: "0 2px 12px rgba(46,125,50,0.08)", border: "1px solid #e8f5e9",
            }}>
              <h2 style={{ color: "#2e7d32", marginTop: 0, fontSize: 20 }}>🤔 Think Before You Test!</h2>
              <p style={{ color: "#546e7a", fontSize: 15 }}>
                A good scientist always makes a hypothesis <em>before</em> starting the experiment.
                Answer these questions with your daughter to get started!
              </p>
              {hypothesis.map((q, i) => (
                <div key={i} style={{ marginBottom: 20 }}>
                  <label style={{ display: "block", color: "#2e7d32", fontWeight: "bold", fontSize: 15, marginBottom: 8 }}>
                    {i + 1}. {q}
                  </label>
                  <textarea
                    placeholder="Write your answer here..."
                    value={hypothesisAnswers[i] || ""}
                    onChange={(e) => setHypothesisAnswers((prev) => ({ ...prev, [i]: e.target.value }))}
                    style={{
                      width: "100%", minHeight: 80, padding: "10px 14px",
                      borderRadius: 10, border: "2px solid #c8e6c9",
                      fontSize: 14, fontFamily: "inherit", color: "#37474f",
                      resize: "vertical", outline: "none", boxSizing: "border-box",
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#66bb6a")}
                    onBlur={(e) => (e.target.style.borderColor = "#c8e6c9")}
                  />
                </div>
              ))}
            </div>

            <div style={{
              background: "white", borderRadius: 16, padding: 24,
              boxShadow: "0 2px 12px rgba(46,125,50,0.08)", border: "1px solid #e8f5e9",
            }}>
              <h2 style={{ color: "#2e7d32", marginTop: 0, fontSize: 20 }}>✍️ Write Your Full Hypothesis</h2>
              <p style={{ color: "#546e7a", fontSize: 14, marginBottom: 12 }}>
                Use this starter sentence:
              </p>
              <div style={{
                background: "#f1f8e9", borderRadius: 10, padding: "14px 16px",
                color: "#1b5e20", fontSize: 15, fontStyle: "italic", marginBottom: 16,
              }}>
                "I predict that spider plant cuttings placed in ___________ will grow the longest roots because ___________."
              </div>
              <textarea
                placeholder="Write your hypothesis here..."
                value={hypothesisAnswers["full"] || ""}
                onChange={(e) => setHypothesisAnswers((prev) => ({ ...prev, full: e.target.value }))}
                style={{
                  width: "100%", minHeight: 100, padding: "12px 14px",
                  borderRadius: 10, border: "2px solid #c8e6c9",
                  fontSize: 14, fontFamily: "inherit", color: "#37474f",
                  resize: "vertical", outline: "none", boxSizing: "border-box",
                }}
                onFocus={(e) => (e.target.style.borderColor = "#66bb6a")}
                onBlur={(e) => (e.target.style.borderColor = "#c8e6c9")}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
