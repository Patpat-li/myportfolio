"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";

const commands = ["help", "about", "skills", "projects", "contact"];

function getOutput(command: string): string[] {
  switch (command.trim().toLowerCase()) {
    case "help":
      return ["Commands: help · about · skills · projects · contact", "Try the chips below, or type a command."];
    case "about":
      return [
        "const developer = {",
        '  name: "Cheron Patrick A. Lisondra",',
        '  studying: "BS Computer Science",',
        '  stack: ["JavaScript", "TypeScript", "Python",',
        '    "React", "Next.js", "Node.js", "SQL", "Git", "Tailwind CSS"],',
        '  currently: "building my first projects",',
        '  open_to: "internships"',
        "};",
      ];
    case "skills":
      return ["Learning now: JavaScript, TypeScript, Python, React, Next.js,", "Node.js, SQL, Git, and Tailwind CSS."];
    case "projects":
      return ["In progress: this portfolio.", "Coming next: a task tracker and one project yet to be dreamed up."];
    case "contact":
      return ["Email: cheronlisondra@gmail.com", "GitHub: github.com/Patpat-li"];
    case "sudo hire cheron":
      return ["Nice try—request approved! Cheron is open to internships.", "Send the official offer (or just say hello) by email."];
    default:
      return [`Command not found: ${command}`, "Type help to see what this tiny terminal can do."];
  }
}

export default function HeroTerminal() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [isTyping, setIsTyping] = useState(true);
  const typingTimer = useRef<number | null>(null);

  useEffect(() => {
    const initialCommand = "about";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setInput(initialCommand);
      setOutput(getOutput(initialCommand));
      setIsTyping(false);
      return;
    }

    let index = 0;
    typingTimer.current = window.setInterval(() => {
      index += 1;
      setInput(initialCommand.slice(0, index));
      if (index >= initialCommand.length) {
        if (typingTimer.current !== null) window.clearInterval(typingTimer.current);
        typingTimer.current = null;
        setOutput(getOutput(initialCommand));
        setIsTyping(false);
      }
    }, 110);

    return () => {
      if (typingTimer.current !== null) window.clearInterval(typingTimer.current);
    };
  }, []);

  function runCommand(rawCommand: string) {
    const command = rawCommand.trim();
    if (!command) return;
    if (typingTimer.current !== null) window.clearInterval(typingTimer.current);
    typingTimer.current = null;
    setHistory((previous) => [...previous, `> ${command}`]);
    setOutput(getOutput(command));
    setInput("");
    setIsTyping(false);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    runCommand(input);
  }

  function completeCommand(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key !== "Tab") return;
    event.preventDefault();
    const query = input.trim().toLowerCase();
    const match = commands.find((command) => command.startsWith(query)) ?? commands[0];
    setInput(match);
  }

  return (
    <div className="min-w-0 overflow-hidden rounded-2xl border border-white/10 bg-code font-mono text-[12px] leading-relaxed text-[#E8EEE8] shadow-[0_24px_70px_rgba(15,28,21,0.25)] sm:text-[13px]">
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-[#F08A65]" />
        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-[#E3C06A]" />
        <span aria-hidden className="h-2.5 w-2.5 rounded-full bg-[#85B78F]" />
        <span className="ml-2 text-xs text-[#9BA99E]">cheron@portfolio:~</span>
        <span className="ml-auto rounded-full bg-white/5 px-2 py-0.5 text-[10px] text-[#A8B9AA]">interactive</span>
      </div>

      <div className="min-h-[236px] px-4 pb-2 pt-4 sm:min-h-[274px] sm:px-5">
        <div className="mb-3 text-[#9BA99E]">A tiny terminal. A real student. No fake experience.</div>
        {history.map((line, index) => (
          <p key={`${line}-${index}`} className="mb-1 text-[#F0A27E]">{line}</p>
        ))}
        {output.length > 0 && (
          <div role="log" aria-live="polite" aria-atomic="true" className="space-y-1">
            {output.map((line, index) => (
              <p
                key={`${line}-${index}`}
                className={`whitespace-pre-wrap break-words ${
                  line.startsWith("  ") || line === "};" || line === "const developer = {"
                    ? "text-[#B9D2BC]"
                    : "text-[#DCE5DD]"
                }`}
              >
                {line}
              </p>
            ))}
          </div>
        )}
        <form onSubmit={submit} className="mt-3 flex items-center gap-2">
          <label htmlFor="terminal-command" className="shrink-0 text-[#F0A27E]">&gt;</label>
          <input
            id="terminal-command"
            aria-label="Type a terminal command"
            autoComplete="off"
            spellCheck={false}
            value={input}
            className="min-h-11 min-w-0 flex-1 bg-transparent text-[#F4F7F1] outline-none placeholder:text-[#77867A] focus-visible:ring-0"
            onChange={(event) => {
              if (typingTimer.current !== null) window.clearInterval(typingTimer.current);
              typingTimer.current = null;
              setIsTyping(false);
              setInput(event.target.value);
            }}
            onKeyDown={completeCommand}
            placeholder="type a command"
          />
          {isTyping && <span aria-hidden className="h-4 w-1.5 animate-blink bg-[#F0A27E] motion-reduce:animate-none" />}
          <button type="submit" className="sr-only">Run command</button>
        </form>
      </div>

      <div className="flex flex-wrap items-center gap-2 border-t border-white/10 px-4 py-3 sm:px-5">
        <span className="mr-1 text-[10px] uppercase tracking-[0.14em] text-[#89988C]">Try</span>
        {commands.map((command) => (
          <button
            key={command}
            type="button"
            onClick={() => runCommand(command)}
            className="terminal-command-chip rounded-md border border-white/10 px-2 py-1 text-[11px] text-[#D4E1D5] transition-colors hover:border-[#F0A27E]/60 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0A27E]"
          >
            {command}
          </button>
        ))}
      </div>
    </div>
  );
}
