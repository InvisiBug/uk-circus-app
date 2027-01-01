import EventPicker from "@/lib/components/eventPicker";

const LandingPage = () => {
  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-16" aria-labelledby="home-title">
      <section className="mt-12" aria-labelledby="choose-event-title">
        <div className="mb-4">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-brand dark:text-brand">UK Circus Festivals</p>
          <h2 id="choose-event-title" className="mt-1 text-2xl font-black text-ink dark:text-ink">
            Choose an event
          </h2>
          <p className="mt-1 text-sm text-body dark:text-body">Select the event you're currently attending, this can be changed at any time</p>
        </div>

        <EventPicker navigateOnSelect showSelected={false} />
      </section>
    </section>
  );
};

export default LandingPage;
