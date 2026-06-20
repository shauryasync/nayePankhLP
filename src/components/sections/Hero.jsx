import { motion } from "framer-motion";
import heroImage from "../../assets/hero.png";

export default function Hero() {
  return (
    <section
      id="home"
      className="overflow-hidden bg-stone-50 px-6 py-16 transition-colors duration-300 dark:bg-stone-950 md:py-24"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 md:grid-cols-2">
        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="order-2 md:order-1"
        >
          <h1 className="max-w-xl font-serif text-4xl font-bold leading-tight text-stone-800 dark:text-stone-100 md:text-6xl">
            Nurturing{" "}
            <span className="text-emerald-700 dark:text-emerald-500">Hope</span>
            , Empowering Futures.
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-8 text-stone-600 dark:text-stone-400">
            NayePankh Foundation works alongside communities to improve access
            to education, skill development, and opportunities for a brighter
            future.
          </p>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <button className="rounded-xl bg-amber-500 px-6 py-3 font-medium text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-600">
              Become a Volunteer
            </button>

            <button className="rounded-xl border border-emerald-700 px-6 py-3 font-medium text-emerald-700 transition-colors hover:bg-emerald-50 dark:border-emerald-500 dark:text-emerald-500 dark:hover:bg-emerald-950">
              Donate Now
            </button>
          </div>
        </motion.div>

        {/* Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="order-1 md:order-2"
        >
          <div className="relative">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[60%_40%_30%_70%/60%_30%_70%_40%] bg-emerald-100 dark:bg-emerald-900/30"></div>

            <img
              src={heroImage}
              alt="Volunteers and children learning together"
              className="relative aspect-4/3 w-full rounded-[40%_60%_70%_30%/40%_50%_60%_50%] object-cover shadow-lg dark:shadow-emerald-950/20"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
