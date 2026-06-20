import { motion } from "framer-motion";
import { programs } from "../../data/content";

export default function Programs() {
  return (
    <section
      id="programs"
      className="bg-stone-50 px-6 py-20 transition-colors duration-300 dark:bg-stone-950 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="mb-3 inline-block rounded-full bg-emerald-100 px-4 py-1 text-sm font-medium text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400">
            What We Do
          </span>

          <h2 className="font-serif text-3xl font-bold text-stone-800 dark:text-stone-100 md:text-4xl">
            Our Programs
          </h2>

          <p className="mt-4 text-lg leading-8 text-stone-600 dark:text-stone-400">
            Our initiatives focus on education, health, nutrition, and
            cleanliness to help communities build healthier and brighter
            futures.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-2">
          {programs.map((program, index) => {
            const Icon = program.icon;

            return (
              <motion.div
                key={program.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className={`rounded-2xl border border-stone-200 bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:border-stone-800 dark:bg-stone-900 dark:shadow-black/20 ${
                  index % 2 !== 0 ? "md:translate-y-8" : ""
                }`}
              >
                <div
                  className={`mb-6 flex h-14 w-14 items-center justify-center rounded-full ${program.accent}`}
                >
                  <Icon size={26} />
                </div>

                <h3 className="mb-3 font-serif text-2xl font-semibold text-stone-800 dark:text-stone-100">
                  {program.title}
                </h3>

                <p className="leading-7 text-stone-600 dark:text-stone-400">
                  {program.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
