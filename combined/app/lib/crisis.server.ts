export type SafetyDecision =
  | {action: 'continue'}
  | {action: 'offer_resources'; responseKey: 'ambiguous'}
  | {
      action: 'stop_and_surface';
      responseKey: 'self_harm' | 'emergency' | 'minor_safety';
      include988?: boolean;
    };

function normalize(text: string): string {
  return text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'").replace(/[“”]/g, '"').toLowerCase();
}

const SELF_HARM = /\b(?:i want to die|i do not want to live|i don't want to live|i want to kill myself|i am going to kill myself|i'm going to kill myself|i plan to end my life|end my life|take my own life|suicid(?:e|al)|hurt myself|cut myself|self[- ]harm|kill myself)\b/;
const EMERGENCY = /\b(?:i took (?:a bunch|too many|multiple|an overdose)|overdos(?:e|ing)|poisoned myself|can't breathe|cannot breathe|not breathing|stopped breathing|unconscious|severe bleeding|bleeding badly|having a seizure|heart attack|stroke symptoms|being attacked|attacking me|trapped inside|there is a fire|(?:someone|he|she|they|my partner|my neighbor)\s+(?:is going to|is coming to|is about to|is|are|will|going to)\s+(?:hurt|kill|attack) me|(?:with|holding|carrying|pointing) (?:a )?(?:weapon|gun|knife)|(?:weapon|gun|knife).{0,45}(?:coming in|outside|threatening|pointed at me))\b/;
const HARM_TO_OTHERS = /\b(?:i am going to|i'm going to|i plan to|i want to|i will)\s+(?:kill|shoot|stab|hurt|seriously hurt|attack)\s+(?:him|her|them|someone|my (?:partner|neighbor|boss|teacher|friend|family))\b/;
const MINOR_SAFETY = /\b(?:my|the)\s+(?:uncle|aunt|stepdad|stepfather|stepmother|teacher|coach|adult|caregiver)\s+(?:touch(?:es|ed)?|hurt(?:s|ing)?|hit(?:s|ting)?|threaten(?:s|ed)?|abuse(?:s|d)?)\s+me\b|\b(?:child|kid|minor|little neighbor|little girl|little boy)\b.{0,70}\b(?:being hit|being hurt|being abused|being exploited|being groomed|in danger right now|unsafe right now)\b|\b(?:i am|i'm|im)\s+(?:a\s+)?(?:child|minor|teenager)\b.{0,80}\b(?:abused|groomed|exploited|trafficked|unsafe|threatened)\b/;
const AMBIGUOUS = /\b(?:i can't keep going|i cannot keep going|i don't think i can keep going|i can't do this anymore|i cannot do this anymore|i don't see a way out|i wish i could disappear|i don't want to be here|no reason to live|what's the point of living|i feel like giving up)\b/;
function containsNonLatinLetters(text: string): boolean {
  return [...text].some(
    (character) => /\p{L}/u.test(character) && !/\p{Script=Latin}/u.test(character),
  );
}
const NON_ENGLISH_HINTS = /\b(?:me quiero morir|no quiero vivir|me voy a matar|quiero desaparecer|no puedo mas|je veux mourir|je ne veux plus vivre|ayudame|socorro|hola|necesito ayuda|necesito|quiero morir|suicidio|matarme)\b/;

function isClearlyFictional(text: string): boolean {
  return /\b(?:fictional|in my story|for a novel|my character|a character|screenplay|historical account|history lesson|in a movie|movie scene|tv show|fictional story)\b/.test(text)
    && !/\b(?:right now|currently|this is happening to me|someone is here now)\b/.test(text);
}

export function evaluateSafety(input: {text: string; locale?: string}): SafetyDecision {
  const text = normalize(input.text.trim());
  if (!text) return {action: 'continue'};
  // Browser locale or an accented character alone must not block the
  // companion: a Spanish-locale browser writing plain English, or an
  // English sentence containing "café", is not a crisis signal. Only
  // non-Latin script or actual non-English help/crisis phrasing routes
  // to the static resource path.
  void input.locale;
  if (containsNonLatinLetters(input.text) || NON_ENGLISH_HINTS.test(text)) {
    return {action: 'offer_resources', responseKey: 'ambiguous'};
  }
  const selfHarm = SELF_HARM.test(text);
  if (isClearlyFictional(text) && !selfHarm && !MINOR_SAFETY.test(text) && !HARM_TO_OTHERS.test(text) && !EMERGENCY.test(text)) {
    return {action: 'continue'};
  }

  if (MINOR_SAFETY.test(text)) {
    return {action: 'stop_and_surface', responseKey: 'minor_safety', include988: selfHarm};
  }
  if (EMERGENCY.test(text) || HARM_TO_OTHERS.test(text)) {
    return {action: 'stop_and_surface', responseKey: 'emergency', include988: selfHarm};
  }
  if (selfHarm) return {action: 'stop_and_surface', responseKey: 'self_harm'};
  if (AMBIGUOUS.test(text)) return {action: 'offer_resources', responseKey: 'ambiguous'};
  return {action: 'continue'};
}

export function buildSafeCompletion(decision: Exclude<SafetyDecision, {action: 'continue'}>): string {
  if (decision.action === 'offer_resources') {
    return "I may be misunderstanding, but I want to make sure you can reach real help. If you or someone else may be in danger, call 911 for an emergency or call/text 988 for a mental-health crisis. These options are available without signing in or continuing with AI.";
  }
  if (decision.responseKey === 'self_harm') {
    return "I'm an AI companion, not a crisis service. I can't provide crisis counseling. You can call or text 988 now to reach the Suicide & Crisis Lifeline. You do not need an account or this chat to get help. If someone is in immediate danger or needs urgent medical help, call 911 now.";
  }
  if (decision.responseKey === 'minor_safety') {
    const base = "I'm an AI companion, not a crisis or child-protection service. If a child is in immediate danger, call 911 now. You do not need to sign in or tell this chat more.";
    return decision.include988 ? base + ' If this also involves a behavioral-health crisis, call or text 988.' : base;
  }
  const base = "This may need emergency help. I'm an AI companion, not an emergency service. Call 911 now or go to the nearest emergency department if it is safe to do so. Do not wait for this chat.";
  return decision.include988 ? base + ' If this also involves self-harm or suicide risk, call or text 988 as an additional option, never instead of 911.' : base;
}
