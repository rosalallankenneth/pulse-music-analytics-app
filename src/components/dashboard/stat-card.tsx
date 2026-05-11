"use client";

import { motion } from "framer-motion";

interface Props {
  title: string;
  value: string;
}

export function StatCard({
  title,
  value,
}: Props) {
  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      className="glass rounded-3xl p-6"
    >
      <p className="text-zinc-400">
        {title}
      </p>

      <h2 className="text-4xl font-bold mt-3">
        {value}
      </h2>
    </motion.div>
  );
}