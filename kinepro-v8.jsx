import { useState, useRef } from "react";

// ─── LOGO ────────────────────────────────────────────────────────────────────
function KineProLogo({ dark = false }) {
  const textColor = dark ? "#fff" : "#1a202c";
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
      <svg width="26" height="26" viewBox="0 0 26 26" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Vertical stroke of K */}
        <line x1="6" y1="4" x2="6" y2="22" stroke="#0d6efd" strokeWidth="2.8" strokeLinecap="round"/>
        {/* Upper arm of K */}
        <line x1="6" y1="13" x2="16" y2="4" stroke="#0d6efd" strokeWidth="2.8" strokeLinecap="round"/>
        {/* Lower arm of K */}
        <line x1="6" y1="13" x2="16" y2="22" stroke="#0d6efd" strokeWidth="2.8" strokeLinecap="round"/>
        {/* Movement dot — accent */}
        <circle cx="21" cy="7" r="2.5" fill="#0d6efd" opacity="0.22"/>
        <circle cx="21" cy="7" r="1.4" fill="#0d6efd"/>
      </svg>
      <span style={{
        fontFamily: "'Segoe UI', sans-serif",
        fontSize: 18,
        fontWeight: 800,
        letterSpacing: "-0.4px",
        color: textColor,
        lineHeight: 1,
      }}>
        Kine<span style={{ color: "#0d6efd" }}>Pro</span>
      </span>
    </div>
  );
}

// ─── DATOS ───────────────────────────────────────────────────────────────────
const DEMO_USER = { name: "Martín Soto", prefix: "Klgo." };

const BASE_EXERCISES = [
  { id: 1, name: "Curl de Bíceps", type: "Fuerza", series: 3, reps: 12, unit: "repeticiones", gif: "https://media.giphy.com/media/3o7TKtnuHOHHUjR38Y/giphy.gif", favorite: false, custom: false },
  { id: 2, name: "Movilidad de Hombro", type: "Movilidad", series: 2, reps: 10, unit: "repeticiones", gif: "https://media.giphy.com/media/l0HlBO7eyXzSZkJri/giphy.gif", favorite: true, custom: false },
  { id: 3, name: "Extensión de Rodilla", type: "Fuerza", series: 3, reps: 15, unit: "repeticiones", gif: "https://media.giphy.com/media/3o6Zt481isNVuQI1l6/giphy.gif", favorite: true, custom: false },
  { id: 4, name: "Estiramiento Isquiotibiales", type: "Flexibilidad", series: 3, reps: 30, unit: "segundos", gif: "https://media.giphy.com/media/xT9IgBOlBeLaX7Ww2I/giphy.gif", favorite: true, custom: false },
  { id: 5, name: "Puente de Glúteos", type: "Fuerza", series: 3, reps: 12, unit: "repeticiones", gif: "https://media.giphy.com/media/3o7TKMt1VVNkHV2PaE/giphy.gif", favorite: true, custom: false },
  { id: 6, name: "Rotación de Tobillo", type: "Movilidad", series: 2, reps: 15, unit: "repeticiones", gif: "https://media.giphy.com/media/l46Cy1rHbQ92uuLXa/giphy.gif", favorite: false, custom: false },
  { id: 7, name: "Sentadilla Asistida", type: "Fuerza", series: 3, reps: 10, unit: "repeticiones", gif: "https://media.giphy.com/media/3o7TKtnuHOHHUjR38Y/giphy.gif", favorite: false, custom: false },
  { id: 8, name: "Flexión de Cadera", type: "Movilidad", series: 2, reps: 12, unit: "repeticiones", gif: "https://media.giphy.com/media/l0HlBO7eyXzSZkJri/giphy.gif", favorite: false, custom: false },
];

const DEMO_PATIENTS = [
  {
    id: 1, name: "María González", diagnosis: "Dolor Lumbar", phone: "56912345678", notes: "Evitar flexión profunda",
    sessions: [
      { id: 1, number: 1, date: "14 abr 2025", exercises: ["Puente de Glúteos", "Estiramiento Isquiotibiales", "Rotación de Tobillo"] },
      { id: 2, number: 2, date: "28 abr 2025", exercises: ["Puente de Glúteos", "Curl de Bíceps"] },
    ]
  },
  { id: 2, name: "Carlos Muñoz", diagnosis: "Esguince de Tobillo", phone: "56987654321", notes: "Grado II", sessions: [] },
  { id: 3, name: "Pedro Sánchez", diagnosis: "LCA", phone: "56911223344", notes: "Post operatorio 3 meses", sessions: [] },
];

const DEMO_TEMPLATES = [
  {
    id: 1,
    label: "Movilidad columna lumbar",
    exercises: [
      { id: 4, name: "Estiramiento Isquiotibiales", type: "Flexibilidad", series: 3, reps: 30, unit: "segundos", gif: "https://media.giphy.com/media/xT9IgBOlBeLaX7Ww2I/giphy.gif", custom: false },
      { id: 5, name: "Puente de Glúteos", type: "Fuerza", series: 3, reps: 12, unit: "repeticiones", gif: "https://media.giphy.com/media/3o7TKMt1VVNkHV2PaE/giphy.gif", custom: false },
    ]
  },
];

const TYPE_COLORS = {
  Fuerza: { bg: "#e8f5e9", text: "#2e7d32" },
  Movilidad: { bg: "#e3f2fd", text: "#1565c0" },
  Flexibilidad: { bg: "#fff3e0", text: "#e65100" },
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────
function useNotif() {
  const [msg, setMsg] = useState(null);
  const show = (m) => { setMsg(m); setTimeout(() => setMsg(null), 2500); };
  return [msg, show];
}

function Confirm({ message, onConfirm, onCancel }) {
  return (
    <div style={$.overlay}>
      <div style={$.confirmBox}>
        <p style={{ fontSize: 15, color: "#1a202c", lineHeight: 1.5, margin: "0 0 18px", textAlign: "center" }}>⚠️<br />{message}</p>
        <div style={{ display: "flex", gap: 10 }}>
          <button style={$.btnGray} onClick={onCancel}>Cancelar</button>
          <button style={$.btnRed} onClick={onConfirm}>Eliminar</button>
        </div>
      </div>
    </div>
  );
}

// ─── RECORD MODAL ────────────────────────────────────────────────────────────
function RecordModal({ onSave, onClose, notify }) {
  const [step, setStep] = useState("form");
  const [name, setName] = useState("");
  const [type, setType] = useState("Fuerza");
  const [series, setSeries] = useState(3);
  const [reps, setReps] = useState(10);
  const [unit, setUnit] = useState("repeticiones");
  const [recording, setRecording] = useState(false);
  const [videoUrl, setVideoUrl] = useState(null);
  const videoRef = useRef(null);
  const mrRef = useRef(null);
  const chunks = useRef([]);

  const startRec = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
      videoRef.current.srcObject = stream; videoRef.current.play();
      chunks.current = [];
      const mr = new MediaRecorder(stream);
      mr.ondataavailable = e => chunks.current.push(e.data);
      mr.onstop = () => { setVideoUrl(URL.createObjectURL(new Blob(chunks.current, { type: "video/webm" }))); stream.getTracks().forEach(t => t.stop()); setStep("preview"); };
      mrRef.current = mr; mr.start(); setRecording(true);
    } catch { notify("No se pudo acceder a la cámara"); }
  };
  const stopRec = () => { mrRef.current?.stop(); setRecording(false); };
  const save = () => {
    onSave({ id: Date.now(), name, type, series: Number(series), reps: Number(reps), unit, gif: videoUrl, custom: true, favorite: false });
    onClose();
  };

  return (
    <div style={$.overlayBottom} onClick={onClose}>
      <div style={$.sheet} onClick={e => e.stopPropagation()}>
        <div style={$.handle} />
        {step === "form" && (<>
          <p style={$.sheetTitle}>🎥 Nuevo video</p>
          <label style={$.label}>Nombre del ejercicio</label>
          <input style={$.input} placeholder="Ej: Plancha lateral" value={name} onChange={e => setName(e.target.value)} autoFocus />
          <label style={$.label}>Tipo</label>
          <div style={{ display: "flex", gap: 8, marginBottom: 6 }}>
            {["Fuerza", "Movilidad", "Flexibilidad"].map(t => (
              <button key={t} style={{ ...$.typeBtn, ...(type === t ? $.typeBtnActive : {}) }} onClick={() => setType(t)}>{t}</button>
            ))}
          </div>
          <div style={{ display: "flex", gap: 8 }}>
            <div style={{ flex: 1 }}><label style={$.label}>Series</label><input style={$.input} type="number" min={1} value={series} onChange={e => setSeries(e.target.value)} /></div>
            <div style={{ flex: 1 }}><label style={$.label}>Cant.</label><input style={$.input} type="number" min={1} value={reps} onChange={e => setReps(e.target.value)} /></div>
            <div style={{ flex: 1 }}><label style={$.label}>Unidad</label>
              <select style={$.input} value={unit} onChange={e => setUnit(e.target.value)}>
                {["repeticiones", "segundos", "minutos"].map(u => <option key={u}>{u}</option>)}
              </select>
            </div>
          </div>
          <button style={name ? $.btnPrimary : $.btnOff} disabled={!name} onClick={() => setStep("record")}>Continuar a grabar →</button>
          <button style={$.btnGray} onClick={onClose}>Cancelar</button>
        </>)}
        {step === "record" && (<>
          <p style={$.sheetTitle}>📹 Grabando "{name}"</p>
          <div style={{ background: "#0f172a", borderRadius: 12, overflow: "hidden", minHeight: 180, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <video ref={videoRef} style={{ width: "100%", maxHeight: 220, display: recording ? "block" : "none" }} muted />
            {!recording && <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8, padding: 24 }}><span style={{ fontSize: 36 }}>📷</span><p style={{ color: "#94a3b8", fontSize: 13, margin: 0 }}>Toca grabar para iniciar</p></div>}
          </div>
          <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
            {!recording && <button style={{ ...$.btnPrimary, background: "#e53e3e" }} onClick={startRec}>● Iniciar grabación</button>}
            {recording && <button style={{ ...$.btnPrimary, background: "#1a202c" }} onClick={stopRec}>■ Detener</button>}
          </div>
          <button style={$.btnGray} onClick={() => setStep("form")}>← Volver</button>
        </>)}
        {step === "preview" && (<>
          <p style={$.sheetTitle}>✅ Vista previa</p>
          <video src={videoUrl} style={{ width: "100%", borderRadius: 10, maxHeight: 200 }} controls autoPlay />
          <div style={{ display: "flex", alignItems: "center", gap: 8, padding: "6px 0" }}>
            <span style={{ fontWeight: 700, fontSize: 14 }}>{name}</span>
            <span style={{ ...$.typeChip, background: TYPE_COLORS[type]?.bg, color: TYPE_COLORS[type]?.text }}>{type}</span>
          </div>
          <button style={$.btnPrimary} onClick={save}>Guardar en Mis Videos ✓</button>
          <button style={$.btnGray} onClick={() => { setVideoUrl(null); setStep("record"); }}>↺ Regrabar</button>
        </>)}
      </div>
    </div>
  );
}

// ─── WA PREVIEW ──────────────────────────────────────────────────────────────
function WAPreview({ session, patient, onClose }) {
  const time = new Date().toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" });
  return (
    <div style={$.overlayBottom} onClick={onClose}>
      <div style={$.sheet} onClick={e => e.stopPropagation()}>
        <div style={$.handle} />
        <p style={$.sheetTitle}>📱 Vista previa WhatsApp</p>
        <p style={{ fontSize: 12, color: "#94a3b8", textAlign: "center", margin: "-4px 0 12px" }}>Así lo verá {patient.name.split(" ")[0]}</p>
        <div style={{ background: "#e5ddd5", borderRadius: 12, overflow: "hidden", marginBottom: 14 }}>
          <div style={{ background: "#075E54", padding: "10px 14px", display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 28, height: 28, background: "#25D366", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontWeight: 700, fontSize: 13 }}>K</div>
            <div><p style={{ margin: 0, color: "#fff", fontWeight: 700, fontSize: 13 }}>KinePro</p><p style={{ margin: 0, color: "#a7f3d0", fontSize: 10 }}>Verificado ✓</p></div>
          </div>
          <div style={{ padding: "12px 10px" }}>
            <div style={{ background: "#fff", borderRadius: "10px 10px 10px 2px", padding: "10px 12px", maxWidth: "88%", boxShadow: "0 1px 2px rgba(0,0,0,0.1)" }}>
              <p style={{ fontSize: 13, color: "#1a202c", margin: 0, whiteSpace: "pre-wrap", lineHeight: 1.6 }}>
                {"Hola " + patient.name.split(" ")[0] + " 👋\n\n"}
                {"Aquí está tu pauta — Sesión " + session.number + ":\n\n"}
                {session.exercises.map((ex, i) => `${i + 1}. *${ex.name}*\n   ${ex.series} series × ${ex.reps} ${ex.unit}\n   🎥 Ver ejercicio`).join("\n\n")}
                {"\n\n_Enviado desde KinePro_ 💙"}
              </p>
              <span style={{ fontSize: 10, color: "#94a3b8", float: "right", marginTop: 4 }}>{time} ✓✓</span>
            </div>
          </div>
        </div>
        <button style={$.btnGray} onClick={onClose}>Cerrar vista previa</button>
      </div>
    </div>
  );
}

// ─── SAVE AS TEMPLATE MODAL ──────────────────────────────────────────────────
function SaveTemplateModal({ exercises, onSave, onClose }) {
  const [label, setLabel] = useState("");
  const hasCustom = exercises.some(e => e.custom);

  return (
    <div style={$.overlayBottom} onClick={onClose}>
      <div style={$.sheet} onClick={e => e.stopPropagation()}>
        <div style={$.handle} />
        <p style={$.sheetTitle}>💾 Guardar como sesión tipo</p>

        {hasCustom ? (
          <div style={$.warningBox}>
            <p style={{ fontSize: 15, fontWeight: 800, margin: "0 0 6px", color: "#92400e" }}>⚠️ No es posible guardar</p>
            <p style={{ fontSize: 13, color: "#92400e", margin: 0, lineHeight: 1.5 }}>
              Esta sesión contiene <strong>videos grabados propios</strong>. Por seguridad y privacidad, las sesiones tipo no pueden incluir videos personales.
            </p>
            <p style={{ fontSize: 13, color: "#92400e", margin: "8px 0 0", lineHeight: 1.5 }}>
              Elimina los videos grabados de la sesión antes de guardarla como plantilla.
            </p>
          </div>
        ) : (
          <>
            <p style={{ fontSize: 13, color: "#718096", margin: "-4px 0 8px", lineHeight: 1.5 }}>
              Esta sesión quedará guardada como plantilla reutilizable. Podrás aplicarla a cualquier paciente en el futuro.
            </p>
            <label style={$.label}>Nombre de la sesión tipo</label>
            <input
              style={$.input}
              placeholder="Ej: Movilidad columna lumbar"
              value={label}
              onChange={e => setLabel(e.target.value)}
              autoFocus
            />
            <div style={$.templatePreview}>
              <p style={{ fontSize: 11, fontWeight: 700, color: "#718096", margin: "0 0 6px", textTransform: "uppercase" }}>Ejercicios que incluye</p>
              {exercises.map((ex, i) => (
                <div key={ex.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 0", borderBottom: "1px solid #f0f4f8" }}>
                  <span style={{ ...$.typeChip, background: TYPE_COLORS[ex.type]?.bg, color: TYPE_COLORS[ex.type]?.text, fontSize: 9 }}>{ex.type}</span>
                  <span style={{ fontSize: 13, fontWeight: 600 }}>{ex.name}</span>
                  <span style={{ fontSize: 11, color: "#999", marginLeft: "auto" }}>{ex.series}×{ex.reps} {ex.unit}</span>
                </div>
              ))}
            </div>
            <button style={label ? $.btnPrimary : $.btnOff} disabled={!label} onClick={() => onSave(label)}>
              Guardar sesión tipo ✓
            </button>
          </>
        )}
        <button style={$.btnGray} onClick={onClose}>Cancelar</button>
      </div>
    </div>
  );
}

// ─── CHOOSE SESSION MODE MODAL ───────────────────────────────────────────────
function ChooseSessionModal({ templates, sessionNumber, onNew, onUseTemplate, onClose }) {
  const [selected, setSelected] = useState(null);

  return (
    <div style={$.overlayBottom} onClick={onClose}>
      <div style={$.sheet} onClick={e => e.stopPropagation()}>
        <div style={$.handle} />
        <p style={$.sheetTitle}>Sesión {sessionNumber}</p>
        <p style={{ fontSize: 13, color: "#718096", textAlign: "center", margin: "-4px 0 14px" }}>¿Cómo quieres armar esta sesión?</p>

        {/* Option 1: New */}
        <div style={$.choiceCard} onClick={onNew}>
          <div style={$.choiceIcon}>✏️</div>
          <div style={{ flex: 1 }}>
            <p style={{ fontWeight: 800, fontSize: 15, margin: 0, color: "#1a202c" }}>Crear nueva</p>
            <p style={{ fontSize: 12, color: "#718096", margin: "2px 0 0" }}>Selecciona ejercicios desde la biblioteca</p>
          </div>
          <span style={{ color: "#d1d5db", fontSize: 20 }}>›</span>
        </div>

        {/* Option 2: Use template */}
        {templates.length > 0 && (
          <>
            <div style={$.orDivider}><span style={$.orText}>o usa una sesión tipo</span></div>
            {templates.map(t => (
              <div
                key={t.id}
                style={{ ...$.templateChoiceCard, ...(selected === t.id ? $.templateChoiceCardActive : {}) }}
                onClick={() => setSelected(selected === t.id ? null : t.id)}
              >
                <div style={$.templateChoiceLeft}>
                  <div style={$.templateIcon}>📋</div>
                  <div>
                    <p style={{ fontWeight: 700, fontSize: 14, margin: 0, color: "#1a202c" }}>{t.label}</p>
                    <p style={{ fontSize: 12, color: "#718096", margin: "2px 0 0" }}>{t.exercises.length} ejercicio{t.exercises.length !== 1 ? "s" : ""}</p>
                  </div>
                </div>
                {selected === t.id && <span style={{ color: "#0d6efd", fontSize: 18, fontWeight: 700 }}>✓</span>}
              </div>
            ))}

            {selected && (
              <>
                {/* Preview selected template */}
                <div style={$.templatePreview}>
                  {templates.find(t => t.id === selected)?.exercises.map((ex, i) => (
                    <div key={ex.id} style={{ display: "flex", alignItems: "center", gap: 8, padding: "5px 0", borderBottom: "1px solid #f0f4f8" }}>
                      <span style={{ ...$.typeChip, background: TYPE_COLORS[ex.type]?.bg, color: TYPE_COLORS[ex.type]?.text, fontSize: 9 }}>{ex.type}</span>
                      <span style={{ fontSize: 13 }}>{ex.name}</span>
                      <span style={{ fontSize: 11, color: "#999", marginLeft: "auto" }}>{ex.series}×{ex.reps} {ex.unit}</span>
                    </div>
                  ))}
                </div>
                <button style={$.btnPrimary} onClick={() => onUseTemplate(templates.find(t => t.id === selected))}>
                  Usar esta sesión tipo →
                </button>
              </>
            )}
          </>
        )}

        {templates.length === 0 && (
          <div style={$.emptySection}>
            <p style={{ color: "#aaa", fontSize: 13, margin: 0 }}>Aún no tienes sesiones tipo guardadas</p>
            <p style={{ color: "#bbb", fontSize: 12, margin: "4px 0 0" }}>Puedes guardar una sesión como plantilla al terminar de armarla</p>
          </div>
        )}

        <button style={$.btnGray} onClick={onClose}>Cancelar</button>
      </div>
    </div>
  );
}

// ─── APP ROOT ────────────────────────────────────────────────────────────────
export default function KinePro() {
  const [exercises, setExercises] = useState(BASE_EXERCISES);
  const [patients, setPatients] = useState(DEMO_PATIENTS);
  const [templates, setTemplates] = useState(DEMO_TEMPLATES);
  const [view, setView] = useState("home");
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [notifMsg, showNotif] = useNotif();
  const [showRecord, setShowRecord] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);
  const [showChooseSession, setShowChooseSession] = useState(false);
  const [preloadedExercises, setPreloadedExercises] = useState(null);

  const openPatient = (p) => { setSelectedPatient(p); setView("profile"); };
  const addPatient = (p) => {
    const np = { ...p, id: Date.now(), sessions: [] };
    setPatients([...patients, np]);
    setSelectedPatient(np);
    setView("profile");
    showNotif(`"${np.name}" agregado ✓`);
  };
  const deletePatient = (id) => { setPatients(patients.filter(p => p.id !== id)); setView("home"); showNotif("Paciente eliminado"); };

  const handleNewSession = () => setShowChooseSession(true);

  const startNewSession = () => { setPreloadedExercises(null); setShowChooseSession(false); setView("newSession"); };
  const startFromTemplate = (template) => { setPreloadedExercises(template.exercises.map(e => ({ ...e }))); setShowChooseSession(false); setView("newSession"); };

  const addSession = (session) => {
    const updated = patients.map(p => p.id === selectedPatient.id ? { ...p, sessions: [...p.sessions, session] } : p);
    setPatients(updated);
    setSelectedPatient({ ...selectedPatient, sessions: [...selectedPatient.sessions, session] });
    setView("profile");
    showNotif("Pauta enviada ✓");
  };

  const saveTemplate = (label, exercises) => {
    const t = { id: Date.now(), label, exercises: exercises.filter(e => !e.custom) };
    setTemplates([...templates, t]);
    showNotif(`Sesión tipo "${label}" guardada ✓`);
  };

  const deleteTemplate = (id) => { setTemplates(templates.filter(t => t.id !== id)); showNotif("Sesión tipo eliminada"); };

  const addCustomEx = (ex) => { setExercises([...exercises, ex]); showNotif(`"${ex.name}" guardado ✓`); };
  const toggleFav = (id) => setExercises(exercises.map(e => e.id === id ? { ...e, favorite: !e.favorite } : e));

  const goBack = () => {
    if (view === "newSession") setView("profile");
    else if (view === "profile" || view === "newPatient" || view === "templates") setView("home");
    else setView("home");
  };

  return (
    <div style={$.app}>
      <div style={$.header}>
        <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
          {view !== "home" && <button style={$.backBtn} onClick={goBack}>←</button>}
          <KineProLogo />
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <button style={$.templatesNavBtn} onClick={() => setView("templates")} title="Sesiones tipo">
            📋 <span style={{ fontSize: 11 }}>Sesiones tipo</span>
            {templates.length > 0 && <span style={$.navBadge}>{templates.length}</span>}
          </button>
          <span style={$.userName}>{DEMO_USER.prefix} {DEMO_USER.name.split(" ")[0]}</span>
        </div>
      </div>

      {notifMsg && <div style={$.notif}>{notifMsg}</div>}
      {showRecord && <RecordModal onSave={addCustomEx} onClose={() => setShowRecord(false)} notify={showNotif} />}
      {confirmDelete && <Confirm message={`¿Eliminar a "${confirmDelete.name}"?\nSe perderá todo su historial.`} onConfirm={() => { deletePatient(confirmDelete.id); setConfirmDelete(null); }} onCancel={() => setConfirmDelete(null)} />}
      {showChooseSession && (
        <ChooseSessionModal
          templates={templates}
          sessionNumber={(selectedPatient?.sessions.length || 0) + 1}
          onNew={startNewSession}
          onUseTemplate={startFromTemplate}
          onClose={() => setShowChooseSession(false)}
        />
      )}

      {view === "home" && <HomeView patients={patients} onOpen={openPatient} onNew={() => setView("newPatient")} />}
      {view === "newPatient" && <NewPatientView onSave={addPatient} />}
      {view === "profile" && selectedPatient && (
        <ProfileView patient={selectedPatient} onNewSession={handleNewSession} onDelete={() => setConfirmDelete(selectedPatient)} />
      )}
      {view === "newSession" && selectedPatient && (
        <NewSessionView
          patient={selectedPatient}
          exercises={exercises}
          toggleFav={toggleFav}
          onRecord={() => setShowRecord(true)}
          onSend={addSession}
          onSaveTemplate={saveTemplate}
          notify={showNotif}
          preloadedExercises={preloadedExercises}
        />
      )}
      {view === "templates" && (
        <TemplatesView templates={templates} onDelete={deleteTemplate} notify={showNotif} />
      )}
    </div>
  );
}

// ─── HOME VIEW ───────────────────────────────────────────────────────────────
function HomeView({ patients, onOpen, onNew }) {
  const [search, setSearch] = useState("");
  const filtered = patients.filter(p => p.name.toLowerCase().includes(search.toLowerCase()));
  return (
    <div style={$.screen}>
      <div style={$.pageHeader}>
        <div><h2 style={$.pageTitle}>Mis Pacientes</h2><p style={$.pageSub}>{patients.length} paciente{patients.length !== 1 ? "s" : ""} registrado{patients.length !== 1 ? "s" : ""}</p></div>
        <button style={$.btnNew} onClick={onNew}>+ Nuevo</button>
      </div>
      <div style={$.searchBar}><span>🔍</span><input style={$.searchInput} placeholder="Buscar paciente..." value={search} onChange={e => setSearch(e.target.value)} />{search && <button style={$.clearBtn} onClick={() => setSearch("")}>✕</button>}</div>
      {patients.length === 0 && (
        <div style={$.emptyBig}><span style={{ fontSize: 48 }}>👤</span><p style={{ color: "#999", margin: "8px 0 4px", fontWeight: 600 }}>Aún no tienes pacientes</p><button style={{ ...$.btnNew, marginTop: 12 }} onClick={onNew}>+ Agregar primer paciente</button></div>
      )}
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        {filtered.map(p => (
          <div key={p.id} style={$.patientCard} onClick={() => onOpen(p)}>
            <div style={$.avatar}>{p.name[0]}</div>
            <div style={{ flex: 1 }}><p style={{ fontWeight: 700, fontSize: 15, margin: 0, color: "#1a202c" }}>{p.name}</p><p style={{ color: "#718096", fontSize: 12, margin: "2px 0 0" }}>{p.diagnosis || "Sin diagnóstico"}</p></div>
            <div style={{ textAlign: "center", marginRight: 4 }}><p style={{ margin: 0, fontSize: 18 }}>📋</p><p style={{ margin: 0, fontSize: 11, color: "#999" }}>{p.sessions.length} sesión{p.sessions.length !== 1 ? "es" : ""}</p></div>
            <span style={{ color: "#d1d5db", fontSize: 20 }}>›</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── NEW PATIENT VIEW ────────────────────────────────────────────────────────
function NewPatientView({ onSave }) {
  const [form, setForm] = useState({ name: "", phone: "", diagnosis: "", notes: "" });
  const ok = form.name && form.phone;
  return (
    <div style={$.screen}>
      <h2 style={$.pageTitle}>Nuevo paciente</h2>
      <div style={$.formCard}>
        {[["Nombre completo *", "name", "text", "María González"], ["Teléfono WhatsApp *", "phone", "text", "56912345678"], ["Diagnóstico / Lesión", "diagnosis", "text", "Dolor Lumbar"]].map(([label, key, type, ph]) => (
          <div key={key}><label style={$.label}>{label}</label><input style={$.input} type={type} placeholder={ph} value={form[key]} onChange={e => setForm({ ...form, [key]: e.target.value })} /></div>
        ))}
        <label style={$.label}>Notas clínicas</label>
        <textarea style={{ ...$.input, height: 72, resize: "vertical" }} placeholder="Restricciones, observaciones..." value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} />
        <button style={ok ? $.btnPrimary : $.btnOff} disabled={!ok} onClick={() => onSave(form)}>Guardar paciente →</button>
      </div>
    </div>
  );
}

// ─── PROFILE VIEW ────────────────────────────────────────────────────────────
function ProfileView({ patient, onNewSession, onDelete }) {
  return (
    <div style={$.screen}>
      <div style={$.profileCard}>
        <div style={$.avatarLg}>{patient.name[0]}</div>
        <h2 style={{ fontSize: 20, fontWeight: 800, margin: "8px 0 2px", color: "#1a202c" }}>{patient.name}</h2>
        <p style={{ color: "#718096", fontSize: 13, margin: 0 }}>{patient.phone}</p>
        <span style={$.diagBadge}>{patient.diagnosis || "Sin diagnóstico"}</span>
        {patient.notes && <div style={$.notesBox}><span style={{ fontSize: 11, fontWeight: 700, color: "#92400e" }}>NOTAS CLÍNICAS</span><p style={{ margin: "4px 0 0", fontSize: 13, color: "#4a5568" }}>{patient.notes}</p></div>}
      </div>
      <button style={$.btnNewSession} onClick={onNewSession}>
        <span style={{ fontSize: 20 }}>＋</span>
        <div style={{ textAlign: "left" }}>
          <p style={{ margin: 0, fontWeight: 800, fontSize: 15 }}>Nueva sesión</p>
          <p style={{ margin: 0, fontSize: 12, color: "rgba(255,255,255,0.75)" }}>Sesión {patient.sessions.length + 1}</p>
        </div>
      </button>
      <div style={{ marginTop: 20 }}>
        <p style={{ fontSize: 14, fontWeight: 700, color: "#4a5568", margin: "0 0 10px" }}>Historial de sesiones <span style={{ ...$.sectionCount, marginLeft: 6 }}>{patient.sessions.length}</span></p>
        {patient.sessions.length === 0 ? (
          <div style={$.emptySection}><span style={{ fontSize: 28 }}>📭</span><p style={{ color: "#aaa", fontSize: 13, margin: "6px 0 0" }}>Aún no hay sesiones enviadas</p></div>
        ) : (
          [...patient.sessions].reverse().map(s => (
            <div key={s.id} style={$.sessionCard}>
              <div style={$.sessionHeader}>
                <div style={$.sessionBadge}>Sesión {s.number}</div>
                <span style={$.sessionDate}>📅 {s.date}</span>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
                {s.exercises.map((ex, i) => <span key={i} style={$.exChip}>{typeof ex === "string" ? ex : ex.name}</span>)}
              </div>
            </div>
          ))
        )}
      </div>
      <button style={$.btnDeletePatient} onClick={onDelete}>🗑️ Eliminar paciente</button>
    </div>
  );
}

// ─── TEMPLATES VIEW ──────────────────────────────────────────────────────────
function TemplatesView({ templates, onDelete, notify }) {
  const [confirmDel, setConfirmDel] = useState(null);
  return (
    <div style={$.screen}>
      {confirmDel && <Confirm message={`¿Eliminar la sesión tipo "${confirmDel.label}"?`} onConfirm={() => { onDelete(confirmDel.id); setConfirmDel(null); }} onCancel={() => setConfirmDel(null)} />}
      <div style={$.pageHeader}>
        <div><h2 style={$.pageTitle}>Sesiones tipo</h2><p style={$.pageSub}>Plantillas reutilizables</p></div>
      </div>
      {templates.length === 0 ? (
        <div style={$.emptyBig}>
          <span style={{ fontSize: 44 }}>📋</span>
          <p style={{ color: "#999", margin: "8px 0 4px", fontWeight: 600 }}>Sin sesiones tipo aún</p>
          <p style={{ color: "#bbb", fontSize: 13, textAlign: "center", maxWidth: 240 }}>Al finalizar de armar una sesión, podrás guardarla como plantilla para reutilizarla con otros pacientes</p>
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {templates.map(t => (
            <div key={t.id} style={$.templateCard}>
              <div style={$.templateCardHeader}>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={$.templateIconLg}>📋</div>
                  <div>
                    <p style={{ fontWeight: 800, fontSize: 15, margin: 0, color: "#1a202c" }}>{t.label}</p>
                    <p style={{ fontSize: 12, color: "#718096", margin: "2px 0 0" }}>{t.exercises.length} ejercicio{t.exercises.length !== 1 ? "s" : ""}</p>
                  </div>
                </div>
                <button style={$.btnDeleteSmall} onClick={() => setConfirmDel(t)}>🗑️</button>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
                {t.exercises.map((ex, i) => (
                  <div key={i} style={$.templateExChip}>
                    <span style={{ ...$.typeChip, background: TYPE_COLORS[ex.type]?.bg, color: TYPE_COLORS[ex.type]?.text, fontSize: 9 }}>{ex.type}</span>
                    <span style={{ fontSize: 12 }}>{ex.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── NEW SESSION VIEW ────────────────────────────────────────────────────────
function NewSessionView({ patient, exercises, toggleFav, onRecord, onSend, onSaveTemplate, notify, preloadedExercises }) {
  const [selected, setSelected] = useState(preloadedExercises || []);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("Todos");
  const [libSection, setLibSection] = useState("favorites");
  const [editingId, setEditingId] = useState(null);
  const [showWAPreview, setShowWAPreview] = useState(false);
  const [showSaveTemplate, setShowSaveTemplate] = useState(false);
  const MAX = 10;

  const inSelected = (id) => selected.some(s => s.id === id);
  const hasCustom = selected.some(e => e.custom);

  const toggle = (ex) => {
    if (inSelected(ex.id)) { setSelected(selected.filter(s => s.id !== ex.id)); return; }
    if (selected.length >= MAX) { notify(`Máximo ${MAX} ejercicios por pauta`); return; }
    setSelected([...selected, { ...ex }]);
  };

  const updateEx = (id, field, val) => setSelected(selected.map(s => s.id === id ? { ...s, [field]: val } : s));

  const favorites = exercises.filter(e => e.favorite && !e.custom);
  const myVideos = exercises.filter(e => e.custom);
  const library = exercises.filter(e => !e.favorite && !e.custom);
  const filterList = (list) => list.filter(ex => ex.name.toLowerCase().includes(search.toLowerCase()) && (typeFilter === "Todos" || ex.type === typeFilter));
  const displayed = libSection === "favorites" ? filterList(favorites) : libSection === "myvideos" ? filterList(myVideos) : filterList(library);

  const sendSession = () => {
    if (selected.length === 0) return;
    const sessionNumber = patient.sessions.length + 1;
    const today = new Date().toLocaleDateString("es-CL", { day: "numeric", month: "short", year: "numeric" });
    const lines = selected.map((ex, i) => `${i + 1}. *${ex.name}*\n   ${ex.series} series × ${ex.reps} ${ex.unit}`).join("\n\n");
    const msg = encodeURIComponent(`Hola ${patient.name.split(" ")[0]} 👋\n\nAquí está tu pauta — Sesión ${sessionNumber}:\n\n${lines}\n\n_Enviado desde KinePro_ 💙`);
    window.open(`https://wa.me/${patient.phone}?text=${msg}`, "_blank");
    onSend({ id: Date.now(), number: sessionNumber, date: today, exercises: selected });
  };

  const previewSession = { number: patient.sessions.length + 1, exercises: selected };
  const fromTemplate = !!preloadedExercises;

  return (
    <div style={$.app}>
      {showWAPreview && <WAPreview session={previewSession} patient={patient} onClose={() => setShowWAPreview(false)} />}
      {showSaveTemplate && <SaveTemplateModal exercises={selected} onSave={(label) => { onSaveTemplate(label, selected); setShowSaveTemplate(false); }} onClose={() => setShowSaveTemplate(false)} />}

      <div style={$.screen}>
        <div style={$.sessionNewHeader}>
          <div style={$.sessionNewBadge}>Sesión {patient.sessions.length + 1}</div>
          <span style={{ color: "#718096", fontSize: 13 }}>para {patient.name.split(" ")[0]}</span>
          {fromTemplate && <span style={$.templateUsedBadge}>📋 Desde plantilla</span>}
        </div>

        {/* Selected */}
        {selected.length > 0 && (
          <div style={$.selectedBox}>
            <div style={$.selectedHeader}>
              <span style={{ fontWeight: 700, fontSize: 13 }}>Ejercicios seleccionados</span>
              <span style={{ fontSize: 12, color: selected.length >= MAX ? "#e53e3e" : "#718096", fontWeight: selected.length >= MAX ? 700 : 400 }}>{selected.length}/{MAX}</span>
            </div>
            {selected.map((ex, i) => (
              <div key={ex.id} style={$.selectedItem}>
                <div style={$.rNum}>{i + 1}</div>
                {ex.custom && <span style={{ fontSize: 12 }}>🎥</span>}
                <div style={{ flex: 1 }}>
                  <p style={{ fontWeight: 700, fontSize: 13, margin: "0 0 3px" }}>{ex.name}</p>
                  {editingId === ex.id ? (
                    <div style={{ display: "flex", gap: 5, flexWrap: "wrap", alignItems: "center" }}>
                      <input style={$.inputSm} type="number" min={1} value={ex.series} onChange={e => updateEx(ex.id, "series", Number(e.target.value))} />
                      <span style={{ fontSize: 11, color: "#999" }}>series ×</span>
                      <input style={$.inputSm} type="number" min={1} value={ex.reps} onChange={e => updateEx(ex.id, "reps", Number(e.target.value))} />
                      <select style={{ ...$.inputSm, width: 90 }} value={ex.unit} onChange={e => updateEx(ex.id, "unit", e.target.value)}>
                        {["repeticiones", "segundos", "minutos"].map(u => <option key={u}>{u}</option>)}
                      </select>
                      <button style={{ background: "#22c55e", color: "#fff", border: "none", borderRadius: 6, padding: "3px 8px", fontSize: 12, cursor: "pointer" }} onClick={() => setEditingId(null)}>✓</button>
                    </div>
                  ) : (
                    <p style={{ color: "#999", fontSize: 12, margin: 0, cursor: "pointer" }} onClick={() => setEditingId(ex.id)}>{ex.series} series · {ex.reps} {ex.unit} <span style={{ color: "#0d6efd" }}>✏️</span></p>
                  )}
                </div>
                <button style={{ background: "none", border: "none", color: "#cbd5e0", cursor: "pointer", fontSize: 15 }} onClick={() => toggle(ex)}>✕</button>
              </div>
            ))}
          </div>
        )}

        {selected.length === 0 && <div style={$.hintBox}>💡 Selecciona ejercicios de la biblioteca o graba uno nuevo</div>}

        {/* Send + save template */}
        {selected.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginBottom: 16 }}>
            <div style={$.sendArea}>
              <button style={$.btnPreviewWA} onClick={() => setShowWAPreview(true)}>👁 Preview</button>
              <button style={$.btnSendWA} onClick={sendSession}>
                <span style={{ fontSize: 18 }}>💬</span><span>Enviar por WhatsApp</span>
              </button>
            </div>
            <button
              style={hasCustom ? $.btnSaveTemplateDisabled : $.btnSaveTemplate}
              onClick={() => !hasCustom && setShowSaveTemplate(true)}
              title={hasCustom ? "No se puede guardar: contiene videos grabados" : "Guardar como plantilla reutilizable"}
            >
              💾 Guardar como sesión tipo
              {hasCustom && <span style={{ fontSize: 11, marginLeft: 6, opacity: 0.7 }}>· No disponible con videos grabados</span>}
            </button>
          </div>
        )}

        {/* Library */}
        <div style={$.libHeader}>
          <span style={{ fontWeight: 700, fontSize: 14, color: "#1a202c" }}>Agregar ejercicios</span>
          <button style={$.btnRecordSmall} onClick={onRecord}>🎥 Grabar nuevo</button>
        </div>
        <div style={$.searchBar}><span>🔍</span><input style={$.searchInput} placeholder="Buscar ejercicio..." value={search} onChange={e => setSearch(e.target.value)} />{search && <button style={$.clearBtn} onClick={() => setSearch("")}>✕</button>}</div>
        <div style={$.sectionTabs}>
          {[["favorites", `⭐ Favoritos (${favorites.length})`], ["myvideos", `🎥 Mis videos (${myVideos.length})`], ["library", `📚 Biblioteca (${library.length})`]].map(([key, label]) => (
            <button key={key} style={libSection === key ? $.sTabActive : $.sTab} onClick={() => setLibSection(key)}>{label}</button>
          ))}
        </div>
        <div style={$.filterRow}>
          {["Todos", "Fuerza", "Movilidad", "Flexibilidad"].map(t => (
            <button key={t} style={typeFilter === t ? $.pillActive : $.pill} onClick={() => setTypeFilter(t)}>{t}</button>
          ))}
        </div>
        {libSection === "myvideos" && myVideos.length === 0 ? (
          <div style={{ ...$.emptySection, flexDirection: "column", gap: 8, padding: 24 }}>
            <span style={{ fontSize: 36 }}>🎥</span>
            <p style={{ margin: 0, color: "#aaa", fontSize: 13 }}>Aún no tienes videos propios</p>
            <button style={$.btnRecordSmall} onClick={onRecord}>Grabar primer ejercicio</button>
          </div>
        ) : (
          <div style={$.grid}>
            {displayed.map(ex => (
              <div key={ex.id} style={{ ...$.exCard, ...(inSelected(ex.id) ? $.exCardSel : {}) }}>
                <div style={$.exGifBox}>
                  {ex.gif ? ex.custom ? <video src={ex.gif} style={$.exGif} autoPlay loop muted playsInline /> : <img src={ex.gif} alt={ex.name} style={$.exGif} onError={e => e.target.style.display = "none"} /> : <span style={{ fontSize: 22 }}>🏃</span>}
                  {ex.custom && <span style={$.videoTag}>🎥</span>}
                  <button style={$.favBtn} onClick={e => { e.stopPropagation(); toggleFav(ex.id); }}>{ex.favorite ? "⭐" : "☆"}</button>
                </div>
                <div style={$.exBody}>
                  <span style={{ ...$.typeChip, background: TYPE_COLORS[ex.type]?.bg, color: TYPE_COLORS[ex.type]?.text }}>{ex.type}</span>
                  <p style={$.exName}>{ex.name}</p>
                  <p style={$.exMeta}>{ex.series} · {ex.reps} {ex.unit}</p>
                  <button style={inSelected(ex.id) ? $.btnExIn : $.btnExAdd} onClick={() => toggle(ex)} disabled={!inSelected(ex.id) && selected.length >= MAX}>
                    {inSelected(ex.id) ? "✓ Agregado" : selected.length >= MAX ? "Máx." : "+ Agregar"}
                  </button>
                </div>
              </div>
            ))}
            {displayed.length === 0 && <p style={{ color: "#aaa", fontSize: 13, gridColumn: "1/-1", textAlign: "center", padding: 16 }}>Sin resultados</p>}
          </div>
        )}

        {selected.length > 0 && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8, marginTop: 20 }}>
            <div style={$.sendArea}>
              <button style={$.btnPreviewWA} onClick={() => setShowWAPreview(true)}>👁 Preview</button>
              <button style={$.btnSendWA} onClick={sendSession}>
                <span style={{ fontSize: 18 }}>💬</span><span>Enviar por WhatsApp</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── ESTILOS ─────────────────────────────────────────────────────────────────
const $ = {
  app: { fontFamily: "'Segoe UI', sans-serif", background: "#f0f4f8", minHeight: "100vh", paddingBottom: 40 },
  header: { background: "#fff", padding: "0 14px", height: 54, display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: "1px solid #e2e8f0", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" },
  logo: { display: "flex", alignItems: "center", gap: 6 },
  logoText: { fontSize: 17, fontWeight: 800, color: "#0d6efd" },
  backBtn: { background: "none", border: "none", fontSize: 20, cursor: "pointer", color: "#0d6efd", fontWeight: 700, padding: "0 8px 0 0" },
  userName: { fontSize: 12, fontWeight: 600, color: "#4a5568" },
  templatesNavBtn: { background: "#f0f4f8", border: "1px solid #e2e8f0", borderRadius: 8, padding: "5px 10px", fontSize: 12, cursor: "pointer", color: "#4a5568", fontWeight: 600, display: "flex", alignItems: "center", gap: 4, position: "relative" },
  navBadge: { background: "#0d6efd", color: "#fff", borderRadius: 10, fontSize: 10, padding: "1px 5px", fontWeight: 700, marginLeft: 2 },
  notif: { position: "fixed", top: 62, left: "50%", transform: "translateX(-50%)", background: "#1a202c", color: "#fff", padding: "8px 18px", borderRadius: 24, fontSize: 13, zIndex: 999, boxShadow: "0 4px 16px rgba(0,0,0,0.2)", whiteSpace: "nowrap" },
  screen: { maxWidth: 860, margin: "0 auto", padding: "18px 14px 40px" },
  pageHeader: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 },
  pageTitle: { fontSize: 22, fontWeight: 800, color: "#1a202c", margin: 0 },
  pageSub: { color: "#718096", fontSize: 12, margin: "2px 0 0" },
  btnNew: { background: "#0d6efd", color: "#fff", border: "none", borderRadius: 8, padding: "8px 16px", fontWeight: 700, fontSize: 13, cursor: "pointer" },
  searchBar: { display: "flex", alignItems: "center", background: "#fff", borderRadius: 10, border: "1px solid #e2e8f0", padding: "0 12px", marginBottom: 12, gap: 8 },
  searchInput: { flex: 1, border: "none", outline: "none", fontSize: 14, padding: "10px 0", background: "transparent" },
  clearBtn: { background: "none", border: "none", color: "#aaa", cursor: "pointer" },
  patientCard: { background: "#fff", borderRadius: 14, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", boxShadow: "0 2px 6px rgba(0,0,0,0.06)", border: "1px solid #e8ecf0" },
  avatar: { width: 44, height: 44, background: "#0d6efd", color: "#fff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 18, flexShrink: 0 },
  avatarLg: { width: 60, height: 60, background: "#0d6efd", color: "#fff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 26, margin: "0 auto 8px" },
  emptyBig: { background: "#fff", borderRadius: 14, padding: 44, textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", display: "flex", flexDirection: "column", alignItems: "center" },
  formCard: { background: "#fff", borderRadius: 14, padding: 18, boxShadow: "0 2px 8px rgba(0,0,0,0.06)", display: "flex", flexDirection: "column", gap: 10 },
  label: { fontSize: 11, fontWeight: 700, color: "#718096", textTransform: "uppercase", letterSpacing: "0.04em", display: "block", marginBottom: 3 },
  input: { width: "100%", border: "1px solid #e2e8f0", borderRadius: 8, padding: "9px 12px", fontSize: 14, outline: "none", boxSizing: "border-box", background: "#fff" },
  inputSm: { border: "1px solid #e2e8f0", borderRadius: 7, padding: "4px 7px", fontSize: 13, outline: "none", width: 46, boxSizing: "border-box" },
  btnPrimary: { background: "#0d6efd", color: "#fff", border: "none", borderRadius: 10, padding: "12px 0", fontSize: 14, fontWeight: 700, cursor: "pointer", width: "100%" },
  btnOff: { background: "#e2e8f0", color: "#aaa", border: "none", borderRadius: 10, padding: "12px 0", fontSize: 14, fontWeight: 700, cursor: "not-allowed", width: "100%" },
  btnGray: { background: "#f7fafc", border: "1px solid #e2e8f0", borderRadius: 10, padding: "10px 0", fontSize: 13, cursor: "pointer", color: "#4a5568", fontWeight: 600, width: "100%" },
  btnRed: { flex: 1, background: "#e53e3e", color: "#fff", border: "none", borderRadius: 8, padding: "10px 0", fontSize: 14, cursor: "pointer", fontWeight: 700 },
  profileCard: { background: "#fff", borderRadius: 14, padding: 20, textAlign: "center", boxShadow: "0 2px 8px rgba(0,0,0,0.06)", marginBottom: 14 },
  diagBadge: { display: "inline-block", background: "#e8f0fe", color: "#0d6efd", borderRadius: 20, padding: "4px 14px", fontSize: 13, fontWeight: 700, marginTop: 8 },
  notesBox: { background: "#fffbf0", border: "1px solid #fde68a", borderRadius: 10, padding: "10px 14px", marginTop: 12, textAlign: "left" },
  btnNewSession: { width: "100%", background: "linear-gradient(135deg, #0d6efd, #6c3fc5)", border: "none", borderRadius: 14, padding: "16px 20px", cursor: "pointer", display: "flex", alignItems: "center", gap: 14, color: "#fff", boxShadow: "0 4px 16px rgba(13,110,253,0.25)", marginBottom: 20 },
  sessionCard: { background: "#fff", borderRadius: 12, padding: "12px 14px", marginBottom: 10, boxShadow: "0 1px 4px rgba(0,0,0,0.06)" },
  sessionHeader: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  sessionBadge: { background: "#e8f0fe", color: "#0d6efd", borderRadius: 8, padding: "3px 10px", fontSize: 12, fontWeight: 700 },
  sessionDate: { fontSize: 12, color: "#718096" },
  exChip: { background: "#f0f4f8", color: "#4a5568", borderRadius: 8, padding: "3px 10px", fontSize: 12 },
  btnDeletePatient: { width: "100%", background: "none", border: "1px solid #fecaca", color: "#e53e3e", borderRadius: 10, padding: "10px 0", fontSize: 13, cursor: "pointer", fontWeight: 600, marginTop: 20 },
  sectionCount: { background: "#f0f4f8", color: "#718096", borderRadius: 10, padding: "2px 8px", fontSize: 11 },
  emptySection: { display: "flex", alignItems: "center", justifyContent: "center", background: "#f8fafc", borderRadius: 10, padding: 16, color: "#aaa", flexDirection: "column", gap: 4, textAlign: "center" },
  sessionNewHeader: { display: "flex", alignItems: "center", gap: 10, marginBottom: 14, flexWrap: "wrap" },
  sessionNewBadge: { background: "#0d6efd", color: "#fff", borderRadius: 8, padding: "4px 12px", fontSize: 13, fontWeight: 700 },
  templateUsedBadge: { background: "#f0fdf4", color: "#16a34a", border: "1px solid #bbf7d0", borderRadius: 8, padding: "3px 10px", fontSize: 12, fontWeight: 600 },
  selectedBox: { background: "#fff", borderRadius: 12, padding: "12px 14px", marginBottom: 12, boxShadow: "0 2px 8px rgba(0,0,0,0.07)", border: "2px solid #0d6efd" },
  selectedHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 },
  selectedItem: { display: "flex", alignItems: "center", gap: 9, padding: "8px 0", borderTop: "1px solid #f0f4f8" },
  rNum: { width: 24, height: 24, background: "#e8f0fe", color: "#0d6efd", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 11, flexShrink: 0 },
  hintBox: { background: "#fffbf0", border: "1px solid #fde68a", borderRadius: 10, padding: "10px 14px", fontSize: 13, color: "#92400e", marginBottom: 14 },
  sendArea: { display: "flex", gap: 10 },
  btnPreviewWA: { background: "#f0f4f8", color: "#4a5568", border: "1px solid #e2e8f0", borderRadius: 10, padding: "12px 14px", fontWeight: 600, fontSize: 13, cursor: "pointer", flexShrink: 0 },
  btnSendWA: { flex: 1, background: "#25D366", color: "#fff", border: "none", borderRadius: 10, padding: "12px 0", fontSize: 15, fontWeight: 800, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8, boxShadow: "0 4px 12px rgba(37,211,102,0.3)" },
  btnSaveTemplate: { background: "#fff", border: "1px solid #0d6efd", color: "#0d6efd", borderRadius: 10, padding: "10px 0", fontSize: 13, fontWeight: 700, cursor: "pointer", width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 },
  btnSaveTemplateDisabled: { background: "#f8fafc", border: "1px solid #e2e8f0", color: "#aaa", borderRadius: 10, padding: "10px 0", fontSize: 13, fontWeight: 600, cursor: "not-allowed", width: "100%", display: "flex", alignItems: "center", justifyContent: "center", gap: 4 },
  libHeader: { display: "flex", justifyContent: "space-between", alignItems: "center", margin: "16px 0 10px" },
  btnRecordSmall: { background: "linear-gradient(135deg, #0d6efd, #6c3fc5)", color: "#fff", border: "none", borderRadius: 8, padding: "7px 13px", fontWeight: 700, fontSize: 12, cursor: "pointer" },
  sectionTabs: { display: "flex", background: "#fff", borderRadius: 10, padding: 4, gap: 3, marginBottom: 10, border: "1px solid #e2e8f0" },
  sTab: { flex: 1, background: "none", border: "none", borderRadius: 7, padding: "6px 2px", fontSize: 10, cursor: "pointer", color: "#718096" },
  sTabActive: { flex: 1, background: "#0d6efd", border: "none", borderRadius: 7, padding: "6px 2px", fontSize: 10, cursor: "pointer", color: "#fff", fontWeight: 700 },
  filterRow: { display: "flex", gap: 6, flexWrap: "wrap", marginBottom: 12 },
  pill: { background: "#f7fafc", border: "1px solid #e2e8f0", borderRadius: 20, padding: "4px 11px", fontSize: 11, cursor: "pointer", color: "#4a5568" },
  pillActive: { background: "#0d6efd", border: "1px solid #0d6efd", borderRadius: 20, padding: "4px 11px", fontSize: 11, cursor: "pointer", color: "#fff", fontWeight: 700 },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(155px, 1fr))", gap: 10 },
  exCard: { background: "#fff", borderRadius: 11, overflow: "hidden", boxShadow: "0 2px 5px rgba(0,0,0,0.07)", border: "2px solid transparent" },
  exCardSel: { border: "2px solid #0d6efd", boxShadow: "0 4px 12px rgba(13,110,253,0.15)" },
  exGifBox: { height: 118, background: "#f7f8fa", position: "relative", overflow: "hidden", display: "flex", alignItems: "center", justifyContent: "center" },
  exGif: { width: "100%", height: "100%", objectFit: "cover" },
  videoTag: { position: "absolute", top: 5, left: 5, background: "#6c3fc5", color: "#fff", fontSize: 9, fontWeight: 700, padding: "2px 6px", borderRadius: 7 },
  favBtn: { position: "absolute", top: 3, right: 5, background: "none", border: "none", fontSize: 15, cursor: "pointer" },
  exBody: { padding: "8px 10px 10px" },
  typeChip: { fontSize: 10, fontWeight: 600, padding: "2px 7px", borderRadius: 7, display: "inline-block" },
  exName: { fontSize: 12, fontWeight: 700, color: "#1a202c", margin: "4px 0 2px", lineHeight: 1.3 },
  exMeta: { fontSize: 11, color: "#718096", marginBottom: 6 },
  btnExAdd: { width: "100%", background: "#0d6efd", color: "#fff", border: "none", borderRadius: 6, padding: "5px 0", fontSize: 11, fontWeight: 700, cursor: "pointer" },
  btnExIn: { width: "100%", background: "#e8f5e9", color: "#2e7d32", border: "1px solid #a5d6a7", borderRadius: 6, padding: "5px 0", fontSize: 11, fontWeight: 700, cursor: "pointer" },
  overlay: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.5)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 700, padding: 20 },
  confirmBox: { background: "#fff", borderRadius: 16, padding: 24, maxWidth: 300, width: "100%" },
  overlayBottom: { position: "fixed", inset: 0, background: "rgba(0,0,0,0.55)", display: "flex", alignItems: "flex-end", justifyContent: "center", zIndex: 600 },
  sheet: { background: "#fff", borderRadius: "22px 22px 0 0", padding: "12px 20px 36px", width: "100%", maxWidth: 480, maxHeight: "92vh", overflowY: "auto", display: "flex", flexDirection: "column", gap: 10 },
  handle: { width: 36, height: 4, background: "#e2e8f0", borderRadius: 4, margin: "0 auto 8px" },
  sheetTitle: { fontSize: 17, fontWeight: 800, margin: 0, textAlign: "center" },
  typeBtn: { flex: 1, padding: "8px 0", borderRadius: 8, border: "1px solid #e2e8f0", background: "#fff", color: "#4a5568", fontWeight: 500, fontSize: 12, cursor: "pointer" },
  typeBtnActive: { border: "2px solid #0d6efd", background: "#e8f0fe", color: "#0d6efd", fontWeight: 700 },
  warningBox: { background: "#fff7ed", border: "1px solid #fed7aa", borderRadius: 12, padding: "14px 16px" },
  templatePreview: { background: "#f8fafc", borderRadius: 10, padding: "10px 14px", border: "1px solid #e2e8f0" },
  choiceCard: { background: "#fff", border: "1px solid #e2e8f0", borderRadius: 12, padding: "14px 16px", display: "flex", alignItems: "center", gap: 12, cursor: "pointer", boxShadow: "0 1px 4px rgba(0,0,0,0.06)", marginBottom: 4 },
  choiceIcon: { fontSize: 24, width: 40, height: 40, background: "#f0f4f8", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  orDivider: { display: "flex", alignItems: "center", margin: "10px 0", gap: 8 },
  orText: { fontSize: 12, color: "#94a3b8", fontWeight: 600, whiteSpace: "nowrap" },
  templateChoiceCard: { background: "#f8fafc", border: "1px solid #e2e8f0", borderRadius: 12, padding: "12px 14px", display: "flex", alignItems: "center", justifyContent: "space-between", cursor: "pointer", marginBottom: 6 },
  templateChoiceCardActive: { background: "#e8f0fe", border: "2px solid #0d6efd" },
  templateChoiceLeft: { display: "flex", alignItems: "center", gap: 10 },
  templateIcon: { fontSize: 20, width: 36, height: 36, background: "#e8f0fe", borderRadius: 8, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  templateCard: { background: "#fff", borderRadius: 14, padding: "14px 16px", boxShadow: "0 2px 6px rgba(0,0,0,0.06)", border: "1px solid #e8ecf0" },
  templateCardHeader: { display: "flex", alignItems: "center", justifyContent: "space-between" },
  templateIconLg: { fontSize: 22, width: 42, height: 42, background: "#e8f0fe", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 },
  btnDeleteSmall: { background: "none", border: "1px solid #fecaca", color: "#e53e3e", borderRadius: 8, padding: "5px 9px", fontSize: 13, cursor: "pointer" },
  templateExChip: { background: "#f0f4f8", borderRadius: 8, padding: "4px 8px", fontSize: 12, display: "flex", alignItems: "center", gap: 5 },
};
