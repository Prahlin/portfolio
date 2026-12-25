"use client";

import { useEffect } from "react";

const workflowCardSelector =
  "#workflow .aboutdev-timeline-item--without-proof";

function getVisibility(distance: number, range: number) {
  const progress = Math.max(0, 1 - distance / range);
  return progress * progress * (3 - 2 * progress);
}

export function WorkflowViewportFocus() {
  useEffect(() => {
    const cards = Array.from(
      document.querySelectorAll<HTMLElement>(workflowCardSelector),
    );

    if (!cards.length) {
      return;
    }

    let frame = 0;
    let hoveredCard: HTMLElement | null = null;
    let pointerY = 0;
    let hoveredPoint: HTMLElement | null = null;
    let scrollTarget: HTMLElement | null = null;
    let scrollReleaseTimer = 0;

    const setFocusedCard = (focusedCard: HTMLElement | null) => {
      cards.forEach((card) => {
        const isFocused = card === focusedCard;
        card.classList.toggle("is-workflow-focused", isFocused);

        const points = Array.from(
          card.querySelectorAll<HTMLElement>(".aboutdev-timeline-points > li"),
        );
        const focusedPoint =
          isFocused && hoveredPoint && card.contains(hoveredPoint)
            ? hoveredPoint
            : isFocused
              ? points[0]
              : null;

        points.forEach((point) => {
          point.classList.toggle(
            "is-workflow-point-focused",
            point === focusedPoint,
          );
        });
      });
    };

    const updateVisibility = () => {
      const viewportCenter = window.innerHeight / 2;
      let closestCard: HTMLElement | null = null;
      let closestDistance = Infinity;
      let withinWorkflow = false;

      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const style = window.getComputedStyle(card);
        const translatedY =
          style.transform === "none"
            ? 0
            : new DOMMatrixReadOnly(style.transform).m42;

        // The numbered tab sits above the card's bounding box.
        const top = rect.top - translatedY - parseFloat(style.marginTop);
        const bottom = rect.bottom - translatedY;
        const center = (top + bottom) / 2;
        const halfHeight = (bottom - top) / 2;
        const distance = Math.abs(center - viewportCenter);
        const scrollVisibility = getVisibility(
          distance,
          viewportCenter + halfHeight,
        );
        const hoverVisibility =
          card === hoveredCard
            ? getVisibility(Math.abs(center - pointerY), halfHeight)
            : 0;
        card.style.setProperty("--workflow-scroll", String(scrollVisibility));
        card.style.setProperty("--workflow-hover", String(hoverVisibility));

        if (top <= viewportCenter && bottom >= viewportCenter) {
          withinWorkflow = true;
        }
        if (distance < closestDistance) {
          closestCard = card;
          closestDistance = distance;
        }
      });

      return withinWorkflow ? closestCard : null;
    };

    const updateFocusedCard = () => {
      frame = 0;
      const viewportCard = updateVisibility();
      setFocusedCard(scrollTarget ?? hoveredCard ?? viewportCard);
    };

    const scheduleUpdate = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(updateFocusedCard);
      }
    };

    const releaseScrollTarget = () => {
      if (!scrollTarget) {
        return;
      }
      window.clearTimeout(scrollReleaseTimer);
      scrollReleaseTimer = window.setTimeout(() => {
        scrollTarget = null;
        updateFocusedCard();
      }, 140);
    };

    const cardListeners = cards.map((card) => {
      const handlePointerMove = (event: PointerEvent) => {
        if (event.pointerType === "touch") {
          return;
        }
        hoveredCard = card;
        pointerY = event.clientY;
        scheduleUpdate();
      };
      const handlePointerLeave = (event: PointerEvent) => {
        if (event.pointerType === "touch") {
          return;
        }
        if (hoveredCard === card) {
          hoveredCard = null;
        }
        updateFocusedCard();
      };
      const handleClick = (event: MouseEvent) => {
        if (
          event.target instanceof Element &&
          event.target.closest(
            "button, a, input, select, textarea, [role='button']",
          )
        ) {
          return;
        }

        scrollTarget = card;
        setFocusedCard(card);
        card.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
            .matches
            ? "auto"
            : "smooth",
          block: "center",
        });
        releaseScrollTarget();
      };

      card.addEventListener("pointermove", handlePointerMove);
      card.addEventListener("pointerleave", handlePointerLeave);
      card.addEventListener("click", handleClick);

      return { card, handleClick, handlePointerMove, handlePointerLeave };
    });

    const pointListeners = cards.flatMap((card) =>
      Array.from(
        card.querySelectorAll<HTMLElement>(".aboutdev-timeline-points > li"),
      ).map((point) => {
        const handlePointerEnter = (event: PointerEvent) => {
          if (event.pointerType === "touch") {
            return;
          }
          hoveredPoint = point;
          updateFocusedCard();
        };
        const handlePointerLeave = (event: PointerEvent) => {
          if (event.pointerType === "touch") {
            return;
          }
          if (hoveredPoint === point) {
            hoveredPoint = null;
          }
          updateFocusedCard();
        };

        point.addEventListener("pointerenter", handlePointerEnter);
        point.addEventListener("pointerleave", handlePointerLeave);

        return { handlePointerEnter, handlePointerLeave, point };
      }),
    );

    updateFocusedCard();
    window.addEventListener("resize", scheduleUpdate);
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("scroll", releaseScrollTarget, { passive: true });

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    cards.forEach((card) => resizeObserver.observe(card));

    return () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
      }
      window.clearTimeout(scrollReleaseTimer);

      window.removeEventListener("resize", scheduleUpdate);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("scroll", releaseScrollTarget);
      resizeObserver.disconnect();
      cardListeners.forEach(
        ({ card, handleClick, handlePointerMove, handlePointerLeave }) => {
          card.removeEventListener("pointermove", handlePointerMove);
          card.removeEventListener("pointerleave", handlePointerLeave);
          card.removeEventListener("click", handleClick);
          card.classList.remove("is-workflow-focused");
          card.style.removeProperty("--workflow-scroll");
          card.style.removeProperty("--workflow-hover");
        },
      );
      pointListeners.forEach(
        ({ handlePointerEnter, handlePointerLeave, point }) => {
          point.removeEventListener("pointerenter", handlePointerEnter);
          point.removeEventListener("pointerleave", handlePointerLeave);
          point.classList.remove("is-workflow-point-focused");
        },
      );
    };
  }, []);

  return null;
}
