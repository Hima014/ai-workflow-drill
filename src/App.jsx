import { useState, useRef } from "react";
import "./App.css";

const ACCENTS = [
  { id: "amber", label: "Amber", hex: "#e8a33d" },
  { id: "teal", label: "Teal", hex: "#4fb3a9" },
  { id: "violet", label: "Violet", hex: "#8b7bd8" },
  { id: "rose", label: "Rose", hex: "#d8768f" },
];

function Toggle({ checked, onChange, label, description, id }) {
  return (
    <div className="row row--toggle">
      <div className="row__text">
        <label htmlFor={id} className="row__label">
          {label}
        </label>
        {description && <p className="row__desc">{description}</p>}
      </div>
      <button
        type="button"
        id={id}
        role="switch"
        aria-checked={checked}
        className={`toggle ${checked ? "toggle--on" : ""}`}
        onClick={() => onChange(!checked)}
      >
        <span className="toggle__track">
          <span className="toggle__notch" />
        </span>
      </button>
    </div>
  );
}

function Segmented({ options, value, onChange, name }) {
  return (
    <div className="segmented" role="radiogroup" aria-label={name}>
      {options.map((opt) => (
        <button
          type="button"
          key={opt.value}
          role="radio"
          aria-checked={value === opt.value}
          className={`segmented__option ${
            value === opt.value ? "segmented__option--active" : ""
          }`}
          onClick={() => onChange(opt.value)}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export default function App() {
  const [form, setForm] = useState({
    name: "Priya Raman",
    email: "priya@example.com",
    theme: "system",
    accent: "amber",
    notifyEmail: true,
    notifyPush: true,
    notifySms: false,
    frequency: 2,
    visibility: "contacts",
    shareActivity: false,
  });
  const [errors, setErrors] = useState({});
  const [savedAt, setSavedAt] = useState(null);
  const timeoutRef = useRef(null);

  const set = (key) => (value) =>
    setForm((prev) => ({ ...prev, [key]: value }));

  const frequencyLabels = ["Off", "Daily digest", "Weekly digest", "Real-time"];

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = "Enter your name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      next.email = "Enter a valid email address.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSavedAt(new Date());
    clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setSavedAt(null), 3000);
  };

  const handleReset = () => {
    setForm({
      name: "Priya Raman",
      email: "priya@example.com",
      theme: "system",
      accent: "amber",
      notifyEmail: true,
      notifyPush: true,
      notifySms: false,
      frequency: 2,
      visibility: "contacts",
      shareActivity: false,
    });
    setErrors({});
    setSavedAt(null);
  };

  return (
    <div className="app" style={{ "--accent": ACCENTS.find((a) => a.id === form.accent)?.hex }}>
      <form className="panel" onSubmit={handleSubmit} noValidate>
        <header className="panel__header">
          <p className="eyebrow">SETTINGS · 04</p>
          <h1>Account controls</h1>
          <p className="panel__subtitle">
            Adjust how your account looks, notifies, and shares.
          </p>
        </header>

        <fieldset className="section">
          <legend className="section__legend">
            <span className="section__index">01</span> Profile
          </legend>

          <div className="field">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              type="text"
              value={form.name}
              onChange={(e) => set("name")(e.target.value)}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? "name-error" : undefined}
            />
            {errors.name && (
              <p className="field__error" id="name-error">
                {errors.name}
              </p>
            )}
          </div>

          <div className="field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              type="email"
              value={form.email}
              onChange={(e) => set("email")(e.target.value)}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <p className="field__error" id="email-error">
                {errors.email}
              </p>
            )}
          </div>
        </fieldset>

        <fieldset className="section">
          <legend className="section__legend">
            <span className="section__index">02</span> Appearance
          </legend>

          <div className="field">
            <label>Theme</label>
            <Segmented
              name="Theme"
              value={form.theme}
              onChange={set("theme")}
              options={[
                { value: "light", label: "Light" },
                { value: "dark", label: "Dark" },
                { value: "system", label: "System" },
              ]}
            />
          </div>

          <div className="field">
            <label>Accent color</label>
            <div className="swatches" role="radiogroup" aria-label="Accent color">
              {ACCENTS.map((a) => (
                <button
                  type="button"
                  key={a.id}
                  role="radio"
                  aria-checked={form.accent === a.id}
                  aria-label={a.label}
                  className={`swatch ${
                    form.accent === a.id ? "swatch--active" : ""
                  }`}
                  style={{ "--swatch": a.hex }}
                  onClick={() => set("accent")(a.id)}
                />
              ))}
            </div>
          </div>
        </fieldset>

        <fieldset className="section">
          <legend className="section__legend">
            <span className="section__index">03</span> Notifications
          </legend>

          <Toggle
            id="notify-email"
            label="Email notifications"
            description="Product updates and account activity."
            checked={form.notifyEmail}
            onChange={set("notifyEmail")}
          />
          <Toggle
            id="notify-push"
            label="Push notifications"
            description="Alerts sent to this device."
            checked={form.notifyPush}
            onChange={set("notifyPush")}
          />
          <Toggle
            id="notify-sms"
            label="SMS notifications"
            description="Text messages for critical alerts only."
            checked={form.notifySms}
            onChange={set("notifySms")}
          />

          <div className="field">
            <div className="field__row-header">
              <label htmlFor="frequency">Digest frequency</label>
              <span className="field__value">
                {frequencyLabels[form.frequency]}
              </span>
            </div>
            <input
              id="frequency"
              type="range"
              min="0"
              max="3"
              step="1"
              value={form.frequency}
              onChange={(e) => set("frequency")(Number(e.target.value))}
            />
            <div className="range__ticks">
              {frequencyLabels.map((l) => (
                <span key={l}>{l}</span>
              ))}
            </div>
          </div>
        </fieldset>

        <fieldset className="section">
          <legend className="section__legend">
            <span className="section__index">04</span> Privacy
          </legend>

          <div className="field">
            <label>Who can see your profile</label>
            <Segmented
              name="Profile visibility"
              value={form.visibility}
              onChange={set("visibility")}
              options={[
                { value: "everyone", label: "Everyone" },
                { value: "contacts", label: "Contacts" },
                { value: "private", label: "Only me" },
              ]}
            />
          </div>

          <Toggle
            id="share-activity"
            label="Share activity status"
            description="Let contacts see when you're active."
            checked={form.shareActivity}
            onChange={set("shareActivity")}
          />
        </fieldset>

        <div className="footer-bar">
          <div className="footer-bar__status" aria-live="polite">
            {savedAt
              ? `Saved at ${savedAt.toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}`
              : "Unsaved changes are kept until you save."}
          </div>
          <div className="footer-bar__actions">
            <button type="button" className="btn btn--ghost" onClick={handleReset}>
              Reset
            </button>
            <button type="submit" className="btn btn--primary">
              Save changes
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}