# Product Vision — Shadeforge

## 1. Vision & Mission

### Vision Statement

A world where every Guardian looks exactly like themselves — where Destiny 2's fashion system is a creative tool for self-expression, not a source of frustration.

### Mission Statement

Shadeforge gives every Destiny 2 player an AI-powered style companion that translates their aesthetic instincts into complete, cohesive Guardian looks — then gives them a home to build, save, and share their fashion identity over time.

### Founder's Why

Ayo has lived this problem. Not as a product manager reviewing user research slides, but as a Guardian staring at a shader selection screen for twenty minutes, cycling through hundreds of options with a vague sense of wanting something "dark" or "glowy" but no framework for getting there. That frustration — specific, personal, and embarrassingly common in the D2 community — is the seed of Shadeforge.

What makes Ayo the right person to build this isn't just the lived experience of the pain. It's the combination of skills that almost never land in the same person: frontend development to build it cleanly, game design thinking to understand what makes Destiny's fashion system both rich and overwhelming, UX craft to know how to simplify without hollowing out, and enough time inside the game to know what's real and what's decoration. Most fashion tools are built by people who think the problem is information retrieval. Ayo knows it's actually about aesthetic confidence — helping players trust their own taste.

The design eye matters here as much as the engineering. Shadeforge has to be beautiful to be credible. A fashion tool that looks like a spreadsheet will never earn the trust of a community that cares deeply about visual craft. Ayo has the rare ability to build something that doesn't just function well but looks right — which in this market is the difference between a tool people use once and one they return to weekly.

### Core Values

**Clarity over completeness.** Showing a Guardian 500 shaders is not helpful. Showing them five well-reasoned ones is. Every surface in Shadeforge should ask: "Am I making this easier or harder?" If the answer is harder, cut it. This applies to UI, copy, feature set, and AI recommendations alike.

**The look is the product.** Every design decision should be evaluated by whether it makes Guardian looks more prominent, more beautiful, and more shareable. Navigation, layout, empty states, loading screens — all of it exists in service of the armor set in the center of the screen. The moment Shadeforge's UI becomes the star, something has gone wrong.

**AI as a taste-maker, not a vending machine.** The AI should have opinions. When a user describes "dark knight Hunter," the response shouldn't be a list of every dark-colored armor set — it should be a specific, curated recommendation with a point of view. The tone is knowledgeable friend, not search engine. This value should inform every AI prompt, every recommendation card, every generated description.

**Build for the player you were, not the player you are.** Ayo is deep in D2 fashion. The primary user isn't. Shadeforge should be tested against the question: "Would the version of me who felt lost six months ago find this helpful?" If it requires D2 knowledge to use, it's failing the primary user.

**Ship with soul.** Speed matters, but not at the cost of character. A feature that ships rough and generic is worse than a feature that ships a week later with personality. Shadeforge's aesthetic identity — clean, confident, Destiny-native — has to be present even in v0.1. First impressions in a fashion-adjacent product are permanent.

### Strategic Pillars

**The AI vibe-to-look loop is the product.** Every other feature — the vault, the community feed, the shader browser — exists to extend and deepen the value of that core AI experience. Never trade resources for features that don't reinforce this loop.

**Community is the moat.** In 12 months, the reason people can't leave Shadeforge won't be the AI — it will be the library of looks and the reputation they've built. Design every community feature with the question: "Does this make a user's presence here feel permanent and personal?"

**Earn trust before asking for anything.** No paywalls, no sign-up walls on core features, no aggressive prompts. The D2 community is generous when treated with respect and territorial when manipulated. Shadeforge grows by being genuinely useful, not by growth-hacking its way into people's sessions.

**Constraint is a feature.** Building solo, part-time means every decision has to earn its place. This isn't just a limitation — it's a forcing function for building something focused and excellent rather than bloated and average.

### Success Looks Like

Twelve months from now, Shadeforge has 5,000+ active monthly users who open it at least once a week before a Destiny session. It's mentioned in r/DestinyFashion threads the way DIM is mentioned for loadout optimization — not as a novelty but as a standard part of the toolkit. Three or four notable D2 content creators have featured it in YouTube videos, driving spikes in signups that sustain a growing user base. The vault has become genuinely personal — users have 10, 20, 30 saved looks they've built over months and feel ownership over. The AI recommendations are good enough that users are sharing screenshots of their results with the caption "Shadeforge came through again." Ayo has validated a monetization model — likely premium AI style packs or an expanded vault tier — and the product is generating meaningful revenue. Most importantly, the community of fashion-obsessed Guardians feels like a real place: active, generous, and something that wouldn't exist without Shadeforge.

---

## 2. User Research

### Primary Persona

**Jordan, 26, The Overwhelmed Casual.**

Jordan plays Destiny 2 three or four times a week — enough to be invested, not enough to be deep in the fashion meta. They completed the main campaign, they have a solid collection of exotic armor, and they genuinely care about how their Hunter looks. They follow a couple of D2 content creators on YouTube and occasionally browse r/DestinyFashion when they're bored. They know what they like when they see it — "oh that's sick" — but can never articulate what they want when starting from scratch.

The transmog and shader system feels like a wall. Jordan has unlocked Synthweave for a few pieces they like, but every time they open the shader selection, the grid of hundreds of tiny colored dots is immediately paralyzing. They'll spend fifteen minutes clicking through shaders, nothing quite clicks, and eventually they just equip whatever they used before. It feels like a creative failure but they're not sure whose fault it is.

Jordan currently finds inspiration by watching YouTube fashion showcases ("Best Hunter Builds") and occasionally posts in Discord asking for shader recommendations for a specific set. The YouTube videos are fun but ephemeral — by the time Jordan gets back into the game, they've forgotten the details. The Discord advice is hit or miss and always has a "just my opinion" caveat that doesn't help Jordan trust it. They've saved maybe a dozen screenshots of looks they like in their camera roll, but there's no organization and they can never find them.

What Jordan really wants is to feel like they have a style. Not just a good-looking Guardian, but a consistent aesthetic identity they can point to. The emotional job is about confidence, not just information.

Jordan would switch to a new tool if it felt like it understood them — if it could translate a vague feeling into specific, actionable choices without making them do all the mental work themselves. They're not looking for more options. They're looking for fewer, better options with a reason attached.

### Secondary Personas

**Alex, 29, The Fashion Obsessive.** Alex has spent hundreds of hours on Guardian fashion. They have a spreadsheet of shader combinations they've tested, a folder of organized screenshots by class and armor set, and strong opinions about which shaders belong on which textures. They're not looking for guidance — they're looking for tools. Shadeforge appeals to Alex as a portfolio platform and an organizational system. They'll use the AI occasionally for inspiration but mostly build manually with precision. Alex becomes Shadeforge's most valuable community contributor — their shared looks raise the quality bar for everyone.

**Sam, 31, The Content Creator.** Sam posts Guardian fashion content on Twitter and occasionally makes YouTube videos about aesthetic builds. They need somewhere professional-looking to showcase their work — somewhere better than a Reddit thread or a Twitter thread of screenshots. Shadeforge's "forge this look" feature is a direct conversion lever for Sam: they share a look, followers use the app, Shadeforge grows. Sam's incentive aligns perfectly with Shadeforge's distribution strategy. They become an ambassador without being paid one.

**Morgan, 22, The New Guardian.** Morgan just started Destiny 2, referred by a friend. They have limited armor, limited shaders, and limited context. They're a future Jordan — they'll grow into the fashion system as they play. Shadeforge can serve Morgan with beginner-accessible recommendations ("looks good with starter gear") and grow with them. Designing for Morgan's onboarding experience is a secondary priority for v1 but important for the 6-month arc.

### Jobs To Be Done

**Functional Jobs:**
- "Help me choose a complete shader set for my Hunter armor without testing 200 combinations."
- "Give me a way to save and organize my favorite Guardian looks so I don't lose them."
- "Show me what other Guardians are wearing so I can find inspiration quickly."
- "Translate an aesthetic feeling — a vibe, a mood, a reference — into specific D2 armor and shader recommendations."

**Emotional Jobs:**
- "I want to feel like I have good taste, even when I'm not sure what I'm doing."
- "I want to feel confident when I show up in-game — that my Guardian represents me."
- "I want to feel like I belong in the fashion community, even as someone who isn't deep in the meta."

**Social Jobs:**
- "I want to be the Guardian in the fireteam that everyone comments on."
- "I want to be able to say 'I built this' — to have a look that's genuinely mine."
- "I want to share something in the community that other Guardians respect and want to recreate."

### Pain Points

**1. Decision paralysis from too many options (HIGH severity, constant)**
Every shader selection is a grid of hundreds of identical-looking dots. There is no filtering by mood, color family, or aesthetic. Users either randomize, default to what they had before, or spend an unreasonable amount of time experimenting. This happens every time a player gets new armor — which is frequent in a live-service game. The consequences are a Guardian that feels generic and a player who disengages from the fashion system entirely.

**2. No way to save or organize looks (HIGH severity, frequent)**
Destiny 2 has no native outfit-saving feature. Players screenshot their favorites, save YouTube video timestamps, or just remember. Screenshots pile up in camera rolls with no context. YouTube videos go private or get deleted. Memory is unreliable. The consequence is that players repeatedly lose looks they loved and have to start over — which compounds the frustration from pain point #1.

**3. Inspiration is passive and unactionable (MEDIUM severity, frequent)**
The best fashion content — YouTube showcases, Reddit posts — shows you what looks great but provides no path from "I saw this" to "I'm wearing this." The gap between inspiration and execution is entirely manual: identify every item, find the shaders, acquire the armor pieces. Most users give up partway through. The consequence is wasted inspiration and continued reliance on luck.

**4. No vocabulary for aesthetic communication (MEDIUM severity, constant)**
Players know what they want but can't say it. "Dark but not edgy," "bright but not childish," "space military but cool." There are no established aesthetic categories in D2 fashion the way there are in real-world fashion. Without vocabulary, users can't search for what they want or communicate it to others. The consequence is that the community's collective fashion knowledge is largely untransferable.

**5. Community is scattered and impermanent (LOW-MEDIUM severity, intermittent)**
The best D2 fashion content lives across Reddit, YouTube, Twitter, and Discord with no central home. A look shared in r/DestinyFashion in 2022 is hard to find today. Creators build audiences but not libraries. The consequence is that the community's collective creative output is harder to access over time, not easier.

### Current Alternatives & Competitive Landscape

**YouTube Fashion Showcases.** Videos by creators like Aztecross, Fallout Plays, or dedicated fashion channels. They're genuinely great at showcasing what's possible and inspiring players. Where they fail: content is curated by creators, not personalized to the viewer; looks are demonstrated but hard to reproduce; videos age quickly as new armor and shaders release; no way to save a specific look for later action. Switching cost is zero — Jordan will keep watching these — but Shadeforge can serve the "now I want to do something with this inspiration" need that YouTube creates but doesn't serve.

**r/DestinyFashion and Reddit.** Active community, real fashion content, good signal-to-noise ratio in the top posts. Fails because: format is optimized for sharing, not discovery or retrieval; looks are posted in isolation without systematic tagging; no AI assistance; no personal space for saving looks. The subreddit becomes a feeder for Shadeforge, not a competitor.

**Discord Fashion Communities.** Good for asking specific questions and getting community opinions. Fails because: answers are ephemeral (chat scrolls away), advice is subjective and not AI-assisted, requires social effort to get help, no persistent record of recommendations. Shadeforge can be the "always available, never judging" alternative to waiting for Discord replies.

**Destiny Item Manager (DIM).** The most widely used D2 companion tool. Has a fashion/loadout component but it's functional, not aesthetic — it helps you manage what you have, not discover what you want. DIM is a reference point for trust and reliability in the D2 tools ecosystem. Shadeforge should aspire to DIM-level community trust but occupy a completely different use case lane.

**Do Nothing.** The most common "alternative." Players equip whatever last dropped, ignore the fashion system, and don't stress about it. This is a large portion of the D2 player base that Shadeforge can gradually activate — not by targeting them directly, but by making the entry point low enough that curiosity converts them.

### Key Assumptions to Validate

**Assumption 1: Players will describe their aesthetic in text.** We assume users can and will type something like "dark void Hunter" to initiate the AI flow. To validate: in the first week of launch, track how many users successfully complete the vibe-input → recommendation flow, and collect the actual inputs they type. Watch for users who skip the text input entirely.

**Assumption 2: The AI can make recommendations users find credible.** We assume Claude can generate armor + shader recommendations that feel specific and knowledgeable to D2 players, not generic. To validate: instrument the "Was this recommendation helpful?" signal (even just a thumbs up/down) and target >70% positive on day one. Listen for complaints about recommendations feeling wrong or off.

**Assumption 3: Players will save and return to their vault.** We assume the personal vault is sticky enough to create return visits. This is a major assumption — many tools get used once and abandoned. To validate: measure 7-day and 30-day return rates. If users save a look but never return, the vault feature isn't working as a retention hook.

**Assumption 4: Community sharing creates viral distribution.** We assume that "Forge This Look" will be shared by users on Reddit and Twitter, driving organic signups. To validate: track external referral source for first 500 users. If organic D2 community sharing isn't in the top 3 sources, the sharing mechanic needs rethinking.

**Assumption 5: Users want AI recommendations, not just a shader browser.** We assume the AI-first approach is better than a well-filtered, searchable shader/armor database. This could be wrong — maybe players want tools, not taste. To validate: A/B test the landing page between "describe your vibe" and "browse shaders" framing. See which converts better.

**Assumption 6: The Bungie API provides enough data quality for good recommendations.** We assume manifest data — item names, categories, icon URLs — is sufficient for the AI to make meaningful recommendations. It may not be, if the AI needs more semantic data about aesthetic qualities. To validate: during development, test whether the AI can distinguish between similar-looking shaders using manifest data alone, or if supplemental data (community tags, color metadata) is needed.

**Assumption 7: The D2 fashion community will trust an AI tool.** Fashion is deeply personal. Some players may resist AI-generated recommendations as inauthentic. To validate: gather qualitative feedback from 20 active r/DestinyFashion users on whether AI recommendations feel helpful or feel like they cheapen the experience.

### User Journey Map

**Awareness.** Jordan sees a screenshot shared in r/DestinyFashion or on Twitter. Someone posted their AI-generated "solar knight Titan" look from Shadeforge. The look is striking — and there's a "Forge This" link in the caption. Jordan has seen Shadeforge mentioned once before in a comment thread. Emotional state: mildly curious, low urgency.

**Consideration.** Jordan clicks the link and lands on Shadeforge. The look they came from is displayed cleanly and beautifully. There's a clear input prompt: "Describe your Guardian's vibe." Jordan types something hesitant: "dark purple warlock, kind of mystical." The UI is clean — nothing overwhelming. Emotional state: cautious optimism. Friction point: will Jordan trust the recommendations, or bounce before trying?

**First Use.** Shadeforge returns a recommendation — a specific armor set, shader per slot, a short style rationale. The recommendation has a name ("Abyssal Scholar") and a color palette swatch. Jordan thinks some of it is great and one shader recommendation is off. They regenerate once and get something closer. Emotional state: surprised and engaged. This is the critical pass/fail moment.

**Magic Moment.** Jordan saves the look to their vault. It's displayed beautifully — armor set, shaders, aesthetic name, their class. For the first time, Jordan has something that feels like *their* style, not borrowed from someone else. They screenshot it to share. Emotional state: delighted, proprietary. They feel like they made something.

**Habit Formation.** Over the following two weeks, Jordan opens Shadeforge twice more — once when they get a new exotic piece and want to update their look, once when they're bored and want to browse the community feed. The vault is growing: three saved looks now, organized by class. Emotional state: settled, returning. Shadeforge is becoming part of the pre-session routine.

**Advocacy.** A month in, Jordan posts their favorite vault look in a Discord they're in. Someone asks where they got it. Jordan shares the link. "Oh this is actually sick, is it AI?" "Yeah but like, good AI." That's the Shadeforge review Ayo is building toward.

---

## 3. Product Strategy

### Product Principles

**Reduce, don't replace.** Shadeforge is not trying to replace Destiny 2's fashion system — it's trying to reduce the cognitive load of using it. Every feature should make the in-game experience easier, not compete with it. The app succeeds when it shortens the gap between "I want to look like this" and "I do look like this."

**One great recommendation beats ten mediocre ones.** The AI should return a focused, opinionated recommendation — not a sprawling list of options. Players already have too many options. Giving them three curated recommendations with clear rationale is more valuable than twenty recommendations that require the same mental work they're trying to avoid.

**Personal before social.** The vault is always more important than the feed. A user's personal library of looks is the core product — the community feed amplifies it. Design decisions that make the community feed better at the expense of the vault experience are wrong.

**Trust is earned through specificity.** Vague AI responses ("try a dark shader on the helmet") erode trust. Specific ones ("try Penumbral Shift on the helmet — it reads as dark without going full black, which would flatten the Grasps of Devour's texture detail") build it. Every AI output should contain something a user couldn't have easily Googled. This requires feeding the AI real D2 data, not generic fashion principles.

**The first minute matters most.** For a free, discovery-based product, the first 60 seconds of the user experience determines everything. The path from landing page to first AI recommendation should have zero dead ends, zero required sign-ups, and zero moments of confusion. Build the magic moment into the entry point.

**Ship opinionated, iterate informed.** Don't hedge design decisions trying to serve everyone. Build for Jordan first, sharply. The Fashion Obsessives and Creators will adapt or request specific changes. Starting opinionated is faster and produces better results than trying to be everything to everyone.

### Market Differentiation

The D2 fashion ecosystem has a gap that is obvious once you see it: there are places to be inspired and places to show off, but no place to *build*. Reddit and YouTube are publishing platforms. Discord is a conversation tool. Destiny Item Manager is an inventory manager. None of them is an active creative workspace where a player can go from "I want to look like X" to a complete, saved, shareable look in under five minutes.

Shadeforge occupies that gap. The differentiation isn't just features — it's the fundamental design intent. Every alternative treats fashion as a passive activity: you consume looks, you ask questions, you get answers, and then you do the actual work alone in-game. Shadeforge makes fashion active: the AI does the synthesis work, the vault provides the permanence, and the community creates the feedback loop that makes your taste better over time.

What makes this defensible: the value compounds. A player who has 20 looks in their Shadeforge vault, an aesthetic identity they've refined over months, and a community following their profile — that player doesn't leave. The switching cost isn't technical, it's personal. Shadeforge becomes the record of their fashion history. That's a moat that a better AI or a newer shader browser can't easily breach.

### Magic Moment Design

The primary magic moment is: *user types a vibe → Shadeforge returns a complete, named look with shader recommendations → user saves it and feels like it's theirs.* This needs to happen within the first three minutes of a new user's session. Everything in the MVP is designed to make this happen as fast as possible.

For this moment to work reliably, four things must be true in the product. First, the text input must be friction-free and inviting — not a form field but a genuine "describe your vibe" prompt that feels creative. Second, the AI recommendation must return fast (under 5 seconds) and look complete (armor set, per-slot shaders, a name, a brief rationale). Third, the save-to-vault action must be one click with immediate visual confirmation — the look appears in the vault instantly, beautifully displayed. Fourth, the recommendation must be specific enough to feel knowledgeable — generic outputs break the magic.

The secondary magic moments (save to vault, browse and remix community looks) are reachable in v1 but depend on the primary magic moment working. Don't invest in the community feed until the vibe-to-look loop is reliable. The magic moment is also the product's most shareable moment — "look what this AI gave me" is a natural social action. Design the recommendation output card to be screenshot-ready from day one.

### MVP Definition

**AI Vibe-to-Look Engine.** The core feature. User inputs a free-text vibe description; Claude queries the D2 manifest and returns a recommended armor set per class, shader recommendations per slot, a look name, a 2–3 sentence style rationale, and a color palette preview. Done means: works reliably for all three classes, produces specific recommendations (named armor pieces and shaders, not categories), returns in under 5 seconds, and has a one-click save to vault.

**Personal Style Vault.** User's saved looks, displayed as cards organized by Guardian class. Each card shows armor set preview, shader swatches, look name, and date saved. Done means: users can save, view, rename, and delete looks. Vault persists across sessions (requires auth). Minimum viable organization: filter by class.

**Basic Community Feed.** A public feed of looks shared by other users. Each look card shows the Guardian class, aesthetic name, and armor/shader preview. A "Forge This" button adds the look to the user's queue to try next. Done means: users can browse 20–50 shared looks, see enough detail to evaluate them, and one-click to save a remixed version to their own vault.

**Bungie API Manifest Integration.** Real armor set and shader data powering all recommendations. Done means: manifest cached in Convex, searchable by item name and category, icons served correctly, updated on a weekly schedule.

**User Authentication.** Clerk-powered sign-in with Discord (primary) and Google (secondary). Done means: users can sign up, sign in, have a persistent vault and profile, and share looks attributed to their username.

### Explicitly Out of Scope

**In-game loadout sync / OAuth with Bungie.** Connecting to a user's actual Bungie account to see what they own, apply loadouts, or sync their in-game appearance is technically possible via the Bungie OAuth API but represents a significant security, compliance, and complexity jump. It would double the MVP timeline. Shadeforge v1 recommends looks regardless of ownership — if a user doesn't own a piece, they're inspired to get it. Reconsider at 6 months when the core loop is validated.

**Native mobile app.** The web app is fully responsive and will work on mobile browsers. A native iOS/Android app adds significant build time, app store overhead, and maintenance burden that a solo part-time founder cannot absorb in v1. Reconsider at 12 months or when mobile usage exceeds 40% of sessions.

**Creator monetization / tipping.** Letting community members monetize their shared looks (tips, featured slots) is appealing and aligns with the long-term model. It introduces payment infrastructure, fraud risk, and community management complexity that belongs in Phase 3+. Reconsider at 6 months.

**AI look generation with visual rendering.** Generating an actual image of the Guardian wearing the look (via generative AI) would be spectacular. It also requires Bungie asset licensing, significant compute cost, and complex 3D rendering that is out of scope for v1. Reconsider at 12 months when the product has revenue to support it.

**Shader inventory tracking.** Letting users flag which shaders they own and filtering recommendations accordingly is highly requested in fashion communities. It requires either Bungie OAuth (see above) or manual input that is tedious. Reconsider in Phase 2 as a manual "I own this" flag system.

### Feature Priority (MoSCoW)

**Must Have:**
- AI vibe-to-look recommendation engine
- Per-slot shader recommendations with named shaders
- Save look to personal vault
- Basic vault display by class
- Bungie API manifest integration
- User authentication (Discord, Google)
- Basic community feed (view + Forge This)
- Mobile-responsive layout

**Should Have:**
- Look naming (user can rename AI-generated name)
- Color palette preview per look
- Style rationale copy per recommendation
- Filter vault by class
- Look sharing (generate shareable link)
- Basic user profile page

**Could Have:**
- Regenerate recommendation (try again with same vibe)
- Vibe history (see past prompts)
- Aesthetic tags on looks (searchable community feed)
- Dark/light mode toggle

**Won't Have (this time):**
- Bungie OAuth / in-game sync
- Native mobile app
- Creator monetization
- AI image generation of Guardian looks
- Shader ownership tracking
- In-app social (follows, likes, comments)

### Core User Flows

**Flow 1: Vibe to Vault (Primary)**
Trigger: User arrives at homepage with a look in mind.
1. User reads the prompt: "Describe your Guardian's vibe."
2. User types their aesthetic description (e.g. "corrupted solar titan, warm but dangerous").
3. User selects their Guardian class (Hunter / Warlock / Titan).
4. Shadeforge AI returns: a named look ("Cinder Warden"), armor set recommendations by slot, shader per slot, 2-sentence rationale, color palette swatch.
5. User reviews the recommendation. They like it.
6. User clicks "Save to Vault."
7. Look appears in vault instantly. User sees their vault with the new look.
Success criteria: User completes flow in under 3 minutes. Recommendation feels specific and knowledgeable. Vault save is instant and visually satisfying.

**Flow 2: Community Discovery to Vault (Secondary)**
Trigger: User is browsing the community feed without a specific vibe in mind.
1. User scrolls the community feed.
2. They see a look that catches their eye — "Abyssal Stalker" by user @wraithstyle.
3. They click into the look for more detail — full armor set, all shaders, rationale.
4. They click "Forge This Look."
5. The look is saved to their vault tagged as "Forged from @wraithstyle."
6. Optional: user tweaks the look by regenerating with a modified vibe input.
Success criteria: Flow from feed to saved look in under 60 seconds. Original creator attribution is preserved. Variant generation from forged look works correctly.

**Flow 3: Vault Management (Tertiary)**
Trigger: User returns to Shadeforge before a gaming session.
1. User opens their vault.
2. They have 8 saved looks across 3 classes.
3. They select their Hunter look for tonight.
4. They review the armor and shader list to recreate in-game.
5. They mark the look as their "active" look.
Success criteria: User finds the right look within 20 seconds. All item names are accurate and match in-game. No dead-end states.

### Success Metrics

**Primary Metric: Weekly Active Users (WAU).**
The one number that matters. Shadeforge is a recurring-use tool — users should come back every week or two before a session. A high DAU but low WAU means novelty, not habit.
- Good at 90 days: 300 WAU
- Great at 90 days: 750 WAU

**Secondary Metrics:**
- **Vibe-to-Vault conversion rate:** % of users who complete the full vibe → recommendation → save flow in their first session. Good: >40%. Great: >65%.
- **Vault saves per active user:** Average number of looks saved. Low numbers mean the vault isn't sticky. Good: 3+ looks per user at 30 days. Great: 8+.
- **Community look "Forge This" rate:** % of viewed community looks that get forged. Good: >15%. Great: >30%.
- **Organic referral rate:** % of new users who arrive via a shared look or community mention (not ads). Good: >40%. Great: >65%.

**Leading Indicators (week 1-4):**
- Completion rate of the vibe-to-look flow on first visit
- AI recommendation quality score (thumbs up/down)
- Time from sign-up to first saved look

### Risks

**Risk 1: AI recommendation quality is insufficient.** If Claude's D2-specific knowledge is shallow — if it can't distinguish between armor aesthetics or recommend the right shader for the right texture — users will lose trust quickly in a community where people know their stuff. Mitigation: supplement AI prompts with rich manifest data (item descriptions, aesthetic tags, community-sourced shader classifications). Test recommendations extensively before launch with D2 fashion community members.

**Risk 2: Bungie API rate limits or policy changes.** Bungie has changed their API terms before. Dependence on their manifest data is a real structural risk. Mitigation: cache manifest data aggressively in Convex, don't use live API calls for recommendations. Monitor Bungie dev announcements and maintain a contingency plan for manual data updates.

**Risk 3: Community skepticism about AI recommendations.** The D2 fashion community has strong opinions and some will resist AI-generated looks as "cheating" or inauthentic. This is both a real risk and an opportunity — if Ayo engages authentically, the conversation creates awareness. Mitigation: launch with genuine community engagement, not a cold product drop. Share the story. Show that the AI is a starting point, not a final answer.

**Risk 4: Solo founder timeline slippage.** Building part-time means the 90-day goal is aggressive. Life happens, scope creeps, and AI coding tools are fast but not magic. Mitigation: ruthless MVP scoping (already applied), weekly check-ins against the roadmap, a clear "minimum shippable" definition that can launch even if some Should Have features slip.

**Risk 5: Destiny 2 player decline.** Destiny 2 has seen player base fluctuations tied to content cycles. A major lull during the launch window could limit initial growth. Mitigation: time the launch around a content release or season start when player activity is high. This is the single most controllable distribution variable.

**Risk 6: DIM or Bungie themselves add fashion features.** If Bungie adds native outfit saving or a major companion app adds AI fashion, the competitive dynamic changes. Mitigation: build community and brand equity quickly. The moat is not the AI (that's replicable), it's the community library and user investment in their personal vault.

**Risk 7: The community feed creates toxicity or low-quality content.** Open community features can attract low-effort or hostile content. Mitigation: launch with community feed as view-only for new users, require X saved looks before sharing is unlocked. Basic moderation hooks in the data model from day one even if not actively used.

---

## 4. Brand Strategy

### Positioning Statement

For Destiny 2 players who care about fashion but feel overwhelmed by shaders and transmog, Shadeforge is the AI-powered style companion that turns a vague aesthetic instinct into a complete, saved Guardian look. Unlike Reddit threads and YouTube showcases that inspire without enabling, Shadeforge is where you build — where inspiration becomes ownership.

### Brand Personality

If Shadeforge were a person, they'd be the Guardian in your fireteam who always looks incredible and always knows why. They're not a fashion influencer — they don't need an audience. They're the friend with genuine taste who can look at your current set and in thirty seconds suggest exactly the shader combination you were reaching for. They know every armor set, every shader, what pairs with what and why. But they're not precious about it. They'll tell you their opinion directly — "that shader's competing with your ornament, try Penumbral Shift instead" — and they'll be right, but they'll say it like a friend, not a critic.

They dress with restraint. Their own Guardian looks clean, minimal, intentional — every element chosen rather than accumulated. They don't overdo it. They understand that simplicity is harder than complexity and they've done the work.

They never condescend. They remember what it was like to open the shader menu and feel nothing but confusion. They meet players exactly where they are.

### Voice & Tone Guide

**Voice (constant):** Knowledgeable, warm, direct, taste-forward. Shadeforge has opinions. It won't hedge. But it's never cold or superior — it's always on your side.

**Tone shifts by context:**

| Context | DO | DON'T |
|---|---|---|
| **Onboarding** | "Tell us your vibe. Dark and brooding? Radiant and solar? No wrong answers." | "Welcome to Shadeforge! Please complete your profile to get started." |
| **AI Recommendation** | "The Abyssal Scholar — a deep void build with textural contrast. Penumbral Shift on the chest reads like shadow without going flat. The Necrotic Grip pairs perfectly here." | "Here are some shader options that might work for you based on your input." |
| **Empty State (empty vault)** | "Your vault is empty — for now. Tell us a vibe and build your first look." | "You haven't saved any looks yet. Get started by creating your first outfit!" |
| **Error State** | "Something went wrong fetching that recommendation. Try again — it's worth it." | "Error 404: Resource not found. Please try again later." |
| **Success / Save** | "Saved. The [Look Name] is yours now." | "Your look has been successfully added to your collection!" |
| **Marketing Copy** | "Stop guessing. Start forging." | "Shadeforge is the ultimate AI-powered fashion companion for Destiny 2 players of all skill levels!" |

### Messaging Framework

**Tagline:** *Build your look. Own your aesthetic.*

**Homepage Headline:** *Your Guardian's style, finally figured out.*

**Value Propositions:**
1. *From vibe to full look in seconds* — Describe your aesthetic in plain words. Shadeforge's AI returns a complete armor set and shader recommendations with the reasoning behind every choice.
2. *A vault that grows with you* — Save every look you love. Organize by class. Return before every session knowing exactly what your Guardian wears and why.
3. *Built on real D2 data* — Every recommendation pulls from the live Destiny 2 manifest. Real armor. Real shaders. Nothing generic.

**Feature Descriptions:**
- **AI Style Engine:** "Describe a mood — dark knight, solar exile, void academic — and get a complete, named look with per-slot shader recommendations. The AI has opinions, and they're good ones."
- **Personal Vault:** "Your saved looks, beautifully displayed. Filter by class, name your looks, see the full armor and shader breakdown at a glance."
- **Community Forge:** "Browse looks shared by other Guardians. Find something you love, click Forge This, and it's in your vault. Give credit, take inspiration."

**Objection Handlers:**
- *"AI can't know D2 fashion the way the community does."* — "You're right that community knowledge is deep. Shadeforge is built on that knowledge — the AI is trained on real D2 data and designed to give specific, named recommendations, not generic style tips. Use it as a starting point, not a final answer."
- *"I'd rather just look on Reddit."* — "Reddit inspires. Shadeforge builds. Use both — Shadeforge is where you go when you're ready to stop scrolling and start making."

### Elevator Pitches

**5 Seconds:** "Destiny 2's AI fashion app. Describe your vibe, get a full Guardian look."

**30 Seconds:** "Shadeforge is for Destiny 2 players who care about fashion but feel lost in the shader and transmog system. You type a vibe — 'dark void Hunter' or 'solar punk Titan' — and the AI returns a complete look with armor set and shader recommendations. Save it to your personal vault. Browse what other Guardians are wearing. It's the fashion tool D2 never shipped."

**2 Minutes:** "Destiny 2 has one of the best fashion systems in gaming — thousands of armor ornaments, hundreds of shaders, deep transmog mechanics. But almost nobody feels confident using it. You open the shader selection and see a grid of three hundred tiny dots that all look the same until you equip them. You end up cycling through options for twenty minutes and defaulting to what you had before. Meanwhile, the best Guardian looks are scattered across Reddit threads and YouTube videos with no way to save them, no way to recreate them, and no way to know if they'll even look right on your class.

Shadeforge fixes that. It's an AI-powered style companion built specifically for Destiny 2. You describe your aesthetic in plain words — 'corrupted solar Titan' or 'void academic Warlock' — and the AI returns a complete look: armor set, shader per slot, a name, and a reason for every choice. It pulls from the live D2 manifest, so these are real armor pieces and real shaders, not generic suggestions.

Beyond the AI, you get a personal vault — a growing library of your saved looks, organized by class, that becomes your Guardian's style history. And a community feed where other players share their best work, with a one-click Forge This to save any look you love.

We're free to start, community-first, and launching for the D2 player who's always cared about how they look but never had the right tool to make it happen. That's a lot of Guardians."

### Competitive Differentiation Narrative

The honest state of D2 fashion tooling is this: there isn't any. There are places to be inspired — subreddits, YouTube, Discord — and there's Destiny Item Manager for inventory management. But there is no dedicated creative tool where a player can go from "I want to look like this" to a complete, saved look in under five minutes. That gap exists because building it well requires caring about both D2's specific systems and the UX of creative decision-making simultaneously. It's a narrow combination of skills that hasn't shown up in the existing ecosystem.

Shadeforge is the first product designed around the act of building — not consuming, not managing, not asking. The AI vibe-to-look engine handles the synthesis work that players currently have to do manually (or give up on). The vault creates permanence and ownership. The community layer creates compounding value. Each of these elements exists in some form elsewhere in the ecosystem, but they've never been assembled into a coherent product designed around the specific friction points of a D2 fashion player's workflow.

The differentiation deepens over time. The more looks a player saves, the more personal their vault becomes. The more the community contributes, the richer the discovery experience gets. Shadeforge's moat isn't its AI — that's replicable. Its moat is the personal investment of thousands of players who have built their fashion identity inside it.

### Brand Anti-Patterns

**Never be cluttered.** A fashion tool that looks like a settings menu fails at the job before the user clicks anything. Maximum five visual elements competing for attention on any screen. No sidebar navigation with 12 items. No modal that requires scrolling. If something needs more than one screen to explain, the design is wrong.

**Never be generic.** Generic means: copy that could apply to any app ("Welcome! Get started today!"), AI recommendations that don't name specific items, UI that could belong to a fitness app or a recipe site. Every surface of Shadeforge should be unmistakably D2 — in the vocabulary it uses, the data it references, the context it assumes.

**Never be tryhard.** The gamer aesthetic has specific failure modes: dark backgrounds with neon green accents and skull iconography, excessive use of the word "epic" or "legendary" in UI copy, aggressive use of D2 terminology that excludes newcomers. Shadeforge is Destiny-native without being a caricature. The visual language is clean and restrained. The copy knows D2 without showing off that it knows D2.

**Never be paternalistic.** Don't tell users what they should want. Don't add unsolicited warnings ("Are you sure you want this shader? It might clash with your armor!"). Don't gamify behaviors. Trust the player to know what they like and give them the best tools to pursue it.

**Never use these words:** "leverage," "synergy," "solution," "platform," "ecosystem," "utilize," "robust," "seamless," "streamline," or "game-changer." These are signals that the product has forgotten who it's talking to.

---

## 5. Design Direction

### Design Philosophy

**The armor is the canvas.** Every layout decision should make Guardian looks larger, more detailed, and more prominent. Information that doesn't support the look should be smaller, muted, or absent. This is a gallery, not a dashboard.

**Restraint is a choice, not a default.** Minimal design in Shadeforge is intentional — each element that is removed is a deliberate decision that something else matters more. Empty space is active: it frames the looks, it gives the eye somewhere to rest, it communicates confidence. This principle requires discipline. Every request to "add something" should be evaluated against: "does this make the armor look better or worse?"

**Dark canvas, lit subject.** The UI should be dark — near-black backgrounds — so that armor pieces and shaders have maximum visual impact. This isn't "gamer dark mode"; it's gallery lighting. Museums don't paint the walls bright white when they're displaying dramatic paintings.

**System consistency at every scale.** A user should be able to move from the AI recommendation card to the vault grid to a single look detail page and feel the same product. Consistent spacing, consistent type scale, consistent card behavior. Inconsistency breaks trust in a product about visual taste.

### Visual Mood

Shadeforge should feel like a high-end sneaker marketplace met a game companion app and the design was led by someone who'd never use the word "gamified." The reference products are Linear (precision, clarity, confidence), Nike SNKRS (product-led design where the thing being sold is always the star), and the shadowed, moody UI of Plex or Letterboxd's dark mode (content framed by darkness). It is not inspired by Bungie's own UI (which is excellent for a heads-up display but overwhelming as a web product) or any existing gaming companion app. It is visually restrained in a way that reads as premium and trusting.

### Color Palette

The palette is built on a near-black foundation with cool-neutral midtones and a single warm accent. The absence of color in the UI creates maximum contrast for the vibrant shaders and armor icons that are the actual content.

| Role | Name | Hex | CSS Variable | Tailwind Config | When to use |
|---|---|---|---|---|---|
| Background | Void | `#0A0A0F` | `--color-bg` | `bg-void` | App background, page base |
| Surface | Deep | `#13131A` | `--color-surface` | `bg-deep` | Cards, panels, sidebars |
| Surface Raised | Lift | `#1C1C26` | `--color-surface-raised` | `bg-lift` | Hover states, elevated cards |
| Border | Edge | `#2A2A38` | `--color-border` | `border-edge` | Card borders, dividers |
| Text Primary | Ghost White | `#F0F0F5` | `--color-text-primary` | `text-ghost` | Headings, primary content |
| Text Secondary | Mist | `#8A8A9A` | `--color-text-secondary` | `text-mist` | Labels, metadata, secondary |
| Text Tertiary | Fade | `#55556A` | `--color-text-tertiary` | `text-fade` | Disabled, placeholder |
| Accent | Forge | `#E8825A` | `--color-accent` | `text-forge` | CTAs, active states, highlights |
| Accent Hover | Ember | `#F0956D` | `--color-accent-hover` | `text-ember` | Hover on accent elements |
| Success | Radiant | `#5DB87A` | `--color-success` | `text-radiant` | Saved confirmation, positive states |
| Warning | Solar | `#E8B45A` | `--color-warning` | `text-solar` | Caution states |
| Error | Crimson | `#E05A5A` | `--color-error` | `text-crimson` | Error messages, destructive actions |

Dark mode is the primary mode. A light mode is explicitly out of scope for v1.

### Typography

**Heading Font: Inter** (Google Fonts)
Clean, modern, highly legible at all sizes. No personality quirks that fight the content.
- Weights: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)
- CSS variable: `--font-heading`

**Body Font: Inter** (same family — unified type system)
- Weights: 400 (regular), 500 (medium)
- CSS variable: `--font-body`

**Mono Font: JetBrains Mono** (Google Fonts)
For item codes, manifest IDs, shader hex references.
- Weight: 400
- CSS variable: `--font-mono`

**Type Scale (rem, base 16px):**

| Token | Size | Line Height | Weight | CSS Variable | Use |
|---|---|---|---|---|---|
| `--text-xs` | 0.75rem (12px) | 1.4 | 400 | — | Metadata, timestamps |
| `--text-sm` | 0.875rem (14px) | 1.5 | 400 | — | Secondary labels, captions |
| `--text-base` | 1rem (16px) | 1.6 | 400 | — | Body copy, descriptions |
| `--text-lg` | 1.125rem (18px) | 1.5 | 500 | — | Subheadings, card titles |
| `--text-xl` | 1.25rem (20px) | 1.4 | 600 | — | Section labels |
| `--text-2xl` | 1.5rem (24px) | 1.3 | 600 | — | Page titles |
| `--text-3xl` | 1.875rem (30px) | 1.2 | 700 | — | Hero headings |
| `--text-4xl` | 2.25rem (36px) | 1.1 | 700 | — | Landing page hero only |

### Spacing & Layout

**Base unit: 4px.** All spacing is a multiple of 4.

**Spacing scale:**

| Token | Value | CSS Variable | Tailwind |
|---|---|---|---|
| `space-1` | 4px | `--space-1` | `p-1`, `m-1` |
| `space-2` | 8px | `--space-2` | `p-2`, `m-2` |
| `space-3` | 12px | `--space-3` | `p-3`, `m-3` |
| `space-4` | 16px | `--space-4` | `p-4`, `m-4` |
| `space-6` | 24px | `--space-6` | `p-6`, `m-6` |
| `space-8` | 32px | `--space-8` | `p-8`, `m-8` |
| `space-12` | 48px | `--space-12` | `p-12`, `m-12` |
| `space-16` | 64px | `--space-16` | `p-16`, `m-16` |
| `space-24` | 96px | `--space-24` | `p-24`, `m-24` |

**Minimum spacing between distinct sections: 48px.**
**Minimum padding inside cards: 24px.**
**Minimum spacing between card elements: 12px.**

**Max content width: 1280px**, centered, with 24px horizontal padding on mobile, 48px on tablet, 80px on desktop.

**Grid:** 12-column grid at desktop, 4-column at mobile. Card grids use CSS Grid with `auto-fill, minmax(280px, 1fr)`.

**Breakpoints:**
- Mobile: 0–767px
- Tablet: 768–1199px
- Desktop: 1200px+

### Component Philosophy

**Cards are the primary visual unit.** Every look — whether in the vault, the recommendation result, or the community feed — is a card. Cards have consistent structure: dark surface background (`--color-surface`), 12px border radius, 1px border in `--color-border`, 24px internal padding. Hover state lifts to `--color-surface-raised` with a subtle upward translate (2px).

**Buttons are minimal and confident.** Primary button: accent background (`--color-accent`), white text, 8px border radius, 16px vertical padding, 24px horizontal padding. No drop shadows. No gradients. Hover: `--color-accent-hover`. Secondary button: transparent background, `--color-border` border, `--color-text-primary` text.

**Inputs are open, not boxy.** The vibe input — the most important input in the app — should feel like a creative space, not a form field. Consider a borderless, full-width textarea with a bottom border only, large text (`--text-lg`), and significant vertical padding.

**No modal-heavy flows.** Modals should be used only for destructive confirmations. Feature flows happen inline or in side panels, not in stacked modal layers.

**Border radius strategy:** Cards and panels: 12px. Buttons: 8px. Pills/tags: 100px. Images: 8px.

### Iconography & Imagery

**Icon library: Lucide React.** Clean, consistent outline icons at 20px (small) and 24px (default). Do not mix styles — no filled icons alongside outline icons.

**Armor and shader icons:** Served directly from the Bungie CDN via the manifest `iconPath` field. These are the primary imagery in the product — they should be large, crisp, and treated with care. Never scale below their native resolution.

**No photography.** No stock photos of people, no hero images of "cool gamers." The armor set icons and shader swatches are the visual content. Let them do the work.

**No illustrations.** Clean UI, real D2 assets. Illustrations add personality but also weight — v1 doesn't need both.

**Empty state approach:** Simple icon + single-line label. No illustrated characters, no complex scenes. "Your vault is empty." + vault icon. The accent color can be used for the icon.

### Accessibility Commitments

**WCAG 2.1 AA compliance is the minimum target.**

- All text on colored backgrounds must meet 4.5:1 contrast ratio minimum. `--color-text-primary` on `--color-bg` achieves approximately 15:1. `--color-text-secondary` on `--color-surface` must be verified to meet 4.5:1.
- All interactive elements must have visible focus indicators: 2px solid `--color-accent` outline with 2px offset.
- All images (armor icons, shader swatches) must have descriptive `alt` text using the manifest item name.
- Minimum touch target size: 44×44px on all interactive elements, including shader swatch selectors.
- The vibe text input must support screen reader announcement of the recommendation result when it loads.
- Color alone must never communicate status — pair color with an icon or label (e.g. success = green + checkmark, not green alone).

### Motion & Interaction

**Default transition: 150ms ease-out.** Fast enough to feel responsive, slow enough to not feel broken. Applied to: color changes, opacity changes, border changes.

**Enter/exit transitions: 200ms ease-out.** Applied to: cards appearing in vault after save, feed cards loading, recommendation result appearing.

**No transition on layout changes.** Don't animate position shifts — they create jank on lower-end devices and the audience spans a wide hardware range.

**Hover states:** Cards translate 2px upward with a transition. Buttons shift to hover color. Neither should add shadows.

**Loading states:** The recommendation result has a skeleton state — matching card dimensions, pulsing `--color-surface-raised` background. Never use spinners on the recommendation result; skeleton maintains layout stability.

**The recommendation result animates in.** When the AI returns a look, the card fades in at 200ms. This brief moment creates a sense of reveal — the look being "forged." Don't skip this.

**Reduce motion:** Respect `prefers-reduced-motion`. Disable all transitions and animations when this preference is set.

### Design Tokens

Complete reference table — single source of truth for implementation:

| Token Name | CSS Variable | Tailwind Config Key | Value |
|---|---|---|---|
| **Colors** | | | |
| Background | `--color-bg` | `colors.void` | `#0A0A0F` |
| Surface | `--color-surface` | `colors.deep` | `#13131A` |
| Surface Raised | `--color-surface-raised` | `colors.lift` | `#1C1C26` |
| Border | `--color-border` | `colors.edge` | `#2A2A38` |
| Text Primary | `--color-text-primary` | `colors.ghost` | `#F0F0F5` |
| Text Secondary | `--color-text-secondary` | `colors.mist` | `#8A8A9A` |
| Text Tertiary | `--color-text-tertiary` | `colors.fade` | `#55556A` |
| Accent | `--color-accent` | `colors.forge` | `#E8825A` |
| Accent Hover | `--color-accent-hover` | `colors.ember` | `#F0956D` |
| Success | `--color-success` | `colors.radiant` | `#5DB87A` |
| Warning | `--color-warning` | `colors.solar` | `#E8B45A` |
| Error | `--color-error` | `colors.crimson` | `#E05A5A` |
| **Spacing** | | | |
| Space 1 | `--space-1` | `spacing.1` | `4px` |
| Space 2 | `--space-2` | `spacing.2` | `8px` |
| Space 3 | `--space-3` | `spacing.3` | `12px` |
| Space 4 | `--space-4` | `spacing.4` | `16px` |
| Space 6 | `--space-6` | `spacing.6` | `24px` |
| Space 8 | `--space-8` | `spacing.8` | `32px` |
| Space 12 | `--space-12` | `spacing.12` | `48px` |
| Space 16 | `--space-16` | `spacing.16` | `64px` |
| Space 24 | `--space-24` | `spacing.24` | `96px` |
| **Typography** | | | |
| Font Heading | `--font-heading` | `fontFamily.heading` | `'Inter', sans-serif` |
| Font Body | `--font-body` | `fontFamily.body` | `'Inter', sans-serif` |
| Font Mono | `--font-mono` | `fontFamily.mono` | `'JetBrains Mono', monospace` |
| Text XS | `--text-xs` | `fontSize.xs` | `0.75rem / 1.4` |
| Text SM | `--text-sm` | `fontSize.sm` | `0.875rem / 1.5` |
| Text Base | `--text-base` | `fontSize.base` | `1rem / 1.6` |
| Text LG | `--text-lg` | `fontSize.lg` | `1.125rem / 1.5` |
| Text XL | `--text-xl` | `fontSize.xl` | `1.25rem / 1.4` |
| Text 2XL | `--text-2xl` | `fontSize.2xl` | `1.5rem / 1.3` |
| Text 3XL | `--text-3xl` | `fontSize.3xl` | `1.875rem / 1.2` |
| Text 4XL | `--text-4xl` | `fontSize.4xl` | `2.25rem / 1.1` |
| **Borders & Radius** | | | |
| Radius Card | `--radius-card` | `borderRadius.card` | `12px` |
| Radius Button | `--radius-button` | `borderRadius.button` | `8px` |
| Radius Pill | `--radius-pill` | `borderRadius.pill` | `9999px` |
| Radius Image | `--radius-image` | `borderRadius.image` | `8px` |
| Border Width | `--border-width` | `borderWidth.DEFAULT` | `1px` |
| **Transitions** | | | |
| Transition Fast | `--transition-fast` | `transitionDuration.fast` | `150ms ease-out` |
| Transition Base | `--transition-base` | `transitionDuration.base` | `200ms ease-out` |
| **Shadows** | | | |
| Shadow Card | `--shadow-card` | `boxShadow.card` | `0 2px 8px rgba(0,0,0,0.4)` |
| Shadow Raised | `--shadow-raised` | `boxShadow.raised` | `0 4px 16px rgba(0,0,0,0.5)` |
