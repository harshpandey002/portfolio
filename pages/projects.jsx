/* eslint-disable @next/next/no-img-element */
import AnimatedText from "@/components/AnimatedText";
import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { cards, fadeIn, hr, noStagger, stagger } from "helper/animate";
import { projects } from "helper/projects";
import Link from "next/link";
import { useState } from "react";
import { BiLinkExternal } from "react-icons/bi";

const isActive = (project) => project.url?.link || project.status;

const retired = [
  ...projects.filter((project) => !isActive(project)),
  {
    title: "EduCompanion",
    summary:
      "An education platform with affiliate links, where users explore the learning paths and courses needed to excel in a domain.",
  },
  {
    title: "Beyond Pinks",
    summary:
      "A mentoring platform for women and LGBT employees, who can book a slot with leaders of big companies.",
  },
];

export default function Projects() {
  const aiProjects = projects.filter((p) => isActive(p) && p.builtWith === "ai");
  const handProjects = projects.filter((p) => isActive(p) && p.builtWith !== "ai");

  return (
    <Layout title="Projects – Harsh Pandey">
      <div>
        <motion.div
          key="projects"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={stagger}
        >
          <h1 className="text-[60px] leading-[1.1] font-bold text-text-primary mb-4 mobile:text-[32px] mobile:leading-[1.4] mobile:mt-8 mobile:!mb-8">
            <AnimatedText>Projects</AnimatedText>
          </h1>

          <motion.p className="text-lg leading-[var(--line-height)] text-text-muted" variants={noStagger}>
            <AnimatedText>
              Products of various types and sizes: platforms, mobile apps,
              trading tools, Web3 interfaces and developer utilities. They are
              split by how they were made, with AI or by hand.
            </AnimatedText>
          </motion.p>
        </motion.div>

        <motion.hr
          variants={hr}
          initial="hidden"
          animate="visible"
          exit="exit"
          id="hr"
        />

        <motion.section
          variants={cards}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <SectionHeading title="Built with AI">
            Recent products, made since AI coding tools became part of how I
            work. The product, design and architecture decisions are mine; AI
            wrote much of the code with me. Three of them are out for anyone to
            use, and you can find those on the{" "}
            <Link href="/apps" scroll={false}>
              <a className="text-text-heading underline underline-offset-4 hover:text-white">Apps page</a>
            </Link>
            .
          </SectionHeading>
          <Grid>
            {aiProjects.map((data) => (
              <Project key={data.title} data={data} />
            ))}
          </Grid>
        </motion.section>

        <motion.hr
          variants={hr}
          initial="hidden"
          animate="visible"
          exit="exit"
          id="hr"
        />

        <motion.section
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <SectionHeading title="Built by hand">
            From the years before AI could write code. Everything here was
            designed, typed and debugged the long way.
          </SectionHeading>
          <Grid>
            {handProjects.map((data) => (
              <Project key={data.title} data={data} />
            ))}
          </Grid>
        </motion.section>

        <motion.hr
          variants={hr}
          initial="hidden"
          animate="visible"
          exit="exit"
          id="hr"
        />

        <motion.section
          variants={fadeIn}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <SectionHeading title="Graveyard">
            Significant projects I worked on that are now retired.
          </SectionHeading>
          <div className="grid grid-cols-2 gap-x-8 gap-y-8 mobile:grid-cols-1">
            {retired.map(({ title, summary, skills }) => (
              <div key={title}>
                <h3 className="text-[17px] font-semibold text-text-heading">{title}</h3>
                <p className="mt-2 text-base text-text-body leading-[var(--line-height)]">{summary}</p>
                {skills && (
                  <p className="mt-2 text-sm text-text-meta">{skills.join(" · ")}</p>
                )}
              </div>
            ))}
          </div>
        </motion.section>
      </div>
    </Layout>
  );
}

function SectionHeading({ title, children }) {
  return (
    <div className="mb-10">
      <h2 className="text-[32px] text-text-heading font-semibold mobile:text-2xl mobile:font-bold">{title}</h2>
      <p className="mt-3 text-text-body text-base leading-[var(--line-height)]">{children}</p>
    </div>
  );
}

function Grid({ children }) {
  return (
    <div className="grid grid-cols-2 items-start gap-x-6 gap-y-10 mobile:grid-cols-1">
      {children}
    </div>
  );
}

function Project({ data }) {
  const { image, title, summary, description, skills, url, status } = data;
  const [showDetails, setShowDetails] = useState(false);
  const note = [url.link ? null : url.label, status].filter(Boolean).join(" · ");

  return (
    <article>
      {image && (
        <img
          className="rounded-card w-full aspect-[1350/751] object-cover border border-card-border mb-5"
          src={`/${image}`}
          alt={title}
        />
      )}
      <h3 className="text-xl font-semibold text-text-heading">{title}</h3>
      <p className="mt-2 text-text-body text-base leading-[var(--line-height)]">{summary}</p>
      <p className="mt-3 text-sm text-text-meta leading-relaxed">{skills.join(" · ")}</p>

      {showDetails && (
        <div className="mt-4 flex flex-col gap-3">
          {description.map((desc, i) => (
            <p className="text-text-body text-[15px] leading-[var(--line-height)]" key={i + 1}>{desc}</p>
          ))}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
        {url.link && (
          <a
            href={url.link}
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-text-heading hover:text-white"
          >
            {url.label} <BiLinkExternal />
          </a>
        )}
        {note && <span className="text-text-muted">{note}</span>}
        <button
          onClick={() => setShowDetails((prev) => !prev)}
          aria-expanded={showDetails}
          className="text-text-muted underline underline-offset-4 hover:text-white"
        >
          {showDetails ? "Less" : "More"}
        </button>
      </div>
    </article>
  );
}
