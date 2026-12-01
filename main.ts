// The Funniest Deadline Excuse — make.fun entry for @panji913.
// Prints a single one-line excuse, exactly 99 characters.

const opening = "I didn't miss the deadline";
const separator = "—";
const punchline =
  "I outsourced it to Future Me, and Future Me just filed for bankruptcy.";

const excuse = [opening, separator, punchline].join(" ");

// Written without a trailing newline: the exact 99-character line,
// and nothing else, is the program's whole output.
process.stdout.write(excuse);
