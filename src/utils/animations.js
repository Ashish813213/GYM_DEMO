import { animate } from 'animejs';

export function initAnimations() {
}

export function animateFadeUp(elements, options = {}) {
  const targets = Array.isArray(elements) ? elements : [elements];
  
  return animate(targets, {
    translateY: [40, 0],
    opacity: [0, 1],
    duration: 600,
    easing: 'easeOutExpo',
    delay: (el, i) => (options.delay || 0) + i * 80,
    ...options,
  });
}

export function animateFadeIn(elements, options = {}) {
  const targets = Array.isArray(elements) ? elements : [elements];
  
  return animate(targets, {
    opacity: [0, 1],
    duration: 500,
    easing: 'easeOutExpo',
    delay: (el, i) => (options.delay || 0) + i * 60,
    ...options,
  });
}

export function animateCounter(element, target, options = {}) {
  const obj = { value: 0 };
  
  return animate(obj, {
    value: target,
    duration: options.duration || 1500,
    easing: 'easeOutExpo',
    round: options.decimals ? 0.1 : 1,
    update: () => {
      if (element) {
        element.textContent = options.decimals 
          ? obj.value.toFixed(1) 
          : Math.floor(obj.value).toLocaleString();
      }
    },
    complete: options.complete,
    ...options,
  });
}

export function animateScaleHover(element, scale = 1.02) {
  let animation;
  
  const enter = () => {
    animation = animate(element, {
      scale: scale,
      duration: 300,
      easing: 'easeOutExpo',
    });
  };
  
  const leave = () => {
    if (animation) animation.pause();
    animate(element, {
      scale: 1,
      duration: 300,
      easing: 'easeOutExpo',
    });
  };
  
  return { enter, leave };
}

export function animateStaggerFade(elements, options = {}) {
  const targets = Array.isArray(elements) ? elements : [elements];
  
  return animate(targets, {
    opacity: [0, 1],
    translateY: [30, 0],
    duration: 700,
    easing: 'easeOutExpo',
    delay: (el, i) => (options.delay || 0) + i * 100,
    ...options,
  });
}

export function animateLineReveal(element, options = {}) {
  return animate(element, {
    width: ['0%', '100%'],
    duration: 800,
    easing: 'easeOutExpo',
    ...options,
  });
}