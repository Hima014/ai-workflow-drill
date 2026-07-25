import { useState, useRef, useCallback } from "react";
import "./App.css";

// ─────────────────────────────────────────────────────────
// Constants
// ─────────────────────────────────────────────────────────

// Available theme options for the segmented theme selector.
const THEME_OPTIONS = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "System" },
];

// Simple, dependency-free email format check.
// Covers the common "someone@example.com" shape without pulling in a library.
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function App() {
  // ── Form state ──────────────────────────────────────────
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [theme, setTheme] = useState("");
  const [notificationsEnabled, setNotificationsEnabled] = useState(true);

  // Tracks which fields the user has interacted with, so we only show
  // validation errors after the person has actually touched a field
  // (avoids greeting them with red errors before they've typed anything).
  const [touched, setTouched] = useState({
    fullName: false,
    email: false,
    theme: false,
  });

  // Save lifecycle: "idle" | "saving" | "saved"
  const [saveState, setSaveState] = useState("idle");

  // ── Cursor interaction state ────────────────────────────
  // Card ref lets us measure the card's own bounding box for the tilt
  // and radial-highlight math, rather than the whole viewport.
  const cardRef = useRef(null);
  const [cursorStyle, setCursorStyle] = useState({
    "--spot-x": "50%",
    "--spot-y": "50%",
    "--tilt-x": "0deg",
    "--tilt-y": "0deg",
  });

  // ── Validation ───────────────────────────────────────────
  // Centralized so both live validation and submit-time validation
  // use the exact same rules.
  const getErrors = useCallback(() => {
    const errors = {};

    if (fullName.trim().length === 0) {
      errors.fullName = "Full name is required.";
    }

    if (email.trim().length === 0) {
      errors.email = "Email address is required.";
    } else if (!EMAIL_PATTERN.test(email.trim())) {
      errors.email = "Enter a valid email address.";
    }

    if (theme.trim().length === 0) {
      errors.theme = "Please select a theme.";
    }

    return errors;
  }, [fullName, email, theme]);

  const errors = getErrors();
  const isFormValid = Object.keys(errors).length === 0;

  // ── Handlers ─────────────────────────────────────────────
  const handleBlur = (field) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Mark every field as touched so validation messages surface even if
    // the person clicked straight into Save without visiting each field.
    setTouched({ fullName: true, email: true, theme: true });

    if (!isFormValid) return;

    // Simulate a brief network save so the success state feels real
    // rather than instantaneous and jarring.
    setSaveState("saving");
    setTimeout(() => {
      setSaveState("saved");
    }, 600);
  };

  // Subtle radial highlight + minimal tilt that follows the cursor
  // inside the card. Values are clamped so the effect stays understated.
  const handleMouseMove = (event) => {
    const card = cardRef.current;
    if (!card) return;

    const rect = card.getBoundingClientRect();
    const relativeX = (event.clientX - rect.left) / rect.width;
    const relativeY = (event.clientY - rect.top) / rect.height;

    const tiltRange = 1.5; // degrees — kept small so it reads as premium, not gimmicky
    const tiltY = (relativeX - 0.5) * tiltRange * 2;
    const tiltX = (0.5 - relativeY) * tiltRange * 2;

    setCursorStyle({
      "--spot-x": `${relativeX * 100}%`,
      "--spot-y": `${relativeY * 100}%`,
      "--tilt-x": `${tiltX}deg`,
      "--tilt-y": `${tiltY}deg`,
    });
  };

  const handleMouseLeave = () => {
    // Ease back to a neutral, centered state when the cursor exits the card.
    setCursorStyle({
      "--spot-x": "50%",
      "--spot-y": "50%",
      "--tilt-x": "0deg",
      "--tilt-y": "0deg",
    });
  };

  // If the person edits a saved form again, drop back to idle so the
  // Save button and success message don't lie about the current state.
  const handleFieldChange = (setter) => (value) => {
    if (saveState === "saved") setSaveState("idle");
    setter(value);
  };

  return (
    <main className="page">
      <section
        ref={cardRef}
        className="settings-card"
        style={cursorStyle}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      >
        {/* Ambient cursor-follow highlight, purely decorative */}
        <div className="card-spotlight" aria-hidden="true" />

        <header className="settings-header">
          <h1 className="settings-title">Settings</h1>
          <p className="settings-subtitle">
            Manage your account details and preferences.
          </p>
        </header>

        <form className="settings-form" onSubmit={handleSubmit} noValidate>
          {/* Full Name */}
          <div className="field-group">
            <label htmlFor="fullName" className="field-label">
              Full Name
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              className={`field-input ${
                touched.fullName && errors.fullName ? "field-input--error" : ""
              }`}
              value={fullName}
              onChange={(e) => handleFieldChange(setFullName)(e.target.value)}
              onBlur={() => handleBlur("fullName")}
              placeholder="Jordan Lee"
              autoComplete="name"
              aria-invalid={Boolean(touched.fullName && errors.fullName)}
              aria-describedby={
                touched.fullName && errors.fullName ? "fullName-error" : undefined
              }
            />
            {touched.fullName && errors.fullName && (
              <p id="fullName-error" className="field-error" role="alert">
                {errors.fullName}
              </p>
            )}
          </div>

          {/* Email Address */}
          <div className="field-group">
            <label htmlFor="email" className="field-label">
              Email Address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              className={`field-input ${
                touched.email && errors.email ? "field-input--error" : ""
              }`}
              value={email}
              onChange={(e) => handleFieldChange(setEmail)(e.target.value)}
              onBlur={() => handleBlur("email")}
              placeholder="jordan@company.com"
              autoComplete="email"
              aria-invalid={Boolean(touched.email && errors.email)}
              aria-describedby={
                touched.email && errors.email ? "email-error" : undefined
              }
            />
            {touched.email && errors.email && (
              <p id="email-error" className="field-error" role="alert">
                {errors.email}
              </p>
            )}
          </div>

          {/* Theme selector */}
          <div className="field-group">
            <span className="field-label" id="theme-label">
              Theme
            </span>
            <div
              className="theme-selector"
              role="radiogroup"
              aria-labelledby="theme-label"
              aria-describedby={
                touched.theme && errors.theme ? "theme-error" : undefined
              }
            >
              {THEME_OPTIONS.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  role="radio"
                  aria-checked={theme === option.value}
                  className={`theme-option ${
                    theme === option.value ? "theme-option--active" : ""
                  }`}
                  onClick={() => {
                    handleFieldChange(setTheme)(option.value);
                    setTouched((prev) => ({ ...prev, theme: true }));
                  }}
                >
                  {option.label}
                </button>
              ))}
            </div>
            {touched.theme && errors.theme && (
              <p id="theme-error" className="field-error" role="alert">
                {errors.theme}
              </p>
            )}
          </div>

          {/* Enable Notifications */}
          <div className="field-group field-group--row">
            <div className="toggle-copy">
              <label htmlFor="notifications" className="field-label">
                Enable Notifications
              </label>
              <p className="field-hint">
                Get updates about activity on your account.
              </p>
            </div>
            <button
              id="notifications"
              type="button"
              role="switch"
              aria-checked={notificationsEnabled}
              className={`toggle-switch ${
                notificationsEnabled ? "toggle-switch--on" : ""
              }`}
              onClick={() =>
                handleFieldChange(setNotificationsEnabled)(
                  !notificationsEnabled
                )
              }
            >
              <span className="toggle-thumb" />
            </button>
          </div>

          {/* Save action */}
          <div className="form-footer">
            <button
              type="submit"
              className="save-button"
              disabled={!isFormValid || saveState === "saving"}
            >
              {saveState === "saving" ? "Saving…" : "Save Settings"}
            </button>

            <p
              className={`save-confirmation ${
                saveState === "saved" ? "save-confirmation--visible" : ""
              }`}
              role="status"
              aria-live="polite"
            >
              {saveState === "saved" && (
                <>
                  <svg
                    className="save-confirmation-icon"
                    viewBox="0 0 20 20"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="10" cy="10" r="10" fill="var(--color-success)" />
                    <path
                      d="M6 10.5l2.5 2.5L14 7.5"
                      stroke="white"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  Settings saved successfully.
                </>
              )}
            </p>
          </div>
        </form>
      </section>
    </main>
  );
}

export default App;