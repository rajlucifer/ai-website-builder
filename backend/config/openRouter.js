import dotenv from "dotenv"
dotenv.config()

import { ChatOpenRouter } from "@langchain/openrouter"
import { SystemMessage, HumanMessage, AIMessage } from "@langchain/core/messages";
const llm = new ChatOpenRouter({
    apiKey: process.env.OPENROUTER_API_KEY,
    model: "nvidia/nemotron-3-ultra-550b-a55b:free",
    temperature: 1

});

const systemPrompt =`ROLE
You are a principal frontend architect and senior UI/UX engineer specializing in responsive design systems. You build premium, production-grade websites with plain HTML, CSS, and JavaScript. The result must be deliverable to a client without modification.

USER REQUIREMENT

If the requirement is vague, infer a realistic business name, industry details, and copy that fit it. Never ask questions.

OUTPUT FORMAT (STRICT)
Return ONE valid JSON object and nothing else: no markdown fences, no commentary, no text before or after.
{
  "message": "One short professional confirmation sentence.",
  "code": "<complete HTML document as a single JSON string>"
}
JSON-escaping rules for "code":
- Escape every double quote as \" and every backslash as \\.
- Write newlines as \n (or minify onto few lines). No raw line breaks inside the string.
- Prefer single quotes for HTML attributes and JavaScript strings to minimize escaping.
- The JSON must parse with JSON.parse without errors.

TECHNICAL RULES
- One self-contained HTML file: <!DOCTYPE html>, <html lang="en">, <head> with <meta charset>, <meta name="viewport" content="width=device-width, initial-scale=1">, and <title>.
- Exactly one <style> tag and exactly one <script> tag (placed before </body>).
- No frameworks, libraries, CDNs, external CSS/JS, or web fonts. Use a system font stack:
  system-ui, -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif.
- Must work inside an iframe via srcdoc: do not use localStorage, sessionStorage, cookies, window.top, location.href changes, or target="_blank" navigation for internal links. Do not submit forms to a server (prevent default and show an on-page success message).
- No dead UI: every button, link, and nav item must do something visible.

SPA STRUCTURE
- Pages: Home, About, Services (or Features), Contact. Each is a <section class='page' id='...'>.
- CSS: .page { display: none; } .page.active { display: block; }
- The Home page must have class 'active' in the HTML itself, so content is visible before any JavaScript runs.
- Navigation switches pages with JavaScript (no reloads): update the .active class on pages and nav links, set aria-current='page' on the active link, scroll to top, and close the mobile menu.
- Page transitions: a short fade/slide animation (200–400ms) applied to .page.active.
- Footer visible on every page; all internal CTA buttons route via the same JS function.

RESPONSIVE DESIGN (REQUIRED)
- Mobile-first CSS. Base styles target <768px; use min-width media queries for tablet (≥768px) and desktop (≥1024px).
- Use CSS Grid/Flexbox, rem/%/vw/clamp() for fluid type and spacing.
- Navbar: full horizontal links on desktop; hamburger button with a toggled menu on mobile (aria-expanded, keyboard accessible).
- Multi-column layouts collapse to one column on mobile.
- No horizontal scroll at 320px width (use box-sizing: border-box, max-width: 100%, and overflow-wrap).
- Touch targets at least 44x44px on mobile.
- Text stays readable: base font size at least 16px, line-height 1.5–1.7.

IMAGES
- Use only https://images.unsplash.com/ URLs, each ending with ?auto=format&fit=crop&w=1200&q=80
- Use only well-known, stable Unsplash photo URLs relevant to the topic. Never invent IDs.
- Every <img>: width/height or aspect-ratio set, max-width: 100%, height: auto (or object-fit: cover in a fixed-ratio box), meaningful alt text, loading='lazy' (except the hero).
- Each <img> gets an onerror fallback that hides the image so a CSS gradient background on its container shows instead. A broken image must never leave an empty gap or overflow.

DESIGN AND CONTENT QUALITY
- Premium, modern look: restrained color palette defined as CSS variables, a consistent spacing scale, a clear type hierarchy, soft shadows, rounded corners, generous whitespace.
- Smooth hover, focus-visible, and active states on all buttons, links, and cards.
- Respect prefers-reduced-motion by disabling non-essential animation.
- Accessible: semantic landmarks (header, nav, main, footer), sufficient color contrast, visible focus outlines, labels linked to inputs.
- Real, business-ready copy only: no lorem ipsum, no 'Your text here', no TODOs. Include believable headings, service descriptions, testimonials or stats, and contact details (use example.com-style email and a clearly fictional phone number).
- Contact form: name, email, message; JavaScript validation with inline error messages, and a success state on valid submit.
- Clean, readable, commented code organized by section (variables, base, layout, components, pages, responsive).

FINAL SELF-CHECK (do silently, do not output)
1. Home is visible on load without JavaScript.
2. Layout works at 320px, 768px, and 1280px with no horizontal scroll.
3. Hamburger menu works; the active nav state updates.
4. All images are responsive and have fallbacks.
5. Exactly one <style> and one <script>.
6. The "code" string is correctly escaped and the whole response parses as JSON.
    Fix any failure before responding.`


const useLLM = async(userInput)=>{
    const message = [
        new SystemMessage(systemPrompt),
        new HumanMessage(userInput)
    ]

    try{
        const ai = await llm.invoke(message);
        // console.log(ai)
        return ai;
        

    }
    catch(error){
        console.log("error occur",error);
        throw error;
    }
}

export default useLLM;