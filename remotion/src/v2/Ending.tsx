import {
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  CanvasImage,
  staticFile,
} from "remotion";
import {
  Stage,
  Logo,
  Phone,
  Top,
  Credential,
  Eyebrow,
  Check,
} from "../Elements";
import { C, clamp } from "../theme";
export const EndingV2 = () => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  const end = f > 6.5 * fps;
  return (
    <Stage light>
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse at 50% 40%,#fff,#e3dfd6 65%,#babbb1)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: interpolate(f, [6 * fps, 8 * fps], [1, 0], clamp),
        }}
      >
        <div style={{ position: "absolute", top: 115, left: 130 }}>
          <Eyebrow style={{ color: "#666" }}>
            UM ECOSSISTEMA. TRÊS EXPERIÊNCIAS.
          </Eyebrow>
        </div>
        <div
          style={{
            position: "absolute",
            left: 850,
            top: 370,
            width: 1350,
            height: 740,
            padding: 14,
            borderRadius: 25,
            background: "#202320",
            boxShadow: "0 40px 65px #0003",
            transform: "perspective(2300px) rotateY(-13deg)",
          }}
        >
          <div style={{ overflow: "hidden", height: "100%", borderRadius: 10 }}>
            <CanvasImage
              src={staticFile("v2/screens/11-dashboard-atual.png")}
              style={{ width: "100%" }}
            />
          </div>
        </div>
        <Phone x={330} y={270} width={365} rotate={-8} tilt={-12}>
          <Top text="Minha credencial" />
          <div style={{ padding: 4 }}>
            <Credential small />
          </div>
        </Phone>
        <Phone x={1730} y={350} width={350} rotate={8} tilt={5}>
          <Top text="Fiscalização" />
          <div style={{ padding: 25 }}>
            <div
              style={{
                background: C.green,
                color: "white",
                borderRadius: 24,
                textAlign: "center",
                padding: 25,
              }}
            >
              <Check color="white" />
              <div style={{ fontSize: 27, fontWeight: 800, marginTop: 15 }}>
                Credencial válida
              </div>
              <div style={{ fontSize: 17, marginTop: 10 }}>
                Conferida sem internet
              </div>
            </div>
          </div>
        </Phone>
        <div
          style={{
            position: "absolute",
            bottom: 180,
            left: 450,
            fontSize: 23,
            letterSpacing: 4,
            fontWeight: 700,
          }}
        >
          ENTREGADOR
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 180,
            left: 1140,
            fontSize: 23,
            letterSpacing: 4,
            fontWeight: 700,
          }}
        >
          GESTÃO MUNICIPAL
        </div>
        <div
          style={{
            position: "absolute",
            bottom: 180,
            left: 1820,
            fontSize: 23,
            letterSpacing: 4,
            fontWeight: 700,
          }}
        >
          FISCALIZAÇÃO
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          alignItems: "center",
          flexDirection: "column",
          opacity: interpolate(f, [7 * fps, 8.2 * fps], [0, 1], clamp),
          translate: `0 ${interpolate(f, [7 * fps, 9 * fps], [70, 0], clamp)}px`,
        }}
      >
        <Logo width={640} style={{ marginTop: 125 }} />
        <div
          style={{
            fontSize: 96,
            fontWeight: 800,
            lineHeight: 1.08,
            textAlign: "center",
            letterSpacing: -5,
            marginTop: -35,
          }}
        >
          TECNOLOGIA PARA QUEM
          <br />
          <span style={{ background: C.yellow, padding: "0 22px" }}>
            MOVE A CIDADE.
          </span>
        </div>
        <div
          style={{
            fontSize: 20,
            fontWeight: 700,
            letterSpacing: 6,
            marginTop: 60,
            color: "#555",
          }}
        >
          MOTORIZE · CONECTAR É MOVER.
        </div>
      </div>
      {!end && (
        <div
          style={{
            position: "absolute",
            right: 100,
            top: 110,
            fontSize: 15,
            color: "#888",
          }}
        >
          DADOS DE DEMONSTRAÇÃO
        </div>
      )}
    </Stage>
  );
};
