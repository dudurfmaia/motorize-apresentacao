import { useCurrentFrame, useVideoConfig } from "remotion";
import type { Caption } from "@remotion/captions";
import data from "../../public/v2/captions-user.json";
export const UserCaptionsV2 = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ms = (frame / fps) * 1000;
  const c = (data as Caption[]).find((c) => ms >= c.startMs && ms < c.endMs);
  return c ? (
    <div
      style={{
        position: "absolute",
        bottom: 55,
        left: 200,
        right: 200,
        textAlign: "center",
        fontFamily: "Jakarta",
        fontSize: 40,
        lineHeight: 1.35,
        color: "white",
      }}
    >
      <span
        style={{
          display: "inline-block",
          maxWidth: 2100,
          background: "#080909ed",
          padding: "14px 28px",
          borderRadius: 12,
        }}
      >
        {c.text}
      </span>
    </div>
  ) : null;
};
