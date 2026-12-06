import type { InecPollingUnit } from "@/components/PollingUnitLocator";

export function downloadVoterPassPng(unit: InecPollingUnit): void {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 620;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  // Background paper
  ctx.fillStyle = "#f4f3ee";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Outer border
  ctx.strokeStyle = "#0d1b14";
  ctx.lineWidth = 6;
  ctx.strokeRect(24, 24, canvas.width - 48, canvas.height - 48);

  // Top dark emerald header band
  ctx.fillStyle = "#033d27";
  ctx.fillRect(24, 24, canvas.width - 48, 128);

  ctx.fillStyle = "#6ee7b7";
  ctx.font = "700 20px monospace";
  ctx.fillText("NAIJAVOTE 2027 · DIGITAL POLLING UNIT PASS", 64, 72);

  ctx.fillStyle = "#ffffff";
  ctx.font = "800 36px sans-serif";
  ctx.fillText(`INEC CODE: ${unit.full_code}`, 64, 124);

  // Main unit name
  ctx.fillStyle = "#0d1b14";
  ctx.font = "800 34px sans-serif";
  const unitTitle =
    unit.name.length > 46 ? `${unit.name.slice(0, 43)}...` : unit.name;
  ctx.fillText(unitTitle, 64, 224);

  // Divider
  ctx.strokeStyle = "#d1d5db";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(64, 256);
  ctx.lineTo(canvas.width - 64, 256);
  ctx.stroke();

  // Ward / LGA / State
  ctx.fillStyle = "#475569";
  ctx.font = "700 18px monospace";
  ctx.fillText("WARD (REGISTRATION AREA)", 64, 304);
  ctx.fillText("LGA / STATE", 560, 304);

  ctx.fillStyle = "#0d1b14";
  ctx.font = "700 26px sans-serif";
  ctx.fillText(unit.ward_name.slice(0, 28), 64, 342);
  ctx.fillText(`${unit.lga_name}, ${unit.state_name}`.slice(0, 30), 560, 342);

  if (unit.location) {
    ctx.fillStyle = "#475569";
    ctx.font = "500 20px sans-serif";
    ctx.fillText(`Location: ${unit.location.slice(0, 68)}`, 64, 396);
  }

  // Election schedule strip
  ctx.fillStyle = "#eae8e0";
  ctx.fillRect(64, 434, canvas.width - 128, 86);
  ctx.strokeStyle = "#006b3f";
  ctx.lineWidth = 3;
  ctx.strokeRect(64, 434, canvas.width - 128, 86);

  ctx.fillStyle = "#006b3f";
  ctx.font = "700 18px monospace";
  ctx.fillText("2027 ELECTION DATES · POLLS OPEN 8:30 AM - 2:30 PM WAT", 88, 468);

  ctx.fillStyle = "#0d1b14";
  ctx.font = "700 22px sans-serif";
  ctx.fillText(
    "Presidential/NASS: Jan 16, 2027   |   Governorship/Assembly: Feb 6, 2027",
    88,
    502,
  );

  // Footer
  ctx.fillStyle = "#64748b";
  ctx.font = "500 16px sans-serif";
  ctx.fillText(
    "Bring your original PVC for BVAS accreditation. Non-partisan civic tool — verify updates on inecnigeria.org",
    64,
    568,
  );

  const link = document.createElement("a");
  link.download = `naijavote-pass-${unit.full_code.replaceAll("/", "-")}.png`;
  link.href = canvas.toDataURL("image/png");
  link.click();
}

export function buildWhatsAppShareUrl(unit: InecPollingUnit): string {
  const lines = [
    `*My 2027 Polling Unit (NaijaVote 2027)*`,
    `Unit: ${unit.name}`,
    `INEC Code: ${unit.full_code}`,
    `Ward: ${unit.ward_name}`,
    `LGA / State: ${unit.lga_name}, ${unit.state_name}`,
    `Polls: Jan 16 & Feb 6, 2027 (8:30 AM - 2:30 PM WAT)`,
  ];
  return `https://wa.me/?text=${encodeURIComponent(lines.join("\n"))}`;
}
