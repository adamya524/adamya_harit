export function fadeIn(element, duration = 500) {
    element.style.opacity = 0;
    element.style.transition = `opacity ${duration}ms`;
    element.style.opacity = 1;
}

export function slideIn(element, duration = 500) {
    element.style.transform = 'translateX(-100%)';
    element.style.transition = `transform ${duration}ms`;
    requestAnimationFrame(() => {
        element.style.transform = 'translateX(0)';
    });
}

export function bounce(element, duration = 500) {
    element.style.animation = `bounce ${duration}ms`;
    element.addEventListener('animationend', () => {
        element.style.animation = '';
    });
}

export function rotate(element, duration = 500) {
    element.style.transition = `transform ${duration}ms`;
    element.style.transform = 'rotate(360deg)';
    requestAnimationFrame(() => {
        element.style.transform = 'rotate(0deg)';
    });
}