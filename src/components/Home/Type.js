import React from "react";
import Typewriter from "typewriter-effect";

function Type() {
  return (
    <Typewriter
      options={{
        strings: [
          "Software Engineer · Java & Spring Boot",
          "AI Agents & LLM Infrastructure Builder 🤖",
          "Cross-Platform Flutter & Desktop Crafter 📱",
          "Production Support & 99.9% Uptime Survivor 🛡️",
          "Bug Creator & (Reluctant) Fixer 🐛",
          "Corporate Mazdoor 👨‍💼 & Automation Nerd",
          "Jira Ticket Philosopher 🧘",
          "git push --force && pray 🙏",
        ],
        autoStart: true,
        loop: true,
        deleteSpeed: 35,
      }}
    />
  );
}

export default Type;
