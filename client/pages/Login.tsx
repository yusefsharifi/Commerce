import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { apiFetch } from "@/lib/api";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ username, password }) });
      if (!res.ok) throw new Error('login failed');
      const data = await res.json();
      localStorage.setItem('token', data.token);
      navigate('/admin');
    } catch (err) {
      alert('ورود ناموفق');
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-md rounded-xl border bg-card p-6 mx-auto">
      <h2 className="text-right text-xl font-bold mb-4">ورود ادمین</h2>
      <form onSubmit={submit} className="space-y-4">
        <div className="text-right">
          <label className="block text-sm">نام کاربری</label>
          <Input value={username} onChange={(e)=>setUsername(e.target.value)} />
        </div>
        <div className="text-right">
          <label className="block text-sm">رمز عبور</label>
          <Input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} />
        </div>
        <div className="flex justify-end">
          <Button type="submit" disabled={loading}>{loading? 'در حال ورود...' : 'ورود'}</Button>
        </div>
      </form>
    </div>
  );
}
