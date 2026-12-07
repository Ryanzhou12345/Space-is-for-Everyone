/* Plain JavaScript. All learning data and assets are local; no network calls. */
(() => {
  'use strict';
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const $$ = (selector, parent = document) => [...parent.querySelectorAll(selector)];
  const icon = name => `<span class="icon" aria-hidden="true">${name}</span>`;
  const subjects = [
    {
      id: 'math', name: 'Math', icon: 'math', tint: '#f9e8ae', tone: '#705315',
      description: 'Fractions help a crew share supplies.',
      mission: 'Pack the crew’s supplies.', takeaway: 'You packed 8 boxes using a half and two quarters.',
      lessons: [
        { title: 'A half is one of two equal parts.', text: 'Two astronauts share 8 food bars equally. Each astronaut gets half.', visual: 'half', question: 'What is half of 8 food bars?', options: ['2 food bars', '4 food bars', '6 food bars'], answer: 1, success: 'Yes! 4 + 4 = 8. Each astronaut gets 4 bars.', hint: 'Try again. Split 8 into two equal groups.' },
        { title: 'A quarter is one of four equal parts.', text: 'Four astronauts share 8 food bars equally. Each gets one quarter.', visual: 'quarter', question: 'What is one quarter of 8 food bars?', options: ['2 food bars', '4 food bars', '8 food bars'], answer: 0, success: 'Yes! 2 + 2 + 2 + 2 = 8. Each astronaut gets 2 bars.', hint: 'Try making four equal groups of 2 bars.' }
      ]
    },
    {
      id: 'science', name: 'Science', icon: 'science', tint: '#ddecce', tone: '#42643b',
      description: 'Forces help rockets leave the ground.',
      mission: 'Test a rocket’s upward push.', takeaway: 'Your rocket lifted when its upward push was greater than gravity.',
      lessons: [
        { title: 'Gas goes down. The rocket goes up.', text: 'The engine pushes gas down, and the gas pushes the rocket up. This works even without air.', visual: 'force', question: 'When gas goes down, which way is the rocket pushed?', options: ['Down', 'Up', 'Nowhere'], answer: 1, success: 'Right! The rocket is pushed up as gas goes down.', hint: 'Try again. The rocket moves in the opposite direction to the gas.' },
        { title: 'The push must be stronger than gravity.', text: 'Gravity pulls down. A rocket lifts off when its upward push is greater.', visual: 'balance', question: 'Gravity pulls with 3 units. Which push can lift the rocket?', options: ['2 units', '3 units', '4 units'], answer: 2, success: 'Yes! 4 is greater than 3, so the rocket can lift.', hint: 'Try again. The upward push must be more than 3.' }
      ]
    },
    {
      id: 'writing', name: 'Reading & Writing', icon: 'auto_stories', tint: '#d6ebe5', tone: '#326658',
      description: 'Clear messages keep a crew informed.',
      mission: 'Write a message for the crew.', takeaway: 'Your report has an update and a next step for the crew.',
      lessons: [
        { title: 'A message has a main point.', text: 'A short report tells the crew what happened. Here is an example.', visual: 'message', question: 'What did this crew do?', options: ['Collected three rock samples.', 'Built a new rocket.', 'Returned to Earth.'], answer: 0, success: 'Yes! The main update is that three rocks were collected.', hint: 'Try again. Look for what the crew has already finished.' },
        { title: 'A clear next step helps the crew.', text: 'A report can also say what needs to happen next. Clear words make the job easier.', visual: 'next-message', question: 'Which next step is clearest?', options: ['Do the thing.', 'Put the three rocks in the labelled box.', 'Sort it out later.'], answer: 1, success: 'Yes! This says what to move and where it belongs.', hint: 'Try again. A clear instruction says exactly what to do.' }
      ]
    },
    {
      id: 'art', name: 'Art & Design', icon: 'draw', tint: '#f5dcd2', tone: '#884a39',
      description: 'Colours make space data easier to read.',
      mission: 'Colour a space map.', takeaway: 'You turned numbers into a picture using a colour key.',
      lessons: [
        { title: 'Colours can show information.', text: 'Scientists use colour to show data, such as temperature. This key tells us what each colour means.', visual: 'colours', question: 'Which colour means hottest in this map?', options: ['Blue', 'Yellow', 'Coral'], answer: 2, success: 'Yes! Coral means hottest in this key.', hint: 'Try again. The key labels coral as hottest.' },
        { title: 'The same number gets the same colour.', text: 'The key makes the map easy to read. These colours show data, not always what our eyes would see.', visual: 'numbered-colours', question: 'What colour does a reading of 2 need?', options: ['Blue', 'Yellow', 'Coral'], answer: 1, success: 'Yes! Every 2 uses yellow.', hint: 'Try again. The key says 1 is blue, 2 is yellow, and 3 is coral.' }
      ]
    },
    {
      id: 'engineering', name: 'Engineering & Technology', icon: 'engineering', tint: '#f6dfbb', tone: '#805021',
      description: 'Rocket parts work together to fly.',
      mission: 'Build a crew rocket.', takeaway: 'You matched the capsule, tank, and engine to their jobs.',
      lessons: [
        { title: 'Every rocket part has a job.', text: 'A capsule carries the crew. A tank holds propellant, the materials an engine uses to make push.', visual: 'parts', question: 'Which part carries the astronauts?', options: ['The engine', 'The fuel tank', 'The crew capsule'], answer: 2, success: 'Yes! The astronauts travel in the crew capsule.', hint: 'Try again. The crew rides in the capsule.' },
        { title: 'The tank supplies the engine.', text: 'An engine uses propellant to make thrust. Thrust is the push that moves the rocket.', visual: 'engine', question: 'Which part stores propellant?', options: ['A fuel tank', 'A window', 'A seat'], answer: 0, success: 'Yes! The tank stores propellant for the engine.', hint: 'Try again. The fuel tank holds the engine’s supply.' }
      ]
    },
    {
      id: 'history', name: 'History & Teamwork', icon: 'groups', tint: '#e3e5d7', tone: '#565e3c',
      description: 'Past missions show how teams work.',
      mission: 'Give each crew member a job.', takeaway: 'Your crew has different skills to help the whole mission.',
      lessons: [
        { title: 'Each mission adds to our story.', text: 'Yuri Gagarin reached space in 1961. Apollo 11 landed people on the Moon in 1969. Building the International Space Station began in 1998.', visual: 'timeline', question: 'Which happened first?', options: ['People landed on the Moon.', 'A person travelled into space.', 'Space station assembly began.'], answer: 1, success: 'Yes! The first person travelled into space in 1961.', hint: 'Try again. The earliest year is 1961.' },
        { title: 'A crew needs different skills.', text: 'Our crew has three jobs. Real astronauts often do more than one.', visual: 'roles', question: 'Who studies the rock samples?', options: ['The scientist', 'The pilot', 'The engineer'], answer: 0, success: 'Yes! The scientist studies the samples.', hint: 'Try again. Studying samples is the scientist’s job.' }
      ]
    }
  ];

  const storageKey = 'space-for-everyone-progress-v1';
  let storageAvailable = true;
  let progress = {};
  let activeSubject = null;
  let activeStep = 0;
  let activityReady = false;
  const homeView = $('#home-view');
  const lessonView = $('#lesson-view');
  const dialog = $('#mission-dialog');

  // Validate saved data: browser storage can be missing, changed, or blocked.
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    for (const subject of subjects) {
      const record = saved && saved[subject.id];
      if (record && typeof record === 'object') {
        progress[subject.id] = {
          step: Number.isInteger(record.step) ? Math.max(0, Math.min(2, record.step)) : 0,
          quizzes: [record.quizzes?.[0] === true, record.quizzes?.[1] === true],
          completed: record.completed === true
        };
        // Never resume beyond a learning step that has not been passed.
        if (!progress[subject.id].quizzes[0]) progress[subject.id].step = 0;
        else if (!progress[subject.id].quizzes[1]) progress[subject.id].step = Math.min(1, progress[subject.id].step);
      }
    }
    const probe = `${storageKey}-check`;
    localStorage.setItem(probe, '1');
    localStorage.removeItem(probe);
  } catch { storageAvailable = false; }

  const recordFor = id => progress[id] || (progress[id] = { step: 0, quizzes: [false, false], completed: false });
  const completedCount = () => subjects.filter(s => progress[s.id]?.completed).length;
  const subjectSymbol = subject => subject.icon === 'math' ? '<span class="math-symbol" aria-hidden="true">½</span>' : icon(subject.icon);
  const theme = subject => `--tint:${subject.tint};--tone:${subject.tone}`;

  function saveProgress() {
    if (storageAvailable) {
      try { localStorage.setItem(storageKey, JSON.stringify(progress)); }
      catch { storageAvailable = false; }
    }
    if (!storageAvailable) {
      $('#storage-note').textContent = 'Browser storage is unavailable. Progress lasts only until this page closes or reloads.';
      $('#log-storage-note').textContent = 'Progress is temporary because browser storage is unavailable.';
    }
  }

  function renderHome() {
    const count = completedCount();
    $('#header-count').textContent = `${count}/6`;
    $('#home-count').textContent = `${count} of 6 subjects complete`;
    $('#home-segments').innerHTML = subjects.map(s => `<span class="${progress[s.id]?.completed ? 'filled' : ''}"></span>`).join('');
    $('#progress-title').textContent = count === 6 ? 'All six complete!' : 'Your progress';
    $('#footer-log').innerHTML = `${count === subjects.length ? 'View certificate' : 'View badges'} ${icon('arrow_forward')}`;
    $('#subject-grid').innerHTML = subjects.map(subject => {
      const record = progress[subject.id];
      const status = record?.completed ? `${icon('check_circle')} Complete` : record ? `Step ${record.step + 1} of 3` : '';
      const action = record?.completed ? 'Try again' : record ? 'Continue' : 'Start lesson';
      return `<article class="subject-card" style="${theme(subject)}">
        <div class="card-top"><div class="subject-symbol">${subjectSymbol(subject)}</div><span class="card-status">${status}</span></div>
        <h3>${subject.name}</h3><p>${subject.description}</p>
        <a class="card-link" href="#subject/${subject.id}" aria-label="${action}: ${subject.name}"><span>${action}</span>${icon('arrow_forward')}</a>
      </article>`;
    }).join('');
  }

  function route() {
    const match = location.hash.match(/^#subject\/([a-z]+)$/);
    const subject = match && subjects.find(item => item.id === match[1]);
    if (dialog.open) dialog.close();
    if (subject) {
      activeSubject = subject;
      const record = recordFor(subject.id);
      activeStep = record.completed ? 0 : record.step;
      homeView.hidden = true;
      lessonView.hidden = false;
      document.title = `${subject.name} — subjects relate to space`;
      renderLesson();
    } else {
      activeSubject = null;
      homeView.hidden = false;
      lessonView.hidden = true;
      document.title = 'subjects relate to space';
      renderHome();
      if (location.hash === '#subjects') $('#subjects').scrollIntoView({ block: 'start' });
      else window.scrollTo({ top: 0 });
    }
  }

  function visual(name) {
    const bar = count => `<div class="fraction-bar" aria-label="8 equal parts, ${count} highlighted">${Array.from({ length: 8 }, (_, i) => `<span class="${i < count ? 'marked' : ''}" aria-hidden="true"></span>`).join('')}</div>`;
    const colours = '<div class="colour-key"><span class="key-chip key-1">1 · Blue · Cooler</span><span class="key-chip key-2">2 · Yellow · Warmer</span><span class="key-chip key-3">3 · Coral · Hottest</span></div>';
    const visuals = {
      half: `${bar(4)}<p class="visual-caption">4 of 8 bars = one half</p>`,
      quarter: `${bar(2)}<p class="visual-caption">2 of 8 bars = one quarter</p>`,
      force: `<div class="force-diagram"><span class="force-direction">${icon('arrow_forward')}Rocket goes up</span>${icon('rocket_launch')}<span class="force-direction down">${icon('arrow_forward')}Gas goes down</span></div>`,
      balance: `<div class="force-diagram"><span class="force-direction">${icon('arrow_forward')}Push: 4 units</span>${icon('rocket_launch')}<span class="force-direction down">${icon('arrow_forward')}Gravity: 3 units</span></div><p class="visual-caption">More upward push than downward pull</p>`,
      message: '<div class="message-sample"><strong>CREW UPDATE</strong>We collected three rock samples. They are ready to go into the labelled box.</div>',
      'next-message': '<div class="message-sample"><strong>A CLEAR INSTRUCTION</strong>Put the three rock samples in the labelled box.</div>',
      colours, 'numbered-colours': colours,
      parts: `<div class="parts-strip"><div class="part-icon">${icon('groups')}Crew capsule</div><div class="part-icon">${icon('tune')}Fuel tank</div><div class="part-icon">${icon('rocket_launch')}Engine</div></div>`,
      engine: `<div class="parts-strip"><div class="part-icon">${icon('tune')}Tank holds propellant</div><div class="part-icon">${icon('arrow_forward')}</div><div class="part-icon">${icon('rocket_launch')}Engine makes push</div></div>`,
      timeline: '<div class="timeline"><div><strong>1961</strong>First person in space</div><div><strong>1969</strong>First people on the Moon</div><div><strong>1998</strong>ISS assembly begins</div></div>',
      roles: `<div class="parts-strip"><div class="part-icon">${icon('engineering')}Engineer<br>Checks systems</div><div class="part-icon">${icon('rocket_launch')}Pilot<br>Guides spacecraft</div><div class="part-icon">${icon('science')}Scientist<br>Studies samples</div></div>`
    };
    return `<div class="lesson-visual">${visuals[name] || ''}</div>`;
  }

  function renderLesson() {
    const subject = activeSubject;
    const record = recordFor(subject.id);
    record.step = activeStep;
    saveProgress();
    renderHome();
    activityReady = activeStep < 2 && record.quizzes[activeStep];
    const lesson = subject.lessons[activeStep];
    lessonView.setAttribute('style', theme(subject));
    lessonView.innerHTML = `
      <a class="back-link" href="#subjects">${icon('arrow_back')} All subjects</a>
      <div class="lesson-heading"><div class="subject-symbol">${subjectSymbol(subject)}</div><h1 id="lesson-title">${subject.name}</h1></div>
      <ol class="step-track" aria-label="Step ${activeStep + 1} of 3">${['Learn', 'Try', 'Create'].map((label, index) => `<li class="${index === activeStep ? 'active' : index < activeStep ? 'done' : ''}" ${index === activeStep ? 'aria-current="step"' : ''}><span class="step-number">${index < activeStep ? icon('check') : index + 1}</span>${label}</li>`).join('')}</ol>
      <div class="lesson-panel">
        <p class="step-label">Step ${activeStep + 1} of 3</p>
        <h2 id="step-title" tabindex="-1">${lesson ? lesson.title : subject.mission}</h2>
        ${lesson ? `<p class="lesson-intro">${lesson.text}</p>${visual(lesson.visual)}<div class="quiz-box"><p class="quiz-question" id="quiz-question">${lesson.question}</p><div class="answer-options" role="group" aria-labelledby="quiz-question">${lesson.options.map((option, index) => `<button type="button" class="answer-option ${record.quizzes[activeStep] && index === lesson.answer ? 'correct' : ''}" data-answer="${index}" aria-pressed="${record.quizzes[activeStep] && index === lesson.answer}"><span class="answer-letter" aria-hidden="true">${record.quizzes[activeStep] && index === lesson.answer ? icon('check') : String.fromCharCode(65 + index)}</span><span>${option}</span></button>`).join('')}</div></div>` : '<div class="activity" id="activity-root"></div>'}
        <div class="feedback ${activityReady ? 'success' : ''}" id="lesson-feedback" role="status" aria-live="polite">${activityReady ? lesson.success : ''}</div>
        <div class="lesson-controls"><button class="button secondary" id="previous-step" type="button">${icon('arrow_back')} ${activeStep === 0 ? 'Subjects' : 'Back'}</button><button class="button primary" id="next-step" type="button" aria-describedby="continue-hint" ${activityReady ? '' : 'disabled'}>${activeStep === 2 ? 'Finish lesson' : 'Next step'} ${icon(activeStep === 2 ? 'check' : 'arrow_forward')}</button></div>
        <p class="continue-hint" id="continue-hint">${activityReady ? '' : activeStep === 2 ? 'Complete the activity to finish.' : 'Choose an answer to continue.'}</p>
      </div>`;

    if (lesson) {
      $$('[data-answer]', lessonView).forEach(button => button.addEventListener('click', () => {
        const correct = Number(button.dataset.answer) === lesson.answer;
        $$('[data-answer]', lessonView).forEach(option => {
          option.classList.remove('correct', 'incorrect');
          option.setAttribute('aria-pressed', 'false');
          $('.answer-letter', option).textContent = String.fromCharCode(65 + Number(option.dataset.answer));
        });
        button.classList.add(correct ? 'correct' : 'incorrect');
        button.setAttribute('aria-pressed', 'true');
        $('.answer-letter', button).innerHTML = icon(correct ? 'check' : 'replay');
        record.quizzes[activeStep] = correct;
        if (!correct && activeStep === 0) record.quizzes[1] = false;
        setReady(correct);
        showFeedback(correct ? lesson.success : lesson.hint, correct);
        saveProgress();
      }));
    } else {
      ({ math: setupMath, science: setupScience, writing: setupWriting, art: setupArt, engineering: setupEngineering, history: setupHistory })[subject.id]();
    }
    $('#previous-step').addEventListener('click', () => {
      if (activeStep === 0) location.hash = 'subjects';
      else { activeStep--; renderLesson(); }
    });
    $('#next-step').addEventListener('click', () => {
      if (!activityReady) return;
      if (activeStep < 2) { activeStep++; renderLesson(); }
      else finishSubject();
    });
    $('#step-title').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function setReady(ready) {
    activityReady = ready;
    $('#next-step').disabled = !ready;
    $('#continue-hint').textContent = ready ? '' : (activeStep === 2 ? 'Complete the activity to finish.' : 'Choose an answer to continue.');
  }

  function showFeedback(message, success = false) {
    const feedback = $('#lesson-feedback');
    feedback.textContent = message;
    feedback.className = `feedback ${success ? 'success' : 'retry'}`;
  }

  function setupMath() {
    const counts = { water: 0, food: 0, tools: 0 };
    const rows = [['water', 'Water', 'Half of 8 boxes'], ['food', 'Food', 'One quarter of 8 boxes'], ['tools', 'Tools', 'One quarter of 8 boxes']];
    $('#activity-root').innerHTML = `<p class="activity-description">The cargo hold fits 8 boxes. Half must be water, one quarter food, and one quarter tools.</p><div class="supply-targets"><span>½ water</span><span>¼ food</span><span>¼ tools</span></div>${rows.map(([id, name, hint]) => `<div class="supply-row"><span class="supply-name">${name}<small>${hint}</small></span><div class="counter"><button type="button" data-supply="${id}" data-change="-1" aria-label="Remove one ${name.toLowerCase()} box">−</button><output id="count-${id}" aria-label="${name} boxes">0</output><button type="button" data-supply="${id}" data-change="1" aria-label="Add one ${name.toLowerCase()} box">+</button></div></div>`).join('')}<p class="supply-total" id="supply-total" aria-live="polite">0 / 8 boxes packed</p><div class="supply-slots" id="supply-slots" aria-hidden="true"></div><button type="button" class="button primary" id="check-supplies">Check my supplies ${icon('check')}</button>`;
    function update() {
      const total = Object.values(counts).reduce((a, b) => a + b, 0);
      Object.keys(counts).forEach(id => { $(`#count-${id}`).textContent = counts[id]; });
      $('#supply-total').textContent = `${total} / 8 boxes packed`;
      const colours = rows.flatMap(([id]) => Array(counts[id]).fill(id));
      $('#supply-slots').innerHTML = Array.from({ length: 8 }, (_, i) => `<span class="${colours[i] || ''}"></span>`).join('');
      $$('[data-supply]').forEach(button => { button.disabled = Number(button.dataset.change) < 0 ? counts[button.dataset.supply] === 0 : total === 8; });
    }
    $$('[data-supply]').forEach(button => button.addEventListener('click', () => {
      const total = Object.values(counts).reduce((a, b) => a + b, 0);
      const change = Number(button.dataset.change);
      if ((change > 0 && total >= 8) || (change < 0 && counts[button.dataset.supply] === 0)) return;
      counts[button.dataset.supply] += change;
      setReady(false);
      $('#lesson-feedback').textContent = '';
      update();
    }));
    $('#check-supplies').addEventListener('click', () => {
      const correct = counts.water === 4 && counts.food === 2 && counts.tools === 2;
      setReady(correct);
      showFeedback(correct ? 'Packed! 4 water + 2 food + 2 tools = 8 boxes. You used a half and two quarters.' : 'Half of 8 is 4. A quarter of 8 is 2. Your goal is 4 water, 2 food, and 2 tools.', correct);
    });
    update();
  }

  function setupScience() {
    const tests = new Set();
    $('#activity-root').innerHTML = `<p class="activity-description">Gravity stays at 3 units. Test one push of 3 or less and one push above 3. What changes?</p><div class="simulation"><div class="launch-pad" aria-hidden="true"><span class="icon sim-rocket" id="sim-rocket">rocket_launch</span></div><div class="simulation-controls"><label for="push-slider">Upward push</label><output id="push-value" for="push-slider">2 units</output><input id="push-slider" type="range" min="1" max="5" value="2" step="1" aria-valuetext="2 units"><p>Downward gravity: 3 units</p></div></div><button class="button primary" type="button" id="test-rocket">Test this push ${icon('rocket_launch')}</button><ul class="test-log" id="test-log" aria-label="Your test results"></ul><p class="small-note">A simple model. Real rockets also change weight and move through air.</p>`;
    const slider = $('#push-slider');
    slider.addEventListener('input', () => {
      $('#push-value').textContent = `${slider.value} units`;
      slider.setAttribute('aria-valuetext', `${slider.value} units`);
      $('#sim-rocket').classList.remove('lift');
    });
    $('#test-rocket').addEventListener('click', () => {
      const push = Number(slider.value);
      tests.add(push);
      $('#sim-rocket').classList.toggle('lift', push > 3);
      const compared = [...tests].some(value => value <= 3) && [...tests].some(value => value > 3);
      $('#test-log').innerHTML = [...tests].sort((a, b) => a - b).map(value => `<li>${value} units: ${value > 3 ? 'lifts off' : value === 3 ? 'balanced, no lift-off' : 'stays on pad'}</li>`).join('');
      setReady(compared);
      const observation = push > 3 ? 'Lift-off! The upward push is greater than gravity.' : push === 3 ? 'The forces balance. A rocket starting at rest does not lift off.' : 'The rocket stays on the pad. The upward push is less than gravity.';
      showFeedback(`${observation} ${compared ? 'You compared both cases: it takes more than 3 units to lift off in this model.' : push > 3 ? 'Now test a push of 3 or less to compare.' : 'Now test a push above 3 to compare.'}`, compared);
    });
  }

  function setupWriting() {
    $('#activity-root').innerHTML = `<p class="activity-description">Imagine your crew has collected three Moon rocks. A clear report shares the update and the next job.</p><label class="field" for="report-update">What happened?<textarea id="report-update" maxlength="240" placeholder="We collected…" aria-describedby="update-hint"></textarea><span class="field-hint" id="update-hint">One short sentence about the crew’s work.</span></label><label class="field" for="report-next">What happens next?<textarea id="report-next" maxlength="240" placeholder="Next, we will…" aria-describedby="next-hint"></textarea><span class="field-hint" id="next-hint">One clear job for the crew to do next.</span></label><button class="button primary" type="button" id="save-report">Check my report ${icon('check')}</button><div id="report-preview" class="report-preview" hidden></div><p class="small-note">Your report stays on this page. It is not sent or uploaded.</p>`;
    const update = $('#report-update');
    const next = $('#report-next');
    [update, next].forEach(field => field.addEventListener('input', () => { setReady(false); $('#report-preview').hidden = true; $('#lesson-feedback').textContent = ''; }));
    $('#save-report').addEventListener('click', () => {
      const isSentence = text => text.trim().length >= 8 && text.trim().split(/\s+/u).length >= 3;
      if (!isSentence(update.value) || !isSentence(next.value)) {
        setReady(false);
        showFeedback('Both parts need a short sentence with at least three words: an update, then a next step.');
        (!isSentence(update.value) ? update : next).focus();
        return;
      }
      const preview = $('#report-preview');
      preview.replaceChildren();
      const title = document.createElement('h3');
      title.textContent = 'Your crew report';
      const updateText = document.createElement('p');
      updateText.textContent = `Update: ${update.value.trim()}`;
      const nextText = document.createElement('p');
      nextText.textContent = `Next step: ${next.value.trim()}`;
      preview.append(title, updateText, nextText);
      preview.hidden = false;
      setReady(true);
      showFeedback('Both parts are filled in. Does your message make sense to the crew? This check does not judge spelling or meaning.', true);
    });
  }

  function setupArt() {
    const readings = [1, 1, 2, 1, 1, 2, 3, 2, 2, 3, 3, 2, 1, 2, 2, 1];
    const names = ['Blue', 'Yellow', 'Coral'];
    const painted = Array(readings.length).fill(false);
    let selected = 1;
    $('#activity-root').innerHTML = `<p class="activity-description">Each number has a colour: 1 is blue, 2 is yellow, and 3 is coral. The active colour fills any square you choose.</p><div class="colour-tools" role="group" aria-label="Paint colour">${names.map((name, i) => `<button type="button" class="paint-tool key-${i + 1}" data-paint="${i + 1}" aria-pressed="${i === 0}">${i + 1} · ${name}</button>`).join('')}</div><div class="art-grid" role="group" aria-label="Practice temperature map">${readings.map((value, i) => `<button type="button" class="art-cell" data-cell="${i}" aria-label="Square ${i + 1}, reading ${value}, not coloured">${value}</button>`).join('')}</div><p class="art-count" id="art-count" aria-live="polite">0 of 16 squares coloured</p><p class="small-note">A practice map with made-up readings, not real telescope data.</p>`;
    $$('[data-paint]').forEach(button => button.addEventListener('click', () => {
      selected = Number(button.dataset.paint);
      $$('[data-paint]').forEach(tool => tool.setAttribute('aria-pressed', String(tool === button)));
    }));
    $$('[data-cell]').forEach(button => button.addEventListener('click', () => {
      const index = Number(button.dataset.cell);
      if (selected !== readings[index]) {
        showFeedback(`This square is ${readings[index]}. The key gives it ${names[readings[index] - 1].toLowerCase()}, not ${names[selected - 1].toLowerCase()}. Your map has not changed.`);
        return;
      }
      painted[index] = true;
      button.className = `art-cell painted key-${selected}`;
      button.setAttribute('aria-label', `Square ${index + 1}, reading ${readings[index]}, coloured ${names[selected - 1].toLowerCase()}`);
      const count = painted.filter(Boolean).length;
      $('#art-count').textContent = `${count} of 16 squares coloured`;
      setReady(count === 16);
      showFeedback(count === 16 ? 'Your map is complete! The same numbers use the same colours, so someone else can read the temperature pattern.' : `That matches the key. ${16 - count} squares left.`, true);
    }));
  }

  function setupEngineering() {
    const slots = [
      { id: 'capsule', label: 'Carries the crew', choices: [['', 'Choose a part'], ['tank', 'Fuel tank'], ['capsule', 'Crew capsule'], ['engine', 'Engine']] },
      { id: 'tank', label: 'Stores propellant', choices: [['', 'Choose a part'], ['engine', 'Engine'], ['capsule', 'Crew capsule'], ['tank', 'Fuel tank']] },
      { id: 'engine', label: 'Makes the push', choices: [['', 'Choose a part'], ['engine', 'Engine'], ['tank', 'Fuel tank'], ['capsule', 'Crew capsule']] }
    ];
    $('#activity-root').innerHTML = `<p class="activity-description">Your model needs a place for the crew, a supply of propellant, and a part that makes push.</p><div class="build-layout"><div>${slots.map(slot => `<label class="field" for="part-${slot.id}">${slot.label}<select id="part-${slot.id}" data-part="${slot.id}">${slot.choices.map(([value, name]) => `<option value="${value}">${name}</option>`).join('')}</select></label>`).join('')}</div><div class="rocket-model" id="rocket-model" aria-hidden="true"><div class="rocket-capsule" id="model-capsule"></div><div class="rocket-tank" id="model-tank">SPACE</div><div class="rocket-engine" id="model-engine"></div></div></div><button class="button primary" id="test-build" type="button">Test my rocket ${icon('rocket_launch')}</button><p class="small-note">A simple model. Real spacecraft need many more systems.</p>`;
    $$('[data-part]').forEach(select => select.addEventListener('change', () => {
      setReady(false);
      $('#lesson-feedback').textContent = '';
      $(`#model-${select.dataset.part}`).classList.toggle('built', select.value === select.dataset.part);
      $('#rocket-model').classList.remove('launched');
    }));
    $('#test-build').addEventListener('click', () => {
      const correct = slots.every(slot => $(`#part-${slot.id}`).value === slot.id);
      setReady(correct);
      showFeedback(correct ? 'Your model works! The capsule carries the crew, the tank holds propellant, and the engine makes push.' : 'Each part has one job here: crew → capsule, propellant → tank, push → engine. Check your choices and test again.', correct);
      $('#rocket-model').classList.toggle('launched', correct);
    });
  }

  function setupHistory() {
    const roles = [['systems', 'Check the spacecraft systems', 'engineer'], ['guide', 'Guide the spacecraft', 'pilot'], ['samples', 'Study the rock samples', 'scientist']];
    $('#activity-root').innerHTML = `<p class="activity-description">Our Moon mission needs three different skills. Each person has a job to do.</p><div class="role-fields">${roles.map(([id, label]) => `<label class="field" for="role-${id}">${label}<select id="role-${id}" data-role="${id}"><option value="">Choose a crew member</option><option value="pilot">Pilot</option><option value="scientist">Scientist</option><option value="engineer">Engineer</option></select></label>`).join('')}</div><button class="button primary" type="button" id="check-team">Check my crew ${icon('groups')}</button><p class="small-note">Real astronauts do many jobs and work with teams on Earth.</p>`;
    $$('[data-role]').forEach(select => select.addEventListener('change', () => { setReady(false); $('#lesson-feedback').textContent = ''; }));
    $('#check-team').addEventListener('click', () => {
      const correct = roles.every(([id, , answer]) => $(`#role-${id}`).value === answer);
      setReady(correct);
      showFeedback(correct ? 'Your crew has every job covered. Different skills help the whole mission work.' : 'The engineer checks systems, the pilot guides the spacecraft, and the scientist studies samples. Try matching those jobs again.', correct);
    });
  }

  function rewardCard(unlocked) {
    if (!unlocked) return '<section class="reward-locked"><h3>Final reward</h3><p>Your Space Explorer certificate unlocks when all six subjects are complete.</p></section>';
    return `<section class="reward-card"><div class="reward-seal">${icon('star')}</div><h3>Space Explorer</h3><p>You earned this certificate by finishing all six lessons and activities.</p><button class="button primary" type="button" data-download-certificate>Download certificate</button><p class="reward-status" role="status" aria-live="polite"></p></section>`;
  }

  // Draw the reward locally. The downloaded PNG needs no fonts or internet connection.
  async function downloadCertificate(event) {
    if (completedCount() !== subjects.length) return;
    const button = event.currentTarget;
    const status = $('.reward-status', button.closest('.reward-card'));
    button.disabled = true;
    status.textContent = 'Preparing your certificate…';
    try {
      await document.fonts.ready;
      const canvas = document.createElement('canvas');
      canvas.width = 1600;
      canvas.height = 1120;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas is unavailable.');
      ctx.fillStyle = '#faf8f1';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.strokeStyle = '#c3a862';
      ctx.lineWidth = 3;
      ctx.strokeRect(40, 40, 1520, 1040);
      ctx.strokeStyle = '#dedfd2';
      ctx.lineWidth = 1;
      ctx.strokeRect(56, 56, 1488, 1008);
      const text = (value, x, y, font, colour = '#253e33') => {
        ctx.font = font;
        ctx.fillStyle = colour;
        ctx.fillText(value, x, y);
      };
      ctx.textAlign = 'center';
      text('SPACE FOR EVERYONE', 800, 135, '800 26px "Nunito Sans", sans-serif');
      ctx.beginPath();
      ctx.arc(800, 275, 88, 0, Math.PI * 2);
      ctx.fillStyle = '#f3dda0';
      ctx.fill();
      ctx.strokeStyle = '#c3a862';
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.beginPath();
      for (let point = 0; point < 10; point++) {
        const angle = -Math.PI / 2 + point * Math.PI / 5;
        const radius = point % 2 === 0 ? 49 : 23;
        const x = 800 + Math.cos(angle) * radius;
        const y = 275 + Math.sin(angle) * radius;
        if (point === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.fillStyle = '#705315';
      ctx.fill();
      text('Space Explorer', 800, 490, '600 100px Fredoka, sans-serif');
      text('Certificate of completion', 800, 557, '800 34px "Nunito Sans", sans-serif', '#705315');
      text('You completed all six lessons and activities.', 800, 636, '400 30px "Nunito Sans", sans-serif', '#62695d');
      subjects.forEach((subject, index) => {
        const x = index % 2 === 0 ? 450 : 1150;
        const y = 735 + Math.floor(index / 2) * 72;
        ctx.fillStyle = subject.tint;
        ctx.fillRect(x - 302, y - 38, 604, 56);
        text(subject.name, x, y, '800 28px "Nunito Sans", sans-serif', subject.tone);
      });
      text('6 subjects completed · 6 badges earned', 800, 994, '800 25px "Nunito Sans", sans-serif');
      const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('Could not create the certificate.');
      // Progress might have been reset while the image was being prepared.
      if (completedCount() !== subjects.length || !button.isConnected) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'space-explorer-certificate.png';
      document.body.append(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);
      status.textContent = 'Certificate download started. You can keep or print the image.';
    } catch {
      status.textContent = 'The certificate could not be downloaded. Please try again.';
    } finally {
      button.disabled = false;
    }
  }

  function bindCertificate(root) {
    $('[data-download-certificate]', root)?.addEventListener('click', downloadCertificate);
  }

  function finishSubject() {
    const subject = activeSubject;
    recordFor(subject.id).completed = true;
    saveProgress();
    renderHome();
    const count = completedCount();
    const allComplete = count === subjects.length;
    lessonView.innerHTML = `<a class="back-link" href="#subjects">${icon('arrow_back')} All subjects</a><div class="completion-panel">${allComplete ? '' : `<div class="completion-badge">${subjectSymbol(subject)}</div>`}<p class="eyebrow">${count} OF 6 BADGES EARNED</p><h2 id="lesson-title" tabindex="-1">${allComplete ? 'All six subjects complete!' : `${subject.name} complete!`}</h2>${allComplete ? rewardCard(true) : `<p>${subject.takeaway}</p>`}<div class="button-row"><a class="button ${allComplete ? 'secondary' : 'primary'}" href="#subjects">${allComplete ? 'Explore again' : 'Choose another subject'} ${icon('arrow_forward')}</a><button class="button secondary" id="completion-log" type="button">View my badges ${icon('flag')}</button></div></div>`;
    bindCertificate(lessonView);
    $('#completion-log').addEventListener('click', openLog);
    $('#lesson-title').focus({ preventScroll: true });
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  function openLog() {
    const count = completedCount();
    $('#log-summary').textContent = count === 6 ? 'All six complete! Every subject has a place in space.' : `${count} of 6 complete. Each lesson earns a badge.`;
    $('#log-badges').innerHTML = subjects.map(subject => {
      const record = progress[subject.id];
      return `<a href="#subject/${subject.id}" class="log-badge ${record?.completed ? 'earned' : ''}" style="${theme(subject)}">${icon(record?.completed ? 'check_circle' : 'star')}<span>${subject.name}<small>${record?.completed ? 'Badge earned · Explore again' : record ? `Step ${record.step + 1} of 3 · Continue` : 'Not started'}</small></span></a>`;
    }).join('');
    $$('.log-badge', dialog).forEach(link => link.addEventListener('click', () => {
      dialog.close();
      if (location.hash === link.getAttribute('href')) route();
    }));
    $('#log-reward').innerHTML = rewardCard(count === subjects.length);
    bindCertificate($('#log-reward'));
    $('#reset-confirm').hidden = true;
    if (!dialog.open) dialog.showModal();
  }

  $('.skip-link').addEventListener('click', event => {
    event.preventDefault();
    const target = lessonView.hidden ? $('#main') : $('#step-title') || $('#lesson-title');
    target.focus({ preventScroll: true });
    target.scrollIntoView({ block: 'start' });
  });
  $('#open-log').addEventListener('click', openLog);
  $('#footer-log').addEventListener('click', openLog);
  $('#close-log').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    const box = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom)) dialog.close();
  });
  $('#reset-progress').addEventListener('click', () => { $('#reset-confirm').hidden = false; $('#cancel-reset').focus(); });
  $('#cancel-reset').addEventListener('click', () => { $('#reset-confirm').hidden = true; $('#reset-progress').focus(); });
  $('#confirm-reset').addEventListener('click', () => {
    progress = {};
    saveProgress();
    dialog.close();
    renderHome();
    if (location.hash !== '#subjects') location.hash = 'subjects';
    else route();
  });
  window.addEventListener('hashchange', route);
  saveProgress();
  renderHome();
  route();
})();
