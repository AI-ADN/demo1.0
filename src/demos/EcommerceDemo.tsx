import { AnimatePresence, motion } from "motion/react";
import { Check, CheckCircle, CircleNotch, ShoppingBag } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";
import { useSequence } from "../hooks/useSequence";

const TIMELINE = [1500, 1300, 1800, 1400, 2800] as const;
const STEP = { browse: 0, added: 1, cart: 2, paying: 3, confirmed: 4 } as const;
const SELECTED = 1;
const PRODUCT_TONES = ["bg-[#e6e6e6]", "bg-[#d9d9d9]", "bg-[#cccccc]"];
const EASE = [0.22, 1, 0.36, 1] as const;

export function EcommerceDemo({ playing }: { playing: boolean }) {
  const { t } = useLanguage();
  const copy = t.demo.ecommerce;
  const step = useSequence(TIMELINE, playing);
  const selected = copy.products[SELECTED];
  const inCart = step >= STEP.added;

  return (
    <div className="relative w-full max-w-[460px] overflow-hidden rounded-2xl bg-white p-4 shadow-[0_30px_60px_-20px_rgb(14_13_16/0.45)] sm:p-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="size-5 rounded-full bg-ink-950" />
          <span className="h-2 w-16 rounded-full bg-line" />
        </div>
        <div className="relative">
          <ShoppingBag size={22} className="text-ink-950" />
          <AnimatePresence>
            {inCart && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                transition={{ type: "spring", stiffness: 500, damping: 22 }}
                className="absolute -top-1.5 -right-2 flex size-4 items-center justify-center rounded-full bg-tone-600 text-[10px] font-semibold text-white"
              >
                1
              </motion.span>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2.5 sm:gap-3">
        {copy.products.map((product, index) => {
          const isSelected = index === SELECTED;
          return (
            <motion.div
              key={product.name}
              initial={{ opacity: 0, y: 12 }}
              animate={{
                opacity: 1,
                y: 0,
                scale: isSelected && step === STEP.added ? 1.04 : 1,
              }}
              transition={{ delay: step === STEP.browse ? index * 0.12 : 0, duration: 0.5, ease: EASE }}
              className={`rounded-xl border p-2 transition-colors duration-300 ${
                isSelected && inCart ? "border-tone-400" : "border-line"
              }`}
            >
              <div className={`flex aspect-square items-center justify-center rounded-lg ${PRODUCT_TONES[index]}`}>
                <span className="size-1/2 rounded-full bg-white/70 shadow-inner" />
              </div>
              <p className="mt-2 truncate text-[11px] font-medium text-ink-950 sm:text-xs">{product.name}</p>
              <p className="text-[11px] text-muted">{product.price}</p>
              <span
                className={`mt-2 flex h-6 items-center justify-center rounded-md text-[10px] font-medium transition-colors duration-300 sm:text-[11px] ${
                  isSelected && inCart ? "bg-tone-600 text-white" : "bg-mist text-ink-950"
                }`}
              >
                {isSelected && inCart ? <Check size={12} weight="bold" /> : copy.add}
              </span>
            </motion.div>
          );
        })}
      </div>

      <AnimatePresence>
        {step >= STEP.cart && (
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.55, ease: EASE }}
            className="absolute inset-y-0 right-0 flex w-[72%] flex-col border-l border-line bg-white p-4 sm:p-5"
          >
            <AnimatePresence mode="wait">
              {step < STEP.confirmed ? (
                <motion.div
                  key="cart"
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex h-full flex-col"
                >
                  <p className="text-sm font-semibold text-ink-950">{copy.cart}</p>
                  <div className="mt-3 flex items-center gap-3 rounded-xl bg-mist p-2.5">
                    <span className={`size-10 rounded-lg ${PRODUCT_TONES[SELECTED]}`} />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-medium text-ink-950">{selected.name}</p>
                      <p className="text-[11px] text-muted">× 1</p>
                    </div>
                    <p className="text-xs font-medium text-ink-950">{selected.price}</p>
                  </div>
                  <div className="mt-auto">
                    <div className="flex justify-between border-t border-line pt-3 text-sm">
                      <span className="text-muted">{copy.total}</span>
                      <span className="font-semibold text-ink-950">{selected.price}</span>
                    </div>
                    <span className="mt-3 flex h-10 items-center justify-center gap-2 rounded-lg bg-ink-950 text-xs font-medium text-white">
                      {step === STEP.paying ? (
                        <>
                          <CircleNotch size={14} className="animate-spin" />
                          {copy.processing}
                        </>
                      ) : (
                        copy.pay
                      )}
                    </span>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="done"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="flex h-full flex-col items-center justify-center text-center"
                >
                  <CheckCircle size={44} weight="fill" className="text-signal" />
                  <p className="mt-3 text-sm font-semibold text-ink-950">{copy.confirmed}</p>
                  <p className="mt-1 text-[11px] leading-snug text-muted">{copy.confirmedDetail}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
