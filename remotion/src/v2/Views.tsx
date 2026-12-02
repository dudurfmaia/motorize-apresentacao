import React from "react";
import {
  CanvasImage,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {
  Stage,
  Ambience,
  Demo,
  Eyebrow,
  Heading,
  Phone,
  Check,
} from "../Elements";
import { C, clamp } from "../theme";
export const MobileView = ({
  chapter,
  title,
  detail,
  screen,
  scroll = 0,
  children,
}: {
  chapter: string;
  title: string;
  detail: string;
  screen: string;
  scroll?: number;
  children?: React.ReactNode;
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Stage>
      <Ambience />
      <Demo />
      <div style={{ position: "absolute", left: 140, top: 180, width: 1100 }}>
        <Eyebrow>{chapter}</Eyebrow>
        <div style={{ marginTop: 45 }}>
          <Heading size={120}>{title}</Heading>
        </div>
        <p
          style={{
            fontSize: 38,
            lineHeight: 1.5,
            color: "#bbb",
            maxWidth: 950,
            marginTop: 42,
          }}
        >
          {detail}
        </p>
        {children}
      </div>
      <Phone
        x={1600}
        y={110}
        width={610}
        tilt={interpolate(f, [0, 7 * fps], [-10, -3], clamp)}
        rotate={-3}
      >
        <div style={{ overflow: "hidden", height: 1100 }}>
          <CanvasImage
            src={staticFile(screen)}
            style={{
              width: "100%",
              height: "auto",
              translate: `0 ${-interpolate(f, [1 * fps, 6 * fps], [0, scroll], clamp)}px`,
            }}
          />
        </div>
      </Phone>
      <div
        style={{
          position: "absolute",
          left: 145,
          bottom: 105,
          fontSize: 20,
          color: "#aaa",
        }}
      >
        Interface da aplicação real · dados de demonstração
      </div>
    </Stage>
  );
};
export const DesktopView = ({
  chapter,
  title,
  screen,
  pan = 0,
  detail,
}: {
  chapter: string;
  title: string;
  screen: string;
  pan?: number;
  detail: string;
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <Stage>
      <Ambience />
      <Demo />
      <div style={{ position: "absolute", top: 105, left: 140 }}>
        <Eyebrow>{chapter}</Eyebrow>
        <div style={{ marginTop: 25 }}>
          <Heading size={82}>{title}</Heading>
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          left: 140,
          top: 350,
          width: 2280,
          height: 870,
          background: "#f5f4f0",
          padding: 12,
          borderRadius: 26,
          border: "1px solid #666",
          boxShadow: "0 28px 50px #0006",
          transform: `perspective(3000px) rotateX(${interpolate(f, [0, 1.8 * fps], [3, 0], clamp)}deg)`,
        }}
      >
        <div style={{ height: "100%", overflow: "hidden", borderRadius: 16 }}>
          <CanvasImage
            src={staticFile(screen)}
            style={{
              width: "100%",
              height: "auto",
              translate: `0 ${-interpolate(f, [1 * fps, 6.5 * fps], [0, pan], clamp)}px`,
            }}
          />
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 110,
          left: 150,
          fontSize: 29,
          color: "#c9c7be",
        }}
      >
        {detail}
      </div>
    </Stage>
  );
};
export const Step = ({
  number,
  label,
  done = false,
}: {
  number: string;
  label: string;
  done?: boolean;
}) => (
  <div
    style={{
      display: "flex",
      gap: 22,
      alignItems: "center",
      fontSize: 27,
      marginTop: 22,
      padding: "18px 24px",
      background: "#ffffff0b",
      border: "1px solid #ffffff15",
      borderRadius: 20,
    }}
  >
    {done ? (
      <Check size={38} />
    ) : (
      <span style={{ width: 38, color: C.yellow, fontWeight: 800 }}>
        {number}
      </span>
    )}
    <span>{label}</span>
  </div>
);
