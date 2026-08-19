"use client";

import { useState } from "react";
import ModeSelect from "@/components/ModeSelect";
import SlotMachine from "@/components/SlotMachine";
import HumanMode from "@/components/HumanMode";

type Mode = "select" | "machine" | "human";

export default function Home() {
  const [mode, setMode] = useState<Mode>("select");

  return (
    <div className="arcade-page">
      {mode === "select" && (
        <ModeSelect
          onSelectMachine={() => setMode("machine")}
          onSelectHuman={() => setMode("human")}
        />
      )}
      {mode === "machine" && <SlotMachine onBack={() => setMode("select")} />}
      {mode === "human" && <HumanMode onBack={() => setMode("select")} />}
    </div>
  );
}
