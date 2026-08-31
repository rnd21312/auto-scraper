import { careersJobs } from "@/data/data";
import { SiteButton } from "./SiteButton";

export default function Careers() {
  return (
    <section className="careers" id="careers">
      <div className="container careers-grid">
        <div className="career-image"></div>
        <div>
          <div className="eyebrow" style={{ color: "#b9cdbf" }}>
            Careers at A&A
          </div>
          <h2>Build what gets rebuilt.</h2>
          <p>
            We&apos;re building a stronger recycling operation in Barrie and
            creating opportunities for people who want to work in an
            essential, hands-on industry.
          </p>
          <div className="jobgrid">
            {careersJobs.map((job) => (
              <div className="job" key={job.title}>
                <strong>{job.title}</strong>
                <p>{job.description}</p>
              </div>
            ))}
          </div>
          <p>
            <strong>Interested in joining A&A?</strong> Send us your resume for future opportunities.
          </p>
          <SiteButton href="#" style={{ color: "#fff", borderColor: "#8da092" }}>
            Explore Careers ↗
          </SiteButton>
        </div>
      </div>
    </section>
  );
}
