(() => {
  const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbySc04xfIc8B9KVlLLPGosDd3TlGP_AZxXvDUNySiGketNwqbh7u1v6tOlOJkSj7STl/exec';
  const sections = [
    {
      title: 'ข้อมูลการเรียนของน้อง', desc: 'ช่วยให้เราเข้าใจบริบทของคำตอบค่ะ', questions: [
        { title: 'น้องเรียนที่สาขาไหนคะ?', type: 'radio', name: 'branch', hint: 'เลือกได้ไม่เกิน 3 เรื่อง ไม่จำเป็นต้องกรอกครบทุกช่องค่ะ', options: ['เมืองทองธานี', 'พระราม 2'] },
        { title: 'ช่วงที่ผ่านมา น้องเรียนหลักสูตรหรือเข้าร่วมโปรแกรมอะไรบ้างคะ?', type: 'checkbox', name: 'programs', hint: 'เลือกได้หลายข้อค่ะ', options: ['VEX GO', 'VEX IQ', 'VEX V5', 'Python', 'Pre-Competition', 'ทีมแข่งขัน', 'อื่น ๆ'] },
        { title: 'น้องเรียนกับ CodeLab มานานแค่ไหนแล้วคะ?', type: 'radio', name: 'duration', hint: 'เลือกได้ไม่เกิน 3 เรื่อง ไม่จำเป็นต้องกรอกครบทุกช่องค่ะ', options: ['น้อยกว่า 3 เดือน', '3–6 เดือน', 'มากกว่า 6 เดือนถึง 1 ปี', 'มากกว่า 1 ปี'] }
      ]
    },
    {
      title: 'ประสบการณ์โดยรวมและสิ่งที่อยากให้ CodeLab ปรับก่อน', desc: 'เกณฑ์คะแนนเดียวกันใช้กับทุกข้อ และมีตัวเลือก “ยังไม่มีประสบการณ์ / ประเมินไม่ได้” ทุกแถวค่ะ', questions: [
        { title: '', type: 'rating', name: 'overall_rating', rows: ['ความสนุกและความอยากมาเรียนของน้อง', 'พัฒนาการของน้องเมื่อเทียบกับก่อนเริ่มเรียน', 'ความเหมาะสมของเนื้อหาและระดับความยาก', 'ความคุ้มค่าของค่าเรียนเมื่อเทียบกับสิ่งที่น้องได้รับ', 'ความสะดวกของตารางเรียนและการเรียนชดเชย', 'ความพร้อมของห้องเรียนและอุปกรณ์', 'ความปลอดภัยและการดูแลน้องระหว่างอยู่ที่สาขา'] },
        { title: 'ถ้า CodeLab ปรับปรุงได้ 3 เรื่อง คุณพ่อคุณแม่อยากให้เริ่มจากเรื่องไหนคะ?', type: 'priority', name: 'priority', hint: 'เลือกได้ไม่เกิน 3 เรื่อง ไม่จำเป็นต้องกรอกครบทุกช่องค่ะ', options: ['หลักสูตรและเนื้อหาที่เรียน', 'วิธีสอนและการดูแลเด็กในห้องเรียน', 'การอัปเดตพัฒนาการและการแนะนำคอร์สถัดไป', 'การตอบคำถามและการประสานงานของแอดมิน', 'ตารางเรียนและการเรียนชดเชย', 'การซ้อมและการดูแลทีมแข่งขัน', 'สถานที่ ห้องเรียน และอุปกรณ์', 'ความปลอดภัยระหว่างอยู่ที่สาขา', 'ค่าเรียนและความชัดเจนของค่าใช้จ่าย', 'อื่น ๆ'], noneOption: 'ยังไม่มีเรื่องที่อยากให้เร่งปรับ' },
        { title: 'ในเรื่องที่เลือก อยากให้เราปรับอะไร และอยากให้เปลี่ยนเป็นแบบไหนคะ?', type: 'textarea', name: 'priority_detail', optional: true, hint: 'ถ้าสะดวก สามารถยกตัวอย่างเหตุการณ์ได้ค่ะ' }
      ]
    },
    {
      title: 'การดูแลของแอดมิน', questions: [
        { title: '', type: 'rating', name: 'admin_rating', rows: ['ความรวดเร็วในการตอบข้อความ', 'ความชัดเจนของข้อมูลเรื่องคอร์ส ค่าเรียน และเงื่อนไข', 'การแจ้งตารางหรือการเปลี่ยนแปลงล่วงหน้า', 'การประสานงานเมื่อน้องลา ขอเปลี่ยนรอบ หรือขอเรียนชดเชย', 'การแจ้งความคืบหน้าและติดตามเรื่องจนได้คำตอบ', 'ความสุภาพและความใส่ใจในการสื่อสาร'] },
        { title: 'ถ้าอยากให้ทีมแอดมินปรับ 1 อย่างเพื่อให้ติดต่อหรือประสานงานได้สะดวกขึ้น อยากให้ปรับอะไรคะ?', type: 'textarea', name: 'admin_suggestion', optional: true, hint: 'ถ้าสะดวก ฝากความคิดเห็นเพิ่มเติมได้ค่ะ' }
      ]
    },
    {
      title: 'การสอนและการดูแลของครู', questions: [
        { title: '', type: 'rating', name: 'teacher_rating', rows: ['การอธิบายให้เข้าใจง่ายและเหมาะกับวัย', 'การสังเกตและเข้าไปช่วยเมื่อน้องติดปัญหาหรือตามบทเรียนไม่ทัน', 'การเปิดโอกาสให้น้องคิดและลงมือทำด้วยตัวเอง', 'การสร้างบรรยากาศให้น้องกล้าถามและกล้าลอง', 'การอธิบายให้น้องและผู้ปกครองเข้าใจว่าน้องทำอะไรได้แล้วและควรฝึกอะไรต่อ'] },
        { title: 'มีเรื่องไหนที่อยากให้ครูปรับในการสอนหรือการดูแลน้องคะ?', type: 'textarea', name: 'teacher_suggestion', optional: true, hint: 'ถ้าสะดวก เช่น ความเร็วในการสอน เวลาที่ได้ลงมือทำ หรือวิธีอัปเดตหลังเรียน' },
        { title: '"', type: 'rating', name: 'progress_clarity', rows: ['น้องทำอะไรได้ดีขึ้นจากการเรียนที่ผ่านมา', 'น้องควรฝึกหรือเรียนอะไรต่อ'], values: ['ชัดเจน', 'ค่อนข้างชัดเจน', 'ยังไม่ค่อยชัด', 'ยังไม่ทราบ'] }
      ]
    },
    {
      title: 'การดูแลของโค้ชทีมแข่งขัน', questions: [
        { title: 'คุณพ่อคุณแม่มีประสบการณ์กับการซ้อมหรือการแข่งขันของทีม CodeLab ไหมคะ?', type: 'radio', name: 'team_experience', options: ['มี', 'ยังไม่มี'], hint: 'หากยังไม่มี ระบบจะข้ามไปส่วนคอร์สใหม่ค่ะ' },
        { title: 'น้องได้รับการดูแลจากโค้ชท่านใดบ้างคะ?', type: 'radio', name: 'coach_names', showIf: ['team_experience', 'มี'], optionsByBranch: { 'พระราม 2': ['ครูอ้อม', 'ครูเช็ค', 'ครูโม', 'ครูแน็ค', 'ครูแพรว'], 'เมืองทองธานี': ['ครูฟลุ๊ค', 'ครูโดนัท', 'ครูเชา', 'ครูไผ่'] }, hint: 'เลือก 1 ข้อค่ะ' },
        { title: '', type: 'rating', name: 'coach_rating', showIf: ['team_experience', 'มี'], rows: ['ความชัดเจนของเป้าหมายและแผนการซ้อม', 'การอธิบายบทบาทและความรับผิดชอบของสมาชิกทีม', 'การเปิดโอกาสให้สมาชิกทุกคนมีส่วนร่วมในการซ้อม', 'การให้คำแนะนำที่น้องนำไปฝึกต่อได้', 'การดูแลเด็กเมื่อกดดัน ผิดพลาด หรือมีความเห็นต่างในทีม', 'การอัปเดตผู้ปกครองเรื่องความพร้อมและพัฒนาการของน้อง', 'การเตรียมทีมก่อนแข่งและการทบทวนกับเด็กหลังแข่ง'] },
        { title: 'มีเรื่องไหนที่อยากให้โค้ชปรับในการซ้อม การดูแลเด็กในทีม หรือการสื่อสารกับผู้ปกครองคะ?', type: 'textarea', name: 'coach_suggestion', optional: true, showIf: ['team_experience', 'มี'], hint: 'ถ้าสะดวก ฝากความคิดเห็นเพิ่มเติมได้ค่ะ' }
      ]
    },
    {
      title: 'คอร์สใหม่และสิ่งที่มีผลต่อการเรียนต่อ', questions: [
        { title: 'ถ้า CodeLab เปิดคอร์สหรือกิจกรรมเพิ่ม คุณพ่อคุณแม่อยากให้น้องลองอะไรคะ?', type: 'checkbox', name: 'new_courses', limit: 3, hint: 'เลือกได้ไม่เกิน 3 ข้อค่ะ', options: ['สร้างหุ่นยนต์ทำภารกิจสำหรับเด็กเล็ก', 'VEX IQ ระดับต่อยอด', 'VEX V5 ระดับต่อยอด', 'เขียนโค้ดให้หุ่นยนต์ทำงานอัตโนมัติ', 'สร้างเกมหรือแอป', 'Python แบบทำโปรเจกต์', 'ออกแบบชิ้นส่วนและพิมพ์ 3D', 'เตรียมความพร้อมก่อนเข้าทีมแข่งขัน', 'เวิร์กช็อปผู้ปกครองกับลูก', 'อื่น ๆ', 'ยังไม่มีคอร์สที่สนใจเพิ่ม'] },
        { title: 'รูปแบบไหนที่ครอบครัวมีโอกาสสมัครมากที่สุดคะ?', type: 'checkbox', name: 'class_format', limit: 2, hint: 'เลือกได้ไม่เกิน 2 ข้อค่ะ', options: ['คลาสประจำวันธรรมดาหลังเลิกเรียน', 'คลาสประจำเสาร์–อาทิตย์', 'เวิร์กช็อป 1 วัน', 'คอร์สสั้นช่วงปิดเทอม', 'ขึ้นอยู่กับวันและเวลา'] },
        { title: 'มีอะไรที่อาจทำให้ครอบครัวลังเลที่จะให้น้องเรียนต่อกับ CodeLab คะ?', type: 'checkbox', name: 'continuation_concerns', limit: 2, hint: 'เลือกได้ไม่เกิน 2 ข้อค่ะ', options: ['ตารางเรียน', 'การเดินทาง', 'ค่าเรียน', 'น้องเริ่มสนใจกิจกรรมอื่น', 'ยังไม่เห็นพัฒนาการชัดเจน', 'ยังไม่แน่ใจว่าควรเรียนอะไรต่อ', 'อื่น ๆ', 'ยังไม่มีเรื่องที่ทำให้ลังเล'] }
      ]
    },
    {
      title: 'คำชื่นชมและข้อความถึงผู้บริหาร', questions: [
        { title: 'มีอะไรที่ CodeLab หรือทีมงานทำได้ดี และคุณพ่อคุณแม่อยากให้เรารักษาไว้หรือต่อยอดอีกคะ?', type: 'textarea', name: 'appreciation', optional: true, hint: 'ถ้าสะดวก อยากขอบคุณแอดมิน ครู หรือโค้ชเป็นพิเศษ สามารถบอกชื่อเล่นหรือเล่าเหตุการณ์ได้ค่ะ' },
        { title: 'มีเรื่องอะไรที่อยากฝากถึงผู้บริหาร CodeLab โดยตรงคะ?', type: 'textarea', name: 'management_message', optional: true, hint: 'ถ้าสะดวก ช่วยเล่าว่าเกิดอะไรขึ้น ส่งผลกับน้องหรือครอบครัวอย่างไร และอยากให้ CodeLab ดำเนินการอย่างไรค่ะ' },
        { title: 'อยากให้ทีมบริหารดำเนินการอย่างไรกับเรื่องที่ฝากไว้คะ?', type: 'radio', name: 'management_action', options: ['ฝากไว้ให้รับทราบและใช้ปรับปรุง', 'อยากให้ช่วยตรวจสอบเรื่องนี้', 'อยากให้ติดต่อกลับเป็นการส่วนตัว'] },
        { title: 'ขอชื่อผู้ติดต่อและเบอร์โทรหรือ LINE ที่สะดวกให้ติดต่อกลับค่ะ', type: 'contact', name: 'contact_details', fields: ['contact_name', 'contact_phone', 'contact_line'], showIf: ['management_action', 'อยากให้ติดต่อกลับเป็นการส่วนตัว'], hint: 'กรอกชื่อผู้ติดต่อ และเบอร์โทรหรือ LINE อย่างน้อยหนึ่งช่องค่ะ' }
      ]
    }
  ];

  const form = document.getElementById('survey');
  const host = document.getElementById('questionHost');
  const pages = sections.flatMap((section, si) => section.questions.flatMap((question, qi) =>
    question.type === 'rating'
      ? question.rows.map((row, rowIndex) => ({ section, question, si, qi, row, rowIndex }))
      : [{ section, question, si, qi, rowIndex: null }]
  ));
  const esc = value => String(value).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  let currentLanguage = localStorage.getItem('codelab_language') || 'th';
  const t = value => currentLanguage === 'en' ? window.surveyTranslate(value) : value;
  const scaleText = 'เกณฑ์คะแนน: 1 = พึงพอใจน้อยที่สุด · 2 = พึงพอใจน้อย · 3 = พึงพอใจปานกลาง · 4 = พึงพอใจมาก · 5 = พึงพอใจมากที่สุด · ยังไม่มีประสบการณ์ / ประเมินไม่ได้';
  function renderQuestion(q, rowIndex = null) {
    const required = !(q.type === 'textarea' && q.optional);
    let body = '';
    const options = q.optionsByBranch
      ? (q.optionsByBranch[answers.get('branch:พระราม 2') ? 'พระราม 2' : 'เมืองทองธานี'] || [])
      : q.options;
    if (q.type === 'priority') {
      const choices = q.options.slice(0, -1);
      const noneLabel = q.noneOption;
      body = `<div class="priority-fields">${[1, 2, 3].map(i => `<label class="priority-field"><span>${i}.</span><select class="text-input" name="priority_${i}"><option value="">${esc(currentLanguage === 'en' ? 'Choose an improvement area' : 'เลือกเรื่องที่อยากให้ปรับปรุง')}</option>${choices.map(v => `<option value="${esc(v)}">${esc(t(v))}</option>`).join('')}</select></label>`).join('')}</div><label class="choice priority-none"><input type="checkbox" name="priority_none" value="${esc(noneLabel)}"><span>${esc(t(noneLabel))}</span></label>`;
    } else if (q.type === 'rating') {
      const values = q.values || ['ชัดเจน', 'ค่อนข้างชัดเจน', 'ยังไม่ค่อยชัด', 'ยังไม่ทราบ'];
      const scaleOptions = q.values ? values.map(v => ({ value: v, label: v })) : [
        { value: '5', label: '5' }, { value: '4', label: '4' }, { value: '3', label: '3' },
        { value: '2', label: '2' }, { value: '1', label: '1' },
        { value: 'ประเมินไม่ได้', label: 'ประเมินไม่ได้' }
      ];
      const row = q.rows[rowIndex];
      body = `<p class="question-context">${esc(t(q.title))}</p><p class="hint rating-key">${esc(t(q.values ? 'เลือกคำตอบที่ตรงกับความเห็นของคุณพ่อคุณแม่ค่ะ' : scaleText))}</p><div class="rating-list"><div class="rating-row"><div class="scale" role="radiogroup" aria-label="${esc(t(row))}">${scaleOptions.map(option => `<label><input type="radio" name="${esc(q.name)}_${rowIndex + 1}" value="${esc(option.value)}" required><span>${esc(t(option.label))}</span></label>`).join('')}</div></div></div>`;
    } else if (q.type === 'radio' || q.type === 'checkbox') {
      body = `<div class="choices cols">${options.map((v, i) => `<label class="choice"><input type="${q.type}" name="${esc(q.name)}" value="${esc(v)}" ${required && q.type === 'radio' ? 'required' : ''} ${q.type === 'radio' ? `id="${esc(q.name)}_${i}"` : ''}><span>${esc(t(v))}</span></label>`).join('')}</div>`;
    } else if (q.type === 'textarea') body = `<textarea name="${esc(q.name)}" placeholder="${esc(t('พิมพ์ความคิดเห็น (ถ้าสะดวก)'))}" ${required ? 'required' : ''}></textarea>`;
    else if (q.type === 'contact') body = `
      <label class="qtitle" for="contact_name">${esc(t('ชื่อผู้ติดต่อ'))} <span class="required">${esc(t('จำเป็น'))}</span></label>
      <input class="text-input" type="text" id="contact_name" name="contact_name" placeholder="${esc(t('ชื่อผู้ติดต่อ'))}" required>
      <label class="qtitle" for="contact_phone">${esc(t('เบอร์โทร'))}</label>
      <input class="text-input" type="tel" id="contact_phone" name="contact_phone" placeholder="${esc(t('เบอร์โทร'))}">
      <label class="qtitle" for="contact_line">${esc(t('LINE ID'))}</label>
      <input class="text-input" type="text" id="contact_line" name="contact_line" placeholder="${esc(t('LINE ID'))}">
      <p class="hint">${esc(t('กรอกเบอร์โทรหรือ LINE อย่างน้อยหนึ่งช่องค่ะ'))}</p>`;
    else body = `<input class="text-input" type="text" name="${esc(q.name)}" placeholder="${esc(t('ชื่อผู้ติดต่อ เบอร์โทร หรือ LINE'))}" required>`;
    const marker = required
      ? `<span class="required">${esc(t('จำเป็น'))}</span>`
      : `<span class="hint-inline">${esc(t('ไม่บังคับตอบ (ถ้าสะดวก)'))}</span>`;
    const title = q.type === 'rating' ? q.rows[rowIndex] : q.title;
    return `<div class="wizard-page"><div class="question"><p class="qtitle">${esc(t(title))} ${marker}</p>${q.type !== 'rating' && q.hint ? `<p class="hint">${esc(t(q.hint))}</p>` : ''}${body}</div></div>`;
  }
  let current = 0;
  const answers = new Map();
  const start = document.getElementById('startSurveyBtn');
  const intro = document.getElementById('heroIntro');
  const header = document.getElementById('stepHeader');
  const progressWrap = document.querySelector('.progress-wrap');
  const next = document.getElementById('nextBtn');
  const back = document.getElementById('backBtn');
  const submit = document.getElementById('submitBtn');
  const isSelected = (name, value) => answers.has(`${name}:${value}`);
  function visiblePages() {
    return pages.filter(({ question: q }) => !q.showIf || isSelected(q.showIf[0], q.showIf[1]));
  }
  function syncPriorityOptions() {
    const selects = [...host.querySelectorAll('[name^="priority_"]:not([name="priority_none"])')];
    const selectedValues = new Set(selects.map(select => select.value).filter(Boolean));
    selects.forEach(select => {
      [...select.options].forEach(option => {
        option.disabled = !!option.value && selectedValues.has(option.value) && select.value !== option.value;
      });
    });
  }
  function showPage(index) {
    const nav = form.querySelector('.wizard-nav');
    nav?.remove();
    host.querySelectorAll('input, textarea, select').forEach(control => {
      if (control.type === 'radio' || control.type === 'checkbox') {
        const key = `${control.name}:${control.value}`;
        if (control.checked) answers.set(key, true);
        else if (control.type === 'radio') answers.delete(key);
      } else answers.set(control.name, control.value);
    });
    const list = visiblePages();
    current = Math.max(0, Math.min(index, list.length - 1));
    const { section, question, si, rowIndex } = list[current];
    host.innerHTML = renderQuestion(question, rowIndex);
    host.querySelector('.wizard-page')?.append(nav);
    host.querySelectorAll('input, textarea, select').forEach(control => {
      if (control.type === 'radio' || control.type === 'checkbox') control.checked = answers.has(`${control.name}:${control.value}`);
      else if (answers.has(control.name)) control.value = answers.get(control.name);
    });
    if (question.type === 'priority') {
      const none = host.querySelector('[name="priority_none"]');
      host.querySelectorAll('[name^="priority_"]:not([name="priority_none"])').forEach(select => { select.disabled = !!none?.checked; });
      syncPriorityOptions();
    }
    document.getElementById('stepPart').textContent = currentLanguage === 'en' ? `Part ${si + 1} of ${sections.length}` : `ส่วนที่ ${si + 1} จาก ${sections.length}`;
    document.getElementById('stepTitle').textContent = t(section.title);
    document.getElementById('stepDesc').textContent = t(section.desc || '');
    document.getElementById('progressText').textContent = currentLanguage === 'en' ? `Question ${current + 1} of ${list.length}` : `ข้อ ${current + 1} จาก ${list.length}`;
    document.getElementById('progress').style.width = `${((current + 1) / list.length) * 100}%`;
    back.classList.toggle('hidden', current === 0);
    next.classList.toggle('hidden', current === list.length - 1);
    submit.classList.toggle('hidden', current !== list.length - 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
  start.addEventListener('click', () => { intro.classList.add('hidden'); header.classList.remove('hidden'); progressWrap.classList.remove('hidden'); form.classList.remove('hidden'); showPage(current); });
  back.addEventListener('click', () => showPage(current - 1));
  function validatePage() {
    const q = visiblePages()[current].question;
    if (q.type === 'contact') {
      const name = host.querySelector('[name="contact_name"]');
      if (!name.checkValidity()) { name.reportValidity(); return false; }
      if (!host.querySelector('[name="contact_phone"]').value.trim() && !host.querySelector('[name="contact_line"]').value.trim()) {
        const toast = document.getElementById('toast');
        toast.textContent = t('กรุณากรอกเบอร์โทรหรือ LINE อย่างน้อยหนึ่งช่องค่ะ');
        toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2600);
        return false;
      }
    }
    if (q.type === 'priority') {
      const hasPriority = [...host.querySelectorAll('[name^="priority_"]:not([name="priority_none"])')].some(select => select.value);
      const noPriority = host.querySelector('[name="priority_none"]').checked;
      if (!hasPriority && !noPriority) {
        const toast = document.getElementById('toast');
        toast.textContent = currentLanguage === 'en' ? 'Choose at least one improvement area or select “Nothing needs urgent improvement”.' : 'กรุณาเลือกหัวข้อที่อยากให้ปรับปรุงอย่างน้อย 1 ช่อง หรือเลือก “ยังไม่มีเรื่องที่อยากให้เร่งปรับ” ค่ะ';
        toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2800);
        return false;
      }
    }
    if (q.type === 'checkbox' && !host.querySelector(`[name="${q.name}"]:checked`)) {
      const toast = document.getElementById('toast');
      toast.textContent = t('กรุณาเลือกอย่างน้อย 1 ข้อก่อนกดต่อไปค่ะ');
      toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2600);
      return false;
    }
    const invalid = [...host.querySelectorAll('input, textarea, select')].find(control => !control.checkValidity());
    if (invalid) { invalid.reportValidity(); return false; }
    return true;
  }
  next.addEventListener('click', () => {
    const q = visiblePages()[current].question;
    if (!validatePage()) return;
    if (q.type === 'checkbox' && q.limit && form.querySelectorAll(`[name="${q.name}"]:checked`).length > q.limit) {
      const toast = document.getElementById('toast'); toast.textContent = currentLanguage === 'en' ? `Choose up to ${q.limit} options.` : `เลือกได้ไม่เกิน ${q.limit} ข้อค่ะ`; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2500); return;
    }
    showPage(current + 1);
  });
  form.addEventListener('change', event => {
    const input = event.target;
    if (input.type === 'radio' || input.type === 'checkbox') {
      const key = `${input.name}:${input.value}`;
      if (input.type === 'radio') [...answers.keys()].forEach(answerKey => { if (answerKey.startsWith(`${input.name}:`)) answers.delete(answerKey); });
      if (input.checked) answers.set(key, true); else answers.delete(key);
    }
    if (input.name === 'branch') {
      [...answers.keys()].forEach(key => { if (key.startsWith('coach_names:')) answers.delete(key); });
    }
    const q = visiblePages()[current]?.question;
    if (q?.type === 'priority') {
      const none = host.querySelector('[name="priority_none"]');
      const selects = host.querySelectorAll('[name^="priority_"]:not([name="priority_none"])');
      if (input.name === 'priority_none' && input.checked) {
        selects.forEach(select => { select.value = ''; select.disabled = true; answers.delete(select.name); });
      } else if (input.name.startsWith('priority_') && input.name !== 'priority_none' && input.value) {
        if (none) { none.checked = false; answers.delete(`priority_none:${none.value}`); }
        selects.forEach(select => { select.disabled = false; });
      } else if (input.name === 'priority_none' && none && !none.checked) {
        selects.forEach(select => { select.disabled = false; });
      }
      syncPriorityOptions();
    }
    if (q?.type === 'checkbox' && ['programs', 'new_courses', 'continuation_concerns'].includes(q.name)) {
      const exclusive = q.name === 'continuation_concerns' ? 'ยังไม่มีเรื่องที่ทำให้ลังเล' : q.name === 'new_courses' ? 'ยังไม่มีคอร์สที่สนใจเพิ่ม' : null;
      if (exclusive && input.value === exclusive && input.checked) {
        form.querySelectorAll(`[name="${q.name}"]`).forEach(other => { if (other !== input) { other.checked = false; answers.delete(`${other.name}:${other.value}`); } });
      } else if (exclusive && input.checked) {
        const none = form.querySelector(`[name="${q.name}"][value="${exclusive}"]`);
        if (none) { none.checked = false; answers.delete(`${none.name}:${none.value}`); }
      }
    }
    if (q?.type === 'checkbox' && q.limit && form.querySelectorAll(`[name="${q.name}"]:checked`).length > q.limit) {
      input.checked = false;
      answers.delete(`${input.name}:${input.value}`);
      const toast = document.getElementById('toast'); toast.textContent = currentLanguage === 'en' ? `Choose up to ${q.limit} options.` : `เลือกได้ไม่เกิน ${q.limit} ข้อค่ะ`; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2500);
      return;
    }
    if (input.type === 'radio') pages.forEach(({ question: dependent }) => {
      if (!dependent.showIf || isSelected(dependent.showIf[0], dependent.showIf[1])) return;
      const names = dependent.type === 'rating'
        ? dependent.rows.map((_, i) => `${dependent.name}_${i + 1}`)
        : dependent.type === 'contact'
          ? dependent.fields
          : [dependent.name];
      [...answers.keys()].forEach(key => {
        if (names.some(name => key === name || key.startsWith(`${name}:`))) answers.delete(key);
      });
    });
    if (event.target.name === 'team_experience' || event.target.name === 'management_action') showPage(current);
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (!validatePage()) return;
    host.querySelectorAll('input, textarea, select').forEach(control => {
      if (control.type === 'radio' || control.type === 'checkbox') {
        const key = `${control.name}:${control.value}`;
        if (control.checked) answers.set(key, true); else if (control.type === 'radio') answers.delete(key);
      } else answers.set(control.name, control.value);
    });
    const data = {};
    const valuesFor = name => [...answers.keys()].filter(key => key.startsWith(`${name}:`)).map(key => key.slice(name.length + 1));
    pages.forEach(({ question: q }) => {
      if (q.type === 'rating') q.rows.forEach((_, i) => {
        const values = valuesFor(`${q.name}_${i + 1}`);
        if (values.length) data[`${q.name}_${i + 1}`] = values[0];
      });
      else if (q.type === 'priority') {
        const selected = [1, 2, 3].map(i => answers.get(`priority_${i}`) || '');
        selected.forEach((value, i) => { if (value) data[`priority_${i + 1}`] = value; });
        if (selected.some(Boolean)) data.priority = selected.filter(Boolean).join(' | ');
        const none = valuesFor('priority_none');
        if (none.length) data.priority_none = none[0];
      }
      else if (q.type === 'checkbox') data[q.name] = valuesFor(q.name);
      else if (q.type === 'radio') { const values = valuesFor(q.name); if (values.length) data[q.name] = values[0]; }
      else if (q.type === 'contact') q.fields.forEach(field => { if (answers.has(field)) data[field] = answers.get(field); });
      else if (answers.has(q.name)) data[q.name] = answers.get(q.name);
    });
    data.submitted_at = new Date().toISOString();
    data.form_name = 'แบบสอบถามความคิดเห็นผู้ปกครอง CodeLab Thailand';
    submit.disabled = true;
    try {
      await fetch(SCRIPT_URL, { method: 'POST', mode: 'no-cors', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(data) });
      form.classList.add('hidden'); header.classList.add('hidden'); progressWrap.classList.add('hidden');
      document.getElementById('success').style.display = 'block';
      document.getElementById('success').scrollIntoView({ behavior: 'smooth', block: 'center' });
    } catch (error) {
      submit.disabled = false;
      const toast = document.getElementById('toast'); toast.textContent = t('ส่งคำตอบไม่สำเร็จ กรุณาลองอีกครั้งค่ะ'); toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 3000);
    }
  });

  function applyLanguage(language) {
    currentLanguage = language;
    localStorage.setItem('codelab_language', language);
    document.documentElement.lang = language;
    document.title = t('แบบสอบถามความคิดเห็นผู้ปกครอง | CodeLab Thailand');
    document.querySelector('meta[name="description"]').content = t('แบบสอบถามความคิดเห็นผู้ปกครอง');
    document.querySelector('#heroIntro .eyebrow').textContent = language === 'en' ? 'Parent feedback' : 'ความคิดเห็นผู้ปกครอง';
    document.getElementById('introTitle').textContent = t('แบบสอบถามความคิดเห็นผู้ปกครอง');
    document.getElementById('introDescription').textContent = t('CodeLab Thailand ขอเชิญคุณพ่อคุณแม่ร่วมสะท้อนประสบการณ์การเรียนของน้องค่ะ ทั้งสิ่งที่เราทำได้ดีและสิ่งที่อยากให้ปรับปรุง ทีมบริหารจะนำคำตอบไปพัฒนาหลักสูตร การสอน การดูแลทีมแข่งขัน และการประสานงานของแต่ละสาขา');
    document.getElementById('introNote').textContent = t('คุณพ่อคุณแม่สามารถตอบโดยไม่ระบุชื่อได้ค่ะ คำถามแบบเลือกตอบและให้คะแนนจำเป็นต้องตอบ ส่วนคำถามเขียนตอบสามารถเว้นได้เฉพาะข้อที่ระบุว่า “ถ้าสะดวก” หรือ “ถ้ามี” หากต้องการให้ทีมบริหารติดต่อกลับ กรุณาฝากช่องทางติดต่อไว้ท้ายแบบสอบถามค่ะ กรณีมีลูกเรียนกับเราหลายคน ขอความกรุณาตอบโดยอ้างอิงประสบการณ์ของน้องหนึ่งคนต่อการส่งหนึ่งครั้งนะคะ');
    document.getElementById('startSurveyBtn').innerHTML = `${esc(t('เริ่มตอบแบบสอบถาม'))} <span aria-hidden="true">→</span>`;
    document.getElementById('backBtn').textContent = t('ย้อนกลับ');
    document.getElementById('nextBtn').innerHTML = `${esc(t('ต่อไป'))} <span aria-hidden="true">→</span>`;
    submit.innerHTML = `${esc(language === 'en' ? 'Submit response' : 'ส่งคำตอบ')} <span aria-hidden="true">→</span>`;
    document.getElementById('successTitle').textContent = t('ขอบคุณสำหรับความคิดเห็นนะคะ');
    document.getElementById('successMessage').textContent = t('ขอบคุณคุณพ่อคุณแม่ที่สละเวลาให้ความคิดเห็นนะคะ ทีมบริหาร CodeLab จะอ่านคำตอบและนำไปวางแผนปรับปรุง โดยจะแจ้งสรุปประเด็นและสิ่งที่จะเริ่มทำผ่าน LINE OA หลังปิดรอบแบบสอบถามค่ะ');
    document.querySelectorAll('.lang-button').forEach(button => {
      const active = button.dataset.language === language;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    if (!form.classList.contains('hidden')) showPage(current);
  }
  document.querySelectorAll('.lang-button').forEach(button => button.addEventListener('click', () => applyLanguage(button.dataset.language)));
  applyLanguage(currentLanguage === 'en' ? 'en' : 'th');
})();
