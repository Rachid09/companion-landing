"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import { COPY, type Locale } from "./i18n";

type Status =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "ok"; message: string }
  | { kind: "err"; message: string };

function useBroadcastClock() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => {
      const d = new Date();
      const hh = String(d.getUTCHours()).padStart(2, "0");
      const mm = String(d.getUTCMinutes()).padStart(2, "0");
      const ss = String(d.getUTCSeconds()).padStart(2, "0");
      setTime(`${hh}:${mm}:${ss} UTC`);
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

export default function LandingClient({ locale }: { locale: Locale }) {
  const t = COPY[locale];
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>({ kind: "idle" });
  const inputRef = useRef<HTMLInputElement>(null);
  const clock = useBroadcastClock();

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status.kind === "loading") return;
    setStatus({ kind: "loading" });

    try {
      const res = await fetch("/api/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email, locale }),
      });

      if (!res.ok) {
        setStatus({ kind: "err", message: t.err });
        return;
      }

      setEmail("");
      setStatus({ kind: "ok", message: t.ok });
    } catch {
      setStatus({ kind: "err", message: t.err });
    }
  }

  return (
    <main lang={locale}>
      <div className="corner">
        SIG.STR <span aria-hidden>▮▮▮▯▯</span>
      </div>

      <header className="top-bar" aria-label="broadcast header">
        <span>
          <span className="rec-dot" aria-hidden /> REC // CH.04
        </span>
        <span>DOCTOR NOWHERE BROADCAST NETWORK</span>
        <span>{clock}</span>
      </header>

      <section className="hero">
        <div className="eyebrow">TRANSMISSION 228 // INCOMING</div>

        <h1 className="title" aria-label="COMPANION">
          COMPANION
        </h1>

        <p className="subtitle">
          {t.subtitle.map((line, i) => (
            <Fragment key={i}>
              {i > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </p>

        <p className="warning">{t.warning}</p>

        <div className="form-block">
          <label className="form-label" htmlFor="frequency">
            {t.label}
          </label>

          <form onSubmit={onSubmit} noValidate>
            <input
              id="frequency"
              ref={inputRef}
              type="email"
              inputMode="email"
              autoComplete="email"
              autoCapitalize="off"
              autoCorrect="off"
              spellCheck={false}
              required
              placeholder={t.placeholder}
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status.kind !== "idle" && status.kind !== "loading") {
                  setStatus({ kind: "idle" });
                }
              }}
              disabled={status.kind === "loading"}
            />
            <button type="submit" disabled={status.kind === "loading"}>
              {status.kind === "loading" ? t.buttonLoading : t.button}
            </button>
          </form>

          <div
            className={
              "status " +
              (status.kind === "ok" ? "ok" : status.kind === "err" ? "err" : "")
            }
            role="status"
            aria-live="polite"
          >
            {status.kind === "ok" && status.message}
            {status.kind === "err" && status.message}
            {status.kind === "idle" && " "}
            {status.kind === "loading" && t.transmitting}
          </div>
        </div>
      </section>

      <footer className="bottom-bar" aria-label="broadcast footer">
        <span>//SIGNAL WEAK//</span>
        <span>BROADCAST WILL RESUME SHORTLY</span>
      </footer>

      <p
        className="footnote"
        style={{
          padding: "18px 12px",
          borderTop: "1px dashed var(--fg-mute)",
        }}
      >
        Content warning: PHEN-228 is classified cognito-hazardous. Prolonged
        exposure to broadcast recordings has been linked to persistent auditory
        presence and non-consensual companionship. Viewer discretion is strongly
        advised.
      </p>
    </main>
  );
}
