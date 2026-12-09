const choices = document.querySelectorAll('.time-option');
const selectedTime = document.querySelector('#selected-time');

choices.forEach(choice => {
  choice.addEventListener('click', () => {
    if (choice.getAttribute('aria-pressed') === 'true') return;

    choices.forEach(item => {
      const isSelected = item === choice;
      item.classList.toggle('is-selected', isSelected);
      item.setAttribute('aria-pressed', String(isSelected));
    });
    selectedTime.textContent = choice.dataset.time;
  });
});
