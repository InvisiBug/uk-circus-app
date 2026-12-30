import { useAppContext } from "../context";

const StoresPage = () => {
  const { event } = useAppContext();
  const vendors = (event.vendors ?? []).filter((vendor) => vendor.availableOnSite);

  return (
    <section className="mx-auto max-w-5xl px-4 py-10 sm:px-8 sm:py-14" aria-labelledby="stores-title">
      <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#d96800] dark:text-[#ff9d2f]">On site</p>
      <h1 id="stores-title" className="mt-2 text-4xl font-black tracking-tight text-[#14213d] dark:text-[#f5f5f5]">
        Stores &amp; vendors
      </h1>
      <p className="mt-3 text-sm leading-6 text-[#4f5d75] dark:text-[#bdbdbd]">Browse the vendors listed as available at the event.</p>

      <div className="mt-6 grid gap-3">
        {vendors.length === 0 ? (
          <article role="status" className="rounded-2xl border border-dashed border-[#d8deeb] bg-white/70 px-5 py-8 text-center dark:border-[#353535] dark:bg-[#1a1a1a]/70">
            <h2 className="text-xl font-extrabold text-[#14213d] dark:text-[#f5f5f5]">Vendors coming soon</h2>
            <p className="mt-2 text-sm leading-6 text-[#4f5d75] dark:text-[#bdbdbd]">On-site vendors for {event.name} will be announced here.</p>
          </article>
        ) : (
          vendors.map((vendor) => (
              <article key={vendor.id ?? vendor.name} className="flex min-w-0 flex-col gap-4 rounded-2xl border border-[#d8deeb] bg-white/80 p-4 shadow-sm sm:flex-row sm:items-center sm:gap-5 sm:p-5 dark:border-[#353535] dark:bg-[#1a1a1a]/80">
                <div aria-hidden="true" className="flex h-20 w-full shrink-0 items-center justify-center rounded-xl bg-[#e8eff0] text-[#168d76] sm:w-36 dark:bg-[#15343a] dark:text-[#48d6b0]">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-9 w-9">
                    <path d="M5 8h14l-1 12H6L5 8Z" />
                    <path d="M9 8V6a3 3 0 0 1 6 0v2M9 12c.5 2 5.5 2 6 0" />
                  </svg>
                </div>

                <div className="min-w-0 flex-1">
                  {vendor.number !== undefined && <p className="text-xs font-extrabold uppercase tracking-wide text-[#7b8493] dark:text-[#a4adbb]">Vendor #{vendor.number}</p>}
                  <h2 className="mt-1 text-xl font-extrabold text-[#14213d] dark:text-[#f5f5f5]">{vendor.name}</h2>
                  {vendor.description && <p className="mt-1.5 text-sm leading-6 text-[#4f5d75] dark:text-[#bdbdbd]">{vendor.description}</p>}
                  {vendor.offerings && (
                    <ul aria-label="Products and offerings" className="mt-3 flex flex-wrap gap-1.5">
                      {vendor.offerings.map((offering) => (
                        <li key={offering} className="rounded-full bg-[#eef2ff] px-2.5 py-1 text-xs font-semibold text-[#4f5d75] dark:bg-[#242424] dark:text-[#bdbdbd]">
                          {offering}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <span className="w-fit shrink-0 rounded-full bg-[#e6f5ef] px-3 py-1 text-xs font-extrabold text-[#167252] dark:bg-[#16352c] dark:text-[#73d8ae]">On site</span>
              </article>
          ))
        )}
      </div>
    </section>
  );
};

export default StoresPage;
