/**
 * Dholera research sites run by the Ethique Realty team.
 *
 * Only sites with `live: true` get a link on /research. A site on a Vercel
 * preview stays unlinked (previews are noindex). When a site's domain is
 * attached and returns HTTP 200, set `live: true` and the `url` to the domain.
 */
export type ResearchSite = {
  name: string;
  job: string;
  url: string;
  live: boolean;
};

export const researchSites: ResearchSite[] = [
  {
    name: "DSIR Gyan",
    job: "Plain facts about Dholera SIR: villages, TP schemes, zones and projects.",
    url: "https://dsirgyan.com",
    live: true,
  },
  {
    name: "Dholera Plots for Sale",
    job: "Plot listings in Dholera with the papers we check before listing.",
    url: "https://dholeraplotsforsale.com",
    live: true,
  },
  {
    name: "Dholera Investors Guide",
    job: "How buying a plot in Dholera works, step by step, with the costs.",
    url: "https://dholerainvestorsguide.com",
    live: false,
  },
  {
    name: "Dholera Atlas",
    job: "A map of every big project in Dholera, with its status and source.",
    url: "https://map.dsirgyan.com",
    live: true,
  },
  {
    name: "Dholera Weekly",
    job: "Five checked Dholera news items every week, on WhatsApp.",
    url: "https://weekly.dsirgyan.com",
    live: true,
  },
  {
    name: "Dholera Fraud Check",
    job: "A 7-step check to run on any plot before you pay.",
    url: "https://dholerafraud.com",
    live: true,
  },
  {
    name: "Dholera Price Index",
    job: "Jantri and asking rates by TP scheme.",
    url: "https://dholerabazaar.in",
    live: true,
  },
  {
    name: "Dholera Plot Care",
    job: "Site visits and photo reports for people who already own a plot.",
    url: "https://dholerameinplots.com",
    live: true,
  },
  {
    name: "Dholera Company Tracker",
    job: "The real status of companies in Dholera: MoU, land, building, running.",
    url: "https://companies.dsirgyan.com",
    live: true,
  },
  {
    name: "Corridor Living",
    job: "Where staff of the Sanand and Dholera chip plants can live.",
    url: "https://dsirflats.com",
    live: true,
  },
  {
    name: "Dholera NRI Desk",
    job: "Which plots NRIs can buy, and how payment, POA and tax work.",
    url: "https://nri.dholerainvestorsguide.com",
    live: true,
  },
  {
    name: "Dholera and Lothal day trip",
    job: "A Sunday trip from Ahmedabad to Dholera and Lothal.",
    url: "https://lothal.dsirgyan.com",
    live: true,
  },
];
