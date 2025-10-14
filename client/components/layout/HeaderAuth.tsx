import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";

export default function HeaderAuth() {
  const [username, setUsername] = useState<string | null>(null);
  useEffect(()=>{
    const t = localStorage.getItem('token');
    if(!t){ setUsername(null); return; }
    try{ const payload = JSON.parse(atob(t.split('.')[1])); setUsername(payload.username); }catch(e){ setUsername(null); }
  },[]);

  function logout(){ localStorage.removeItem('token'); window.location.href = '/login'; }

  if(!username) return <Button asChild><a href="/login">ورود</a></Button>;
  return <div className="flex items-center gap-2"><div className="text-sm">{username}</div><Button variant="ghost" onClick={logout}>خروج</Button></div>;
}
