# Vivek Sharma

**Tech Lead – Data Engineering · Data Platform Architecture · Engineering Leadership**

Bengaluru, India | [viveksharma9413@gmail.com](mailto:viveksharma9413@gmail.com) | [LinkedIn](https://www.linkedin.com/in/viveksharma9413/) | [WhatsApp +91 97621 34796](https://wa.me/919762134796)

## Professional Summary

Tech Lead – Data Engineering with 10 years of experience building data platforms in healthcare, fintech, SaaS and AdTech. At CertifyOS I lead data integration for provider data credentialing, monitoring and management across state licenses, sanctions, NPPES, CAQH and NPDB. I own the platform’s architecture and roadmap, set engineering standards, guide pipeline incident response and mentor engineers and analysts. I’ve built and led data teams at Slice and InCred. I co-developed matching that improved provider attribution from 75% to 97%, and led the move from 500+ manual license processors to one config-driven pipeline. I champion AI-assisted engineering, using agents to speed up analysis, design and delivery while keeping decisions grounded in evidence.

## Core Competencies

- Leadership: engineering incident response, architecture reviews, release governance, roadmap and tech-debt ownership, mentoring
- Data architecture: Bronze/Silver/Gold layers, SCD Type 2, config-driven ingestion and entity matching
- GCP and tooling: BigQuery, Cloud Composer (Airflow), GCS, Pub/Sub, Dataflow, Python, SQL, GitHub Actions and Docker
- Integration: API and schema mapping, nested JSON payloads, release automation and workflow observability
- AI-assisted engineering: Claude Code, Codex, Cursor, Gemini · agent-driven analysis and delivery · LLM/vision document extraction · human-in-the-loop review design

## Career Goal

Grow from leading a platform to owning team outcomes, hiring and technical direction across several teams as an **Engineering Manager** or **Data Architect**.

## CertifyOS

**Tech Lead – Data Engineering** | Mar 2026 – Present | Remote (Bengaluru)

**Senior Data Engineer** | Sep 2024 – Feb 2026

### Scope

CertifyOS verifies clinicians' licenses, sanctions and professional history for health plans. My team builds the pipelines that collect and match that data.

Lead data integration for a cross-functional team covering provider data credentialing, monitoring and management. I scope work for a core group of engineers and coordinate delivery with Platform, Scraper, Research and Data Refresh teams across state licenses, sanctions, NPPES, CAQH, NPDB and DEA/CDS.

### Leadership & Ownership

- Led engineering review and approved pipeline releases during the November 2026 CAQH and NPDB stabilisation. Ran pipeline status calls, clarified which failures should retry and required change tracking for merged PRs. The cross-team effort put 10 fixes into production over six days.
- Step up wherever the team needs leadership. I've taken on engineering-manager and product responsibilities for data integration: setting priorities, running planning, unblocking the team across functions, and coaching engineers through 1:1s and career conversations.
- Help build and grow the team: I interview data-engineering candidates, helped raise the bar on our interview process, and champion growth paths for high performers, including advocating their move to full-time roles.
- Lead a cross-team data-quality program for credentialing data. I own state licenses, named owners for controlled-substance registrations and board certifications, and run weekly reviews across Scraper, Research, Data Ops and Product. The score rose from 85% to 92% in five weeks, with stale licenses down from about 100K to 82K and coverage gaps down from 151K to 142K. It is maintained at 92% through automated refresh and a detection-and-recovery loop for daily staleness and system regressions, and I'm now leading the push to 95%+.
- Own 20+ engineering epics across ingestion, sanctions migration, license refresh, board actions, NPDB enrollment and data quality.
- Champion AI-assisted engineering in data integration. I use Claude and Codex agents to analyse coverage and parity gaps across credentialing sources, explore designs for new platform components and debug production issues. I share the results as interactive analyses that Product, Data Ops and Research work from, and every AI finding is verified against source data before it drives a decision.
- Authored architecture designs and technical specs for provider data integrations, license and controlled-substance ingestion, and automated recovery.
- Set engineering standards for bulk data changes, release governance, source onboarding and operational runbooks.
- Own the platform roadmap and tech-debt register. Run sprint planning, backlog grooming and scoping with PMs.
- Built an internal data-quality and profiling platform and a license-refresh visibility tool that replaced manual checks and spreadsheets. Trained users on the tools.
- Required validated attribution baselines and design reviews before experiments. Set the rule that curated tables keep the data lake and provider platform in sync.
- Led cross-team root-cause analysis for data-sync incidents and aligned Data Refresh, Data Integration, Platform and Product on a permanent fix.
- Mentored 6 engineers and 4 analysts on pipeline design, BigQuery modelling and automation, and onboarded cross-team collaborators.
- Present architecture to Engineering Managers, Directors and Chief Architects.

### Architecture & Design Authority

- Defined integrations for NPPES, state licenses, licensure actions, CAQH, NPDB and on-demand scrapers.
- Designed the DEA/CDS migration, three-stage NPDB enrollment strategy and the next-generation CAQH/NPDB retry system.

#### Core Competencies

- Leadership: engineering incident response, architecture reviews, release governance, roadmap and tech-debt ownership, mentoring
- Data architecture: Bronze/Silver/Gold layers, SCD Type 2, config-driven ingestion and entity matching
- GCP and tooling: BigQuery, Cloud Composer (Airflow), GCS, Pub/Sub, Dataflow, Python, SQL, GitHub Actions and Docker
- Integration: API and schema mapping, nested JSON payloads, release automation and workflow observability

### Selected Delivery

| Project | Role | Description |
| --- | --- | --- |
| **CAQH & NPDB Retry Reliability** | Technical Lead & Reviewer | Authored the step-level retry design and reviewed the production rollout. The service resumes at the failed step, classifies failures by whether they can recover and checks whether the workflow is still active. |
| **Config-Driven License & Sanctions Ingestion** | Lead Engineer & Architect | Designed and led a config-driven ingestion system, migrating 500+ manually processed license file types into a unified, job-config-driven pipeline using Cloud Composer and BigQuery. Automated monthly state license refresh ingestion, which was previously handled by separate scripts per file. |
| **Matching Engine for Sanctions Attribution** | Co-designer | Co-developed a fuzzy matching engine to attribute provider sanctions to practitioners using name, address, and license matching. Critical for linking records lacking NPIs, improving attribution rate from 75% to 97%. |
| **NCQA License Refresh Pipeline** | Designer | Designed the automated license-refresh workflow behind a rolling 30-day cadence and owned state-license data quality. |
| **CAQH/NPDB Production Stabilisation** | Engineering Reviewer & Release Approver | Reviewed and approved pipeline-side fixes during a November 2026 cross-team stabilisation; 10 fixes reached production in six days. |
| **AI-Built Data Gap Analyses** | Lead Analyst | Used AI agents to build interactive analyses of license coverage against public and partner sources and of parity between core data systems. Shared them with Product, Data Ops and Research to target data-quality work. |
| **Need Detection Design** | Design Lead | Used agent-assisted flow design and whiteboarding to frame a new component that tracks every missing practitioner data point until it is resolved. |
| **Data Quality & Profiling Platform** | Designer & Lead | Built an internal data profiling and quality scanning platform integrated into the license and sanctions ingestion pipeline. |
| **License Refresh Visibility Tool** | Product Owner & Tech Lead | Centralised license-refresh tracking, replacing spreadsheets and manual checks, and trained users on the workflow. |
| **NPPES Full-Record Ingestion** | Author (tech spec) | Specified how to extend ingestion to practice locations, endpoints and deactivations. |
| **Three-Stage NPDB Enrollment Strategy** | Architect | Designed staged NPDB enrollment and documented how the stages fit together. |
| **CAQH & NPDB Tenant Routing** | Implementing Engineer | Corrected tenant routing in production CAQH and NPDB ingestion, restoring existing-provider match checks during master data upserts. |
| **Nurse License Attribution** | Designer & Engineer | Built BigQuery matching and a daily Airflow recovery workflow that use nursing-board IDs to recover missing provider matches across files and states while excluding ambiguous matches. |
| **State License Ingestion Quality** | Implementing Engineer | Traced a silent ingestion failure that dropped all 3,599 records in one file and shipped fixes that surface unmapped license types and keep controlled-substance registrations out of state-license exports. |
| **DEA & ABMS Credentialing Data** | Implementing Engineer | Mapped 10 DEA registrant fields into production practitioner records and preserved names and degree details supplied by the American Board of Medical Specialties. |
| **OFAC Data Privacy** | Implementing Engineer | Shipped a sanctions ingestion change that removes Social Security numbers and raw payloads containing them before records reach downstream credentialing systems. |
| **SCD Type 2 Utility** | Designer & Developer | Built a reusable SQL framework for Slowly Changing Dimensions (Type 2\) using hash-based change tracking. Applied across sanctions datasets lacking primary keys, ensuring accurate historical tracking and auditability with isCurrent, startDate, and endDate logic. |
| **NPPES to Provider API Transformation** | Architect & Engineer | Developed a fully parity-matched transformation layer in BigQuery SQL to convert flat NPPES source data into nested practitioner payloads for the provider data API for API ingestion. Coordinated with Platform team to validate schemas, manage chunked ingestion, and support 300+ column mappings. |
| **Scraper Automation Layer DAG** | Builder & Coordinator | Created an orchestration DAG to automate ingestion of scraper outputs into validation pipelines. Integrated with license enrichment and matching layers to support license freshness. Worked closely with the Scraper team to finalize contracts and ensure reliable ingestion. |
| **GitHub Actions Release Pipelines** | DevOps Contributor | Implemented CI/CD workflows for Python package deployment to Google Artifact Registry with retry logic, version bumping, and concurrency controls. Segregated staging (release/stage-\*) and production (release/main) workflows with semantic versioning and selective rebuilds. |
| **CertifyOS API Mapping & Integration** | Technical Lead | Mapped multiple flat datasets (NPPES, sanctions, licenses) to deeply nested API schemas. Ensured complete schema validation, null handling, type coercion, and custom field logic for payload ingestion into the provider data API. |
| **State Sanctions Dataflow Design** | Dataflow Architect | Designed the DataFlow logic for ingesting state sanctions files using a config-driven approach with schema and transformation logic maintained in BQ config tables. Enabled scalable file parsing and publishing of standardized records into Pub/Sub for downstream credentialing systems. |

### Key Impact Metrics

| Area | Impact |
| --- | --- |
| Scale | 4M+ NPI-attributed state-license records flowing through the platform |
| Provider attribution | Improved from 75% to 97%. |
| License refresh | Replaced 500+ script-based processors with one config-driven pipeline. |
| NCQA license freshness | Designed the automated license-refresh workflow behind a rolling 30-day cadence. |
| Manual effort | Eliminated per-file manual scripts for monthly license refreshes. |
| Code reuse | Extended config-driven ingestion across credentialing sources and built reusable SCD Type 2 history tracking for sanctions and Medicare opt-out data. |
| CAQH platform retry outcomes | Platform CAQH roster and data-fetch retries fell 71%, from about 1,890 to 540 per day, in the first week. Retry success rose from 60% to 81%. |
| Team scope | Scoped work for a core group of engineers and mentored 6 engineers and 4 analysts. |

### Tech Stack

BigQuery, GCS, Pub/Sub, Cloud Composer (Airflow), Dataflow, Python, SQL, GitHub Actions, Docker and REST APIs.

## 6sense

**Senior Data Engineer** | Oct 2022 – Sep 2024 | Pune, India (Remote)

### Summary

Owned 3 internal tools adopted by 5+ platform teams and standardised data contracts and SLAs across 4+ teams, reducing breakages by 80%.

At 6sense, a leading AI-driven Account-Based Marketing (ABM) and Revenue Intelligence platform, I served as a Senior Data Engineer within the Big Data Platform team. I designed and implemented scalable internal tools and frameworks used across 6sense’s real-time and batch data systems — powering customer-facing insights, lead enrichment, and campaign optimization. I contributed to platform-wide initiatives supporting a large data platform, with over **1 million jobs processed daily** across Spark, Trino, and Delta Lake pipelines.

### Key Projects

| Project | Role | Description |
| ----- | ----- | ----- |
| **Singlestore ETL Framework** | Lead Developer | Led development of a unified ETL framework for managing ingestion, transformation, and archival of real-time and batch data into 6sense’s Singlestore warehouse. Features included auto-scaling, CDC support, Trino-Hive integration, and cross-region deployments. Enabled seamless real-time access and large-scale batch reporting. |
| **Data Extractor Utility** | End-to-End Owner | Built a generic Python \+ PySpark-based utility for extracting and archiving data from MySQL, Postgres, and Singlestore into S3/HDFS. Allowed teams to configure filtering, partitioning, and retention rules without code changes — streamlining compliance and ops workflows. |
| **Hive Table Cloning Utility** | Lead Developer | Created a utility to rapidly clone production Hive tables to dev environments for staging/debugging. Reduced manual time from hours to minutes with built-in error handling and flexible config support. |
| **Delta & Spark Batch Job Optimization** | Contributor | Improved performance of legacy Spark jobs handling TB-scale lead enrichment data. Reduced job run time and optimized partitioning and shuffle logic across multiple data domains. |
| **Cross-Team Data Contract Ownership** | Collaborator | Worked with Product, Marketing, and Analytics teams to manage data schema consistency, ingestion failures, and format evolution — reducing downstream breakages and improving SLAs. |

### Key Impact Metrics

| Area | Impact |
| ----- | ----- |
| **Platform Efficiency** | Reduced ingestion and job latency across Spark & Delta jobs by tuning partitioning and I/O |
| **Developer Productivity** | Enabled rapid table cloning and pipeline debugging across staging environments |
| **Data Consistency** | Standardized schema contract validation across cross-functional teams |
| **Cost Optimization** | Supported AWS S3/HDFS archival strategy to reduce storage & query costs |
| **ETL Framework Adoption** | Internal tooling adopted across multiple teams for batch and CDC ingestion |

### Tech Stack

* **Languages**: Python, PySpark, SQL  
* **Compute & Storage**: Singlestore, Hive, Trino/Presto, Delta Lake, Spark, HDFS, S3  
* **Databases**: MySQL, PostgreSQL, RDS  
* **Streaming & Messaging**: Apache Kafka  
* **Cloud Infrastructure**: AWS (S3, Lambda, RDS, Kinesis)  
* **Orchestration & Monitoring**: Custom internal tools, Spark schedulers

### Collaboration & Responsibilities

* Served as the **Lead Developer** on key internal utilities used across the Big Data team  
* Collaborated with Staff Engineers and Platform Leads on **multi-region replication**, **CDC strategies**, and **performance benchmarking**  
* Worked cross-functionally with **Marketing Ops, SalesOps, and Data Science** to meet SLA, contract, and delivery needs  
* Monitored and maintained high-throughput Spark and Trino jobs that support 6sense’s ABM intelligence layers
* Supported platform-wide initiatives to reduce AWS resource usage and improve system resilience

## InCred Financial Services Ltd

**Tech Lead – Data Engineering** | May 2022 – Sep 2022 | Bengaluru, India

**Senior Data Engineer** | Apr 2021 – Apr 2022

### Summary

Led the data platform behind credit risk and analytics, mentored a four-person team, set coding and review standards, and cut infrastructure spend by 30%.

At InCred, a digital-first lending and financial services provider, I served as the **Tech Lead for the Data Platform team**, driving the architecture and development of a robust, real-time data ecosystem that powered analytics, credit risk modeling, and reporting across the business. I owned end-to-end data platform initiatives—from ingestion to lakehouse modeling—while mentoring engineers and analysts, optimizing infrastructure, and establishing data reliability and cost efficiency as core principles.

### Key Project

| Project | Role | Description |
| ----- | ----- | ----- |
| **InCred Data Platform** | Tech Lead & Platform Architect | Designed and led the development of a near real-time data platform ingesting CDC data from **MySQL, Postgres, and DynamoDB** using **AWS DMS**, **Kinesis**, and **SQS**, and transforming it in **Databricks** using **PySpark and Autoloaders**. Delivered clean, queryable Delta Lakes in S3 to power analytics, ML pipelines, and dashboards. Led cost optimization efforts that **reduced infra spend by 30%**, mentored a team of 4, and implemented monitoring, retry, and resource-tuned Databricks pools to minimize job latency. |

### Key Impact Metrics

| Area | Impact |
| ----- | ----- |
| **Infrastructure Cost** | Reduced streaming \+ ETL cost by over **30%** through optimized pipeline design |
| **ETL Latency** | Cut job start time and report refresh delays by **30%** with Databricks pool tuning |
| **System Reliability** | Migrated unstable on-prem Kafka-Dynamo pipelines to **AWS-native Kinesis Firehose**, improving uptime and observability |
| **Team Growth** | Mentored and upskilled a **team of 4+** engineers/analysts across PySpark, streaming, and data contract practices |

### Tech Stack

* **Languages & Processing**: Python, PySpark, Spark Streaming  
* **Data Engineering Platforms**: Databricks (Jobs, Autoloader, MLFlow), AWS DMS  
* **Streaming Systems**: AWS Kinesis, Kafka, SQS  
* **Storage & Lakehouse**: Delta Lake on S3, EFS  
* **Databases**: MySQL, PostgreSQL, DynamoDB  
* **Monitoring & Scheduling**: Databricks jobs, alerting, retry logic  
* **Analytics**: Presto, Metabase  
* **ML Collaboration**: Supported feature stores in Druid; integrated with MLFlow model tracking pipelines

### Leadership & Collaboration

* Acted as **Tech Lead and Platform Owner** for the company’s data platform  
* Solely responsible for **architecting CDC ingestion workflows** and tuning streaming pipelines for stability and cost efficiency  
* Partnered with ML teams to build **feature stores** and ensure high-frequency data availability for model training  
* Enabled Risk, Analytics, and Product teams to access **reliable, fresh, and performant data**  
* Mentored junior engineers in **streaming design patterns**, **Databricks optimization**, and **infrastructure monitoring**

## Slice

**Data Engineer → Data Engineering Lead** | Bengaluru, India

**Data Engineering Lead** | Nov 2020 – Apr 2021

**Data Engineer** | Nov 2019 – Oct 2020

### Summary

Built and led a three-engineer data team, designed the warehouse and User Graph used in credit underwriting, and saved about $10K per month in infrastructure.

At Slice, a fast-scaling consumer credit and payments startup, I transitioned from an individual contributor to **Data Engineering Lead**, building the foundation of the company’s data infrastructure, warehouse, and tooling. I architected core systems like the **Data Lake**, **User Graph**, and **data propagators**, while also mentoring the growing data team and owning stakeholder relationships across risk, analytics, and product teams. My contributions helped **de-risk infra scale-up**, **enable self-serve analytics**, and **cut costs** on third-party tools by driving internal platform innovation.

### Key Projects

| Project | Role | Description |
| ----- | ----- | ----- |
| **Slice Data Lake** | Lead Developer | Architected and implemented a PySpark \+ S3-based data lake that offloaded analytical workloads from MongoDB to Delta-compatible Parquet storage on AWS. Enabled real-time ingestion using **Kinesis and Glue/EMR**, freeing MongoDB for high-throughput API workloads and reducing infra costs by \~$10K/month. |
| **Slice User Graph** | Lead Developer | Built a graph-based analytics engine using **AWS Neptune** to identify clusters of users with shared risk/revenue traits. Powered user approval/rejection logic by analyzing links to “good” or “risky” users. Improved underwriting strategies and fraud detection accuracy. |
| **S3 to Redshift/RDS Propagator** | Lead Developer | Developed a user-friendly tool for analysts and PMs to safely push data to **Redshift and RDS** without needing engineering intervention. Included validation, schema mapping, and write protections to avoid data corruption. |
| **Mongo to Redshift Pipeline** | Lead Developer | Built a CDC ingestion pipeline for transactional and behavioral user data from MongoDB to Redshift. Enabled deeper analysis by the Risk team and eliminated dependency on expensive third-party tools (\~$600/month saved). |
| **Data Pipeline Alerting Framework** | Lead Developer | Created an internal Slack-based alerting system triggered by **SNS**, **S3 events**, and job outcomes. Widely adopted across teams for real-time ops visibility and job health monitoring. Plug-and-play for any Slack channel. |

### Key Impact Metrics

| Area | Impact |
| ----- | ----- |
| **Infrastructure Cost** | Saved \~$10,000/month by offloading MongoDB and \~$600/month from third-party tool replacement |
| **Platform Reliability** | Improved real-time ingestion stability and freed MongoDB for API performance |
| **Analytics Enablement** | Empowered analysts and PMs to push/report data without engineering dependency |
| **Fraud Risk Mitigation** | Enabled graph-based user linking for approval/rejection logic |
| **Team Growth** | Built and led the data engineering team from scratch, mentoring new engineers on AWS and Spark tech stack |

### Tech Stack

* **Languages**: Python, PySpark  
* **Data Infra**: AWS S3, Glue, EMR, Kinesis, Athena, Redshift, RDS, EC2, DynamoDB  
* **Databases**: MongoDB, AWS Neptune  
* **Eventing & Messaging**: AWS SNS, S3 Events, SQS  
* **Alerting & Observability**: Slack APIs, custom pipeline alerting

### Leadership & Collaboration

* **Promoted** from IC to **Data Engineering Lead** within 12 months based on technical ownership and delivery  
* Led a **team of 3 engineers** while working directly with analytics, product, and risk teams  
* Designed team processes and mentored junior members on AWS tools, infrastructure best practices, and PySpark  
* Played a critical role in **selecting and deploying foundational data systems**, balancing cost, speed, and reliability  
* Drove technical blogs to document internal alerting, data publishing and user graph tools

## Particle41 India LLP

**Software Developer** | Nov 2016 – Oct 2019 | Pune, India

### Summary

Mentored three developers during team expansion and earned recognition from a U.S. client CTO for leadership and reliability.

At Particle41, my first role post-college, I progressed from an individual contributor to a **lead developer** across multiple domains — from **big data processing and identity resolution** to **ML pipelines and full-stack applications**. I collaborated directly with international clients, including U.S.-based CTOs, to deliver production-grade solutions. My hands-on work across **AWS and GCP**, combined with **cross-functional ownership**, helped establish a strong technical foundation that continues to support my engineering leadership today.

### Key Projects

| Project | Role | Description |
| ----- | ----- | ----- |
| **Identity Onboarding Engine** | Lead Developer & Architect | Designed and implemented a scalable Spark-based ETL pipeline on **AWS EMR**, processing CRM data from partner clients into digital user profiles. The system included a matching engine, tag server, and reporting layer, enabling high-throughput identity onboarding and significantly enhancing online audience match rates. |
| **Identity Resolution (ID Graph)** | Lead Developer & Architect | Developed a user identity graph using **GraphFrame** on Spark to connect identifiers like cookies, devices, and emails into unified user profiles. Improved downstream personalization and attribution by enhancing entity linkage. |
| **Ad Targeting and ROI** | Team Lead | Led a team to build a rule-generation ML pipeline using **PySpark \+ MLLib**, improving a digital media client’s ad targeting performance and on-target impression ROI. |
| **Program Management Report** | Developer | Delivered an ETL system to ingest third-party buyer reports and generate automated revenue dashboards using **Python (PETL)** and **Redshift**. Also gathered client requirements firsthand. |
| **Android Onboarding** | Developer | Enhanced the user onboarding experience in the Android app using animated FTE screens, improving engagement and retention. |
| **Wholesale Online Catalog** | Lead Developer | Led the development of a React \+ C\# web app to help wholesalers build interactive digital product catalogs and take B2B orders in real time. |

### Key Impact Metrics

| Area | Impact |
| ----- | ----- |
| **Data Product Scale** | Delivered Spark- and EMR-based pipelines that scaled with onboarding growth |
| **Client Satisfaction** | Recognised by a U.S. client CTO for reliability and leadership in onboarding and incident resolution |
| **Team Enablement** | Trained new engineers and led delivery across multiple team transitions |
| **System Design** | Progressed from developer to platform architect across multiple distributed systems |
| **Cost Optimization** | Replaced manual workflows and third-party tooling with custom-built, efficient solutions |

### Tech Stack

* **Big Data & Processing**: Apache Spark, Hive, GraphFrame, PySpark  
* **Cloud Platforms**: AWS EMR, S3, EC2, Glue, Lambda, Athena, GCP (limited scope)  
* **Languages & Tools**: Python 2.7/3, PETL, Java (Android), C\#.NET, ReactJS  
* **Databases**: PostgreSQL, DynamoDB, Microsoft SQL Server, Redshift  
* **ML & Analytics**: Spark MLlib  
* **Dev & Deployment**: Slack APIs, CI pipelines, documentation ownership

### Responsibilities & Growth

* Took on **lead-developer and system-design** responsibilities within 2.5 years  
* Mentored peers and junior engineers, particularly during team transitions and onboarding  
* Directly engaged with global clients (U.S. and EU), understanding requirements and delivering production-quality solutions  
* Owned technical delivery across identity resolution, onboarding engines, analytics reporting, and full-stack UI projects

## Lifelong Learning & Foundations

### Certifications

* **Introduction to Big Data** – Coursera | Oct 2019  
  [View Certificate](https://www.coursera.org/account/accomplishments/verify/7LCQPVE87TCB)  
  *Explored big data architecture, processing frameworks like Hadoop and Spark, and distributed data pipelines.*  
* **SQL Fundamentals** – SoloLearn | May 2016  
  [View Certificate](https://www.sololearn.com/Profile/465062/)  
  *Built core skills in SQL, data querying, joins, aggregations, and schema operations.*

### Publications

* **Stock Market Forecasting Using Hybrid Methodology** – *Imperial Journal of Interdisciplinary Research (IJIR)*, May 2016  
  [View in IJIR Vol 2, No 6 (2016)](https://www.imperialjournals.com/index.php/IJIR/issue/view/10)  
  *Co-authored a research paper on forecasting stock trends using statistical and machine learning models.*

### Early Career Foundation

* **Project Intern – Persistent Systems, Pune** | Sep 2015 – Jun 2016<br>
  *Worked on a sponsored academic project titled “Stock Market Prediction using Technical Analysis.” Developed the system using Django, HTML, CSS, and JavaScript. Gained firsthand experience in project scoping, timelines, and real-world workplace culture.*

## Education

| Degree | Institution | Year | Grade |
| ----- | ----- | ----- | ----- |
| **Bachelor of Engineering (IT)** | Pune University | July 2016 | 73.08% |
| **Senior Secondary (12th)** | Kendriya Vidyalaya No. 3, 9BRD, Pune | — | 82.20% |
| **Secondary (10th)** | Kendriya Vidyalaya No. 3, 9BRD, Pune | — | 91.20% |

## Key Achievements & Technical Competitions

* **ACM ICPC Amritapuri Regional Onsite Contestant** – 2014  
* **1st Prize** – C Programming Contest (SE), Sinhgad Academy of Engineering, Pune (2013)  
* **2nd Prize** – CodeChef Challenge, AISSMS College Fest (2014)  
* **3rd Prize** – C-Athlon, Melange Fest, BRACT’s VIT, Pune (2014)  
* **Finalist** – C-Maestros, MITCOE Tesla 2014  
* **Finalist** – Oracle Think.com Web Page Contest (2007–08)  
* **Qualified** – 1st Rounds of **Facebook HackerCup** and **Google CodeJam**, 2015  
* **Global Rank \#242** – TCS CodeVita 2014  
* **India Rank \#619** – HackerRank CodeSprint India 2014  
* **Waitlisted Finalist** – CSI National Programming Contest 2014  
* **Runner-Up** – Chess Tournament, INNOFEST 2013, Sinhgad Academy of Engineering  
* **U-19 Cricket Player** – Represented Kendriya Vidyalaya Sangathan, Mumbai Region (2011–12)

## Leadership & Volunteer Experience

* **HackerRank Campus Ambassador** and *Founder of Coders Club* on campus
* **Student Council Member** – 2014–15 academic year
* **Head Student Coordinator** – *Freaky ‘C’oders*, TECHTONIC 2015
* **Head Event Coordinator** – *Freaky ‘C’oders*, TECHTONIC 2016
