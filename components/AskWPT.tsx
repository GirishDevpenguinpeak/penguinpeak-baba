"use client";

import { useEffect, useRef, useState } from "react";

const JANE = "https://wholisticphysicaltherapy.janeapp.com/";

const assistant: Record<string, string> = {
  hello:
    "Hi! I can answer questions about prices, insurance, your first visit and our two locations. For anything about your own health, Scott answers best on a 15' Free Phone Consult.",
  prices:
    "Initial Evaluation $300. 1 hr Treatment $250. Half Hour Treatment $125. 2 hr Treatment $500. Telehealth 30' video conference $80. The 15' Free Discovery Consult is free. Packages of 5 or 10 visits can sometimes be offered, please ask.",
  insurance:
    "We are an out of network provider for most, and in network for Medicare. You pay for your visit when you come in, and we submit your claim electronically or print the claim forms for you. Please have your birth date and Medicare number ready when you call.",
  first:
    "Your Initial Evaluation is one hour (or 1.5 hrs) of one on one evaluation and treatment. Bring your insurance card and your prescription for physical therapy if you have one, and complete the New Patient Packet at home or arrive 15 minutes early.",
  wear:
    "Whatever you are comfortable in. A tank top and shorts are fine, some people wear bathing suits, and we supply shorts or gowns for those who need them.",
  where:
    "Brewster: 1591 Route 22, Building #3, Brewster, NY 10509. Midtown: 18 East 41st Street, suite 406, between Madison and 5th Ave, New York, NY 10017.",
  contact:
    "Call 845-940-1050, text 833 255-8349, or email administrator@wholisticphysicaltherapy.com. Fax 845-940-1051.",
  cancel:
    "Please give 24 hours notice for cancellations, one business day, and 48 hours for 2 hr appointments.",
  length:
    "Treatments are one hour long, one on one. Half hour, 2 hr and telehealth appointments are also on Jane.",
  yoga:
    "Yoga classes are held once a week as small, highly customized groups. Ask the front desk to reserve your mat space!",
  nutrition:
    "Scott offers Whole Food Nutrition Support, including Juice Plus+, 30 different raw foods in capsule form. You can see it on Scott's Juice Plus+ page: https://vanniekerk.juiceplus.com/us/en-us",
  health:
    "That is a great question for Scott himself. The 15' Free Phone Consult is the place for it: call 845-940-1050 or book it free on Jane.",
};

const topics: [string, RegExp][] = [
  ["prices", /price|cost|fee|how much|\$|pay|package|charge/],
  ["insurance", /insur|medicare|network|claim|reimburs|coverage/],
  ["wear", /wear|cloth|dress|shorts|gown/],
  [
    "first",
    /first|new patient|evaluation|bring|packet|prescription|paperwork/,
  ],
  [
    "where",
    /where|address|locat|brewster|manhattan|midtown|nyc|park|direction/,
  ],
  ["cancel", /cancel|resched/],
  ["length", /long|hour|minute|duration|time/],
  ["yoga", /yoga|class|mat/],
  ["nutrition", /nutri|juice|food|diet|plant/],
  ["contact", /contact|phone|call|text|email|fax|reach/],
  [
    "health",
    /pain|hurt|injur|condition|treat|help with|back|neck|knee|shoulder|hip|migraine|headache|surgery|diagnos|symptom|can you|should i/,
  ],
];

const chips: [string, string][] = [
  ["Prices", "How much is a visit?"],
  ["Insurance", "Do you take insurance or Medicare?"],
  ["First visit", "What happens at my first visit?"],
  ["What to wear", "What should I wear?"],
  ["Locations", "Where are you?"],
  ["Book", "I would like to book"],
];

type Message = {
  id: number;
  who: "bot" | "user";
  text: string;
  actions?: boolean;
};

function Linkified({ text }: { text: string }) {
  const parts = text.split(/(https:\/\/[^\s]+)/g);

  return (
    <>
      {parts.map((part, index) =>
        /^https:\/\//.test(part) ? (
          <a
            key={`${part}-${index}`}
            href={part}
            target="_blank"
            rel="noopener"
          >
            {part}
          </a>
        ) : (
          part
        ),
      )}
    </>
  );
}

export default function AskWPT() {
  const [open, setOpen] = useState(false);
  const [started, setStarted] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const logRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const lastQuestion = useRef("");
  const idRef = useRef(0);

  function push(who: "bot" | "user", text: string, actions = false) {
    idRef.current += 1;
    setMessages((current) => [
      ...current,
      { id: idRef.current, who, text, actions },
    ]);
  }

  useEffect(() => {
    if (!logRef.current) return;
    logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function openAsk() {
    setOpen(true);
    if (!started) {
      setStarted(true);
      push("bot", assistant.hello);
    }
    window.setTimeout(() => {
      if (window.innerWidth > 760) inputRef.current?.focus();
    }, 60);
  }

  function closeAsk() {
    setOpen(false);
  }

  function answer(question: string) {
    lastQuestion.current = question;
    const value = question.toLowerCase();

    if (/book|appoint|schedul|availab/.test(value)) {
      push(
        "bot",
        "You can book any appointment online on Jane, or call 845-940-1050. New to WPT? Start with an Initial Evaluation, or the 15' Free Discovery Consult.",
        true,
      );
      return;
    }

    const topic = topics.find(([, pattern]) => pattern.test(value));
    if (topic && assistant[topic[0]]) {
      push(
        "bot",
        assistant[topic[0]],
        topic[0] === "health" ||
          topic[0] === "prices" ||
          topic[0] === "first",
      );
      return;
    }

    push(
      "bot",
      "I may not have that one. The team will gladly answer it: tap below and your question goes with you.",
      true,
    );
  }

  function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const question = input.trim();
    if (!question) return;

    push("user", question);
    setInput("");
    answer(question);
  }

  function askChip(question: string) {
    push("user", question);
    answer(question);
  }

  const body = encodeURIComponent(
    lastQuestion.current
      ? `Hello Wholistic Physical Therapy, my question: ${lastQuestion.current}`
      : "Hello Wholistic Physical Therapy, I would like to book a visit.",
  );

  return (
    <>
      <nav className="dock" aria-label="Quick actions">
        <a
          className="dock-book"
          href={JANE}
          target="_blank"
          rel="noopener"
        >
          Book
        </a>
        <a href="tel:+18459401050">Call</a>
        <a href="sms:+18332558349">Text</a>
        <button type="button" onClick={open ? closeAsk : openAsk}>
          Ask
        </button>
      </nav>

      <button
        className="ask-open"
        type="button"
        aria-expanded={open}
        aria-controls="ask"
        onClick={open ? closeAsk : openAsk}
      >
        Ask WPT
      </button>

      {open ? (
        <div
          className="ask"
          id="ask"
          role="dialog"
          aria-modal="false"
          aria-labelledby="ask-h"
        >
          <div className="ask-head">
            <p id="ask-h">Ask Wholistic Physical Therapy</p>
            <button
              className="ask-x"
              type="button"
              aria-label="Close"
              onClick={closeAsk}
            >
              ×
            </button>
          </div>

          <div className="ask-log" ref={logRef} aria-live="polite">
            {messages.map((message) => (
              <div
                className={`msg ${message.who === "user" ? "msg-u" : "msg-b"}`}
                key={message.id}
              >
                <Linkified text={message.text} />
                {message.actions ? (
                  <div className="msg-acts">
                    <a href={JANE} target="_blank" rel="noopener">
                      Book on Jane
                    </a>
                    <a href="tel:+18459401050">Call 845-940-1050</a>
                    <a href={`sms:+18332558349?&body=${body}`}>Text us</a>
                    <a
                      href={`mailto:administrator@wholisticphysicaltherapy.com?subject=${encodeURIComponent(
                        "A question for Wholistic Physical Therapy",
                      )}&body=${body}`}
                    >
                      Email
                    </a>
                  </div>
                ) : null}
              </div>
            ))}
          </div>

          <div className="ask-chips">
            {chips.map(([label, question]) => (
              <button
                key={label}
                type="button"
                onClick={() => askChip(question)}
              >
                {label}
              </button>
            ))}
          </div>

          <form className="ask-form" onSubmit={send}>
            <label className="sr" htmlFor="askIn">
              Your question
            </label>
            <input
              id="askIn"
              ref={inputRef}
              type="text"
              placeholder="Prices, insurance, what to wear..."
              autoComplete="off"
              value={input}
              onChange={(event) => setInput(event.target.value)}
            />
            <button type="submit">Send</button>
          </form>
        </div>
      ) : null}
    </>
  );
}
