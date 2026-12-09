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
          description: "Lead data integration for provider credentialing. Designed step-level retries and reviewed a rollout after which platform CAQH retries fell 71% in the first week."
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
        description: "Built reusable tools for the Big Data Platform and cut lead enrichment time from 45 to 18 minutes by tuning Spark jobs."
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
          description: "Led the data platform behind credit risk and analytics, mentored a four-person team, and reduced infrastructure spend by 30%."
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
          description: "Built the data team from scratch and designed the warehouse and User Graph, helping inform credit underwriting decisions."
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
        description: "Built Spark pipelines for client identity onboarding and grew into leading delivery across data and application projects."
      }],
      link: "companies/particle41.html"
    },
    {
      company: "HackerRank",
      dates: "Nov 2014 – Jul 2016",
      roles: [{
        title: "Campus Ambassador",
        note: "Sinhgad Academy of Engineering, Pune",
        description: "Organized campus and intercollegiate programming contests and connected students with HackerRank challenges."
      }]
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
