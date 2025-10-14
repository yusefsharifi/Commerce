import { useEffect, useState } from "react";
import { apiFetch } from "@/lib/api";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import ReportsCharts from "@/components/admin/ReportsCharts";
import MediaManager from "@/components/admin/MediaManager";

type Product = any;

export default function Admin() {
  const [summary, setSummary] = useState<any>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [editing, setEditing] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(()=>{ fetchSummary(); fetchProducts(); }, []);

  async function fetchSummary(){
    try{ const s = await apiFetch('/api/admin/summary'); setSummary(s); }catch(e){ console.error(e); }
  }
  async function fetchProducts(){
    try{ const res = await apiFetch('/api/admin/products'); setProducts(res.products || []); }catch(e){ console.error(e); }
  }

  async function fetchOrders(){
    try{ const res = await apiFetch('/api/admin/orders'); setOrders(res.orders || []); }catch(e){ console.error(e); }
  }

  async function saveProduct(e:any){
    e.preventDefault();
    const form = new FormData(e.target);
    const payload:any = Object.fromEntries(form as any);
    try{
      setLoading(true);
      if(editing){
        await apiFetch(`/api/admin/products/${editing.id}`, { method: 'PUT', body: JSON.stringify(payload) });
      } else {
        await apiFetch('/api/admin/products', { method: 'POST', body: JSON.stringify(payload) });
      }
      await fetchProducts();
      setEditing(null);
    }catch(err){ alert('خطا'); }
    finally{ setLoading(false); }
  }

  async function delProduct(id:string){
    if(!confirm('حذف شود؟')) return;
    try{ await apiFetch(`/api/admin/products/${id}`, { method: 'DELETE' }); fetchProducts(); }catch(e){console.error(e);} }

  const [orders, setOrders] = useState<any[]>([]);

  async function changeOrderStatus(id:string, status:string){
    try{ await apiFetch(`/api/admin/orders/${id}`, { method: 'PUT', body: JSON.stringify({ status }) }); await fetchOrders(); }catch(e){console.error(e);} }

  // initial fetch
  useEffect(()=>{ fetchSummary(); fetchProducts(); fetchOrders(); }, []);

  return (
    <div className="space-y-6 text-right">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">پنل مدیریت پیشرفته</h1>
          <p className="text-muted-foreground">گزارش سریع و مدیریت محصولات</p>
        </div>
      </div>

      <ReportsCharts />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border bg-card p-4">
          <div className="text-sm text-muted-foreground">درآمد</div>
          <div className="mt-2 text-2xl font-bold">{formatNumber(summary?.revenue)}</div>
        </div>
        <div className="rounded-xl border bg-card p-4">
          <div className="text-sm text-muted-foreground">سفارش‌ها</div>
          <div className="mt-2 text-2xl font-bold">{formatNumber(summary?.orders)}</div>
        </div>
        <div className="rounded-xl border bg-card p-4">
          <div className="text-sm text-muted-foreground">مشتریان</div>
          <div className="mt-2 text-2xl font-bold">{formatNumber(summary?.customers)}</div>
        </div>
      </div>

      <section className="rounded-xl border p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">مدیریت محصولات</h2>
          <Button onClick={()=>setEditing({ title:'', price:0, description:'', currency:'IRR', image:'', rating:4.5, categoryId:'' })}>افزودن محصول</Button>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
          {products.map(p=> (
            <div key={p.id} className="rounded-lg border bg-card p-3">
              <div className="flex items-center gap-3">
                <img src={p.image} alt={p.title} className="h-16 w-16 rounded-md object-cover" />
                <div className="flex-1">
                  <div className="font-semibold">{p.title}</div>
                  <div className="text-sm text-muted-foreground">{formatNumber(p.price)}</div>
                </div>
                <div className="flex flex-col gap-2">
                  <Button size="sm" variant="outline" onClick={()=>setEditing(p)}>ویرایش</Button>
                  <Button size="sm" variant="ghost" onClick={()=>delProduct(p.id)}>حذف</Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {editing && (
          <div className="mt-4 rounded-lg border bg-background p-4">
            <form onSubmit={saveProduct} className="space-y-3">
              <div className="grid grid-cols-1 gap-2 md:grid-cols-2">
                <div className="text-right">
                  <label className="block text-sm">عنوان</label>
                  <Input name="title" defaultValue={editing.title} />
                </div>
                <div className="text-right">
                  <label className="block text-sm">قیمت</label>
                  <Input name="price" defaultValue={editing.price} />
                </div>
              </div>
              <div className="text-right">
                <label className="block text-sm">توضیحات</label>
                <Input name="description" defaultValue={editing.description} />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <Input name="image" value={editing.image} onChange={(e:any)=>setEditing({...editing, image: e.target.value})} placeholder="image url" />
                <Input name="currency" defaultValue={editing.currency || 'IRR'} />
              </div>

              <div className="text-right">
                <label className="block text-sm">آپلود تصویر</label>
                <input type="file" accept="image/*" onChange={async (e)=>{
                  const file = e.target.files?.[0];
                  if(!file) return;
                  try{
                    const token = localStorage.getItem('token');
                    const fd = new FormData(); fd.append('file', file);
                    const res = await fetch('/api/admin/upload', { method: 'POST', headers: token ? { Authorization: `Bearer ${token}` } : undefined, body: fd });
                    if(!res.ok) throw new Error('upload failed');
                    const data = await res.json();
                    setEditing({...editing, image: data.url});
                  }catch(err){ alert('بارگذاری تصویر موفقیت آمیز نبود'); }
                }} />
                {editing.image && <img src={editing.image} alt="preview" className="mt-2 h-20 w-20 rounded-md object-cover" />}
              </div>

              <div className="flex justify-end gap-2">
                <Button type="button" variant="ghost" onClick={()=>setEditing(null)}>لغو</Button>
                <Button type="submit" disabled={loading}>{loading? 'در حال ذخیره...' : 'ذخیره'}</Button>
              </div>
            </form>
          </div>
        )}

      </section>

      <MediaManager />

      <section className="rounded-xl border p-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold">مدیریت سفارش‌ها</h2>
        </div>

        <div className="mt-4 space-y-3">
          {orders.map(o => (
            <div key={o.id} className="rounded-lg border bg-card p-3 flex items-center justify-between">
              <div className="text-right">
                <div className="font-medium">سفارش #{o.id}</div>
                <div className="text-sm text-muted-foreground">مبلغ: {formatNumber(o.total)} — وضعیت: <strong>{o.status}</strong></div>
                <div className="text-sm text-muted-foreground">تاریخ: {new Date(o.createdAt).toLocaleString('fa-IR')}</div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={()=>changeOrderStatus(o.id,'paid')}>پرداخت شده</Button>
                <Button size="sm" variant="ghost" onClick={()=>changeOrderStatus(o.id,'shipped')}>ارسال شد</Button>
                <Button size="sm" variant="destructive" onClick={()=>changeOrderStatus(o.id,'cancelled')}>کنسل</Button>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}

function formatNumber(n?: number) { if (typeof n !== 'number') return '-'; try { return new Intl.NumberFormat('fa-IR').format(n); } catch { return String(n); } }
