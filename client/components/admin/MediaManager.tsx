import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { apiFetch } from "@/lib/api";

export default function MediaManager(){
  const qc = useQueryClient();
  const { data, isLoading } = useQuery({ queryKey: ["admin:uploads"], queryFn: async ()=> await apiFetch('/api/admin/uploads') });
  const files = data?.files ?? [];
  const [deleting, setDeleting] = useState<string | null>(null);

  async function del(fn:string){
    if(!confirm('حذف شود؟')) return;
    try{ setDeleting(fn); await apiFetch(`/api/admin/uploads/${fn}`, { method: 'DELETE' }); qc.invalidateQueries(["admin:uploads"]); }catch(e){ alert('خطا'); } finally{ setDeleting(null); }
  }

  return (
    <div className="rounded-xl border bg-card p-4">
      <div className="flex items-center justify-between">
        <h3 className="text-right text-lg font-semibold">مدیریت رسانه</h3>
      </div>
      {isLoading ? <div className="text-right text-muted-foreground mt-3">در حال بارگذاری...</div> : (
        <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {files.map((f:any)=> (
            <div key={f.filename} className="rounded-lg border p-2 text-right">
              <img src={f.url} alt={f.filename} className="h-28 w-full object-cover rounded-md" />
              <div className="mt-2 flex items-center justify-between gap-2">
                <div className="text-xs truncate">{f.filename}</div>
                <div className="flex items-center gap-2">
                  <Button size="sm" variant="outline" onClick={()=>navigator.clipboard.writeText(window.location.origin + f.url)}>کپی URL</Button>
                  <Button size="sm" variant="destructive" onClick={()=>del(f.filename)} disabled={deleting===f.filename}>{deleting===f.filename? 'درحال...' : 'حذف'}</Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
