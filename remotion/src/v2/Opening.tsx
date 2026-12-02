import { AbsoluteFill, Img, Sequence, staticFile, useCurrentFrame, useVideoConfig, interpolate } from "remotion";
import { Stage, Heading, Eyebrow } from "../Elements";
import { C, clamp } from "../theme";
export type Footage = {prepFile:string;rideFile:string;deliveryFile:string};
const CinematicImage=({file,direction=1}:{file:string;direction?:number})=>{
 const f=useCurrentFrame();const {fps}=useVideoConfig();
 const p=interpolate(f,[0,5.3*fps],[0,1],clamp);
 return <AbsoluteFill style={{overflow:"hidden",opacity:interpolate(f,[0,.24*fps],[0,1],clamp)}}><Img src={staticFile(file)} style={{width:"100%",height:"100%",objectFit:"cover",transform:`scale(${1.035+p*.055}) translateX(${direction*(p-.5)*22}px)`}}/></AbsoluteFill>;
};
export const OpeningV2=({prepFile="v2/01-preparacao.png",rideFile="v2/02-cidade.png",deliveryFile="v2/03-entrega.png"}:Footage)=>{
 const f=useCurrentFrame();const {fps}=useVideoConfig();
 return <Stage>
 <Sequence name="Preparação · ilustração IA" durationInFrames={5.3*fps}><CinematicImage file={prepFile}/></Sequence>
 <Sequence name="Cidade · ilustração IA" from={5*fps} durationInFrames={5.3*fps}><CinematicImage file={rideFile} direction={-1}/></Sequence>
 <Sequence name="Comércio · ilustração IA" from={10*fps} durationInFrames={5.3*fps}><CinematicImage file={deliveryFile}/></Sequence>
 <AbsoluteFill style={{background:"linear-gradient(90deg,#060808b0,transparent 85%),linear-gradient(0deg,#060808e6,transparent 65%)"}}/>
 <div style={{position:"absolute",left:145,bottom:230,maxWidth:2050,opacity:interpolate(f,[.5*fps,1.2*fps],[0,1],clamp)}}>
 <Eyebrow>Quem move a cidade</Eyebrow><div style={{marginTop:26}}><Heading size={116}>Cada trajeto<br/><span style={{color:C.yellow}}>conecta uma história.</span></Heading></div>
 <div style={{fontSize:22,color:"#ddd",marginTop:28}}>Cenas ilustrativas geradas por IA</div>
 </div></Stage>;
};
