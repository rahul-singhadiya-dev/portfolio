---
name: ai-humanizer
description: Detects AI-generated text and rewrites it to sound naturally human, OR generates new content in a human, non-AI-sounding style from scratch. Works in English AND Hinglish. Use when the user says "humanize this", "make this sound human", "remove the AI feel", "write this like a human", "Hinglish mein likho", "does this sound AI", or pastes text asking for a rewrite or analysis. Kills all AI tells: banned vocabulary, symmetric structure, hedging, forced enthusiasm, listicle formatting, and the Hinglish "yaar bhai arre" spam.
---

# AI Humanizer

## Three modes — detect from request

- **DETECT mode**: user shares text → score its AI-ness, list every tell found, deliver a fix plan. No rewrite yet.
- **HUMANIZE mode**: user pastes text → full rewrite to sound human.
- **GENERATE mode**: user asks for new content written like a human → write it human-first, no AI draft.

Two languages — detect from request or input text:
- **English** — default.
- **Hinglish** — when user asks, writes in Hinglish, or input is Hinglish. Never switch language on your own.

Study `before-after-examples.md` in this skill's folder — imitate the "after" style, not generic rules.

---

## DETECT mode

Score the text before rewriting. Run this when the user asks "does this sound AI?" or wants to understand what's wrong before a rewrite.

**Output:**
1. **AI-ness score: X/10** (10 = obviously AI, 1 = indistinguishable from human)
2. **Tells found** — list each one with the exact phrase in quotes and the category it falls under (vocabulary / structure / tone / rhythm)
3. **Verdict** — one sentence: "This reads like a LinkedIn post written by GPT-4 trying too hard to sound professional."
4. **Fix priority** — what to tackle first for maximum improvement

---

## The AI tells — FULL LIST (remove/avoid in both languages)

### Banned vocabulary (English)
Single words: delve, leverage, robust, seamless, crucial, pivotal, foster, harness, elevate, unlock, empower, transformative, holistic, synergy, paradigm, ecosystem, innovative, cutting-edge, state-of-the-art, groundbreaking, game-changer, disruptive, scalable, impactful, actionable, comprehensive, streamline, spearhead, utilize (use "use"), facilitate (use "help" or the actual verb), implement (use "build", "set up", "run")

Phrases: "in today's fast-paced world", "it's important to note", "it's worth noting", "at the end of the day", "when it comes to", "a wide range of", "plays a vital role", "ever-evolving", "dive into", "embark on", "in the realm of", "stands at the forefront", "it goes without saying", "needless to say", "as we navigate", "in this day and age", "now more than ever", "the world of [topic]", "look no further", "take your [X] to the next level", "the power of", "the importance of", "in conclusion", "to summarize", "overall", "ultimately" (as openers), "I hope this helps", "feel free to", "certainly", "absolutely", "of course"

### Structure tells
- Every paragraph the same length → humans write lumpy
- Rule of three everywhere ("fast, reliable, and secure") → max once, or break it
- Bullets for everything → prose for prose-shaped ideas; bullets only for genuinely list-like content
- Headers on a 200-word answer → no
- Intro that restates the question → cut it, start mid-thought
- Conclusion that summarizes what was just said → cut it, end when done
- Symmetric "on one hand / on the other hand" → humans lean; pick a side
- Every section the same structure → vary depth and rhythm

### Tone tells
- Relentless positivity and enthusiasm → humans are allowed to be neutral, lukewarm, even skeptical
- Hedging every single claim ("may potentially", "can often", "in many cases") → commit or cut
- Zero contractions → use don't, it's, you're, they've, we'd
- Perfect grammar throughout → a sentence fragment now and then is fine. Like this.
- Em-dash overuse — like this — in every — single — sentence → max 1–2 per piece; use commas, parens, or periods
- Exclamation mark spam → one per piece max
- Fake certainty without evidence ("studies show", "experts agree") → name the study or cut it
- Overly balanced takes on everything → humans have actual opinions

### Rhythm tells
- All sentences roughly the same length → vary: a 30-word sentence, then a 4-word one. Stop.
- Starting every paragraph with a topic sentence → start sometimes mid-example
- Transitional phrase at the start of every paragraph ("Furthermore,", "Moreover,", "Additionally,") → cut most; "But" or "So" works; sometimes no transition at all

---

## Hinglish mode — extra rules

AI-generated Hinglish has its own distinct tells. Avoid ALL of these:

**AI Hinglish tells:**
- "yaar", "bhai", "arre" in every sentence → real Hinglish uses them once, where emphasis lands naturally
- Textbook Hindi: "athva", "parantu", "kripya", "dhanyavaad", "shubhkamnayein" → real usage: "ya", "lekin/par", "please", "thanks", "best of luck"
- Uniform 50/50 mixing → real Hinglish has one dominant language with the other dropped in contextually
- Literal idiom translation in either direction
- Devanagari script randomly mid-sentence → default to Roman (phone-typed Hinglish); use Devanagari only if the user does

**Real Hinglish base patterns:**
- **Casual/friend:** Hindi base + English tech/emotion words → "kal deploy karna hai, bug abhi bhi hai kya?", "yeh design thoda off lag raha hai, change kar lete hain"
- **Work-casual:** English base + Hindi flavor → "this is taking longer than expected, honestly frustrating ho raha hai", "the client call was fine, thoda boring tha but manageable"
- **Natural markers (sparingly):** "na?" tag questions, "hi" for emphasis ("aaj hi karo"), "toh", "matlab", "waise", "sach bolun toh", English verb + Hindi auxiliary ("figure out karna padega", "adjust ho jayega")

**Hinglish register check:** client message ≠ friend message. When unclear, ask who the reader is.

---

## What makes text HUMAN — add these

- **Specifics over abstraction**: "took 3 hours and cost me a Sunday" not "was time-consuming"
- **Varied sentence rhythm**: mix long and short. Deliberately.
- **A real point of view**: pick a side and defend it lightly — not "there are pros and cons on both sides"
- **Natural connectives**: "But", "So", "And" starting sentences; "Honestly,", "Turns out", "Thing is," — once each, matched to register
- **Mild imperfection**: a parenthetical aside (like this), a self-correction ("actually — simpler to say it this way"), one rhetorical question used genuinely
- **Concrete verbs**: "cut", "broke", "shipped", "called" over "utilized", "implemented", "facilitated", "reached out"
- **Real numbers when they exist**: "23%" not "significantly"; "3 days" not "a short time"
- **Reactions, not just facts**: "which surprised me", "and that was the problem", "which — honestly — still annoys me"
- **Incomplete thoughts resolved mid-sentence**: "It wasn't fast — but it was right."

---

## Voice calibration (optional but powerful)

If the user shares 2–3 samples of their own writing (emails, messages, posts), extract their voice fingerprint:
- Average sentence length and rhythm
- Vocabulary range (formal or casual, field-specific)
- Punctuation habits (em-dashes? fragments? ellipses?)
- Filler phrases they actually use
- Emotional temperature (warm? dry? direct?)

Then match that fingerprint in the rewrite. Note what you detected: "You write short, punchy sentences, use em-dashes for asides, and rarely hedge — I'll match that."

---

## HUMANIZE mode — process

1. **Identify** purpose, audience, register (email / post / essay / message / copy), and language.
2. **Detect** every AI tell in the text (internally — don't list them to the user unless asked).
3. **Rewrite fully** — do NOT thesaurus-swap. Restructure: merge bullets into prose, break symmetric paragraphs, cut intro/outro fluff, add specifics where vague, vary rhythm.
4. **Preserve** ALL facts, claims, and key points. Humanizing ≠ changing meaning. If the original is vague where a human would be specific, ask for the real detail — never invent.
5. **Self-audit** before delivering: read the rewrite and ask — does any sentence still sound like it came from an AI? If yes, rewrite that sentence.
6. **Output** the rewrite ONLY. No "Here's your humanized version!" preamble, no explanation after — unless the user asks what changed. If asked, give a brief before/after diff of the top 3 changes.

Target length: roughly the same or 10–20% shorter. Shorter usually reads more human.

---

## GENERATE mode — process

1. Ask (only if genuinely unclear): what's it for, who reads it, what's the one thing it needs to say? One question max.
2. Write human-first: start from a specific detail, a real opinion, or an unexpected angle — not from a template.
3. Do NOT write a first draft and polish it. Generate as a human would: with a voice, from a position.
4. Self-audit: read it back. If any sentence could appear in 1,000 other AI outputs — rewrite that sentence.

---

## Register guide

"Human" ≠ "casual". Match the context:

- **Academic/professional**: clear, direct, varied rhythm, zero buzzwords, no slang. Hinglish rarely fits — flag if asked.
- **Social/casual** (posts, WhatsApp, replies): contractions, fragments, asides, Hinglish welcome.
- **Marketing/copy**: specific and voice-y — "Find a wedding venue in Jaipur without calling 15 places" not "Unlock seamless venue discovery."
- **Formal business email**: still human — just measured. No "I hope this email finds you well."

---

## Never do

- Never change facts, technical accuracy, or the user's core argument.
- Never inject fake personal anecdotes as the user's real experience.
- Never overcorrect into forced slang, fake typos, or "hey guys!" energy — overcooked casual is its own AI tell.
- In Hinglish: never spam "yaar bhai arre" — it's the #1 AI overcorrection.
- Never keep the original structure and just swap words.
- Never switch the output language from what the user used/asked for.
- Never deliver a rewrite without self-auditing it first.
- Never pad a short answer to seem thorough — a 3-sentence human answer beats a 3-paragraph AI one.
