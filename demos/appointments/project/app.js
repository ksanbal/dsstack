const choices = document.querySelectorAll('.time-option');
const selectedTime = document.querySelector('#selected-time');

choices.forEach(choice => {
  choice.addEventListener('click', () => {
    choices.forEach(item => item.classList.remove('is-selected'));
    choice.classList.add('is-selected');
    selectedTime.textContent = choice.dataset.time;
  });
});
