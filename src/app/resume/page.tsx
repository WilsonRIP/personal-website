"use client";

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import {
  FaGithub,
  FaYoutube,
  FaTwitch,
  FaDiscord,
  FaCode,
  FaCamera,
  FaVideo,
  FaPaintBrush,
} from "react-icons/fa"; // Example icons

const fadeIn = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

// Define types for skills and links
interface Skill {
  name: string;
  icon: React.ReactNode;
}

interface ResumeLink {
  url: string;
  name: string;
  icon: React.ReactNode;
}

// --- Resume Data ---
const resumeData = {
  name: "WilsonIIRIP / Luke",
  experience: "Indeterminate",
  skills: [
    { name: "Full Stack Developer", icon: <FaCode /> },
    { name: "Vibe Coder", icon: <FaCode /> }, // Using code icon as placeholder
    { name: "Photographer", icon: <FaCamera /> },
    { name: "Video Editor", icon: <FaVideo /> },
    { name: "Photo Editor", icon: <FaPaintBrush /> },
    { name: "Streamer", icon: <FaTwitch /> },
    { name: "YouTuber", icon: <FaYoutube /> },
  ] as Skill[],
  links: [
    {
      url: "https://www.youtube.com/@wilsonrip",
      name: "YouTube",
      icon: <FaYoutube />,
    },
    {
      url: "https://github.com/WilsonRIP",
      name: "GitHub Page",
      icon: <FaGithub />,
    },
    {
      url: "https://www.twitch.tv/wilsoniirip",
      name: "Twitch Channel",
      icon: <FaTwitch />,
    },
    {
      url: "https://discord.gg/wKHnwHYgzF",
      name: "Wilson Dev Zone Discord",
      icon: <FaDiscord />,
    },
  ] as ResumeLink[],
};
// ---

export default function ResumePage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 pt-12 pb-24 sm:px-6">
      <motion.div
        className="w-full max-w-4xl space-y-10 bg-card border rounded-xl p-8 lg:p-12"
        initial="hidden"
        animate="visible"
        variants={staggerContainer}
      >
        {/* Header */}
        <motion.div
          variants={fadeIn}
          className="border-b pb-6 mb-8"
        >
          <h1 className="text-display mb-3">
            {resumeData.name}
          </h1>
          <p className="text-lg">
            Experience: {resumeData.experience}
          </p>
        </motion.div>

        {/* Skills Section */}
        <motion.section variants={fadeIn}>
          <h2 className="text-2xl font-semibold mb-6">
            Skills
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {resumeData.skills.map((skill) => (
              <div
                key={skill.name}
                className="flex items-center space-x-3 p-3 bg-muted rounded-lg border border-border"
              >
                <span className="text-primary text-xl">{skill.icon}</span>
                <span className="text-sm font-medium">
                  {skill.name}
                </span>
              </div>
            ))}
          </div>
        </motion.section>

        {/* Links Section */}
        <motion.section variants={fadeIn}>
          <h2 className="text-2xl font-semibold mb-6">
            Links & Profiles
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {resumeData.links.map((link) => (
              <Link
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center space-x-4 p-4 bg-muted rounded-lg border border-border hover:bg-secondary transition-colors duration-200"
              >
                <span className="text-primary text-2xl">{link.icon}</span>
                <div>
                  <p className="text-md font-semibold group-hover:text-primary transition-colors duration-200">
                    {link.name}
                  </p>
                  <p className="text-xs text-muted-foreground break-all">
                    {link.url}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </motion.section>
      </motion.div>
    </main>
  );
}
