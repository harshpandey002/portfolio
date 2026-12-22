/* eslint-disable @next/next/no-img-element */
import AnimatedText from "@/components/AnimatedText";
import Layout from "@/components/Layout";
import { motion } from "framer-motion";
import { cards, hr, noStagger, stagger } from "helper/animate";
import { apps } from "helper/apps";
import { BiLinkExternal } from "react-icons/bi";

export default function Apps() {
  return (
    <Layout
      title="Apps – Harsh Pandey"
      description="Apps by Harsh Pandey that you can use today: Pouch, Bluff Club and Unscroll."
    >
      <div>
        <motion.div
          key="apps"
          initial="hidden"
          animate="visible"
          exit="exit"
          variants={stagger}
        >
          <h1 className="text-[60px] leading-[1.1] font-bold text-text-primary mb-4 mobile:text-[32px] mobile:leading-[1.4] mobile:mt-8 mobile:!mb-8">
            <AnimatedText>Apps</AnimatedText>
          </h1>

          <motion.p className="text-lg leading-[var(--line-height)] text-text-muted" variants={noStagger}>
            <AnimatedText>
              Apps I've published and keep improving. They're made for people
              to use, so pick one and try it.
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

        <motion.div
          variants={cards}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="flex flex-col gap-4"
        >
          {apps.map((app) => (
            <a
              key={app.title}
              href={app.link}
              target="_blank"
              rel="noreferrer"
              className="rounded-card p-8 flex gap-8 border border-card-border bg-card hover:bg-card-hover mobile:flex-col mobile:gap-5 mobile:p-6"
            >
              <img
                className="w-20 h-20 min-w-[80px] rounded-img object-cover"
                src={`/${app.icon}`}
                alt=""
              />
              <span className="flex flex-col">
                <span className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h2 className="text-[22px] font-semibold text-text-heading">{app.title}</h2>
                  <span className="text-sm text-text-meta">
                    {app.platform} · {app.status}
                  </span>
                </span>
                <p className="mt-2 text-base text-text-body leading-[var(--line-height)]">
                  {app.description}
                </p>
                <span className="mt-4 flex items-center gap-2 text-base text-text-heading">
                  {app.label} <BiLinkExternal />
                </span>
              </span>
            </a>
          ))}
        </motion.div>
      </div>
    </Layout>
  );
}
