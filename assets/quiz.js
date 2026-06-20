/* ============================================================
   Reusable retrieval-practice quiz widget.

   Behaviour: the learner SELECTS an option (radio-style), then
   clicks "Check answer". The question locks, the chosen option
   is marked right/wrong, the CORRECT option is always revealed
   (green ✓), and an explanation appears with a verdict line.
   Immediate, explicit feedback = the tight loop that builds
   storage strength.

   Markup contract (no per-lesson JS needed):

   <div class="quiz">
     <div class="quiz-head">Retrieval practice</div>
     <div class="quiz-question">
       <p class="q">Question text?</p>
       <div class="quiz-options">
         <button class="quiz-option" data-correct="false">Option A</button>
         <button class="quiz-option" data-correct="true">Option B</button>
         <button class="quiz-option" data-correct="false">Option C</button>
       </div>
       <button class="quiz-check" disabled>Check answer</button>
       <div class="quiz-feedback">Explanation shown after answering.</div>
     </div>
   </div>
   ============================================================ */
(function () {
  function onClick(e) {
    var opt = e.target.closest('.quiz-option');
    if (opt) return select(opt);
    var check = e.target.closest('.quiz-check');
    if (check) return grade(check);
  }

  function select(opt) {
    var q = opt.closest('.quiz-question');
    if (!q || q.classList.contains('answered')) return;
    q.querySelectorAll('.quiz-option').forEach(function (o) { o.classList.remove('selected'); });
    opt.classList.add('selected');
    var btn = q.querySelector('.quiz-check');
    if (btn) btn.disabled = false;
  }

  function grade(btn) {
    var q = btn.closest('.quiz-question');
    if (!q || q.classList.contains('answered')) return;
    var chosen = q.querySelector('.quiz-option.selected');
    if (!chosen) return; // nothing picked yet

    q.classList.add('answered');
    var correct = chosen.dataset.correct === 'true';
    var correctText = '';

    q.querySelectorAll('.quiz-option').forEach(function (o) {
      o.classList.remove('selected');
      if (o.dataset.correct === 'true') {
        o.classList.add('is-correct');
        correctText = o.textContent.trim();
      }
    });
    if (!correct) chosen.classList.add('is-wrong-pick');

    var fb = q.querySelector('.quiz-feedback');
    if (fb) {
      fb.classList.add(correct ? 'right' : 'wrong');
      if (!fb.querySelector('.verdict')) {
        var v = document.createElement('span');
        v.className = 'verdict ' + (correct ? 'right' : 'wrong');
        v.textContent = correct
          ? 'Correct. '
          : 'Not quite — the right answer is “' + correctText + '”. ';
        fb.insertBefore(v, fb.firstChild);
      }
    }
  }

  document.addEventListener('click', onClick);
})();
