import type { SkillCategory } from "../types";

export const skillCategories: SkillCategory[] = [
  {
    id: "languages",
    title: "Programming Languages",
    skills: [
      { name: "C++", level: 90, icon: "cpp" },
      { name: "Python", level: 85, icon: "python" },
      { name: "JavaScript", level: 78, icon: "javascript" },
    ],
  },
  {
    id: "frontend",
    title: "Frontend",
    skills: [
      { name: "HTML5", level: 92, icon: "html5" },
      { name: "CSS3", level: 88, icon: "css3" },
      { name: "React", level: 80, icon: "react" },
      { name: "Tailwind CSS", level: 85, icon: "tailwind" },
    ],
  },
  {
    id: "database",
    title: "Database",
    skills: [{ name: "MySQL", level: 75, icon: "mysql" }],
  },
  {
    id: "tools",
    title: "Tools",
    skills: [
      { name: "Git", level: 85, icon: "git" },
      { name: "GitHub", level: 88, icon: "github" },
      { name: "VS Code", level: 92, icon: "vscode" },
      { name: "CMake", level: 70, icon: "cmake" },
    ],
  },
  {
    id: "concepts",
    title: "Core Concepts",
    skills: [
      { name: "OOP", level: 90, icon: "oop" },
      { name: "STL", level: 82, icon: "stl" },
      { name: "File Handling", level: 85, icon: "file" },
      { name: "REST API", level: 78, icon: "api" },
      { name: "JSON Parsing", level: 80, icon: "json" },
      { name: "Problem Solving", level: 90, icon: "puzzle" },
    ],
  },
];
