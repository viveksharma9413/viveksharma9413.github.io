document.addEventListener("DOMContentLoaded", function () {
  const timeline = document.getElementById("timeline");
  const eventTemplate = document.getElementById("timelineEvent");
  const dialog = document.getElementById("companyModal");
  const details = document.getElementById("modalBody");
  let detailsRequest;

  const experiences = [
    {
      company: "CertifyOS",
      dates: "Sep 2024 – Present",
      roles: [
        {
          title: "Tech Lead – Data Engineering",
          dates: "Mar 2026 – Present",
          description: "Lead data integration for provider data credentialing, monitoring and management. Own the platform roadmap, engineering standards and release governance, and mentor 6 engineers and 4 analysts. Designed step-level retries and reviewed a rollout after which platform CAQH roster and data-fetch retries fell 71% in the first week. Champions AI-assisted engineering across analysis, design and debugging."
        },
        {
          title: "Senior Data Engineer",
          dates: "Sep 2024 – Feb 2026",
          note: "Full-time · India · Remote",
          description: "Automated ingestion for 500+ state license formats and built BigQuery transformations for provider data."
        }
      ],
      link: "companies/certifyos.html"
    },
    {
      company: "6sense",
      dates: "Oct 2022 – Sep 2024",
      roles: [{
        title: "Senior Data Engineer",
        note: "Full-time · Pune District, Maharashtra, India · Remote",
        description: "Lead developer of internal Big Data Platform tools on a platform running over 1 million jobs a day. Owned 3 tools adopted by 5+ teams, standardised data contracts and SLAs across 4+ teams (80% fewer breakages) and cut lead enrichment time from 45 to 18 minutes by tuning Spark jobs."
      }],
      link: "companies/6sense.html"
    },
    {
      company: "InCred Financial Services",
      dates: "Apr 2021 – Sep 2022",
      roles: [
        {
          title: "Tech Lead – Data Engineering",
          dates: "May 2022 – Sep 2022",
          note: "Full-time · Bengaluru, Karnataka, India · Hybrid",
          description: "Tech lead and platform owner for the data platform behind credit risk and analytics. Architected CDC ingestion, mentored a four-person team, set coding and review standards, and cut infrastructure spend by 30%."
        },
        {
          title: "Senior Data Engineer",
          dates: "Apr 2021 – Apr 2022",
          note: "Full-time · Bengaluru, Karnataka, India",
          description: "Built pipelines that streamed changes from operational databases into Delta Lake for near-real-time analytics."
        }
      ],
      link: "companies/incred.html"
    },
    {
      company: "Slice",
      dates: "Nov 2019 – Apr 2021",
      roles: [
        {
          title: "Data Engineering Lead",
          dates: "Nov 2020 – Apr 2021",
          note: "Full-time · Bengaluru, Karnataka, India",
          description: "Promoted to lead within about a year. Built and led a three-engineer data team, owned stakeholder relationships across risk, analytics and product, and designed the warehouse and User Graph that informed credit underwriting. Saved about $10K a month in infrastructure."
        },
        {
          title: "Data Engineer",
          dates: "Nov 2019 – Oct 2020",
          note: "Bengaluru Area, India",
          description: "Built the foundations of the data platform, maintained production databases, and reworked risk servers for better performance."
        }
      ],
      link: "companies/slice.html"
    },
    {
      company: "Particle41",
      dates: "Nov 2016 – Oct 2019",
      roles: [{
        title: "Software Developer",
        note: "Pune/Pimpri-Chinchwad Area",
        description: "Took on lead-developer responsibilities within three years. Built Spark identity onboarding and ID graph pipelines, led an ad-targeting ML team and mentored three developers; recognised by a U.S. client CTO for leadership and reliability."
      }],
      link: "companies/particle41.html"
    },
    {
      company: "Persistent Systems",
      dates: "Sep 2015 – Jun 2016",
      roles: [{
        title: "Project Intern",
        note: "Pune Area, India",
        description: "Built a Django prototype that used technical indicators to forecast stock prices for a sponsored final-year engineering project."
      }],
      link: "companies/persistent.html"
    }
  ];

  async function openCompanyDetails(event, company, link) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

    event.preventDefault();
    detailsRequest?.abort();
    const request = new AbortController();
    detailsRequest = request;
    details.textContent = "Loading experience details…";
    dialog.setAttribute("aria-label", `${company} experience`);
    if (!dialog.open) dialog.showModal();

    try {
      const response = await fetch(link.href, { signal: request.signal });
      if (!response.ok) throw new Error("Could not load experience details");

      const companyPage = new DOMParser().parseFromString(await response.text(), "text/html");
      const card = companyPage.querySelector(".modal-card");
      if (!card) throw new Error("Experience details are missing");

      if (!request.signal.aborted) details.replaceChildren(card);
    } catch {
      if (request.signal.aborted) return;
      const fallback = document.createElement("a");
      fallback.href = link.href;
      fallback.textContent = `Open the ${company} experience page`;
      details.replaceChildren("Could not load experience details. ", fallback);
    }
  }

  for (const experience of experiences) {
    const item = eventTemplate.content.cloneNode(true);
    item.querySelector(".timeline__company").textContent = experience.company;
    item.querySelector(".timeline__dates").textContent = experience.dates;

    const roles = item.querySelector(".timeline__roles");
    roles.classList.toggle("timeline__roles--progression", experience.roles.length > 1);
    for (const role of experience.roles) {
      const position = document.createElement("li");
      const title = document.createElement("h3");
      title.textContent = role.title;
      position.append(title);

      for (const [text, className] of [
        [role.dates, "timeline__role-dates"],
        [role.note, "timeline__role-note"],
        [role.description, "timeline__role-description"]
      ]) {
        if (!text) continue;
        const paragraph = document.createElement("p");
        paragraph.className = className;
        paragraph.textContent = text;
        position.append(paragraph);
      }
      roles.append(position);
    }

    const link = item.querySelector(".timeline__details");
    if (experience.link) {
      link.href = experience.link;
      link.setAttribute("aria-label", `View experience details for ${experience.company}`);
      link.addEventListener("click", (event) => openCompanyDetails(event, experience.company, link));
    } else {
      link.remove();
    }
    timeline.append(item);
  }

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", () => {
    if (dialog.open) return;
    detailsRequest?.abort();
    details.replaceChildren();
  });
});
