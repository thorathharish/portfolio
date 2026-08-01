import { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "proj-1",
    slug: "fraudguard-mlops-platform",
    title: "FraudGuard — MLOps Platform",
    tagline: "Fraud model that retrains itself on drift and ships behind a canary",
    description:
      "An end-to-end ML lifecycle for fraud detection: versioned data, tracked experiments, a model registry, drift detection, and automated retraining behind a canary rollout that aborts itself on an SLO breach.",
    longDescription:
      "A complete MLOps pipeline built around an XGBoost fraud model. DVC versions the data and training stages, MLflow tracks experiments and holds the model registry, and Evidently compares live feature distributions against a reference snapshot. When drift crosses the threshold, a scheduled GitHub Actions workflow retrains, promotes the new version, builds a container, and hands off to a canary deployment on GKE. Argo Rollouts holds the canary at 10% while a Prometheus AnalysisTemplate checks p99 latency and error rate before allowing promotion.",
    problem:
      "A fraud model degrades silently. Retraining by hand means someone has to notice first, and shipping a replacement means risking a bad model in front of live traffic.",
    solution:
      "Feature-distribution drift detection triggers an automated retrain-promote-build-deploy pipeline, with progressive delivery gated on live Prometheus metrics so a bad model rolls back without human intervention.",
    impact:
      "The rollback path is automated rather than documented. Infrastructure is fully declared in Terraform and delivered through ArgoCD, so the environment is reproducible from source.",
    technologies: [
      "XGBoost",
      "MLflow",
      "DVC",
      "Evidently",
      "FastAPI",
      "Terraform",
      "GCP",
      "Kubernetes",
      "ArgoCD",
      "Argo Rollouts",
      "Helm",
      "Prometheus",
      "GitHub Actions",
    ],
    metrics: [
      { label: "Rollback", value: "Automated" },
      { label: "Infra", value: "Terraform" },
      { label: "Decisions", value: "3 ADRs" },
    ],
    links: [
      {
        type: "github",
        url: "https://github.com/thorathharish/mlops-fraud-detection-platform",
        label: "Source Code",
      },
    ],
    featured: true,
    category: "MLOps & Cloud",
  },
  {
    id: "proj-2",
    slug: "research-agent",
    title: "Research Agent",
    tagline: "Parallel multi-source research with live streaming",
    description:
      "A LangGraph agent that researches a question across Google, Bing and Reddit concurrently, reads the threads worth reading, and synthesises one grounded answer — streamed to the browser live as each stage completes.",
    longDescription:
      "Two fan-out/fan-in stages in a LangGraph StateGraph. Three searches run in parallel, join at a filter step where a cheap model with structured output selects which Reddit threads carry substance, then fan out again so each source is analysed in its own context before a final synthesis step reconciles them. The FastAPI server streams the run over Server-Sent Events, bridging the synchronous graph to the async response through a thread pool, with a heartbeat so long dataset polls do not drop the connection.",
    problem:
      "A single search returns SEO listicles. The genuinely useful answer is usually split between the open web and community discussion, and querying those sources one after another multiplies the wait for no benefit.",
    solution:
      "Query every source concurrently, filter community threads with a cheap structured-output model, analyse each source in isolation so a verbose one cannot crowd out a better one, then reconcile with a stronger model.",
    impact:
      "Model tiering is deliberate: four of five LLM calls run on the cheaper model, with the stronger one spent once on the synthesis step where reasoning quality actually changes the answer.",
    technologies: [
      "LangGraph",
      "LangChain",
      "OpenAI",
      "FastAPI",
      "SSE",
      "Bright Data",
      "Python",
    ],
    metrics: [
      { label: "Sources", value: "3 parallel" },
      { label: "Streaming", value: "SSE" },
      { label: "Models", value: "Tiered" },
    ],
    links: [
      {
        type: "github",
        url: "https://github.com/thorathharish/Research-Agent",
        label: "Source Code",
      },
    ],
    featured: true,
    category: "Agentic AI",
  },
  {
    id: "proj-3",
    slug: "email-agent",
    title: "Email Agent",
    tagline: "Guardrailed drafting with real human approval gates",
    description:
      "An email system where the model never gets the last word: every draft passes input screening, priority classification and output validation, and anything above routine stops at a human approver before it can be sent.",
    longDescription:
      "A LangGraph workflow with layered guardrails. A deterministic keyword block runs first and cannot be prompt-engineered around, followed by an LLM screener for PII, confidential content and threats, with a regex fallback so screening degrades rather than disappearing when the model call fails. Output is scanned for credentials and length bounds, sending the graph back to regenerate up to three times. The human step is a genuine LangGraph interrupt — the run suspends with its state held in a checkpointer and resumes once an approver decides, rather than being re-run from the start.",
    problem:
      "Letting a language model write outbound email is easy. Letting it send is the part that needs engineering: the request may carry data that should never leave the building, the draft may come back with a credential in it, or the message may simply be one a person should sign off on.",
    solution:
      "Model every safety concern as an explicit stage in a state machine, and make the human step a real graph interrupt with routing that escalates by severity — routine sends automatically, operational needs a team lead, anything legal or HR-shaped needs a manager.",
    impact:
      "Priority classification runs rules before the LLM, because that decision determines who must approve. Routing that carries authority is auditable rather than inferred.",
    technologies: ["LangGraph", "LangChain", "FastAPI", "Pydantic", "OpenRouter", "Python"],
    metrics: [
      { label: "Guardrails", value: "3 layers" },
      { label: "Approval", value: "Interrupt" },
      { label: "Routing", value: "By severity" },
    ],
    links: [
      {
        type: "github",
        url: "https://github.com/thorathharish/Email-Agent",
        label: "Source Code",
      },
    ],
    featured: true,
    category: "Agentic AI",
  },
  {
    id: "proj-4",
    slug: "sql-agent",
    title: "SQL Agent",
    tagline: "Retrieval-augmented text-to-SQL with a read-only guard",
    description:
      "Ask a sales question in plain English and get the SQL, the rows, a chart and a written answer — with retrieval over schema documentation and a business glossary so the model knows what the columns actually mean.",
    longDescription:
      "Plain-English schema documentation and a business glossary are embedded into ChromaDB and retrieved per question, then prepended to the prompt before any SQL is written. Generated SQL passes a read-only guard that rejects anything which is not a single SELECT or WITH statement. Results render as a table alongside a Plotly chart in a Next.js interface, with a schema explorer and query history served by a FastAPI backend.",
    problem:
      "Text-to-SQL fails predictably: the model sees column names but not their meaning. It does not know that revenue is a formula across three columns, or which of two date fields represents the sale.",
    solution:
      "Put a retrieval layer in front of SQL generation so the model receives business context rather than bare DDL, and enforce read-only execution in code rather than trusting the prompt.",
    impact:
      "Ships as a chain rather than a reasoning agent, deliberately — for single-turn text-to-SQL the agent loop spent extra calls rediscovering a schema that already fits in the prompt. The original agent prototype is kept alongside it for comparison.",
    technologies: [
      "LangChain",
      "ChromaDB",
      "OpenAI",
      "FastAPI",
      "Next.js",
      "Plotly",
      "SQLite",
    ],
    metrics: [
      { label: "Retrieval", value: "RAG" },
      { label: "Execution", value: "Read-only" },
      { label: "Output", value: "SQL + chart" },
    ],
    links: [
      {
        type: "github",
        url: "https://github.com/thorathharish/SQL-agent",
        label: "Source Code",
      },
      {
        type: "live",
        url: "https://sql-agent-six.vercel.app/",
        label: "Live Demo",
      },
    ],
    featured: true,
    category: "AI & Data",
  },
  {
    id: "proj-5",
    slug: "medibill-pro",
    title: "MediBill Pro",
    tagline: "Pharmacy point-of-sale with transactional stock integrity",
    description:
      "A point-of-sale and inventory system for a retail pharmacy — keyboard-driven billing, transactional stock deduction, GST invoicing with PDF output, expiry tracking, and role-based access control.",
    longDescription:
      "A full-stack retail system built around counter constraints. The billing screen is keyboard-first, with debounced medicine autocomplete and complete cart entry without touching the mouse. Bill creation, line-item insertion and stock deduction run inside a single database transaction with rollback, so a partial failure cannot desynchronise the ledger from the shelf. The server re-prices every line from the catalogue and bounds the client-supplied discount, so browser state can never become the billed amount. Two roles are enforced by middleware server-side and mirrored in client route guards.",
    problem:
      "A pharmacy counter needs speed and correctness at the same time. Every second spent reaching for a mouse costs throughput, and a sale that writes a bill but fails to deduct stock silently corrupts inventory.",
    solution:
      "Keyboard-first billing over a catalogue of thousands of SKUs, with every sale wrapped in a database transaction and pricing authority kept entirely on the server.",
    impact:
      "Domain constraints drive the design: line items denormalise medicine name and batch so a reprinted invoice shows what was actually sold rather than what the catalogue says today.",
    technologies: [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "SQLite",
      "JWT",
      "Chart.js",
      "jsPDF",
    ],
    metrics: [
      { label: "Endpoints", value: "46" },
      { label: "Billing", value: "Transactional" },
      { label: "Access", value: "Role-based" },
    ],
    links: [
      {
        type: "github",
        url: "https://github.com/thorathharish/medibill-pro",
        label: "Source Code",
      },
    ],
    featured: true,
    category: "Full-Stack",
  },
];
