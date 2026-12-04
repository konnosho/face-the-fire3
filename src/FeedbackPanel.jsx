import { useState } from "react";

export default function FeedbackPanel({ scenario, language, scenarioType }) {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [includeScenario, setIncludeScenario] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot — humans never see this
  const [state, setState] = useState("idle"); // idle | sending | done | error

  async function submit(e) {
    e.preventDefault();
    if (!rating || state === "sending") return;
    setState("sending");
    try {
      const r = await fetch("/api/feedback", {
        method: "POST",
        // text/plain avoids the CORS preflight that Apps Script cannot answer
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify({
          rating,
          comment,
          includeScenario,
          website,
          language,
          scenarioType,
          scenario: includeScenario ? JSON.stringify(scenario) : undefined,
        }),
      });
      if (!r.ok) throw new Error();
      setState("done");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return <div className="fb fb-done">Thank you — your feedback helps us improve the toolkit.</div>;
  }

  return (
    <form className="fb" onSubmit={submit}>
      <p className="fb-intro">We've developed this resource for the movement for free, so we'd really appreciate your feedback.</p>
      <input className="fb-hp" tabIndex={-1} autoComplete="off" aria-hidden="true"
             value={website} onChange={(e) => setWebsite(e.target.value)} />
      <div className="fb-rating" role="radiogroup" aria-label="Rating from 1 to 5">
        {[1, 2, 3, 4, 5].map((n) => (
          <button type="button" key={n}
                  className={"fb-dot" + (rating >= n ? " on" : "")}
                  aria-pressed={rating >= n} aria-label={n + " of 5"}
                  onClick={() => setRating(n)}>
            {n}
          </button>
        ))}
      </div>
      <textarea className="fb-comment" rows={3} maxLength={1000}
                placeholder="Optional comment"
                value={comment} onChange={(e) => setComment(e.target.value)} />
      <label className="fb-check">
        <input type="checkbox" checked={includeScenario}
               onChange={(e) => setIncludeScenario(e.target.checked)} />
        Also send us the scenario I generated (text only)
      </label>
      <p className="fb-privacy">If you don't tick this, we never see the scenarios you generate.</p>
      {state === "error" && <p className="fb-err">Couldn't submit just now — please try again.</p>}
      <button type="submit" className="fb-send" disabled={!rating || state === "sending"}>
        {state === "sending" ? "Sending…" : "Send feedback"}
      </button>
    </form>
  );
}
