import { AnimatePresence, motion } from "motion/react";
import { CaretRight, Check, CheckCircle, CircleNotch, Coffee, ShoppingBag } from "@phosphor-icons/react";
import { useLanguage } from "../i18n/LanguageContext";

/** Collection, product picked, product page, added, cart, payment, then the held order confirmation. */
export const ECOMMERCE_TIMELINE = [1300, 650, 1400, 900, 1500, 1500, 0] as const;
const STEP = { collection: 0, picked: 1, product: 2, added: 3, cart: 4, paying: 5, confirmed: 6 } as const;
const SELECTED = 0;
const PRODUCT_TONES = ["bg-[#e4e4e4]", "bg-[#d6d6d6]", "bg-[#ececec]"];
const EASE = [0.22, 1, 0.36, 1] as const;

function journeyIndex(step: number) {
  if (step >= STEP.paying) return 3;
  if (step >= STEP.cart) return 2;
  if (step >= STEP.product) return 1;
  return 0;
}

export function EcommerceDemo({ step }: { step: number }) {
  const { t } = useLanguage();
  const copy = t.demo.ecommerce;
  const product = copy.products[SELECTED];
  const added = step >= STEP.added;
  const current = journeyIndex(step);

  return (
    <div className="w-full max-w-[540px]">
      <ol className="mb-3 flex items-center justify-center gap-1.5 text-[12px]">
        {copy.steps.map((label, index) => (
          <li key={label} className="flex items-center gap-1.5">
            <span
              className={`rounded-full px-2.5 py-1 font-medium transition-colors duration-300 ${
                index === current ? "bg-white text-ink-950" : index < current ? "text-white/80" : "text-white/45"
              }`}
            >
              {label}
            </span>
            {index < copy.steps.length - 1 && <CaretRight size={11} className="text-white/35" />}
          </li>
        ))}
      </ol>

      <div className="relative h-[300px] overflow-hidden rounded-xl bg-white text-ink-950 shadow-[0_30px_60px_-24px_rgb(0_0_0/0.7)] sm:h-[330px]">
        <div className="flex items-center justify-between border-b border-line px-4 py-2.5">
          <span className="flex items-center gap-1.5 text-[12px] font-semibold">
            <span className="size-3.5 rounded-[4px] bg-ink-950" />
            {copy.store}
          </span>
          <span className="flex items-center gap-3 text-[11px] text-muted">
            {copy.collections}
            <span className="relative text-ink-950">
              <ShoppingBag size={18} />
              <AnimatePresence>
                {added && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    transition={{ duration: 0.25, ease: EASE }}
                    className="absolute -top-1.5 -right-2 flex size-4 items-center justify-center rounded-full bg-ink-950 text-[9px] font-semibold text-white"
                  >
                    1
                  </motion.span>
                )}
              </AnimatePresence>
            </span>
          </span>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {step < STEP.product ? (
            <motion.div
              key="collection"
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="p-4"
            >
              <p className="text-[11px] text-muted">
                {copy.collections} / <span className="text-ink-950">{copy.collection}</span>
              </p>
              <p className="mt-1 text-[16px] font-semibold tracking-[-0.01em]">{copy.collection}</p>
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {copy.products.map((item, index) => {
                  const picked = index === SELECTED && step >= STEP.picked;
                  return (
                    <div
                      key={item.name}
                      className={`rounded-lg border p-1.5 transition-[border-color,transform] duration-300 ${
                        picked ? "-translate-y-0.5 border-ink-950" : "border-line"
                      }`}
                    >
                      <span className={`flex aspect-[5/4] items-center justify-center rounded-md ${PRODUCT_TONES[index]} text-tone-600`}>
                        <Coffee size={22} />
                      </span>
                      <p className="mt-1.5 truncate text-[11.5px] font-semibold">{item.name}</p>
                      <p className="truncate text-[10.5px] text-muted">{item.note}</p>
                      <p className="mt-0.5 text-[11.5px]">{item.price}</p>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="product"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.3, ease: EASE }}
              className="grid grid-cols-[42%_1fr] gap-4 p-4"
            >
              <span className={`flex aspect-[4/5] items-center justify-center rounded-lg ${PRODUCT_TONES[SELECTED]} text-tone-600`}>
                <Coffee size={36} />
              </span>
              <div className="min-w-0">
                <p className="text-[11px] text-muted">{copy.collection}</p>
                <p className="text-[16px] leading-tight font-semibold tracking-[-0.01em]">{product.name}</p>
                <p className="mt-0.5 text-[13px]">{product.price}</p>
                <p className="mt-3 text-[10.5px] text-muted">{copy.size}</p>
                <div className="mt-1 flex gap-1.5">
                  {copy.sizes.map((size, index) => (
                    <span
                      key={size}
                      className={`rounded-md border px-2 py-1 text-[11px] ${index === 0 ? "border-ink-950 font-medium" : "border-line text-muted"}`}
                    >
                      {size}
                    </span>
                  ))}
                </div>
                <p className="mt-2.5 text-[10.5px] text-muted">{copy.grind}</p>
                <p className="mt-0.5 text-[11.5px]">{copy.grindValue}</p>
                <span
                  className={`mt-3 flex h-8 items-center justify-center gap-1.5 rounded-md text-[11.5px] font-medium transition-colors duration-300 ${
                    added ? "bg-accent text-ink-950" : "bg-ink-950 text-white"
                  }`}
                >
                  {added && <Check size={12} weight="bold" />}
                  {added ? copy.added : copy.add}
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {step >= STEP.cart && (
            <>
              <motion.span
                key="scrim"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 bg-ink-950/25"
              />
              <motion.div
                key="cart"
                initial={{ x: "100%" }}
                animate={{ x: 0 }}
                exit={{ x: "100%" }}
                transition={{ duration: 0.45, ease: EASE }}
                className="absolute inset-y-0 right-0 flex w-[70%] flex-col border-l border-line bg-white p-4"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {step < STEP.confirmed ? (
                    <motion.div key="cart" exit={{ opacity: 0 }} transition={{ duration: 0.2 }} className="flex h-full flex-col">
                      <p className="text-[13px] font-semibold">{copy.cart}</p>
                      <div className="mt-3 flex items-center gap-2.5 rounded-lg bg-mist p-2">
                        <span className={`flex size-10 shrink-0 items-center justify-center rounded-md ${PRODUCT_TONES[SELECTED]} text-tone-600`}>
                          <Coffee size={16} />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="truncate text-[11.5px] font-semibold">{product.name}</p>
                          <p className="truncate text-[10.5px] text-muted">
                            {copy.sizes[0]} · {copy.grindValue}
                          </p>
                        </div>
                        <p className="text-[11.5px] font-medium">{product.price}</p>
                      </div>
                      <div className="mt-auto">
                        <div className="flex justify-between border-t border-line pt-2.5 text-[12px]">
                          <span className="text-muted">{copy.subtotal}</span>
                          <span className="font-semibold">{product.price}</span>
                        </div>
                        <p className="mt-1 text-[10.5px] text-muted">{copy.shipping}</p>
                        <span className="mt-2.5 flex h-9 items-center justify-center gap-2 rounded-md bg-ink-950 text-[12px] font-medium text-white">
                          {step >= STEP.paying && <CircleNotch size={14} className="animate-spin" />}
                          {step >= STEP.paying ? copy.processing : copy.checkout}
                        </span>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="confirmed"
                      initial={{ opacity: 0, scale: 0.94 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4, ease: EASE }}
                      className="flex h-full flex-col items-center justify-center text-center"
                    >
                      <CheckCircle size={44} weight="fill" className="text-ink-950" />
                      <p className="mt-3 text-[14px] font-semibold">{copy.confirmed}</p>
                      <p className="mt-1 text-[11px] leading-snug text-muted">{copy.confirmedDetail}</p>
                      <span className="mt-3 rounded-full bg-accent/40 px-2.5 py-1 text-[11px] font-medium">
                        {product.name} · {product.price}
                      </span>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
