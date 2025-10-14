export default function Footer() {
  return (
    <footer className="mt-16 border-t bg-background">
      <div className="container mx-auto flex flex-col items-center justify-between gap-4 py-8 text-sm text-muted-foreground md:flex-row">
        <div className="text-right">© {new Date().getFullYear()} نورا شاپ — همه حقوق محفوظ است.</div>
        <div className="flex items-center gap-4">
          <a href="#" className="hover:text-foreground">قوانین</a>
          <a href="#" className="hover:text-foreground">حریم خصوصی</a>
          <a href="#" className="hover:text-foreground">پشتیبانی</a>
        </div>
      </div>
    </footer>
  );
}
