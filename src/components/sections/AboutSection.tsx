"use client";

import { motion } from "framer-motion";

export const AboutSection = () => {
  return (
    <div className="mx-auto grid max-w-5xl grid-cols-1 gap-8 px-4 pb-24 pt-12 md:grid-cols-12">
      <motion.div
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.7 }}
        className="col-span-1 text-2xl font-bold text-gray-800 md:col-span-4"
      >
        <p>یونرژی از یک ایده ساده آغاز شد:</p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7, delay: 0.2 }}
        className="col-span-1 md:col-span-8"
      >
        <p className="mb-6 text-lg/relaxed text-gray-700 md:text-xl/loose">
          چطور می‌توانیم انرژی خورشید را از آسمان به دل صنایع، مزارع و شهرها
          بیاوریم؟ ما باور داریم که انرژی پایدار، فقط راهی برای کاهش هزینه‌ها
          نیست؛ بلکه پلی است به سوی آینده‌ای ایمن‌تر، روشن‌تر و سبزتر.
        </p>
        <p className="mb-8 text-lg/relaxed text-gray-700 md:text-xl/loose">
          یونرژی امروز همراه کسب‌وکارها و جامعه است تا هر پروژه را به فرصتی برای
          تغییر جهان تبدیل کند.
        </p>
        <a
          href="/about"
          className="group inline-flex items-center font-semibold text-energy-700 transition-colors hover:text-energy-900"
        >
          مطالعه بیشتر...
          <span className="ml-2 transition-transform group-hover:translate-x-1">
            &rarr;
          </span>
        </a>
      </motion.div>
    </div>
  );
};
