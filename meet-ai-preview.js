const quiz = document.querySelector('#quiz');
const progress = document.querySelector('#quiz-progress');
const quizItems = [...quiz.querySelectorAll('fieldset')];

function updateProgress() {
  const checked = quizItems.filter(item => item.dataset.result !== undefined);
  const correct = checked.filter(item => item.dataset.result === 'correct');
  progress.textContent = `${checked.length} of ${quizItems.length} checked. ${correct.length} correct.`;
}

for (const item of document.querySelectorAll('fieldset[data-answer]')) {
  const select = item.querySelector('select');
  const feedback = item.querySelector('.feedback');
  item.querySelector('.check-answer').addEventListener('click', () => {
    if (select.value === '') {
      feedback.textContent = 'Choose an answer first.';
      select.focus();
      return;
    }
    const correct = select.value === item.dataset.answer;
    item.dataset.result = correct ? 'correct' : 'retry';
    const explanation = item.querySelector('template').content.textContent;
    feedback.textContent = correct ? `Correct. ${explanation}` : `Try again. ${explanation}`;
    if (quiz.contains(item)) updateProgress();
  });
  select.addEventListener('change', () => {
    delete item.dataset.result;
    feedback.textContent = '';
    if (quiz.contains(item)) updateProgress();
  });
}

document.querySelector('#restart-quiz').addEventListener('click', () => {
  for (const item of quizItems) {
    item.querySelector('select').value = '';
    item.querySelector('.feedback').textContent = '';
    delete item.dataset.result;
  }
  updateProgress();
  quizItems[0].querySelector('select').focus();
});
