import { motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 1200, suffix: "+", label: "Children Supported" },
  { value: 85, suffix: "+", label: "Volunteers" },
  { value: 20, suffix: "+", label: "Communities Reached" },
  { value: 150, suffix: "+", label: "Cleanliness Drives" },
];

function Counter({ end, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);

  const isInView = useInView(ref, {
    once: true,
    amount: 0.5,
  });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [isInView, end]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function ImpactStats() {
  return (
    <section
      id="impact"
      className="bg-emerald-800 px-6 py-20 text-white transition-colors duration-300 dark:bg-emerald-950 md:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="mb-3 inline-block rounded-full bg-emerald-700 px-4 py-1 text-sm font-medium text-emerald-100 dark:bg-emerald-900 dark:text-emerald-200">
            Our Impact
          </span>

          <h2 className="font-serif text-3xl font-bold md:text-4xl">
            Small Actions, Meaningful Change
          </h2>

          <p className="mt-4 text-lg text-emerald-100 dark:text-emerald-200">
            Together with volunteers and communities, we continue to create
            positive change every day.
          </p>
        </motion.div>

        <div className="grid gap-6 text-center sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="rounded-2xl bg-emerald-700/40 p-8 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:bg-emerald-700/50 dark:bg-emerald-900/40 dark:hover:bg-emerald-900/60"
            >
              <div className="mb-2 text-4xl font-bold md:text-5xl">
                <Counter end={stat.value} suffix={stat.suffix} />
              </div>

              <p className="text-emerald-100 dark:text-emerald-200">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
