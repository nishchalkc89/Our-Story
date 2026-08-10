import { motion } from "framer-motion";
import { birthdayConfig } from "../../config/birthday";
import SmartImage from "../shared/SmartImage";
import Reveal from "../shared/Reveal";

export default function BirthdayMessage() {
  const msg = birthdayConfig.birthdayMessage;

  return (
    <section id="birthday" className="vignette relative flex min-h-[90vh] items-center overflow-hidden py-24">
      <div className="absolute inset-0">
        <SmartImage
          src={birthdayConfig.birthdayMessageImage}
          alt=""
          fallbackLabel="Photo"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-noir-950 via-noir-950/85 to-noir-950/50" />

      <div className="relative z-10 mx-auto max-w-3xl px-5 text-center sm:px-8">
        <Reveal>
          <p className="font-serif text-lg italic text-ivory-dim sm:text-xl">{msg.eyebrow}</p>
        </Reveal>

        <Reveal delay={0.15}>
          <motion.h2 className="text-shadow-cinematic mt-4 font-display text-4xl tracking-wide text-ivory sm:text-6xl">
            Happy Birthday, {birthdayConfig.herName} ❤️
          </motion.h2>
        </Reveal>

        <div className="mt-8 space-y-5">
          {msg.paragraphs.map((paragraph, i) => (
            <Reveal key={i} delay={0.2 + i * 0.15}>
              <p className="font-serif text-base leading-relaxed text-ivory-dim sm:text-lg">{paragraph}</p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2 + msg.paragraphs.length * 0.15 + 0.1}>
          <p className="mt-10 font-serif text-lg italic text-ivory sm:text-xl">{msg.closingLine1}</p>
        </Reveal>
        <Reveal delay={0.2 + msg.paragraphs.length * 0.15 + 0.3}>
          <p className="mt-3 font-serif text-lg italic text-crimson-400 sm:text-xl">{msg.closingLine2}</p>
        </Reveal>
      </div>
    </section>
  );
}
