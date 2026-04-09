import { motion, AnimatePresence } from "framer-motion";
import { format } from "date-fns";

type CalendarHeroProps = {
  themeData: { imageUrl: string; theme: string };
  currentMonth: Date;
};

export function CalendarHero({ themeData, currentMonth }: CalendarHeroProps) {
  return (
    <div className="absolute inset-0 w-full h-full">
      <AnimatePresence mode="wait">
        <motion.div
          key={themeData.imageUrl}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          <img
            src={themeData.imageUrl}
            alt={format(currentMonth, "MMMM")}
            className="w-full h-full object-cover"
          />
          {/* Gradient Overlay */}
          <div className={`absolute inset-0 bg-gradient-to-t md:bg-gradient-to-r ${themeData.theme}`} />
        </motion.div>
      </AnimatePresence>

      <div className="absolute top-0 right-0 p-8 h-full flex flex-col justify-end text-right bottom-0 w-full sm:justify-start">
        <div className="md:mt-auto"></div>
        <AnimatePresence mode="wait">
          <motion.div
            key={currentMonth.toISOString()}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="mb-8 p-4 md:mb-12"
          >
            <h1 className="text-6xl sm:text-7xl lg:text-8xl font-bold text-white tracking-tighter drop-shadow-lg">
              {format(currentMonth, "MMM")}
            </h1>
            <p className="text-2xl sm:text-3xl lg:text-4xl text-white/80 font-light mt-1 tracking-widest drop-shadow">
              {format(currentMonth, "yyyy")}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
