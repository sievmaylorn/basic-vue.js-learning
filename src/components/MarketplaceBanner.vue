<script setup lang="ts">
import { ref, computed, onMounted, onUnmounted } from "vue";

export interface BannerSlide {
  id: string | number;
  badge?: string;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  imageUrl: string;
  imageAlt: string;
  /** CSS gradient or solid background color */
  background: string;
  textColor?: "light" | "dark";
}

interface Props {
  slides?: BannerSlide[];
  autoPlay?: boolean;
  intervalMs?: number;
}

const props = withDefaults(defineProps<Props>(), {
  autoPlay: true,
  intervalMs: 5000,
  slides: () => [
    {
      id: 1,
      badge: "Limited Time Deal",
      title: "Year-End Tech Clearance",
      subtitle:
        "Save up to 45% on laptops, audio gear, and smart home essentials.",
      ctaText: "Shop Electronics",
      ctaLink: "#electronics",
      imageUrl:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Smartphones and tech gadgets",
      background:
        "linear-gradient(125deg, #0f172a 0%, #1e3a8a 60%, #2563eb 100%)",
      textColor: "light",
    },
    {
      id: 2,
      badge: "New Season",
      title: "Minimalist Living Collection",
      subtitle:
        "Refresh your space with handcrafted furniture and warm lighting.",
      ctaText: "Explore Home",
      ctaLink: "#home",
      imageUrl:
        "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Modern minimalist green sofa",
      background:
        "linear-gradient(125deg, #f3f4f6 0%, #e5e7eb 55%, #d1fae5 100%)",
      textColor: "dark",
    },
    {
      id: 3,
      badge: "Flash Sale • 24h Only",
      title: "Streetwear & Footwear Drop",
      subtitle:
        "Free express shipping on all orders over $75 from verified sellers.",
      ctaText: "Browse Fashion",
      ctaLink: "#fashion",
      imageUrl:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Red athletic sneaker",
      background:
        "linear-gradient(125deg, #18181b 0%, #7f1d1d 65%, #dc2626 100%)",
      textColor: "light",
    },
  ],
});

const emit = defineEmits<{
  (e: "ctaClick", slide: BannerSlide): void;
  (e: "slideChange", index: number): void;
}>();

const currentIndex = ref(0);
const isPaused = ref(false);
let timerId: ReturnType<typeof setInterval> | null = null;

const totalSlides = computed(() => props.slides.length);

const goToSlide = (index: number) => {
  if (totalSlides.value === 0) return;
  currentIndex.value = (index + totalSlides.value) % totalSlides.value;
  emit("slideChange", currentIndex.value);
};

const nextSlide = () => goToSlide(currentIndex.value + 1);
const prevSlide = () => goToSlide(currentIndex.value - 1);

const startTimer = () => {
  stopTimer();
  if (!props.autoPlay || totalSlides.value <= 1) return;
  timerId = setInterval(() => {
    if (!isPaused.value) nextSlide();
  }, props.intervalMs);
};

const stopTimer = () => {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
};

const onKeyDown = (event: KeyboardEvent) => {
  if (event.key === "ArrowRight") nextSlide();
  if (event.key === "ArrowLeft") prevSlide();
};

onMounted(() => {
  startTimer();
});

onUnmounted(() => {
  stopTimer();
});
</script>

<template>
  <section
    class="banner-carousel"
    role="region"
    aria-roledescription="carousel"
    aria-label="Featured marketplace promotions"
    tabindex="0"
    @mouseenter="isPaused = true"
    @mouseleave="isPaused = false"
    @focusin="isPaused = true"
    @focusout="isPaused = false"
    @keydown="onKeyDown"
  >
    <div
      class="carousel-track"
      :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
    >
      <article
        v-for="(slide, idx) in slides"
        :key="slide.id"
        class="carousel-slide"
        :class="slide.textColor === 'dark' ? 'theme-dark' : 'theme-light'"
        :style="{ background: slide.background }"
        :aria-hidden="idx !== currentIndex"
      >
        <div class="slide-content">
          <span v-if="slide.badge" class="slide-badge">{{ slide.badge }}</span>
          <h2 class="slide-title">{{ slide.title }}</h2>
          <p class="slide-subtitle">{{ slide.subtitle }}</p>
          <a
            :href="slide.ctaLink"
            class="slide-cta"
            :tabindex="idx === currentIndex ? 0 : -1"
            @click.prevent="emit('ctaClick', slide)"
          >
            {{ slide.ctaText }}
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.5"
              stroke-linecap="round"
              stroke-linejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </a>
        </div>

        <div class="slide-media">
          <img
            :src="slide.imageUrl"
            :alt="slide.imageAlt"
            loading="lazy"
            draggable="false"
          />
        </div>
      </article>
    </div>

    <!-- Navigation Arrows -->
    <template v-if="totalSlides > 1">
      <button
        type="button"
        class="nav-btn nav-prev"
        aria-label="Previous slide"
        @click="prevSlide"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="m15 18-6-6 6-6" />
        </svg>
      </button>

      <button
        type="button"
        class="nav-btn nav-next"
        aria-label="Next slide"
        @click="nextSlide"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2.5"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="m9 18 6-6-6-6" />
        </svg>
      </button>

      <!-- Pagination Dots -->
      <div class="carousel-dots" role="tablist" aria-label="Slide pagination">
        <button
          v-for="(slide, idx) in slides"
          :key="`dot-${slide.id}`"
          type="button"
          role="tab"
          class="dot-btn"
          :class="{ active: idx === currentIndex }"
          :aria-selected="idx === currentIndex"
          :aria-label="`Go to slide ${idx + 1}`"
          @click="goToSlide(idx)"
        />
      </div>

      <!-- Progress Bar -->
      <div v-if="autoPlay" class="progress-track" aria-hidden="true">
        <div
          :key="`${currentIndex}-${isPaused}`"
          class="progress-bar"
          :class="{ paused: isPaused }"
          :style="{ animationDuration: `${intervalMs}ms` }"
        />
      </div>
    </template>
  </section>
</template>

<style scoped>
.banner-carousel {
  position: relative;
  width: 100%;
  max-width: 1280px;
  margin: 0 auto;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.12);
  outline: none;
  font-family:
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    "Segoe UI",
    Roboto,
    sans-serif;
}

.banner-carousel:focus-visible {
  box-shadow:
    0 0 0 3px #3b82f6,
    0 12px 32px rgba(0, 0, 0, 0.12);
}

.carousel-track {
  display: flex;
  transition: transform 0.55s cubic-bezier(0.22, 1, 0.36, 1);
  will-change: transform;
}

.carousel-slide {
  flex: 0 0 100%;
  min-height: 360px;
  display: grid;
  grid-template-columns: 1.15fr 0.85fr;
  align-items: center;
  gap: 2rem;
  padding: 2.5rem 4rem;
  box-sizing: border-box;
}

.theme-light {
  color: #ffffff;
}

.theme-dark {
  color: #111827;
}

.slide-content {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 1rem;
  z-index: 1;
}

.slide-badge {
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  padding: 0.35rem 0.75rem;
  border-radius: 999px;
  backdrop-filter: blur(8px);
}

.theme-light .slide-badge {
  background: rgba(255, 255, 255, 0.18);
  color: #ffffff;
}

.theme-dark .slide-badge {
  background: rgba(17, 24, 39, 0.1);
  color: #111827;
}

.slide-title {
  margin: 0;
  font-size: clamp(1.75rem, 3.2vw, 2.75rem);
  font-weight: 800;
  line-height: 1.12;
  letter-spacing: -0.02em;
}

.slide-subtitle {
  margin: 0;
  font-size: clamp(0.95rem, 1.3vw, 1.125rem);
  line-height: 1.5;
  max-width: 46ch;
  opacity: 0.9;
}

.slide-cta {
  margin-top: 0.5rem;
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.8rem 1.5rem;
  border-radius: 10px;
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease,
    opacity 0.2s ease;
}

.theme-light .slide-cta {
  background: #ffffff;
  color: #0f172a;
}

.theme-dark .slide-cta {
  background: #111827;
  color: #ffffff;
}

.slide-cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0, 0, 0, 0.18);
}

.slide-media {
  width: 100%;
  height: 280px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 16px 36px rgba(0, 0, 0, 0.22);
}

.slide-media img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.nav-btn {
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 40px;
  height: 40px;
  border-radius: 50%;
  border: 1px solid rgba(255, 255, 255, 0.35);
  background: rgba(15, 23, 42, 0.45);
  color: #ffffff;
  backdrop-filter: blur(6px);
  display: grid;
  place-items: center;
  cursor: pointer;
  transition:
    background 0.2s ease,
    transform 0.2s ease;
  z-index: 2;
}

.nav-btn:hover {
  background: rgba(15, 23, 42, 0.78);
  transform: translateY(-50%) scale(1.06);
}

.nav-prev {
  left: 1rem;
}

.nav-next {
  right: 1rem;
}

.carousel-dots {
  position: absolute;
  bottom: 1.15rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 0.5rem;
  z-index: 2;
}

.dot-btn {
  width: 10px;
  height: 10px;
  border-radius: 999px;
  border: none;
  padding: 0;
  cursor: pointer;
  background: rgba(255, 255, 255, 0.45);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.25);
  transition:
    width 0.25s ease,
    background 0.25s ease;
}

.dot-btn.active {
  width: 28px;
  background: #ffffff;
}

.progress-track {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: rgba(255, 255, 255, 0.2);
  z-index: 2;
}

.progress-bar {
  height: 100%;
  width: 0;
  background: rgba(255, 255, 255, 0.9);
  animation: fillProgress linear forwards;
}

.progress-bar.paused {
  animation-play-state: paused;
}

@keyframes fillProgress {
  from {
    width: 0%;
  }
  to {
    width: 100%;
  }
}

@media (max-width: 768px) {
  .carousel-slide {
    grid-template-columns: 1fr;
    padding: 2rem 1.5rem 3rem;
    text-align: left;
    min-height: auto;
  }

  .slide-media {
    height: 190px;
    order: -1;
  }

  .nav-btn {
    width: 34px;
    height: 34px;
  }

  .nav-prev {
    left: 0.5rem;
  }
  .nav-next {
    right: 0.5rem;
  }
}
</style>
