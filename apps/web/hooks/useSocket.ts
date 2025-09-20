import {useEffect,useState} from "react"
import {WS_URL} from "../app/config"

export function  useSocket() {
    const [loading,setloading]=useState(true);
    const [socket,setsocket]=useState<WebSocket>();

    useEffect(()=>{
        const ws=new WebSocket(`${WS_URL}?token=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiIzMzU0Mjc2Zi0wNzM0LTQ2NTgtOGJiMS1kZTlhMmNiZDg2YzkiLCJpYXQiOjE3NTgzOTA1NjB9.PdEtQR8Tw_suSrw2IJACipa4ZyiIxJ6Yil4VE9hn49M`);
        ws.onopen=()=>{
            setloading(false);
            setsocket(ws)
        }
    },[]);

    return {
        socket,
        loading
    }
}