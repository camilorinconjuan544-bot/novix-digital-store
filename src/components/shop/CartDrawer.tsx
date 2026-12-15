"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { useCart } from "./CartProvider";
import { BrandArt } from "@/components/brand/BrandArt";
import { MascotSignal } from "@/components/brand/MascotSignal";
import { Icon } from "@/components/ui/Icon";
import { ButtonLink } from "@/components/ui/Button";
import { formatMoney } from "@/lib/money";

export function CartDrawer() {
  const { items, totals, combo, isOpen, closeCart, setQuantity, remove } = useCart();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[80] flex justify-end"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          <button
            aria-label="Cerrar carrito"
            className="absolute inset-0 bg-void/80 backdrop-blur-sm"
            onClick={closeCart}
          />
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Carrito de compra"
            className="relative flex h-full w-full flex-col border-l border-line bg-surface sm:max-w-[460px]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 34 }}
          >
            <header className="flex items-center justify-between border-b border-line px-5 py-4">
              <div className="flex items-center gap-3">
                <Icon name="cart" size={18} className="text-acid" />
                <h2 className="font-display text-xl uppercase tracking-wide">Tu carrito</h2>
                <span className="font-mono text-xs text-bone/40">
                  {String(totals.count).padStart(2, "0")}
                </span>
              </div>
              <button
                onClick={closeCart}
                className="flex h-9 w-9 items-center justify-center border border-line text-bone/60 transition hover:border-bone/40 hover:text-bone"
                aria-label="Cerrar"
              >
                <Icon name="close" size={16} />
              </button>
            </header>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
                <MascotSignal className="h-52 w-auto opacity-95" label="NØVA, mascota de NØVIX" />
                <div>
                  <p className="font-display text-2xl uppercase">Carrito vacío</p>
                  <p className="mt-2 text-sm text-bone/50">
                    Explora el catálogo y arma tu combo. Sin registro obligatorio.
                  </p>
                </div>
                <ButtonLink href="/catalogo" onClick={closeCart} icon="arrowRight">
                  Explorar catálogo
                </ButtonLink>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-3 overflow-y-auto px-5 py-5">
                  {items.map((item) => (
                    <motion.article
                      key={item.slug}
                      layout
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, height: 0 }}
                      className="surface chamfer-sm flex gap-3 p-3"
                    >
                      <div className="h-20 w-20 shrink-0 overflow-hidden">
                        <BrandArt slug={item.slug} name={item.name} accent={item.accent} style="caratula" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <h3 className="truncate text-sm font-semibold text-bone">{item.name}</h3>
                            <p className="mt-0.5 truncate font-mono text-[0.6rem] uppercase tracking-[0.14em] text-bone/40">
                              {item.modality} · {item.duration}
                            </p>
                          </div>
                          <button
                            onClick={() => remove(item.slug)}
                            className="text-bone/35 transition hover:text-red-400"
                            aria-label={`Quitar ${item.name}`}
                          >
                            <Icon name="trash" size={15} />
                          </button>
                        </div>
                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center border border-line">
                            <button
                              className="flex h-7 w-7 items-center justify-center text-bone/60 transition hover:bg-bone/5 hover:text-bone"
                              onClick={() => setQuantity(item.slug, item.quantity - 1)}
                              aria-label="Reducir cantidad"
                            >
                              <Icon name="minus" size={13} />
                            </button>
                            <span className="w-7 text-center font-mono text-xs">{item.quantity}</span>
                            <button
                              className="flex h-7 w-7 items-center justify-center text-bone/60 transition hover:bg-bone/5 hover:text-bone disabled:opacity-30"
                              onClick={() => setQuantity(item.slug, item.quantity + 1)}
                              disabled={item.quantity >= 5}
                              aria-label="Aumentar cantidad"
                            >
                              <Icon name="plus" size={13} />
                            </button>
                          </div>
                          <span className="font-mono text-sm font-bold text-acid">
                            {formatMoney(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </motion.article>
                  ))}
                </div>

                <footer className="space-y-4 border-t border-line px-5 py-5">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm text-bone/60">
                      <span>Subtotal</span>
                      <span className="font-mono">{formatMoney(totals.subtotal)}</span>
                    </div>
                    {totals.discount > 0 && combo && (
                      <div className="flex items-center justify-between text-sm text-acid">
                        <span>Combo {combo.name}</span>
                        <span className="font-mono">−{formatMoney(totals.discount)}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between text-sm text-bone/60">
                      <span>Envío digital</span>
                      <span className="font-mono text-acid">Incluido</span>
                    </div>
                    <div className="flex items-baseline justify-between border-t border-line pt-3">
                      <span className="font-mono text-[0.65rem] uppercase tracking-[0.2em] text-bone/50">
                        Total
                      </span>
                      <span className="font-mono text-2xl font-bold text-acid">
                        {formatMoney(totals.total)}
                      </span>
                    </div>
                  </div>
                  <p className="text-[0.68rem] leading-relaxed text-bone/35">
                    Precios de referencia. El monto final se confirma por WhatsApp antes de pagar.
                  </p>
                  <ButtonLink href="/checkout" onClick={closeCart} fullWidth size="lg" icon="arrowRight">
                    Continuar compra
                  </ButtonLink>
                  <button
                    onClick={closeCart}
                    className="w-full py-1 text-center font-mono text-[0.62rem] uppercase tracking-[0.2em] text-bone/40 transition hover:text-bone"
                  >
                    Seguir explorando
                  </button>
                </footer>
              </>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function CartToast() {
  const { toast } = useCart();
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-24 z-[90] flex justify-center px-4 md:bottom-8">
      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            className="chamfer-sm flex items-center gap-3 border border-acid/40 bg-surface px-4 py-3 shadow-[0_20px_60px_-20px_rgba(10,10,10,0.35)]"
            role="status"
          >
            <Icon
              name={toast.tone === "error" ? "alert" : "check"}
              size={16}
              className={toast.tone === "error" ? "text-red-400" : "text-acid"}
            />
            <span className="text-sm text-bone">{toast.message}</span>
            <Link href="/checkout" className="ml-2 font-mono text-[0.6rem] uppercase tracking-widest text-acid underline-offset-4 hover:underline">
              Ver carrito
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
