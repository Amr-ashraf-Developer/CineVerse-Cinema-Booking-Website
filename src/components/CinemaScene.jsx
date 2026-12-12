import { Canvas } from '@react-three/fiber'
import { OrbitControls, Environment, Text } from '@react-three/drei'

function Seat({ position, color='#a51f36', scale=1, luxury=false }) {
 return <group position={position} scale={scale}>
  <mesh position={[0,.27,0]}><boxGeometry args={[.72,.5,.72]}/><meshStandardMaterial color={color} roughness={luxury ? 0.28 : 0.55}/></mesh>
  <mesh position={[0,.72,-.27]}><boxGeometry args={[.72,.88,.18]}/><meshStandardMaterial color={color} roughness={luxury ? 0.25 : 0.55}/></mesh>
  <mesh position={[-.4,.43,0]}><boxGeometry args={[.13,.48,.68]}/><meshStandardMaterial color={luxury?'#b88a4a':'#211a20'}/></mesh>
  <mesh position={[.4,.43,0]}><boxGeometry args={[.13,.48,.68]}/><meshStandardMaterial color={luxury?'#b88a4a':'#211a20'}/></mesh>
  {luxury && <mesh position={[0,.12,.25]}><boxGeometry args={[.5,.12,.35]}/><meshStandardMaterial color="#d6b77a"/></mesh>}
 </group>
}
function Auditorium({ type='IMAX' }) {
 const isVip=type==='VIP', isStandard=type==='Standard'
 const rows=isVip?4:isStandard?6:8, cols=isVip?6:isStandard?8:12
 const spacing=isVip ? 0.95 : 1.0, rowGap=isVip?1.35:1.15
 const width=(cols-1)*spacing+1
 const seats=[]
 for(let r=0;r<rows;r++){
  for(let c=0;c<cols;c++){
   // Leave a wider central aisle in the IMAX / standard seating plan.
   const gap=!isVip && c>=Math.floor(cols/2)?0.48:0
   const x=(c-(cols-1)/2)*spacing+gap/2
   const z=(r-(rows-1)/2)*rowGap
   const elevation=r*.13
   seats.push(<Seat key={`${r}-${c}`} position={[x,elevation,z]} scale={isVip ? 0.82 : 1} luxury={isVip} color={isVip?'#513a27':r%2===0?'#8f172e':'#a82039'}/>)
  }
 }
 const screenWidth=isVip?5.2:isStandard?8.5:12.8
 const screenHeight=isVip?2.25:isStandard?3.4:5.1
 const roomDepth=rows*rowGap+3
 return <group>
  {/* stepped auditorium floor */}
  <mesh position={[0,-.35,0]} rotation={[-Math.PI/2,0,0]}><planeGeometry args={[width+3,roomDepth+3]}/><meshStandardMaterial color="#171923" roughness={.85}/></mesh>
  {Array.from({length:rows},(_,r)=><mesh key={`step${r}`} position={[0,-.1+r*.13,(r-(rows-1)/2)*rowGap]}><boxGeometry args={[width+2,.18,1.05]}/><meshStandardMaterial color="#29232b"/></mesh>)}
  {/* side walls and acoustic ceiling */}
  <mesh position={[-(width+2)/2,2,0]}><boxGeometry args={[.22,4,roomDepth+2]}/><meshStandardMaterial color="#21151e"/></mesh>
  <mesh position={[(width+2)/2,2,0]}><boxGeometry args={[.22,4,roomDepth+2]}/><meshStandardMaterial color="#21151e"/></mesh>
  <mesh position={[0,4.1,0]}><boxGeometry args={[width+2,.18,roomDepth+2]}/><meshStandardMaterial color="#17151d"/></mesh>
  {Array.from({length:6},(_,i)=><mesh key={`light${i}`} position={[i%2?-(width/2):width/2,2.1,(i-2.5)*1.5]}><boxGeometry args={[.05,.06,.8]}/><meshStandardMaterial color={isVip?'#e9b86b':'#e33a58'} emissive={isVip?'#e9b86b':'#e33a58'} emissiveIntensity={2.2}/></mesh>)}
  {/* giant curved-looking IMAX screen / smaller VIP screen */}
  <mesh position={[0,screenHeight/2+.5,-roomDepth/2-1.05]} rotation={[0,0,0]}><boxGeometry args={[screenWidth,screenHeight,.18]}/><meshStandardMaterial color="#080d18" emissive={type==='IMAX'?'#153d75':'#101e35'} emissiveIntensity={1.2} metalness={.2}/></mesh>
  <mesh position={[0,screenHeight/2+.5,-roomDepth/2-.94]}><planeGeometry args={[screenWidth-.35,screenHeight-.28]}/><meshBasicMaterial color={type==='IMAX'?'#15355e':'#1b2d49'}/></mesh>
  <Text position={[0,screenHeight/2+.5,-roomDepth/2-.86]} fontSize={isVip?.28:.42} color={type==='IMAX'?'#69baff':'#e8d7b3'} anchorX="center" anchorY="middle">{type==='IMAX'?'IMAX':type==='VIP'?'VIP CINEMA':'CINEVERSE'}</Text>
  {seats}
  <ambientLight intensity={.85}/>
  <spotLight position={[0,7,roomDepth/2]} angle={.85} intensity={type==='IMAX'?95:55} penumbra={.8} color="#b8d9ff"/>
  <pointLight position={[-width/2,2,0]} intensity={4} color={isVip?'#e4b66b':'#e3294e'}/>
  <pointLight position={[width/2,2,0]} intensity={4} color={isVip?'#e4b66b':'#e3294e'}/>
 </group>
}
export default function CinemaScene({ type='IMAX', compact=false }) {
 return <div className="scene-canvas"><Canvas camera={{position:type==='VIP'?[6,5,8]:[10,8,13],fov: type==='VIP'?43:38}}><color attach="background" args={['#090b13']}/><Auditorium type={type}/><OrbitControls enablePan={false} minDistance={type==='VIP'?5:8} maxDistance={type==='VIP'?13:23} maxPolarAngle={Math.PI/2.03}/><Environment preset="night"/></Canvas><span className="scene-hint">Drag to explore · Scroll to zoom</span></div>
}
