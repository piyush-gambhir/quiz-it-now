/* global document, window, navigator, clearTimeout, setTimeout */
const choices = document.querySelectorAll('.choices button');
for (const button of choices) {
    button.addEventListener('click', () => {
        for (const choice of choices) {
            choice.setAttribute('aria-pressed', String(choice === button));
            document.getElementById(
                choice.getAttribute('aria-controls'),
            ).hidden = choice !== button;
        }
    });
}
const copy = document.querySelector('.copy');
let timer;
copy.addEventListener('click', async () => {
    const code = document.querySelector('.install code');
    let success = false;
    try {
        if (navigator.clipboard) {
            await navigator.clipboard.writeText(code.textContent);
            success = true;
        } else {
            window.getSelection().selectAllChildren(code);
            success = document.execCommand('copy');
            if (success) window.getSelection().removeAllRanges();
        }
    } catch {
        window.getSelection().selectAllChildren(code);
    }
    const status = copy.querySelector('span');
    status.textContent = success ? 'Copied' : 'Selected. Use Copy.';
    clearTimeout(timer);
    timer = setTimeout(() => {
        status.textContent = 'Copy';
    }, 2100);
});

const answers = document.querySelectorAll('.quiz button');
answers.forEach((answer, i) =>
    answer.addEventListener('click', () => {
        answers.forEach((item) =>
            item.setAttribute('aria-pressed', String(item === answer)),
        );
        document.querySelector('.surface output').textContent =
            i === 1
                ? 'Correct. The leaves absorb carbon dioxide.'
                : 'Try again. Oxygen is released in this process.';
    }),
);
