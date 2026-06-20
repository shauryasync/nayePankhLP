import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonials } from "../../data/content";

export default function Testimonials() {
  return (
    <section className="bg-stone-100 px-6 py-20 transition-colors duration-300 dark:bg-stone-900 md:py-28">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="mb-3 inline-block rounded-full bg-amber-100 px-4 py-1 text-sm font-medium text-amber-700 dark:bg-amber-900/40 dark:text-amber-400">
            Stories of Change
          </span>

          <h2 className="font-serif text-3xl font-bold text-stone-800 dark:text-stone-100 md:text-4xl">
            Voices from the Community
          </h2>

          <p className="mt-4 text-lg text-stone-600 dark:text-stone-400">
            Every story reflects the power of people coming together with
            purpose.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className={`rounded-2xl bg-white p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:bg-stone-800 dark:shadow-black/20 ${
                index === 1 ? "md:translate-y-8" : ""
              }`}
            >
              <Quote
                className="mb-5 text-emerald-700 dark:text-emerald-400"
                size={28}
              />

              <p className="mb-6 leading-7 text-stone-600 dark:text-stone-400">
                "{item.quote}"
              </p>

              <div>
                <h3 className="font-semibold text-stone-800 dark:text-stone-100">
                  {item.name}
                </h3>

                <p className="text-sm text-stone-500 dark:text-stone-400">
                  {item.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
