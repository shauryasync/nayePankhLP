import { HeartHandshake, BookOpen, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

const items = [
  {
    icon: BookOpen,
    title: "The Challenge",
    description:
      "Many children and young adults still lack access to quality education, guidance, and opportunities to build a better future.",
  },
  {
    icon: HeartHandshake,
    title: "Our Mission",
    description:
      "We work alongside communities to provide learning support, skill development, and meaningful opportunities for growth.",
  },
  {
    icon: Sparkles,
    title: "Our Vision",
    description:
      "A future where every individual has the confidence, resources, and support to reach their full potential.",
  },
];

export default function Motive() {
  return (
    <section
      id="mission"
      className="bg-stone-100 px-6 py-20 transition-colors duration-300 dark:bg-stone-900 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <h2 className="font-serif text-3xl font-bold text-stone-800 dark:text-stone-100 md:text-4xl">
            Why We Exist
          </h2>

          <p className="mt-4 text-lg text-stone-600 dark:text-stone-400">
            Sustainable change begins with access, opportunity, and human
            connection.
          </p>
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
                className="rounded-2xl bg-stone-50 p-8 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:bg-stone-800 dark:shadow-black/20"
              >
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-100 text-emerald-700 dark:bg-emerald-900/40 dark:text-emerald-400">
                  <Icon size={24} />
                </div>

                <h3 className="mb-3 font-serif text-xl font-semibold text-stone-800 dark:text-stone-100">
                  {item.title}
                </h3>

                <p className="leading-7 text-stone-600 dark:text-stone-400">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
