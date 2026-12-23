/* Find her class: move the age, see real ballet footage of that level, what she learns and a sample week; pick a slot for the trial. */
window.FEATURE = (() => {
 const L = [
  { a: [3, 5], id: 'first', v: 'kids', n: ['First steps', 'الخطوات الأولى'], m: 45, l: [['Listen and copy', 'تسمع وتقلد'], ['Skip in time', 'تقفز مع الإيقاع'], ['Point her toes', 'تمد أصابع قدمها'], ['Take turns', 'تنتظر دورها']], s: { nc: [['Sat', '10:30'], ['Mon', '16:00'], ['Wed', '16:00']], sz: [['Fri', '11:00'], ['Tue', '16:00']] } },
  { a: [6, 8], id: 'primary', v: 'class', n: ['Primary ballet', 'الباليه الابتدائي'], m: 60, l: [['Five positions', 'الأوضاع الخمسة'], ['Straight back', 'ظهر مستقيم'], ['First plié and relevé', 'أول بلييه وريليفيه'], ['Her first dance', 'رقصتها الأولى']], s: { nc: [['Sat', '11:30'], ['Mon', '17:00'], ['Wed', '17:00']], sz: [['Fri', '12:00'], ['Tue', '17:00']] } },
  { a: [9, 11], id: 'grades', v: 'teach', n: ['Graded ballet', 'مستويات الباليه'], m: 75, l: [['Clean turns', 'دوران متقن'], ['Longer combinations', 'جمل حركية أطول'], ['Flexibility', 'مرونة'], ['Musicality', 'إحساس بالموسيقى']], s: { nc: [['Sun', '17:30'], ['Tue', '17:30']], sz: [['Sat', '16:00'], ['Mon', '17:30']] } },
  { a: [12, 15], id: 'pointe', v: 'pointe', n: ['Senior & pointe', 'الكبار والبوينت'], m: 90, l: [['Ankle strength', 'قوة الكاحل'], ['Pointe when ready', 'بوينت عند الجاهزية'], ['Variations', 'رقصات منفردة'], ['Stage presence', 'حضور مسرحي']], s: { nc: [['Sun', '19:00'], ['Tue', '19:00']], sz: [['Mon', '19:00'], ['Wed', '19:00']] } }
 ];
 const D = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], DA = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
 const at = a => L.find(x => a >= x.a[0] && a <= x.a[1]);
 return KIT.feat({
  st: { age: 6, br: 'nc', slot: '0' },
  head: [['Find her class', 'اختاري حصتها'], ['How old <em>is she?</em>', 'كم <em>عمرها؟</em>'], ['Move the slider. You will see the class she would join, what she learns and when.', 'حرّكي المؤشر لتشاهدي الحصة المناسبة وما ستتعلمه ومواعيدها.']],
  html: k => `<div class="sb-a"><b id="sbA"></b><input type="range" id="sbR" min="3" max="15" value="${k.st.age}" aria-label="${k.tx(['Age', 'العمر'])}"></div><div class="k-g eq"><div class="sb-v k-st"><video id="sbV" muted loop playsinline preload="none"></video><p class="k-cap"><b id="sbN"></b><span id="sbM"></span></p></div>
   <div class="k-card">${k.lab(['She will learn to', 'ستتعلم'])}<ul class="sb-l" id="sbL"></ul>${k.lab(['Studio', 'الفرع'])}${k.seg('br', [['nc', ['New Cairo', 'القاهرة الجديدة']], ['sz', ['Sheikh Zayed', 'الشيخ زايد']]])}${k.lab(['Trial slot (sample timetable)', 'موعد التجربة (جدول تجريبي)'])}<div id="sbS"></div><label><span>${k.tx(['Dancer\'s name', 'اسم الطفلة'])}</span><input id="sbC"></label>${k.form({ day: false, btn: ['Book her trial', 'احجزي تجربتها'] })}</div></div>`,
  draw: (k, key) => {
   const c = at(k.st.age), v = k.$('#sbV'); k.$('#sbA').textContent = k.st.age;
   if (v.dataset.n !== c.v) { v.dataset.n = c.v; v.poster = `media/v/${c.v}.jpg`; v.src = `media/v/${c.v}.mp4`; v.play().catch(() => {}); }
   k.$('#sbN').textContent = k.tx(c.n); k.$('#sbM').textContent = k.tx([`${c.m} minutes`, `${c.m} دقيقة`]); k.$('#sbL').innerHTML = c.l.map(x => `<li>${k.tx(x)}</li>`).join('');
   if (key !== 'slot') { k.st.slot = '0'; k.$('#sbS').innerHTML = k.seg('slot', c.s[k.st.br].map((s, i) => [i, [`${s[0]} ${s[1]}`, `${DA[D.indexOf(s[0])]} ${s[1]}`]])); }
  },
  bind: k => { k.$('#sbR').oninput = e => { k.st.age = +e.target.value; k.draw('age'); }; },
  rec: k => { const c = at(k.st.age), s = c.s[k.st.br][+k.st.slot], n = new Date(); let d = (D.indexOf(s[0]) - n.getDay() + 7) % 7 || 7; return { services: [c.id], status: 'trial', child: k.$('#sbC').value.trim(), age: k.st.age, branch: k.st.br, date: k.ctx.DB.off(d), time: s[1], group: c.n[0] }; },
  msg: k => { const c = at(k.st.age), s = c.s[k.st.br][+k.st.slot]; return k.tx([`Trial class: ${c.n[0]}, age ${k.st.age}, ${k.st.br === 'nc' ? 'New Cairo' : 'Sheikh Zayed'}, ${s[0]} ${s[1]}`, `حصة تجريبية: ${c.n[1]}، العمر ${k.st.age}، ${k.st.br === 'nc' ? 'القاهرة الجديدة' : 'الشيخ زايد'}، ${DA[D.indexOf(s[0])]} ${s[1]}`]); }
 });
})();
