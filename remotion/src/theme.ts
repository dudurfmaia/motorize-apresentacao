import { staticFile } from "remotion";
import { loadFont } from "@remotion/fonts";
loadFont({
  family: "Jakarta",
  url: staticFile("jakarta.woff2"),
  weight: "100 900",
});
export const C = {
  ink: "#0a0a0a",
  paper: "#fafafa",
  yellow: "#ffc800",
  red: "#e30613",
  line: "#e5e5e5",
  muted: "#898986",
  green: "#15803d",
};
export const clamp = {
  extrapolateLeft: "clamp",
  extrapolateRight: "clamp",
} as const;
export const ease = (t: number) =>
  1 - Math.pow(1 - Math.min(1, Math.max(0, t)), 3);
