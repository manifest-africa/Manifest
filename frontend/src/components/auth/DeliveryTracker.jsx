import { Fragment } from "react";

const labels = { 1: "Dispatched", 2: "Opened", 3: "Received" };

export default function DeliveryTracker({ stage }) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex items-center" aria-hidden="true">
        {[1, 2, 3].map((n) => (
          <Fragment key={n}>
            {n > 1 && (
              <span className={`h-px w-6 ${n <= stage ? "bg-accent" : "bg-border-strong"}`} />
            )}
            <span
              className={`size-2 rounded-full border ${
                n <= stage ? "border-accent bg-accent" : "border-border-strong bg-white"
              }`}
            />
          </Fragment>
        ))}
      </div>
      <span
        className={`text-[13px] leading-5 ${stage === 3 ? "text-accent" : "text-text-primary"}`}
      >
        {labels[stage]}
      </span>
    </div>
  );
}