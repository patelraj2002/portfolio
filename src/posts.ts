// Blog posts, written from the work on my resume. Each body is a list of
// blocks so the site needs no Markdown parser.

export type Block =
  | { p: string }
  | { h: string }
  | { ul: string[] }
  | { code: string }
  | { quote: string }

export type Post = {
  slug: string
  title: string
  summary: string
  date: string
  tags: string[]
  body: Block[]
}

const words = (b: Block[]) =>
  b
    .map((x) => ('p' in x ? x.p : 'h' in x ? x.h : 'ul' in x ? x.ul.join(' ') : 'code' in x ? x.code : x.quote))
    .join(' ')
    .split(/\s+/).length

export const readMinutes = (post: Post) => Math.max(1, Math.round(words(post.body) / 220))

export const posts: Post[] = [
  {
    slug: 'deterministic-where-it-matters',
    title: 'Deterministic Where It Matters: How I Design Reliable Agents',
    summary: 'LLMs are great at reading and explaining. They are not great at being the source of truth.',
    date: '2026-12-18',
    tags: ['agents', 'reliability'],
    body: [
      { p: 'Every agent I ship starts with the same question: which parts of this answer have to be right every single time? Those parts don’t go to the model. They go to plain code.' },
      { p: 'It sounds obvious, but it’s easy to forget once a demo works. A model that scores a deal, approves a leave or picks a tool will feel right nine times out of ten. The tenth time is the one a user remembers.' },
      { h: 'Split the work in two' },
      { p: 'I think of an agent as two layers that never swap jobs:' },
      {
        ul: [
          'The model layer reads messy input, pulls out evidence and explains results in plain language.',
          'The deterministic layer does the maths, applies the rules and decides.',
        ],
      },
      { p: 'Revenue Agentic OS is built exactly this way. Seven specialised agents collect evidence, and a deterministic scoring engine turns that evidence into Fit, Pain, Intent, Access, Deal Health, Confidence and Win Probability. The LLMs only extract and explain. So the same evidence always gives the same score, and every number can be traced back to what produced it.' },
      { h: 'Make the evidence the product' },
      { p: 'Once scores come from code, the evidence becomes the thing worth caring about. That’s why the system tracks where each piece of evidence came from, versions it, and respects who is allowed to see what. When someone asks “why is this deal at 62?”, the answer is a list of facts, not a vibe.' },
      { h: 'Test it like software' },
      { p: 'The other half of reliability is boring on purpose: a regression test set that runs after every change. On the multi-agent HR assistant I work on, that set is how we hold 95% intent accuracy. A prompt tweak that helps one case and breaks three others shows up the same day, not in production.' },
      { quote: 'Deterministic logic where correctness matters, LLMs where they add value, and regression tests on every change.' },
      { p: 'That one line is most of my design philosophy. Everything else is detail.' },
    ],
  },
  {
    slug: 'real-time-ai-voice-interviewer',
    title: 'What I Learned Building a Real-Time AI Voice Interviewer',
    summary: 'A voice agent lives or dies on the moments between words.',
    date: '2026-12-18',
    tags: ['voice ai', 'livekit'],
    body: [
      { p: 'Text chat forgives a lot. If a reply takes two seconds, nobody notices. In a spoken interview, two seconds of silence feels like the line dropped. Building the AI interviewer for Mitoo Hire taught me that voice is a different problem from chat with a microphone attached.' },
      { h: 'The loop' },
      { p: 'The agent runs on LiveKit as one continuous pipeline:' },
      { code: 'candidate speaks → speech-to-text → LLM → text-to-speech → candidate hears' },
      { p: 'Each step is simple on its own. The hard part is everything that happens around the loop.' },
      { h: 'People interrupt' },
      { p: 'Real candidates cut in, change their answer halfway, or start talking while the agent is still finishing a question. Interruption handling means the agent stops speaking, listens, and picks up from what was actually said, instead of finishing its script.' },
      { h: 'Turn-taking is a design decision' },
      { p: 'Deciding when someone has finished speaking is harder than it looks. A pause can be thinking or it can be done. Getting turn-taking right is what makes the conversation feel natural instead of robotic.' },
      { h: 'Things will fail, so plan the recovery' },
      { p: 'Networks drop and services time out. Fallback recovery keeps the interview going instead of leaving a candidate talking to nobody.' },
      { h: 'More than one language' },
      { p: 'Candidates don’t all want to be interviewed in English. The interviewer runs multilingual interviews on Claude and Sarvam AI, so people can answer in the language they think in.' },
      { h: 'The quiet half of the system' },
      { p: 'Behind the live call sits a serverless AWS Lambda pipeline for resume parsing, candidate scoring and JD generation. The voice agent gets the attention, but this is what makes it useful to a recruiter.' },
      { p: 'If I had to sum it up: in voice AI, the model is maybe a third of the work. The rest is timing, interruptions and recovery.' },
    ],
  },
  {
    slug: 'routing-80-tools-across-5-agents',
    title: 'Routing 80+ Tools Across 5 Agents Without Losing Accuracy',
    summary: 'One giant agent with 80 tools is a guessing game. A router and a few focused agents is not.',
    date: '2026-12-18',
    tags: ['langgraph', 'multi-agent'],
    body: [
      { p: 'The HR assistant I built at Mehta Softech sits on top of more than 350 HR APIs: attendance, payroll, leave and the rest. Users just type what they want. The assistant has to figure out which of 80+ tools to call, with what arguments, and in what order.' },
      { h: 'Why not one agent?' },
      { p: 'Give a single model 80 tools and it starts confusing similar ones. Two tools that both touch leave balances look almost identical in a long list. Accuracy drops, and it drops quietly.' },
      { h: 'A router and 5 dispatchers' },
      { p: 'So the assistant is a LangGraph StateGraph with a router at the front. The router only decides which area a request belongs to and hands it to one of 5 dispatcher agents. Each dispatcher sees only the tools for its own area.' },
      {
        ul: [
          'Smaller tool lists mean fewer wrong picks.',
          'Each dispatcher can have its own instructions and checks.',
          'Adding a new area means adding a dispatcher, not rewriting one huge prompt.',
        ],
      },
      { h: 'Policies need RAG, not tools' },
      { p: 'Some questions aren’t actions at all, like what the leave policy says about carry-over. Those go through RAG over the company’s HR policies, so the answer comes from the actual document.' },
      { h: 'Measure every change' },
      { p: 'The number I watch is intent accuracy on a regression test set, re-run after every change. It sits at 95%. Without that set, every prompt edit would be a guess about whether things got better or worse.' },
      { p: 'The lesson I keep relearning: multi-agent is less about clever agents and more about keeping each one’s job small enough to get right.' },
    ],
  },
  {
    slug: 'shipping-an-email-platform-solo',
    title: 'Shipping an AI Email Platform Solo in 1.5 Weeks',
    summary: 'How I scoped Mitoo’s Email Radar so one person could build it fast without cutting the parts that matter.',
    date: '2026-12-18',
    tags: ['product', 'email ai'],
    body: [
      { p: 'Email Radar is a multi-account email platform that reads your inbox for you: it classifies mail, writes summaries, drafts replies and lets you search everything at once. I built it on my own in a week and a half.' },
      { h: 'The stack' },
      {
        ul: [
          'Mail: IMAP and SMTP, with OAuth sign-in for each account',
          'AI: Mistral on AWS Bedrock for classification, summaries and reply drafts',
          'Backend: NestJS with PostgreSQL',
          'Background work: BullMQ queues',
          'Frontend: Angular',
          'Search: hybrid search across all connected inboxes',
        ],
      },
      { h: 'Queues first' },
      { p: 'Email arrives whenever it wants, in bursts. Putting fetching and AI processing behind BullMQ queues meant the app stayed fast no matter how much mail came in, and a failed job could simply retry.' },
      { h: 'Let the model do language, not logic' },
      { p: 'Same principle as my other agents: the model reads and writes text. It sorts mail into categories, summarises long threads and drafts a reply. It doesn’t decide what gets sent. The user stays in control of every reply.' },
      { h: 'Search people actually use' },
      { p: 'Keyword search misses mail that says the same thing in other words. Pure vector search misses exact names and invoice numbers. Hybrid search does both, which is what an inbox needs.' },
      { h: 'Why it was fast' },
      { p: 'Mostly because of what I didn’t build. One clear job, boring proven tools, and no custom infrastructure where a queue or a managed model would do. Speed came from scope, not shortcuts.' },
    ],
  },
]
