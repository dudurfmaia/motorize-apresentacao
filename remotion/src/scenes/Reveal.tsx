import { useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { Stage, Logo, Eyebrow } from "../Elements";
import { C, clamp } from "../theme";
export const Reveal = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Stage light>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 42%,#fff 5%,#dedbd3 70%,#b0afa7)",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 80,
          right: 80,
          top: "50%",
          height: 1,
          background: "#17171715",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          opacity: f >= 0.3 * fps ? 1 : 0,
          scale: interpolate(
            f,
            [0.3 * fps, 1.2 * fps, 5 * fps],
            [1.13, 1, 0.94],
            clamp,
          ),
        }}
      >
        <Logo width={770} />
        <div
          style={{
            marginTop: -65,
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: 9,
          }}
        >
          QUEM MOVE A CIDADE.
        </div>
        <Eyebrow style={{ marginTop: 45, color: C.ink, fontSize: 16 }}>
          CADASTRO · CREDENCIAL · GESTÃO
        </Eyebrow>
      </div>
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: interpolate(f, [0, 0.3 * fps], [2560, 0], clamp),
          height: "100%",
          background: C.yellow,
        }}
      />
    </Stage>
  );
};
