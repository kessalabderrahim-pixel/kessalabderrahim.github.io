// Copy email button
document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
        const text = btn.dataset.copy;
        try {
            await navigator.clipboard.writeText(text);
        } catch {
            const t = document.createElement('textarea');
            t.value = text;
            document.body.append(t);
            t.select();
            document.execCommand('copy');
            t.remove();
        }
        const label = btn.textContent;
        btn.textContent = 'Copied!';
        btn.classList.add('is-copied');
        setTimeout(() => {
            btn.textContent = label;
            btn.classList.remove('is-copied');
        }, 2000);
    });
});

// Brands marquee: duplicate the list so the loop is seamless
document.querySelectorAll('.marquee-track').forEach((track) => {
    const group = track.querySelector('.marquee-group');
    if (!group) return;
    const clone = group.cloneNode(true);
    clone.setAttribute('aria-hidden', 'true');
    track.append(clone);
    track.classList.add('is-animated');
});

// Work carousel arrows: scroll one card at a time
document.querySelectorAll('[data-scroll]').forEach((btn) => {
    btn.addEventListener('click', () => {
        const track = document.querySelector('.case-track');
        const card = track.querySelector('.case-card');
        track.scrollBy({ left: Number(btn.dataset.scroll) * (card.offsetWidth + 20), behavior: 'smooth' });
    });
});
// Case-study videos: play when on screen, pause when off screen (saves data and battery)
(function () {
    const videos = document.querySelectorAll('video[data-autoplay]');
    if (!videos.length) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    videos.forEach((v) => {
        v.muted = true;                     // browsers only allow autoplay when the video is muted
        v.loop = true;
        v.playsInline = true;               // iPhone: play inside the page instead of full screen
        v.addEventListener('error', () => console.warn('Video file failed to load. Check the path and use an H.264 MP4.', v.currentSrc));
    });

    // People who asked their device to reduce motion get a normal video with a play button
    if (reduce || !('IntersectionObserver' in window)) {
        if (reduce) console.info('Video autoplay is off because "reduce motion" is on in your device settings.');
        videos.forEach((v) => { v.removeAttribute('autoplay'); v.pause(); v.controls = true; });
        return;
    }

    const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            const v = e.target;
            if (e.isIntersecting) {
                v.play().catch((err) => {
                    console.warn('Video could not autoplay:', err.name);
                    v.controls = true;      // fall back to a visible play button
                });
            } else {
                v.pause();
            }
        });
    }, { threshold: 0.25 });
    videos.forEach((v) => io.observe(v));
})();