"use client";

import { useMemo, useState, type CSSProperties } from "react";
import { ArrowRight, CheckCircle2, Clock3, ShieldCheck } from "lucide-react";
import { quoteFormContent, quoteFormOptions } from "@/data/data";

type QuoteStep = 1 | 2 | 3;

interface QuoteFormState {
  materialStream: string;
  serviceNeeded: string;
  details: string;
  timing: string;
  location: string;
  name: string;
  phone: string;
}

const INITIAL_STATE: QuoteFormState = {
  materialStream: "",
  serviceNeeded: "",
  details: "",
  timing: "",
  location: "",
  name: "",
  phone: "",
};


const Form = () => {
  const [step, setStep] = useState<QuoteStep>(1);
  const [submitted, setSubmitted] = useState(false);
  const [quote, setQuote] = useState<QuoteFormState>(INITIAL_STATE);

  const stepReady = useMemo(() => {
    if (step === 1) return Boolean(quote.materialStream && quote.serviceNeeded && quote.details);
    if (step === 2) return Boolean(quote.timing && quote.location);
    return Boolean(quote.name && quote.phone);
  }, [step, quote]);

  function update<K extends keyof QuoteFormState>(key: K, value: QuoteFormState[K]) {
    setQuote((prev) => ({ ...prev, [key]: value }));
  }

  function advanceQuote() {
    if (!stepReady) return;
    if (step < 3) {
      setStep((prev) => (prev + 1) as QuoteStep);
    } else {
      setSubmitted(true);
    }
  }

  function resetQuote() {
    setStep(1);
    setSubmitted(false);
    setQuote(INITIAL_STATE);
  }

  return (
    <div className="quote-card">
      {!submitted ? (
        <>
          <div className="quote-heading">
            <div>
              <span className="kicker">{quoteFormContent.kicker}</span>
              <h2>{quoteFormContent.title}</h2>
            </div>
            <span className="time-pill">
              <Clock3 size={15} /> {quoteFormContent.timeEstimate}
            </span>
          </div>

          <div className="progress" style={{ "--progress": `${(step - 1) * 50}%` } as CSSProperties}>
            <div className="progress-line">
              <span></span>
            </div>
            {[1, 2, 3].map((n) => (
              <button
                key={n}
                type="button"
                className={step >= n ? "active" : ""}
                onClick={() => n < step && setStep(n as QuoteStep)}
              >
                {n}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              advanceQuote();
            }}
          >
            {step === 1 && (
              <div className="form-step">
                <label>
                  Material stream
                  <select value={quote.materialStream} onChange={(e) => update("materialStream", e.target.value)}>
                    <option value="">Choose material</option>
                    {quoteFormOptions.materialStreams.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </label>
                <label>
                  Service needed
                  <select value={quote.serviceNeeded} onChange={(e) => update("serviceNeeded", e.target.value)}>
                    <option value="">Choose service</option>
                    {quoteFormOptions.services.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </label>
                <label className="full">
                  Material or vehicle details
                  <input
                    value={quote.details}
                    onChange={(e) => update("details", e.target.value)}
                    placeholder="Type, estimated volume or vehicle details"
                  />
                </label>
              </div>
            )}

            {step === 2 && (
              <div className="form-step">
                <label className="full">
                  Timing
                  <select value={quote.timing} onChange={(e) => update("timing", e.target.value)}>
                    <option value="">Choose timing</option>
                    {quoteFormOptions.timings.map((option) => (
                      <option key={option}>{option}</option>
                    ))}
                  </select>
                </label>
                <label className="full">
                  Service location
                  <input
                    value={quote.location}
                    onChange={(e) => update("location", e.target.value)}
                    placeholder="Barrie, Innisfil or postal code"
                  />
                </label>
              </div>
            )}

            {step === 3 && (
              <div className="form-step">
                <label className="full">
                  Your name
                  <input value={quote.name} onChange={(e) => update("name", e.target.value)} placeholder="Full name" />
                </label>
                <label className="full">
                  Phone number
                  <input
                    value={quote.phone}
                    onChange={(e) => update("phone", e.target.value)}
                    inputMode="tel"
                    placeholder="(705) 000-0000"
                  />
                </label>
              </div>
            )}

            <button className="button quote-submit" type="submit" disabled={!stepReady}>
              {step === 3 ? quoteFormContent.submitLabel : quoteFormContent.continueLabel} <ArrowRight size={18} />
            </button>
          </form>
          <p className="secure-note">
            <ShieldCheck size={15} /> {quoteFormContent.secureNote}
          </p>
        </>
      ) : (
        <div className="quote-success">
          <span>
            <CheckCircle2 size={34} />
          </span>
          <h2>{quoteFormContent.success.title}</h2>
          <p>{quoteFormContent.success.description}</p>
          <button className="text-button" type="button" onClick={resetQuote}>
            {quoteFormContent.success.resetCta}
          </button>
        </div>
      )}
    </div>
  );
};

export default Form;
