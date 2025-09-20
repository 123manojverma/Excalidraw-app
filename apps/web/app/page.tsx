"use client"
import { useRef, useState } from "react";
import styles from "./page.module.css";
import { useRouter } from "next/navigation";
import { BACKEND_URL } from "./config";

export default function Home() {
  const [roomId, setRoomId] = useState("");
  const router = useRouter()
  return (
    <div style={{
      display:"flex",
      justifyContent:"center",
      alignItems:"center",
      height:"100vh",
      width:"100vw"
    }
    }>
      <div>
        <input style={{
          padding:10
        }} value={roomId} onChange={(e) => {
          setRoomId(e.target.value);
        }} type="text" placeholder="Room id" ></input>

        <button style={{padding:10}} onClick={() => {
          router.push(`/room/${roomId}`);
        }}>Join Room</button>

      </div>
    </div>
  );
}
