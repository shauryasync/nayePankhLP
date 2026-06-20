import { motion } from "framer-motion";
import { galleryImages } from "../../data/content";

export default function Gallery() {
  return (
    <section
      id="gallery"
      className="bg-stone-50 px-6 py-20 transition-colors duration-300 dark:bg-stone-950 md:py-28"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-2xl text-center"
        >
          <span className="mb-3 inline-block rounded-full bg-sky-100 px-4 py-1 text-sm font-medium text-sky-700 dark:bg-sky-900/40 dark:text-sky-400">
            Moments of Impact
          </span>

          <h2 className="font-serif text-3xl font-bold text-stone-800 dark:text-stone-100 md:text-4xl">
            Our Journey in Pictures
          </h2>

          <p className="mt-4 text-lg text-stone-600 dark:text-stone-400">
            Small moments of care, learning, and collaboration create lasting
            change.
          </p>
        </motion.div>

        <div className="columns-1 gap-6 space-y-6 md:columns-2">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.5 }}
              className="break-inside-avoid overflow-hidden rounded-2xl shadow-sm transition-shadow duration-300 hover:shadow-lg dark:shadow-black/20"
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full transition-transform duration-500 hover:scale-105"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
