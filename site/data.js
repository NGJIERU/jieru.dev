// Everything the site knows about me. To update the site, edit this file.
const STOPS = [
  {id:'um', name:'University of Malaya', when:'2022 to 2026', text:'Bachelor of Information Systems. Databases, algorithms, operating systems and machine learning.'},
  {id:'dell', name:'Dell Technologies', when:'Jul 2024 to Jan 2025', text:'Software engineering intern. Improved the screens of a client-facing web app and shipped through GitLab pipelines and security scans.'},
  {id:'lms', name:'AI tutor', when:'Final year project', repo:'fyp-ai-lms', text:'A full learning platform with an AI tutor, from database to web app.'},
  {id:'ffc', name:'FootfallCam', when:'Apr to Oct 2026', text:'Junior backend engineer. Worked on a C# rule engine, monitoring alerts, and camera data flowing through Kafka into Apache Doris.'},
  {id:'wallet', name:'Wallet Ledger API', when:'Personal project, 2026', repo:'wallet-api', text:'A banking API that stays correct when many requests arrive at once.'},
  {id:'you', name:'Your team', when:'Next', text:'Tell me about the role.', end:true}
];

// name, pattern, proofs [stop, what I did, file to open (projects only)], question to ask me
const SKILLS = [
  ['Java', /\bjava\b/i, [['wallet','the whole backend is Java 21','backend/src/main/java/com/wallet']], 'Two transfers hit the same account at the same moment. What stops your wallet from getting the balance wrong?'],
  ['Spring Boot', /\bspring\b/i, [['wallet','security, data and Kafka with Spring Boot','backend/pom.xml']], 'Walk me through what Spring does between a request arriving and your controller running.'],
  ['C# and .NET', /C#|\.NET\b/i, [['ffc','rule engine features and scheduled jobs']], 'How did the rule engine let you add a new rule without changing its core?'],
  ['SQL', /\bSQL\b/i, [['wallet','queries that check the records add up','docs/chain-audit.sql'],['um','two database courses']], 'How would you prove, with one query, that no money has gone missing?'],
  ['PostgreSQL', /postgres/i, [['wallet','database schema and migrations','backend/src/main/resources/db/migration'],['ffc','worked across PostgreSQL and Doris']], 'Which rules did you put in the database itself instead of in the code, and why?'],
  ['Apache Doris / OLAP', /\bdoris\b|\bolap\b|data warehous|clickhouse|analytics database/i, [['ffc','hourly and daily summaries in Apache Doris'],['um','data mining and warehousing course']], 'When would you store data in Doris instead of PostgreSQL?'],
  ['Kafka', /\bkafka\b|event[- ]driven|message (?:queue|broker)|messaging/i, [['wallet','events saved first, then sent to Kafka','backend/src/main/java/com/wallet/outbox'],['ffc','topics that stream camera data into Doris']], 'Kafka goes down in the middle of a payment. What happens to the payment, and to the notification?'],
  ['Redis', /\bredis\b|\bcaching\b/i, [['wallet','a rate limiter built on Redis','backend/src/main/java/com/wallet/ratelimit']], 'What does your rate limiter do when Redis is down, and is that the right choice?'],
  ['Multi-service systems', /micro-?services?|distributed systems?/i, [['ffc','worked in a live, multi-service platform']], 'Tell me about a problem you had to trace across more than one service.'],
  ['REST APIs', /\bREST(?:ful)?\b|\bAPIs?\b/, [['wallet','full API reference','docs/API.md'],['lms','FastAPI endpoints','backend/app/api']], 'How does a client safely retry a request to your API when it never saw the answer?'],
  ['Security and login', /\bOAuth2?\b|\bJWT\b|authenticat|Spring Security|keycloak/i, [['wallet','token login','backend/src/main/java/com/wallet/auth'],['ffc','alert rules that watch Keycloak']], 'How do you stop one user from reading another user\'s account?'],
  ['Monitoring', /\bmonitoring\b|observability|\balerting\b/i, [['ffc','monitoring and alert rules']], 'Which alert did you write that you would want on your own system?'],
  ['Docker', /\bdocker\b|containeri[sz]/i, [['wallet','the live stack, all in Docker','docker-compose.prod.yml'],['lms','backend image','backend/Dockerfile']], 'Which of your containers can be reached from the internet, and how did you make sure of it?'],
  ['CI/CD', /\bCI\s*\/\s*CD\b|continuous (?:integration|delivery|deployment)|github actions|gitlab/i, [['wallet','tests and builds with GitHub Actions','.github/workflows/ci.yml'],['dell','ran GitLab pipelines and Snyk scans']], 'What has to pass before a change of yours is ready to ship?'],
  ['Jenkins', /\bjenkins\b/i, [['wallet','learning it now, on my own server']], ''],
  ['Linux servers', /\blinux\b|\bubuntu\b/i, [['wallet','how the live server is set up and run','deploy/RUNBOOK.md']], 'What did you lock down on your server before putting it online?'],
  ['Testing', /\bunit test|integration test|automated test|\bjunit\b|\bTDD\b|\btesting\b|\bpytest\b/i, [['wallet','tests that run against a real database','backend/src/test'],['lms','Python tests','backend/pytest.ini']], 'Show me the test where 50 withdrawals start at once. How does it work?'],
  ['Python', /\bpython\b/i, [['lms','the platform backend','backend/app']], 'Why did you choose Python for the learning platform and Java for the wallet?'],
  ['FastAPI', /\bfastapi\b/i, [['lms','the platform API','backend/app/api']], ''],
  ['LLMs and RAG', /\bLLMs?\b|\bRAG\b|generative ai|\bgen ?ai\b|large language|embedding|vector (?:db|database|search)/i, [['lms','a tutor that answers from approved material','backend/app/services/tutor/rag_pipeline.py']], 'How does your AI tutor find the right material, and what happens when it finds nothing?'],
  ['AI coding tools', /claude code|copilot|\bcursor\b|ai[- ]assisted/i, [['wallet','built with Claude Code','commits']], 'How do you check code that an AI wrote for you?'],
  ['Machine learning', /machine learning|\bML\b/i, [['um','machine learning and data mining courses'],['lms','finding material by meaning with embeddings','backend/app/services']], ''],
  ['React', /\bReact(?:\.?js)?\b/, [['wallet','the banking web app','frontend/src'],['lms','the learning platform\'s web app','frontend/src']], ''],
  ['Next.js', /\bnext\.?js\b/i, [['lms','the learning platform\'s web app','frontend/src/app']], ''],
  ['TypeScript', /typescript/i, [['wallet','typed React app','frontend/src'],['lms','typed Next.js app','frontend/src']], ''],
  ['Git', /\bgit\b|\bgithub\b/i, [['wallet','the full commit history','commits']], ''],
  // Things jobs ask for that I can't show yet
  ...[['MySQL',/\bmysql\b|mariadb/i],['MongoDB',/mongo/i],['Kubernetes',/kubernetes|\bk8s\b/i],['AWS',/\bAWS\b|amazon web services/i],['Azure',/\bazure\b/i],['Google Cloud',/\bGCP\b|google cloud/i],['Terraform',/terraform/i],
    ['Go',/\bgolang\b|\bGo\b(?=\s*(?:[,\/)]|or\b|and\b|developer|engineer))/],['Rust',/\bRust\b/],['Kotlin',/\bkotlin\b/i],['C++',/C\+\+/i],['Scala',/\bscala\b/i],['Ruby',/\bruby\b/i],['PHP',/\bphp\b|laravel/i],['Node.js',/\bnode\.?js\b/i],
    ['Swift / iOS',/\bswift\b|\biOS\b/],['Android',/\bandroid\b/i],['Flutter',/\bflutter\b/i],['Angular',/\bangular\b/i],['Vue',/\bvue(?:\.?js)?\b/i],['GraphQL',/graphql/i],['gRPC',/\bgrpc\b/i],['RabbitMQ',/rabbitmq/i],['Elasticsearch',/elastic ?search/i],
    ['Spark',/\bSpark\b|pyspark/],['Airflow',/\bairflow\b/i],['PyTorch',/pytorch/i],['TensorFlow',/tensorflow/i],['pandas',/\bpandas\b/i],['Prometheus / Grafana',/prometheus|grafana/i],['Helm',/\bhelm\b/i],['Ansible',/\bansible\b/i],['Oracle',/\boracle\b/i],['SQL Server',/sql server|mssql/i],['Selenium',/selenium|playwright|cypress/i]
  ].map(([n, r]) => [n, r, [], ''])
];
const YEARS = 'I have 6 months of full-time backend work and one internship.';

const SAMPLES = [
`Backend Engineer (Java)
- Java and Spring Boot
- PostgreSQL, Redis and Kafka
- REST APIs and microservices
- Docker, Kubernetes, CI/CD
- Unit and integration testing`,
`Software Engineer (.NET)
- C# and .NET services
- SQL, Kafka, monitoring
- CI/CD with GitLab, Docker
- Nice to have: Azure, Jenkins`,
`AI Engineer
- Python and FastAPI
- LLMs, RAG and embeddings
- PostgreSQL, Docker, AWS
- Nice to have: PyTorch`];
