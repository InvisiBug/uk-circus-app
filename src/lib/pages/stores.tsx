import { useAppContext } from "../context";

const StoresPage = () => {
  const { event } = useAppContext();
  const vendors = (event.vendors ?? []).filter((vendor) => vendor.availableOnSite);

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-14" aria-labelledby="stores-title">
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand dark:text-brand">On site</p>
      <h1 id="stores-title" className="mt-2 text-4xl font-black tracking-tight text-ink dark:text-ink">
        Stores &amp; vendors
      </h1>
      <p className="mt-3 text-sm leading-6 text-body dark:text-body">Browse the vendors listed as available at the event.</p>

      <div className="mt-6 grid gap-3">
        {vendors.length === 0 ? (
          <article role="status" className="rounded-2xl border border-dashed border-line bg-surface/70 px-5 py-8 text-center dark:border-line dark:bg-surface/70">
            <h2 className="text-xl font-extrabold text-ink dark:text-ink">Vendors coming soon</h2>
            <p className="mt-2 text-sm leading-6 text-body dark:text-body">On-site vendors for {event.name} will be announced here.</p>
          </article>
        ) : (
          vendors.map((vendor) => (
              <article key={vendor.id ?? vendor.name} className="flex min-w-0 flex-col gap-4 rounded-2xl border border-line bg-surface/80 p-4 shadow-subtle sm:flex-row sm:items-center sm:gap-5 sm:p-5 dark:border-line dark:bg-surface/80">
                <div aria-hidden="true" className="flex h-20 w-full shrink-0 items-center justify-center rounded-xl bg-store-surface text-store-ink sm:w-36 dark:bg-store-surface dark:text-store-ink">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-9 w-9">
                    <path d="M5 8h14l-1 12H6L5 8Z" />
                    <path d="M9 8V6a3 3 0 0 1 6 0v2M9 12c.5 2 5.5 2 6 0" />
                  </svg>
                </div>

                <div className="min-w-0 flex-1">
                  {vendor.number !== undefined && <p className="text-xs font-extrabold uppercase tracking-wide text-store-subtle dark:text-store-subtle">Vendor #{vendor.number}</p>}
                  <h2 className="mt-1 text-xl font-extrabold text-ink dark:text-ink">{vendor.name}</h2>
                  {vendor.description && <p className="mt-1.5 text-sm leading-6 text-body dark:text-body">{vendor.description}</p>}
                  {vendor.offerings && (
                    <ul aria-label="Products and offerings" className="mt-3 flex flex-wrap gap-1.5">
                      {vendor.offerings.map((offering) => (
                        <li key={offering} className="rounded-full bg-surface-hover px-2.5 py-1 text-xs font-semibold text-body dark:bg-surface-hover dark:text-body">
                          {offering}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <span className="w-fit shrink-0 rounded-full bg-store-available px-3 py-1 text-xs font-extrabold text-store-available-ink dark:bg-store-available dark:text-store-available-ink">On site</span>
              </article>
          ))
        )}
      </div>
    </section>
  );
};

export default StoresPage;
