"use client";

import { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  CarFront,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";

type Props = {
  initialCar: string;
  initialPrice: string;
  source: string;
};

const questions = [
  {
    title: "Vrei această mașină în rate fără avans?",
    options: ["Da, doresc să o cumpăr în rate", "Vreau mai multe informații"],
  },
  {
    title: "Ești salariat sau pensionar?",
    options: ["Salariat", "Pensionar", "Altă situație"],
  },
  {
    title: "Alte rate mai ai?",
    options: ["Nu am alte rate", "Da, am o rată", "Da, am mai multe rate"],
  },
  {
    title: "Ești în Biroul de Credit?",
    options: ["Nu", "Da", "Nu știu"],
  },
  {
    title: "Când vrei să primești mașina?",
    options: [
      "Cât mai repede",
      "În următoarele 2 săptămâni",
      "În următoarea lună",
      "Doar mă interesez momentan",
    ],
  },
];

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

export default function RateFaraAvansForm({
  initialCar,
  initialPrice,
  source,
}: Props) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  // Mașina și prețul pot fi preluate din link, dar nu sunt afișate ca opțiuni în formular.
  const [car] = useState(initialCar);
  const [price] = useState(initialPrice);
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState("");

  const progress = useMemo(
    () => Math.round(((step + 1) / 7) * 100),
    [step]
  );

  const choose = (value: string) => {
    setAnswers((current) => {
      const next = [...current];
      next[step] = value;
      return next;
    });
    setErrors("");
  };

  const validateContactDetails = () => {
    if (!name.trim() || !phone.trim() || !email.trim()) {
      setErrors("Completează numele, numărul de telefon și adresa de email.");
      return false;
    }

    const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
    if (!emailIsValid) {
      setErrors("Introdu o adresă de email validă.");
      return false;
    }

    if (!consent) {
      setErrors("Bifează confirmarea privind informarea și contactarea.");
      return false;
    }

    return true;
  };

  const sendWhatsApp = () => {
    if (!validateContactDetails()) return;

    const message = [
      "🚗 SOLICITARE RATE FĂRĂ AVANS – COSRAM AUTO",
      "",
      `Mașina dorită: ${car.trim() || "Nu a fost specificată"}`,
      `Preț afișat: ${price.trim() || "Nespecificat"}`,
      "",
      ...questions.map(
        (question, index) =>
          `${index + 1}. ${question.title}\n${answers[index] || "—"}`
      ),
      "",
      `Nume și prenume: ${name.trim()}`,
      `Telefon: ${phone.trim()}`,
      `Email: ${email.trim()}`,
      `Sursă: ${source}`,
      `Pagină: ${typeof window !== "undefined" ? window.location.href : ""}`,
      "",
      "Doresc să fiu contactat în legătură cu această solicitare.",
    ].join("\n");

    if (typeof window !== "undefined" && window.fbq) {
      window.fbq("track", "Lead", {
        content_name: car.trim() || "Solicitare rate fără avans",
        content_category: "Finanțare auto",
        currency: "EUR",
        lead_type: "RateFaraAvans_WhatsApp",
      });
      window.fbq("track", "Contact", {
        contact_type: "RateFaraAvans_WhatsApp",
      });
    }

    const whatsappUrl = `https://wa.me/40773865488?text=${encodeURIComponent(
      message
    )}`;
    window.location.href = whatsappUrl;
  };

  return (
    <div className="mx-auto w-full max-w-[620px]">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c8102e] text-white">
            <CarFront size={22} />
          </div>
          <div>
            <p className="font-[family-name:var(--font-syne)] text-lg font-extrabold tracking-tight text-[#151515]">
              COSRAM AUTO
            </p>
            <p className="text-xs text-gray-500">Solicitare finanțare auto</p>
          </div>
        </div>
        <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-600 shadow-sm">
          Fără avans
        </span>
      </div>

      <section className="overflow-hidden rounded-[26px] border border-gray-200 bg-white shadow-[0_18px_60px_rgba(15,23,42,0.09)]">
        <div className="bg-[#151515] px-6 py-7 text-white sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-white/60">
            Cerere online
          </p>
          <h1 className="mt-2 font-[family-name:var(--font-syne)] text-2xl font-extrabold leading-tight sm:text-3xl">
            Mașina dorită, în rate fără avans
          </h1>
          <p className="mt-2 max-w-md text-sm leading-6 text-white/70">
            Răspunde la câteva întrebări. La final, trimiți solicitarea direct
            pe WhatsApp.
          </p>
        </div>

        <div className="px-5 py-6 sm:px-8 sm:py-8">
          <div className="mb-7">
            <div className="mb-2 flex items-center justify-between text-xs font-semibold text-gray-500">
              <span>Pasul {step + 1} din 7</span>
              <span>{progress}%</span>
            </div>
            <div className="h-1.5 overflow-hidden rounded-full bg-gray-100">
              <div
                className="h-full rounded-full bg-[#c8102e] transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {step < 5 ? (
            <div>
              <h2 className="mb-5 font-[family-name:var(--font-syne)] text-xl font-bold leading-snug text-[#171717] sm:text-2xl">
                {questions[step].title}
              </h2>
              <div className="space-y-3">
                {questions[step].options.map((option) => {
                  const selected = answers[step] === option;

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => choose(option)}
                      className={`flex w-full items-center justify-between rounded-xl border px-4 py-4 text-left text-sm font-semibold transition ${
                        selected
                          ? "border-[#c8102e] bg-[#fff5f6] text-[#a20d25]"
                          : "border-gray-200 bg-white text-gray-800 hover:border-gray-400"
                      }`}
                    >
                      <span>{option}</span>
                      {selected ? (
                        <CheckCircle2
                          size={20}
                          className="shrink-0 text-[#c8102e]"
                        />
                      ) : (
                        <span className="h-5 w-5 shrink-0 rounded-full border border-gray-300" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ) : step === 5 ? (
            <div>
              <h2 className="mb-2 font-[family-name:var(--font-syne)] text-xl font-bold text-[#171717] sm:text-2xl">
                Cum te putem contacta?
              </h2>
              <p className="mb-5 text-sm text-gray-500">
                Completează datele pentru ca echipa COSRAM Auto să poată reveni
                cu detalii.
              </p>

              <div className="space-y-4">
                <label className="block text-sm font-semibold text-gray-700">
                  Nume și prenume
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    autoComplete="name"
                    placeholder="Numele tău"
                    className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#c8102e]"
                  />
                </label>

                <label className="block text-sm font-semibold text-gray-700">
                  Număr de telefon
                  <input
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    autoComplete="tel"
                    inputMode="tel"
                    type="tel"
                    placeholder="07xx xxx xxx"
                    className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#c8102e]"
                  />
                </label>

                <label className="block text-sm font-semibold text-gray-700">
                  Adresă de email
                  <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    autoComplete="email"
                    inputMode="email"
                    type="email"
                    placeholder="exemplu@email.com"
                    className="mt-2 w-full rounded-xl border border-gray-200 px-4 py-3 text-sm outline-none focus:border-[#c8102e]"
                  />
                </label>

                <label className="flex items-start gap-3 text-xs leading-5 text-gray-600">
                  <input
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    className="mt-1 h-4 w-4 accent-[#c8102e]"
                  />
                  <span>
                    Confirm că am citit{" "}
                    <a
                      href="/politica-de-confidentialitate"
                      target="_blank"
                      rel="noreferrer"
                      className="font-semibold underline"
                    >
                      Politica de confidențialitate
                    </a>{" "}
                    și solicit să fiu contactat în legătură cu cererea mea.
                  </span>
                </label>
              </div>
            </div>
          ) : (
            <div>
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-green-50 text-green-600">
                <MessageCircle size={25} />
              </div>
              <h2 className="font-[family-name:var(--font-syne)] text-xl font-bold text-[#171717] sm:text-2xl">
                Solicitarea este gata de trimis
              </h2>
              <p className="mt-2 text-sm leading-6 text-gray-500">
                Apasă butonul de mai jos pentru a deschide WhatsApp cu
                răspunsurile completate automat.
              </p>

              <div className="mt-5 rounded-xl bg-gray-50 p-4 text-sm text-gray-700">
                {car && (
                  <p>
                    <strong>Mașină:</strong> {car}
                  </p>
                )}
                {questions.map((question, index) => (
                  <p key={question.title} className="mt-2">
                    <strong>
                      {index + 1}. {question.title}
                    </strong>
                    <br />
                    {answers[index] || "—"}
                  </p>
                ))}
                <p className="mt-2">
                  <strong>Nume și prenume:</strong> {name}
                </p>
                <p>
                  <strong>Telefon:</strong> {phone}
                </p>
                <p>
                  <strong>Email:</strong> {email}
                </p>
              </div>

              <div className="mt-5 flex items-start gap-2 text-xs leading-5 text-gray-500">
                <ShieldCheck size={17} className="mt-0.5 shrink-0" />
                Trimiterea pe WhatsApp deschide o conversație cu COSRAM Auto. Nu
                reprezintă o aprobare de finanțare.
              </div>
            </div>
          )}

          {errors && (
            <p
              role="alert"
              className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
            >
              {errors}
            </p>
          )}

          <div className="mt-7 flex gap-3">
            {step > 0 && (
              <button
                type="button"
                onClick={() => {
                  setStep((current) => current - 1);
                  setErrors("");
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 px-5 py-3 text-sm font-bold text-gray-700 hover:bg-gray-50"
              >
                <ArrowLeft size={16} /> Înapoi
              </button>
            )}

            {step < 5 ? (
              <button
                type="button"
                disabled={!answers[step]}
                onClick={() => {
                  setStep((current) => current + 1);
                  setErrors("");
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#c8102e] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#a80d26] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Continuă <ArrowRight size={16} />
              </button>
            ) : step === 5 ? (
              <button
                type="button"
                onClick={() => {
                  if (!validateContactDetails()) return;
                  setStep(6);
                  setErrors("");
                }}
                className="flex-1 rounded-full bg-[#c8102e] px-5 py-3 text-sm font-bold text-white hover:bg-[#a80d26]"
              >
                Verifică solicitarea{" "}
                <ArrowRight size={16} className="ml-1 inline" />
              </button>
            ) : (
              <button
                type="button"
                onClick={sendWhatsApp}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#1fb957]"
              >
                <MessageCircle size={19} /> Trimite pe WhatsApp
              </button>
            )}
          </div>
        </div>
      </section>

      <p className="mx-auto mt-5 max-w-lg text-center text-xs leading-5 text-gray-400">
        COSRAM Auto · Solicitarea este informativă. Eligibilitatea și condițiile
        de finanțare sunt stabilite de finanțator, după analiza dosarului.
      </p>
    </div>
  );
}
