import logo from "../../assets/manifest-logo.svg";
import DeliveryTracker from "./DeliveryTracker.jsx";

const files = [
  { ref: "01", name: "Brand guidelines", meta: "PDF · 8.4 MB", stage: 1 },
  { ref: "02", name: "Logo package", meta: "ZIP · 42.6 MB", stage: 2 },
  { ref: "03", name: "Handover notes", meta: "PDF · 4.8 MB", stage: 3 },
];

export default function LedgerPanel() {
  return (
    <aside className="hidden flex-col justify-between bg-bg-inverse p-16 text-text-inverse lg:flex">
      <img src={logo} alt="Manifest" className="h-4 w-auto self-start" />

      <div>
        <div className="mx-auto w-full max-w-[592px] overflow-hidden rounded-md bg-white text-text-primary">
          <div className="p-6">
            <div className="flex items-center justify-between font-mono text-xs leading-4 text-text-secondary">
              <span>DELIVERY MANIFEST</span>
              <span>MF-0482</span>
            </div>
            <p className="mt-3 text-[15px] leading-6 font-medium">Acme Rebrand</p>
            <p className="mt-3 text-[13px] leading-5 text-text-secondary">
              Prepared for Acme Studio · 24 Oct 2026
            </p>
          </div>

          <div className="flex h-10 items-center justify-between bg-bg-subtle px-6">
            <span className="text-[13px] leading-5 font-medium">Delivery record</span>
            <span className="font-mono text-xs leading-4">Sent / Opened / Received</span>
          </div>

          {files.map((f) => (
            <div
              key={f.ref}
              className="flex h-[76px] items-center gap-4 border-t border-border-default px-6"
            >
              <span className="font-mono text-xs leading-4 text-text-secondary">{f.ref}</span>
              <div className="flex-1">
                <p className="text-[15px] leading-6">{f.name}</p>
                <p className="mt-1 font-mono text-xs leading-4 text-text-secondary">{f.meta}</p>
              </div>
              <DeliveryTracker stage={f.stage} />
            </div>
          ))}

          <div className="flex h-16 items-center justify-between border-t border-border-default px-6 font-mono text-xs leading-4">
            <span className="text-text-secondary">3 FILES / 55.8 MB</span>
            <span className="text-accent">ALL ACCOUNTED FOR</span>
          </div>
        </div>

        <p className="mt-6 text-center text-[13px] leading-5">Every delivery, accounted for.</p>
      </div>

      <p className="font-mono text-xs leading-4">Know what you sent. Know it arrived.</p>
    </aside>
  );
}