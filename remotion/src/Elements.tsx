import React from "react";
import {
  AbsoluteFill,
  CanvasImage,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { C, clamp, ease } from "./theme";
export const Stage: React.FC<{
  children: React.ReactNode;
  light?: boolean;
}> = ({ children, light = false }) => (
  <AbsoluteFill
    style={{
      background: light ? "#eeeae2" : C.ink,
      color: light ? C.ink : C.paper,
      fontFamily: "Jakarta",
      overflow: "hidden",
    }}
  >
    {children}
  </AbsoluteFill>
);
export const Ambience = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(ellipse at ${60 + Math.sin(f / 300) * 15}% 15%, #302a1b 0%, transparent 55%),linear-gradient(150deg,#131414,#080909 70%)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.13,
          backgroundImage:
            "linear-gradient(#ffffff22 1px,transparent 1px),linear-gradient(90deg,#ffffff22 1px,transparent 1px)",
          backgroundSize: "160px 160px",
          transform: `perspective(1000px) rotateX(60deg) translateY(${f % 160}px)`,
          transformOrigin: "center bottom",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          height: 290,
          background: "linear-gradient(transparent,#050606)",
        }}
      />
    </AbsoluteFill>
  );
};
export const Eyebrow: React.FC<{
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ children, style }) => (
  <div
    style={{
      fontSize: 22,
      fontWeight: 700,
      letterSpacing: 5,
      color: C.yellow,
      textTransform: "uppercase",
      ...style,
    }}
  >
    {children}
  </div>
);
export const Heading: React.FC<{
  children: React.ReactNode;
  size?: number;
  style?: React.CSSProperties;
}> = ({ children, size = 154, style }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        fontSize: size,
        fontWeight: 800,
        letterSpacing: -size * 0.055,
        lineHeight: 1.02,
        opacity: interpolate(f, [0, 0.65 * fps], [0, 1], clamp),
        translate: `0 ${interpolate(f, [0, 1.2 * fps], [90, 0], clamp)}px`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
export const Demo = () => (
  <div
    style={{
      position: "absolute",
      right: 108,
      top: 60,
      fontSize: 17,
      letterSpacing: 2.5,
      color: "#aaa9a1",
      fontWeight: 600,
    }}
  >
    AMBIENTE DE DEMONSTRAÇÃO
  </div>
);
export const Frame: React.FC<{
  children: React.ReactNode;
  seconds: number;
}> = ({ children, seconds }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill
      style={{
        opacity: interpolate(
          f,
          [0, 0.35 * fps, (seconds - 0.4) * fps, seconds * fps],
          [1, 1, 1, 0],
          clamp,
        ),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
export const Logo: React.FC<{
  width?: number;
  style?: React.CSSProperties;
}> = ({ width = 650, style }) => (
  <CanvasImage
    src={staticFile("logo.webp")}
    style={{ width, height: width, objectFit: "contain", ...style }}
  />
);
export const Check = ({
  size = 70,
  color = C.yellow,
}: {
  size?: number;
  color?: string;
}) => (
  <svg width={size} height={size} viewBox="0 0 80 80">
    <circle cx="40" cy="40" r="36" fill="none" stroke={color} strokeWidth="3" />
    <path
      d="M22 40l12 12 25-27"
      fill="none"
      stroke={color}
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
export const QR = ({ size = 220 }: { size?: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 29 29"
    style={{ background: "white", padding: 12, borderRadius: 12 }}
  >
    {Array.from({ length: 29 * 29 }, (_, i) => {
      const x = i % 29,
        y = Math.floor(i / 29);
      const finder = (ox: number, oy: number) =>
        x >= ox &&
        x < ox + 7 &&
        y >= oy &&
        y < oy + 7 &&
        (x === ox ||
          x === ox + 6 ||
          y === oy ||
          y === oy + 6 ||
          (x >= ox + 2 && x <= ox + 4 && y >= oy + 2 && y <= oy + 4));
      const reserved =
        (x < 8 && y < 8) || (x > 20 && y < 8) || (x < 8 && y > 20);
      return finder(0, 0) ||
        finder(22, 0) ||
        finder(0, 22) ||
        (!reserved && (x * 17 + y * 31 + x * y) % 7 < 3) ? (
        <rect key={i} x={x} y={y} width="1" height="1" fill={C.ink} />
      ) : null;
    })}
  </svg>
);
export const Phone: React.FC<{
  children: React.ReactNode;
  x?: number;
  y?: number;
  rotate?: number;
  tilt?: number;
  scale?: number;
  width?: number;
}> = ({
  children,
  x = 0,
  y = 0,
  rotate = 0,
  tilt = -12,
  scale = 1,
  width = 480,
}) => (
  <div
    style={{
      position: "absolute",
      left: x,
      top: y,
      width,
      height: width * 1.95,
      borderRadius: width * 0.115,
      padding: 14,
      background:
        "linear-gradient(130deg,#b4b2ac,#252625 18%,#777973 47%,#171817 85%)",
      boxShadow: "22px 35px 0 #0007,0 50px 70px #0008",
      transform: `perspective(2200px) rotateY(${tilt}deg) rotateZ(${rotate}deg) scale(${scale})`,
      transformStyle: "preserve-3d",
    }}
  >
    <div
      style={{
        position: "absolute",
        top: 180,
        right: -5,
        width: 5,
        height: 85,
        background: "#8c8d87",
        borderRadius: 4,
      }}
    />
    <div
      style={{
        position: "relative",
        height: "100%",
        background: C.paper,
        borderRadius: width * 0.085,
        overflow: "hidden",
        color: C.ink,
        fontSize: 21,
      }}
    >
      <div
        style={{
          height: 45,
          display: "flex",
          justifyContent: "space-between",
          padding: "10px 30px 0",
          fontSize: 15,
          fontWeight: 700,
        }}
      >
        <span>9:41</span>
        <div
          style={{
            width: 105,
            height: 25,
            borderRadius: 20,
            background: "#0a0a0a",
            marginTop: -5,
          }}
        />
        <span>▰</span>
      </div>
      {children}
    </div>
  </div>
);
export const Top = ({ text }: { text: string }) => (
  <div
    style={{
      height: 73,
      borderBottom: "1px solid #e5e5e5",
      padding: "21px 24px",
      fontSize: 25,
      fontWeight: 800,
    }}
  >
    ‹ <span style={{ marginLeft: 14 }}>{text}</span>
  </div>
);
export const Field: React.FC<{
  label: string;
  value?: string;
  delay?: number;
}> = ({ label, value = "", delay = 0 }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        marginBottom: 23,
        opacity: interpolate(
          f,
          [delay * fps, (delay + 0.45) * fps],
          [0, 1],
          clamp,
        ),
        translate: `0 ${interpolate(f, [delay * fps, (delay + 0.6) * fps], [25, 0], clamp)}px`,
      }}
    >
      <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 8 }}>
        {label}
      </div>
      <div
        style={{
          border: "1px solid #c9c9c9",
          borderRadius: 14,
          background: "white",
          height: 57,
          padding: "15px 17px",
          fontSize: 20,
        }}
      >
        {value}
      </div>
    </div>
  );
};
export const Pill = ({
  children,
  bright = true,
}: {
  children: React.ReactNode;
  bright?: boolean;
}) => (
  <div
    style={{
      borderRadius: 100,
      background: bright ? C.yellow : C.ink,
      color: bright ? C.ink : "white",
      textAlign: "center",
      padding: "20px 22px",
      fontWeight: 800,
      fontSize: 21,
    }}
  >
    {children}
  </div>
);
export const Credential = ({ small = false }: { small?: boolean }) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        width: small ? 360 : 570,
        background: C.ink,
        color: "white",
        borderRadius: 32,
        overflow: "hidden",
        borderTop: `6px solid ${C.yellow}`,
        boxShadow: "0 35px 65px #0009",
      }}
    >
      <div style={{ padding: small ? 22 : 34 }}>
        <div
          style={{
            color: C.yellow,
            fontSize: small ? 12 : 18,
            fontWeight: 700,
            letterSpacing: 1,
          }}
        >
          PREFEITURA DE TORITAMA · CTTU
        </div>
        <div style={{ fontSize: small ? 19 : 27, marginTop: 5 }}>
          Credencial de Entregador
        </div>
        <div
          style={{
            display: "flex",
            gap: 22,
            marginTop: 30,
            alignItems: "center",
          }}
        >
          <div
            style={{
              width: small ? 76 : 112,
              height: small ? 90 : 134,
              borderRadius: 14,
              background: "#ded8ed",
              overflow: "hidden",
            }}
          >
            <svg viewBox="0 0 100 120">
              <ellipse cx="50" cy="51" rx="21" ry="27" fill="#b38c6d" />
              <path d="M4 125q2-48 46-48t46 48" fill="#3d3d60" />
            </svg>
          </div>
          <div>
            <div
              style={{
                fontSize: small ? 23 : 34,
                fontWeight: 800,
                lineHeight: 1.1,
              }}
            >
              Entregador
              <br />
              Demonstração
            </div>
            <div
              style={{
                fontSize: small ? 15 : 19,
                color: "#bbb",
                marginTop: 10,
              }}
            >
              Dados ilustrativos
            </div>
            <div
              style={{
                background: "white",
                color: C.ink,
                borderRadius: 5,
                fontSize: small ? 17 : 24,
                marginTop: 12,
                textAlign: "center",
                fontWeight: 800,
              }}
            >
              DEMO
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            gap: 2,
            marginTop: 25,
            borderRadius: 12,
            background: "#262626",
            padding: 14,
            textAlign: "center",
            fontSize: small ? 15 : 19,
          }}
        >
          <div style={{ flex: 1, color: "#bbb" }}>
            Número
            <div style={{ color: "white", fontWeight: 800, marginTop: 6 }}>
              DEMONSTRAÇÃO
            </div>
          </div>
          <div style={{ flex: 1, color: "#bbb" }}>
            Válida até
            <div style={{ color: "white", fontWeight: 800, marginTop: 6 }}>
              EXEMPLO
            </div>
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            marginTop: 25,
            opacity: interpolate(f, [0.4 * fps, 1.2 * fps], [0, 1], clamp),
          }}
        >
          <QR size={small ? 125 : 210} />
        </div>
        <div
          style={{
            fontSize: 11,
            textAlign: "center",
            color: "#aaa",
            marginTop: 9,
          }}
        >
          QR ILUSTRATIVO · SEM VALIDADE
        </div>
      </div>
      <div
        style={{
          background: C.yellow,
          padding: 18,
          textAlign: "center",
          color: C.ink,
          fontWeight: 800,
          fontSize: small ? 19 : 26,
        }}
      >
        CREDENCIADO
      </div>
    </div>
  );
};
export const Stat = ({
  label,
  value,
  index = 0,
}: {
  label: string;
  value: string;
  index?: number;
}) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return (
    <div
      style={{
        background: "white",
        color: C.ink,
        border: "1px solid #ddd",
        borderRadius: 20,
        padding: "27px 30px",
        opacity: ease(f / fps - index * 0.15),
        translate: `0 ${(1 - ease(f / fps - index * 0.15)) * 50}px`,
      }}
    >
      <div style={{ fontSize: 19, color: "#6a6a6a" }}>{label}</div>
      <div
        style={{
          fontSize: 46,
          fontWeight: 800,
          letterSpacing: -2,
          marginTop: 6,
        }}
      >
        {value}
      </div>
    </div>
  );
};
