# Vivek Sharma

**Tech Lead – Data Engineering · Data Platform Architecture · Engineering Leadership**

Bengaluru, India · [viveksharma9413@gmail.com](mailto:viveksharma9413@gmail.com) · [LinkedIn](https://www.linkedin.com/in/viveksharma9413/) · [Portfolio](https://viveksharma9413.github.io) · [WhatsApp +91 97621 34796](https://wa.me/919762134796)

## Professional Summary

Tech Lead with 10 years of experience building data platforms in healthcare, fintech, SaaS and AdTech. At CertifyOS I lead data integration for provider credentialing, the process of verifying clinicians' licenses, sanctions and history for health plans, across 4M+ attributed state-license records. I own the platform's architecture and roadmap, set engineering standards, lead cross-team data-quality and incident efforts, and mentor engineers and analysts. I've built and led data teams at Slice and InCred. I champion AI-assisted engineering with evidence-first guardrails.

## Core Skills

- **Leadership:** Architecture and design reviews, incident response, release governance, roadmap and tech-debt ownership, cross-team programs, hiring and mentoring
- **Data Platforms:** GCP (BigQuery, Composer/Airflow, Dataflow, Pub/Sub, GCS) · AWS (EMR, Glue, Kinesis, Lambda, S3) · Spark, Databricks/Delta Lake, Trino, Hive, Kafka
- **Data Modelling:** Medallion layers, CDC, SCD Type 2, entity matching and attribution, data contracts
- **Engineering:** Python, PySpark, SQL · GitHub Actions, Docker, Terraform, CI/CD
- **AI-Assisted Engineering:** Claude Code, Codex, Cursor · LLM/vision document extraction · human-in-the-loop review design
- **Also Used:** Gemini, Jenkins, Spark Streaming, Firehose, RDS, JavaScript, Bash, C#, Django, JSON schema mapping, REST APIs, Slack APIs, Artifact Registry, DAG Factory, Metabase, Superset, Tableau (basic)

## Professional Experience

### CertifyOS

**Tech Lead – Data Engineering** | Mar 2026 – Present · Remote (Bengaluru)<br>
**Senior Data Engineer** | Sep 2024 – Feb 2026

#### Leadership & Ownership

- Lead delivery for the data integration team: scope and assign work for a core engineering group and coordinate Platform, Scraper, Research and Data Ops teams. Mentored 6 engineers and 4 analysts.
- Step up wherever the team needs leadership: took on engineering-manager and product responsibilities for data integration, setting priorities, running planning and coaching engineers through 1:1s and career conversations.
- Help build the team: interview data-engineering candidates, raised the bar on the interview process, and champion growth paths for high performers.
- Led a cross-team data-quality program that lifted the credentialing data-quality score from 85% to 92% and maintains it there through automated refresh and a detection-and-recovery loop for daily staleness and system regressions; now leading the push to 95%+.
- Led engineering review and approved pipeline releases during a cross-team production stabilisation; 10 fixes shipped in six days.
- Own the platform roadmap, tech-debt register and 20+ epics. Set bulk data-change, release and runbook standards.
- Champion AI-assisted engineering: use Claude and Codex agents for data-quality analysis, design and incident debugging, and verify every finding against source data.
- Author architecture designs and technical specs for data integration, ingestion and recovery, and present them to engineering leadership.

#### Architecture & Delivery

- Designed the config-driven ingestion system that replaced 500+ manual license processors and now underpins 4M+ attributed state-license records.
- Co-developed matching that raised provider attribution from 75% to 97%.
- Designed step-level retries for external credentialing data pipelines. In the first week, roster and data-fetch retries fell 71% and retry success rose from 60% to 81%.
- Designed the DEA/CDS migration, three-stage NPDB enrollment, and the license-refresh workflow behind a rolling 30-day cadence.
- Migrated federal and state sanctions sources onto the unified pipeline with automated alerting, and removed Social Security numbers before data reaches downstream systems.
- Built internal tools for data quality and license refresh visibility. Fixed a silent 3,599-record ingestion failure, recovered nurse-license matches, and added DEA and ABMS data to practitioner records.

### 6sense

**Senior Data Engineer** | Oct 2022 – Sep 2024 · Pune, India (Remote)

- Lead developer of internal Big Data Platform tools (Singlestore ETL framework, data extractor, Hive table cloning) on a platform running over 1 million jobs a day.
- Owned 3 internal tools adopted by 5+ platform teams and standardised data contracts and SLAs across 4+ teams, reducing breakages by 80%.
- Cut lead enrichment time from 45 to 18 minutes by tuning Spark jobs.

### InCred Financial Services

**Tech Lead – Data Engineering** | May 2022 – Sep 2022 · Bengaluru<br>
**Senior Data Engineer** | Apr 2021 – Apr 2022

- Tech Lead and platform owner for the credit risk and analytics data platform: led four engineers, set coding and review standards and cut infrastructure spend by 30%.
- Architected near-real-time CDC ingestion from MySQL, Postgres and DynamoDB into Databricks Delta Lake using AWS DMS, Kinesis and S3.
- Moved unstable on-prem Kafka-Dynamo pipelines to AWS Kinesis Firehose and partnered with ML teams on feature stores.

### Slice

**Data Engineering Lead** | Nov 2020 – Apr 2021 · Bengaluru<br>
**Data Engineer** | Nov 2019 – Oct 2020

- Promoted to Data Engineering Lead within a year. Built and led a three-engineer team and chose the foundational data systems.
- Designed the data lake, warehouse and User Graph used in credit underwriting. Moving analytics off MongoDB saved about $10K per month.
- Built self-serve data publishing for analysts and a Slack pipeline alerting framework adopted across teams.

### Particle41 India LLP

**Software Developer** | Nov 2016 – Oct 2019 · Pune

- Took on lead-developer responsibilities within three years, leading identity, ML and full-stack delivery for U.S. and EU clients.
- Built Spark and Hive identity-onboarding pipelines and a GraphFrames identity graph, and led an ML ad-targeting team.
- Mentored three developers and earned recognition from a U.S. client CTO for leadership and reliability.

### Persistent Systems

**Project Intern** | Sep 2015 – Jun 2016 · Pune

- Built a Django stock forecasting prototype for a sponsored engineering project.

## Education & Recognition

B.E. Information Technology, University of Pune (2016) (73.08%) · ACM ICPC Amritapuri Regional Qualifier (2014) · TCS CodeVita Global Rank #242 (2014)

- **School:** 12th (HSC), Kendriya Vidyalaya No.3, Pune (82.20%) · 10th (SSC), Kendriya Vidyalaya No.3, Pune (91.20%)
- **Certifications:** Introduction to Big Data (Coursera, 2019) · SQL Fundamentals (SoloLearn, 2016)
- **Publication:** [Stock Market Forecasting Using Hybrid Methodology, IJIR Vol 2 No 6 (2016)](https://www.imperialjournals.com/index.php/IJIR/issue/view/10)
