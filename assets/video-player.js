for (const player of document.querySelectorAll('.feature-video')) {
    const video = player.querySelector('video');
    const button = player.querySelector('.feature-play');
    video.controls = false;
    button.hidden = false;

    button.addEventListener('click', () => {
        video.controls = true;
        button.hidden = true;
        video.focus({preventScroll: true});
        video.play().catch(() => {
            // Native controls are available for a playback retry.
        });
    });
}
