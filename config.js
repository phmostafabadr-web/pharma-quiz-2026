// ===== Pharmacist Meet 2026, shared config (host + phone) =====
window.QUIZ_CFG = {
  SUPABASE_URL: "https://nctekeowfmxwmifjinhl.supabase.co",      // e.g. https://xxxx.supabase.co
  SUPABASE_ANON: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5jdGVrZW93Zm14d21pZmppbmhsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzk5MDQzNDMsImV4cCI6MjA5NTQ4MDM0M30.b9YOsSNupiaJRFjpcyqGFtnqB20aBmBIHcpPh4V5V0s",
  SESSION: "pharma-meet-2026",            // change to reset the game
  PLAY_URL: "https://phmostafabadr-web.github.io/pharma-quiz-2026/play.html",       // public link of play.html (QR points here)
  SECONDS: 20                             // answer window for speed points
};

// correct: index of right option (0=A,1=B,2=C). CHECK Q3 before the meeting.
window.QUESTIONS = [
 {q:"Which oral tablet’s absorption is unaffected by food?", o:["Snafi (tadalafil)","Vardenafil film-coated tablet","Viagra (sildenafil)"], c:0},
 {q:"Which of these ED medicines are contraindicated in patients taking organic nitrates?", o:["Tadalafil only","Sildenafil and vardenafil only","Tadalafil, sildenafil, and vardenafil"], c:2},
 {q:"Has dapoxetine (Lejam) been studied with a PDE5 inhibitor in men with PE and ED?", o:["Yes","No"], c:0},
 {q:"Can drinking alcohol with Snafi (tadalafil) increase the risk of dizziness or low blood pressure?", o:["Yes","No"], c:0},
 {q:"How long can an as-needed dose of tadalafil for ED last?", o:["Up to 4–6 hours","Up to 12 hours","Up to 36 hours"], c:2},
 {q:"What are the active ingredients in Lorinase-D 2.5 mg/120 mg?", o:["Loratadine + pseudoephedrine sulfate","Desloratadine + pseudoephedrine sulfate","Desloratadine + phenylephrine"], c:1},
 {q:"When does a patient first feel symptom relief after taking Lorinase-D?", o:["15–30 minutes","1–2 hours","2–3 hours"], c:0},
 {q:"Which statement about the pseudoephedrine in Lorinase-D is correct?", o:["Extended-release pseudoephedrine can raise BP and cause palpitations","Extended-release pseudoephedrine has little effect on BP or palpitations","These risks apply only to immediate-release pseudoephedrine"], c:0},
 {q:"What is the active ingredient in Wafi?", o:["Tadalafil","Sildenafil","Dapoxetine"], c:1},
 {q:"What condition is Lejam (dapoxetine) used to treat?", o:["Erectile dysfunction","Allergic rhinitis","Premature ejaculation"], c:2}
];

// Two files. QUESTIONS above always holds the CORRECT answers.
// File 1 = game answers Mostafa chose for Q4 (No) and Q8 (B). File 2 = correct answers, own QR and own scores.
if (window.QUIZ_FILE === 1) { QUESTIONS[3].c = 1; QUESTIONS[7].c = 1; }
if (window.QUIZ_FILE === 2) { QUIZ_CFG.SESSION += "-correct"; QUIZ_CFG.PLAY_URL += "?f=2"; }
