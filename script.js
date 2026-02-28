function highlight(targetId) {
    const target = document.getElementById(targetId);

    if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'center' });

        setTimeout(() => {
            const range = document.createRange();
            range.selectNodeContents(target);
            const selection = window.getSelection();

            selection.removeAllRanges();
            selection.addRange(range);

            target.focus({ preventScroll: true });
        }, 100);
    }
}