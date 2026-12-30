/**
 * „Kosárba repülés”: a termékkép kicsinyített másolata ívben a fejléc
 * kosárgombjába száll, a gomb pedig egy pillanatra megugrik.
 */
export function flyToCart(source: Element | null) {
  if (typeof window === "undefined" || !source) return;
  const target = document.getElementById("cart-button");
  if (!target || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    bump(target);
    return;
  }
  const img = source.querySelector("img") ?? (source instanceof HTMLImageElement ? source : null);
  const from = source.getBoundingClientRect();
  const to = target.getBoundingClientRect();
  if (!img || from.width === 0) {
    bump(target);
    return;
  }

  const size = Math.min(140, Math.max(72, from.width * 0.45));
  const ghost = document.createElement("div");
  ghost.setAttribute("aria-hidden", "true");
  Object.assign(ghost.style, {
    position: "fixed",
    zIndex: "80",
    left: `${from.left + from.width / 2 - size / 2}px`,
    top: `${from.top + from.height / 2 - size / 2}px`,
    width: `${size}px`,
    height: `${size}px`,
    borderRadius: "999px",
    backgroundImage: `url("${(img as HTMLImageElement).currentSrc || (img as HTMLImageElement).src}")`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    boxShadow: "0 18px 40px -14px rgba(31,37,30,.55)",
    pointerEvents: "none",
    willChange: "transform, opacity",
  } satisfies Partial<CSSStyleDeclaration>);
  document.body.appendChild(ghost);

  const dx = to.left + to.width / 2 - (from.left + from.width / 2);
  const dy = to.top + to.height / 2 - (from.top + from.height / 2);
  const lift = Math.min(-60, dy * 0.25) - 40;

  const anim = ghost.animate(
    [
      { transform: "translate(0,0) scale(.6)", opacity: 0 },
      { transform: "translate(0,0) scale(1)", opacity: 1, offset: 0.12 },
      { transform: `translate(${dx * 0.55}px, ${dy * 0.45 + lift}px) scale(.7)`, opacity: 1, offset: 0.6 },
      { transform: `translate(${dx}px, ${dy}px) scale(.12)`, opacity: 0.4 },
    ],
    { duration: 820, easing: "cubic-bezier(.5,0,.2,1)" },
  );
  anim.onfinish = () => {
    ghost.remove();
    bump(target);
  };
}

function bump(el: Element | null) {
  if (!el) return;
  el.classList.remove("is-bumped");
  // újraindítja az animációt akkor is, ha az előző még fut
  void (el as HTMLElement).offsetWidth;
  el.classList.add("is-bumped");
}
