// Restraining Order Against Morning — oversleeping as a legal obligation.
// The bed is the plaintiff; the narrator merely complied with the court.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

class OversleepExcuse {
  private readonly line: string;
  constructor(line: string) {
    this.line = line;
  }

  check(): void {
    if (this.line.length > 120) {
      throw new Error(`${this.line.length} chars exceeds the 120 gate`);
    }
  }

  publish(directory: string): void {
    this.check();
    mkdirSync(directory, { recursive: true });
    writeFileSync(join(directory, "entry.txt"), `${this.line}\n`);
  }
}

const excuse = new OversleepExcuse(
  "My bed filed a restraining order against morning, so I was legally required to stay until noon.",
);
excuse.publish(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");
console.log("oversleep excuse written");
