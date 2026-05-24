export function StatsSection() {
  return (
    <section className="py-12 md:py-20 bg-muted">
      <div className="mx-auto max-w-5xl space-y-8 px-6 md:space-y-16">
        <div className="relative z-10 mx-auto max-w-xl space-y-6 text-center">
          <h2 className="text-4xl font-medium lg:text-5xl">Shard in numbers</h2>
          <p>
            With years of experience since we stablished, We helped restaurants
            and hotels to make there customers and staffs happy. From Invoices
            connected to devices and Kitchen is under control.
          </p>
        </div>

        <div className="grid gap-12 divide-y *:text-center md:grid-cols-3 md:gap-2 md:divide-x md:divide-y-0">
          <div className="space-y-4">
            <div className="text-5xl font-bold">+75K</div>
            <p>Tables Served</p>
          </div>
          <div className="space-y-4">
            <div className="text-5xl font-bold">100+</div>
            <p>Active Restaurants</p>
          </div>
          <div className="space-y-4">
            <div className="text-5xl font-bold">+20</div>
            <p>Cities Tested</p>
          </div>
        </div>
      </div>
    </section>
  );
}
