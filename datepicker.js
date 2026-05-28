// ============================================================
// DriveEasy — Custom Date Picker
// Replaces all native <input type="date"> elements site-wide.
// No dependencies. Works in Chrome, Firefox, Safari, Edge.
// ============================================================

(function () {
  'use strict';

  /* ── helpers ── */
  const MONTHS = ['January','February','March','April','May','June',
                  'July','August','September','October','November','December'];
  const DAYS   = ['Su','Mo','Tu','We','Th','Fr','Sa'];

  function fmt(d)   { return d ? `${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}` : ''; }
  function p(n)     { return String(n).padStart(2, '0'); }
  function parse(s) { if (!s) return null; const [y,m,d] = s.split('-').map(Number); const dt = new Date(y,m-1,d); return isNaN(dt) ? null : dt; }
  function sameDay(a, b) { return a && b && a.getFullYear()===b.getFullYear() && a.getMonth()===b.getMonth() && a.getDate()===b.getDate(); }
  function today()  { const d = new Date(); d.setHours(0,0,0,0); return d; }
  function addDays(d, n) { const r = new Date(d); r.setDate(r.getDate()+n); return r; }

  /* ── inject CSS once ── */
  if (!document.getElementById('dp-style')) {
    const s = document.createElement('style');
    s.id = 'dp-style';
    s.textContent = `
/* ══════════════════════════════
   DATE PICKER — TRIGGER
══════════════════════════════ */
.dp-wrap { position: relative; width: 100%; }
.dp-trigger {
  width: 100%;
  background: var(--surface2);
  border: 1.5px solid var(--border);
  color: var(--text);
  padding: .72rem 1rem .72rem 2.7rem;
  border-radius: 10px;
  font-size: .88rem;
  font-family: 'DM Sans', sans-serif;
  cursor: pointer;
  text-align: left;
  display: flex;
  align-items: center;
  gap: .5rem;
  transition: border-color .18s, box-shadow .18s;
  white-space: nowrap;
  overflow: hidden;
  position: relative;
  box-sizing: border-box;
}
.dp-trigger::before {
  content: '📅';
  position: absolute;
  left: .8rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: .95rem;
  pointer-events: none;
  line-height: 1;
}
.dp-trigger:hover { border-color: var(--accent); }
.dp-trigger.open  { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(240,192,64,.12); }
.dp-trigger .dp-val { flex: 1; overflow: hidden; text-overflow: ellipsis; line-height: 1.3; }
.dp-trigger .dp-val.placeholder { color: var(--muted); }
.dp-trigger .dp-clear {
  font-size: .75rem; color: var(--muted);
  padding: .15rem .35rem; border-radius: 4px;
  display: none; flex-shrink: 0;
  line-height: 1;
}
.dp-trigger.has-val .dp-clear { display: inline-block; }
.dp-trigger .dp-clear:hover { color: #e85d3a; }

/* ══════════════════════════════
   DATE PICKER — POPUP
══════════════════════════════ */
.dp-popup {
  z-index: 99999;
  background: #18181f;
  border: 1px solid rgba(255,255,255,.1);
  border-radius: 16px;
  box-shadow: 0 16px 48px rgba(0,0,0,.75), 0 4px 12px rgba(0,0,0,.4);
  padding: 0;
  overflow: hidden;
  animation: dpFadeIn .16s cubic-bezier(.22,1,.36,1);
  user-select: none;
}
@keyframes dpFadeIn {
  from { opacity: 0; transform: translateY(-8px) scale(.97); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}

/* ── Popup inner padding wrapper ── */
.dp-inner { padding: 1rem 1.1rem .85rem; }

/* ── Header ── */
.dp-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: .9rem;
  gap: .4rem;
}
.dp-nav-btn {
  background: rgba(255,255,255,.05);
  border: 1px solid rgba(255,255,255,.08);
  color: #aaa;
  font-size: 1rem;
  cursor: pointer;
  width: 30px; height: 30px;
  border-radius: 8px;
  display: flex; align-items: center; justify-content: center;
  transition: background .15s, color .15s, border-color .15s;
  padding: 0; flex-shrink: 0;
}
.dp-nav-btn:hover { background: rgba(240,192,64,.12); color: #f0c040; border-color: rgba(240,192,64,.3); }
.dp-nav-btn:disabled { opacity: .2; cursor: not-allowed; pointer-events: none; }
.dp-month-label {
  font-family: 'Syne', sans-serif;
  font-weight: 700;
  font-size: .92rem;
  color: #f0eff5;
  cursor: pointer;
  padding: .25rem .6rem;
  border-radius: 7px;
  transition: background .15s;
  flex: 1; text-align: center;
}
.dp-month-label:hover { background: rgba(255,255,255,.06); }

/* ── Day-of-week labels ── */
.dp-dayrow {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin-bottom: .35rem;
  border-bottom: 1px solid rgba(255,255,255,.05);
  padding-bottom: .4rem;
}
.dp-dayrow span {
  text-align: center;
  font-size: .68rem;
  font-weight: 700;
  color: #555;
  padding: .2rem 0;
  text-transform: uppercase;
  letter-spacing: .4px;
}
/* Highlight weekend columns */
.dp-dayrow span:first-child,
.dp-dayrow span:last-child { color: rgba(240,192,64,.5); }

/* ── Days grid ── */
.dp-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 2px;
}
.dp-day {
  text-align: center;
  font-size: .83rem;
  font-weight: 500;
  aspect-ratio: 1;
  display: flex; align-items: center; justify-content: center;
  border-radius: 8px;
  cursor: pointer;
  color: #d0cfe0;
  transition: background .1s, color .1s;
  position: relative;
}
.dp-day:hover:not(.dp-other):not(.dp-disabled) {
  background: rgba(240,192,64,.18); color: #f0c040;
}
.dp-day.dp-other   { color: #333; cursor: default; }
.dp-day.dp-disabled { color: #2e2e3a; cursor: not-allowed; }
.dp-day.dp-today:not(.dp-selected):not(.dp-in-range) {
  color: #f0c040; font-weight: 700;
}
.dp-day.dp-today:not(.dp-selected):not(.dp-in-range)::after {
  content: '';
  position: absolute; bottom: 3px; left: 50%; transform: translateX(-50%);
  width: 3px; height: 3px; border-radius: 50%; background: #f0c040;
}
.dp-day.dp-selected {
  background: #f0c040 !important;
  color: #000 !important;
  font-weight: 800;
  border-radius: 8px;
}
.dp-day.dp-in-range:not(.dp-selected):not(.dp-other) {
  background: rgba(240,192,64,.1);
  border-radius: 0;
  color: #e0dff0;
}
.dp-day.dp-range-start { border-radius: 8px 0 0 8px !important; }
.dp-day.dp-range-end   { border-radius: 0 8px 8px 0 !important; }
.dp-day.dp-range-start.dp-range-end { border-radius: 8px !important; }

/* ── Month / Year grid ── */
.dp-mv-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 5px;
  padding: .2rem 0;
}
.dp-mv-item {
  text-align: center;
  padding: .6rem .3rem;
  border-radius: 9px;
  cursor: pointer;
  font-size: .82rem;
  font-weight: 500;
  color: #bbb;
  transition: background .12s, color .12s;
  border: 1px solid transparent;
}
.dp-mv-item:hover { background: rgba(240,192,64,.12); color: #f0c040; border-color: rgba(240,192,64,.2); }
.dp-mv-item.dp-mv-active { background: #f0c040; color: #000; font-weight: 700; border-color: #f0c040; }
.dp-mv-item.dp-mv-disabled { color: #333; cursor: not-allowed; pointer-events: none; }

/* ── Footer ── */
.dp-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: .75rem 1.1rem .8rem;
  border-top: 1px solid rgba(255,255,255,.06);
  background: rgba(255,255,255,.018);
}
.dp-today-btn {
  background: none;
  border: 1px solid rgba(255,255,255,.1);
  color: #888;
  font-size: .75rem;
  padding: .32rem .8rem;
  border-radius: 7px;
  cursor: pointer;
  transition: .15s;
  font-family: 'DM Sans', sans-serif;
}
.dp-today-btn:hover { border-color: rgba(240,192,64,.5); color: #f0c040; background: rgba(240,192,64,.06); }
.dp-done-btn {
  background: #f0c040;
  border: none;
  color: #000;
  font-size: .78rem;
  font-weight: 700;
  padding: .35rem 1.1rem;
  border-radius: 7px;
  cursor: pointer;
  font-family: 'Syne', sans-serif;
  transition: background .15s;
  letter-spacing: .2px;
}
.dp-done-btn:hover { background: #ffd060; }

/* ── Search field override ── */
.search-field .dp-trigger { border-radius: 10px; font-size: .88rem; }
    `;
    document.head.appendChild(s);
  }

  /* ── DatePicker class ── */
  class DatePicker {
    constructor(opts) {
      // opts: { anchor, placeholder, minDate, maxDate, value, onChange, alignRight }
      this.anchor      = opts.anchor;
      this.placeholder = opts.placeholder || 'Select date';
      this.minDate     = opts.minDate || today();
      this.maxDate     = opts.maxDate || new Date(2026, 11, 31); // Dec 31 2026
      this._value      = opts.value || null;
      this.onChange    = opts.onChange || null;
      this.alignRight  = opts.alignRight || false;

      this._open       = false;
      this._viewYear   = (this._value || today()).getFullYear();
      this._viewMonth  = (this._value || today()).getMonth();
      this._mode       = 'days';

      this._buildTrigger();
      this._popup = null;
    }

    get value() { return this._value; }
    set value(d) { this._value = d; this._renderTrigger(); }

    get valueStr() { return fmt(this._value); }

    _buildTrigger() {
      const wrap = document.createElement('div');
      wrap.className = 'dp-wrap';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'dp-trigger';
      btn.setAttribute('aria-haspopup', 'true');

      const val = document.createElement('span');
      val.className = 'dp-val placeholder';
      val.textContent = this.placeholder;

      const clr = document.createElement('span');
      clr.className = 'dp-clear';
      clr.textContent = '✕';
      clr.title = 'Clear date';
      clr.addEventListener('click', e => {
        e.stopPropagation();
        this._value = null;
        this._renderTrigger();
        if (this.onChange) this.onChange(null, '');
        this._close();
      });

      btn.appendChild(val);
      btn.appendChild(clr);
      btn.addEventListener('click', (e) => { e.stopPropagation(); this._toggle(); });

      this._valEl = val;
      this._btn   = btn;
      wrap.appendChild(btn);
      this._wrap = wrap;

      this.anchor.innerHTML = '';
      this.anchor.appendChild(wrap);
      this._renderTrigger();
    }

    _renderTrigger() {
      if (this._value) {
        const d = this._value;
        this._valEl.textContent = d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
        this._valEl.classList.remove('placeholder');
        this._btn.classList.add('has-val');
      } else {
        this._valEl.textContent = this.placeholder;
        this._valEl.classList.add('placeholder');
        this._btn.classList.remove('has-val');
      }
    }

    _toggle() { this._open ? this._close() : this._openPopup(); }

    _positionPopup() {
      if (!this._popup || !this._btn) return;
      const rect = this._btn.getBoundingClientRect();
      this._popup.style.top  = (rect.bottom + 8) + 'px';
      this._popup.style.left = this.alignRight
        ? (rect.right - 296) + 'px'
        : rect.left + 'px';
    }

    _openPopup() {
      // Close any other open pickers
      document.querySelectorAll('.dp-popup').forEach(p => p.remove());
      openPickers.forEach(pk => { if (pk !== this) { pk._open = false; pk._btn.classList.remove('open'); } });

      this._viewYear  = (this._value || today()).getFullYear();
      this._viewMonth = (this._value || today()).getMonth();
      this._mode      = 'days';

      const popup = document.createElement('div');
      popup.className = 'dp-popup' + (this.alignRight ? ' align-right' : '');
      popup.addEventListener('click', e => e.stopPropagation());
      popup.style.position = 'fixed';
      popup.style.width    = '296px';

      this._popup = popup;
      document.body.appendChild(popup);
      this._open = true;
      this._btn.classList.add('open');
      openPickers.add(this);

      this._positionPopup();

      // Keep popup anchored when page scrolls
      this._scrollHandler = () => this._positionPopup();
      window.addEventListener('scroll', this._scrollHandler, { passive: true });

      this._renderPopup();
    }

    _close() {
      if (this._popup) { this._popup.remove(); this._popup = null; }
      if (this._scrollHandler) {
        window.removeEventListener('scroll', this._scrollHandler);
        this._scrollHandler = null;
      }
      this._open = false;
      this._btn.classList.remove('open');
      openPickers.delete(this);
    }

    _renderPopup() {
      const popup = this._popup;
      popup.innerHTML = '';
      if (this._mode === 'days')   this._renderDays(popup);
      if (this._mode === 'months') this._renderMonths(popup);
      if (this._mode === 'years')  this._renderYears(popup);
    }

    _renderDays(popup) {
      // Inner wrapper for padding
      const inner = document.createElement('div');
      inner.className = 'dp-inner';

      // Header
      const hdr = document.createElement('div');
      hdr.className = 'dp-header';

      const prev = document.createElement('button');
      prev.type = 'button';
      prev.className = 'dp-nav-btn';
      prev.innerHTML = '‹';
      // Disable prev if we're at or before minDate month
      const prevMonth = new Date(this._viewYear, this._viewMonth - 1, 1);
      const minMonth  = new Date(this.minDate.getFullYear(), this.minDate.getMonth(), 1);
      if (prevMonth < minMonth) prev.disabled = true;
      prev.addEventListener('click', () => {
        this._viewMonth--;
        if (this._viewMonth < 0) { this._viewMonth = 11; this._viewYear--; }
        this._renderPopup();
      });

      const label = document.createElement('span');
      label.className = 'dp-month-label';
      label.textContent = `${MONTHS[this._viewMonth]} ${this._viewYear}`;
      label.addEventListener('click', () => { this._mode = 'months'; this._renderPopup(); });

      const next = document.createElement('button');
      next.type = 'button';
      next.className = 'dp-nav-btn';
      next.innerHTML = '›';
      // Disable next only when already viewing the maxDate month
      const atMaxMonth = this._viewYear === this.maxDate.getFullYear() &&
                         this._viewMonth >= this.maxDate.getMonth();
      if (atMaxMonth) next.disabled = true;
      next.addEventListener('click', () => {
        this._viewMonth++;
        if (this._viewMonth > 11) { this._viewMonth = 0; this._viewYear++; }
        this._renderPopup();
      });

      hdr.appendChild(prev); hdr.appendChild(label); hdr.appendChild(next);
      inner.appendChild(hdr);

      // Day labels
      const dayRow = document.createElement('div');
      dayRow.className = 'dp-dayrow';
      DAYS.forEach(d => { const s = document.createElement('span'); s.textContent = d; dayRow.appendChild(s); });
      inner.appendChild(dayRow);

      // Days grid
      const grid = document.createElement('div');
      grid.className = 'dp-grid';

      const firstDay = new Date(this._viewYear, this._viewMonth, 1);
      const lastDay  = new Date(this._viewYear, this._viewMonth + 1, 0);
      const startDow = firstDay.getDay();
      const todayD   = today();

      // Blanks before
      for (let i = 0; i < startDow; i++) {
        const blank = document.createElement('div');
        blank.className = 'dp-day dp-other';
        const prevLast = new Date(this._viewYear, this._viewMonth, -startDow + i + 1);
        blank.textContent = prevLast.getDate();
        grid.appendChild(blank);
      }

      // Actual days
      for (let d = 1; d <= lastDay.getDate(); d++) {
        const date = new Date(this._viewYear, this._viewMonth, d);
        const cell = document.createElement('div');
        cell.className = 'dp-day';
        cell.textContent = d;

        const isDisabled = date < this.minDate || date > this.maxDate;
        const isToday    = sameDay(date, todayD);
        const isSelected = this._value && sameDay(date, this._value);

        if (isDisabled) cell.classList.add('dp-disabled');
        if (isToday)    cell.classList.add('dp-today');
        if (isSelected) cell.classList.add('dp-selected');

        // Range highlighting (set by range picker externally)
        if (this._rangeStart && this._rangeEnd) {
          const rs = this._rangeStart, re = this._rangeEnd;
          const s = rs < re ? rs : re, e = rs < re ? re : rs;
          if (date > s && date < e) cell.classList.add('dp-in-range');
          if (sameDay(date, s)) cell.classList.add('dp-range-start', 'dp-selected');
          if (sameDay(date, e)) cell.classList.add('dp-range-end', 'dp-selected');
        }

        if (!isDisabled) {
          cell.addEventListener('click', () => this._selectDay(date));
          if (this._onHover) {
            cell.addEventListener('mouseenter', () => this._onHover(date));
          }
        }
        grid.appendChild(cell);
      }

      // Blanks after
      const remaining = 42 - startDow - lastDay.getDate();
      for (let i = 1; i <= remaining && i <= 14; i++) {
        const blank = document.createElement('div');
        blank.className = 'dp-day dp-other';
        blank.textContent = i;
        grid.appendChild(blank);
      }

      inner.appendChild(grid);
      popup.appendChild(inner);

      // Footer — flush to popup edge
      const footer = document.createElement('div');
      footer.className = 'dp-footer';
      const todayBtn = document.createElement('button');
      todayBtn.type = 'button';
      todayBtn.className = 'dp-today-btn';
      todayBtn.textContent = 'Today';
      todayBtn.addEventListener('click', () => {
        if (today() >= this.minDate) this._selectDay(today());
      });
      const doneBtn = document.createElement('button');
      doneBtn.type = 'button';
      doneBtn.className = 'dp-done-btn';
      doneBtn.textContent = 'Done';
      doneBtn.addEventListener('click', () => this._close());
      footer.appendChild(todayBtn);
      footer.appendChild(doneBtn);
      popup.appendChild(footer);
    }

    _renderMonths(popup) {
      const inner = document.createElement('div');
      inner.className = 'dp-inner';

      const hdr = document.createElement('div');
      hdr.className = 'dp-header';

      const prev = document.createElement('button');
      prev.type = 'button'; prev.className = 'dp-nav-btn'; prev.innerHTML = '‹';
      prev.addEventListener('click', () => { this._viewYear--; this._renderPopup(); });

      const label = document.createElement('span');
      label.className = 'dp-month-label';
      label.textContent = `${this._viewYear}`;
      label.addEventListener('click', () => { this._mode = 'years'; this._renderPopup(); });

      const next = document.createElement('button');
      next.type = 'button'; next.className = 'dp-nav-btn'; next.innerHTML = '›';
      next.addEventListener('click', () => { this._viewYear++; this._renderPopup(); });

      hdr.appendChild(prev); hdr.appendChild(label); hdr.appendChild(next);
      inner.appendChild(hdr);

      const grid = document.createElement('div');
      grid.className = 'dp-mv-grid';
      MONTHS.forEach((m, i) => {
        const item = document.createElement('div');
        item.className = 'dp-mv-item';
        item.textContent = m.slice(0, 3);
        const firstOfMonth = new Date(this._viewYear, i, 1);
        const lastOfMonth  = new Date(this._viewYear, i + 1, 0);
        if (lastOfMonth < this.minDate || firstOfMonth > this.maxDate) item.classList.add('dp-mv-disabled');
        else {
          if (this._viewMonth === i) item.classList.add('dp-mv-active');
          item.addEventListener('click', () => {
            this._viewMonth = i;
            this._mode = 'days';
            this._renderPopup();
          });
        }
        grid.appendChild(item);
      });
      inner.appendChild(grid);
      popup.appendChild(inner);
    }

    _renderYears(popup) {
      const base = Math.floor(this._viewYear / 12) * 12;
      const inner = document.createElement('div');
      inner.className = 'dp-inner';

      const hdr = document.createElement('div');
      hdr.className = 'dp-header';

      const prev = document.createElement('button');
      prev.type = 'button'; prev.className = 'dp-nav-btn'; prev.innerHTML = '‹';
      prev.addEventListener('click', () => { this._viewYear -= 12; this._renderPopup(); });

      const label = document.createElement('span');
      label.className = 'dp-month-label';
      label.textContent = `${base} – ${base + 11}`;

      const next = document.createElement('button');
      next.type = 'button'; next.className = 'dp-nav-btn'; next.innerHTML = '›';
      next.addEventListener('click', () => { this._viewYear += 12; this._renderPopup(); });

      hdr.appendChild(prev); hdr.appendChild(label); hdr.appendChild(next);
      inner.appendChild(hdr);

      const grid = document.createElement('div');
      grid.className = 'dp-mv-grid';
      for (let y = base; y < base + 12; y++) {
        const item = document.createElement('div');
        item.className = 'dp-mv-item';
        item.textContent = y;
        const dec31 = new Date(y, 11, 31);
        const jan1  = new Date(y, 0, 1);
        if (dec31 < this.minDate || jan1 > this.maxDate) item.classList.add('dp-mv-disabled');
        else {
          if (y === this._viewYear) item.classList.add('dp-mv-active');
          item.addEventListener('click', () => {
            this._viewYear = y;
            this._mode = 'months';
            this._renderPopup();
          });
        }
        grid.appendChild(item);
      }
      inner.appendChild(grid);
      popup.appendChild(inner);
    }

    _selectDay(date) {
      this._value     = date;
      this._viewYear  = date.getFullYear();
      this._viewMonth = date.getMonth();
      this._renderTrigger();
      this._renderPopup();
      if (this.onChange) this.onChange(date, fmt(date));
    }

    setMin(d) {
      this.minDate = d;
      // If current value is before new min, clear it
      if (this._value && this._value < d) {
        this._value = null;
        this._renderTrigger();
        if (this.onChange) this.onChange(null, '');
      }
      if (this._open) this._renderPopup();
    }

    setRangeHighlight(start, end) {
      this._rangeStart = start;
      this._rangeEnd   = end;
      if (this._open) this._renderPopup();
    }
  }

  /* ── RangePicker: two linked DatePickers ── */
  class RangePicker {
    constructor(opts) {
      // opts: { fromAnchor, toAnchor, fromPlaceholder, toPlaceholder,
      //         fromValue, toValue, maxDate, onFromChange, onToChange }
      const maxDate = opts.maxDate || null;
      this._from = new DatePicker({
        anchor:      opts.fromAnchor,
        placeholder: opts.fromPlaceholder || 'Pickup date',
        minDate:     today(),
        maxDate:     maxDate,
        value:       opts.fromValue || null,
        alignRight:  opts.fromAlignRight || false,
      });
      this._to = new DatePicker({
        anchor:      opts.toAnchor,
        placeholder: opts.toPlaceholder || 'Drop date',
        minDate:     opts.fromValue ? addDays(opts.fromValue, 1) : addDays(today(), 1),
        maxDate:     maxDate,
        value:       opts.toValue || null,
        alignRight:  opts.toAlignRight || false,
      });

      this._onFromChange = opts.onFromChange || null;
      this._onToChange   = opts.onToChange   || null;

      // Wire hover for range highlight
      this._from._onHover = (hoverDate) => {
        if (this._from._value && !this._to._value) {
          this._from.setRangeHighlight(this._from._value, hoverDate);
        }
      };

      this._from.onChange = (date, str) => {
        if (date) {
          // To must be at least day after From
          this._to.setMin(addDays(date, 1));
          this._updateRangeHighlight();
          if (!this._to._value) {
            // Auto-open the To picker
            setTimeout(() => this._to._openPopup(), 80);
          }
        }
        if (this._onFromChange) this._onFromChange(date, str);
        this._updateRangeHighlight();
      };

      this._to.onChange = (date, str) => {
        this._updateRangeHighlight();
        if (this._onToChange) this._onToChange(date, str);
      };

      this._updateRangeHighlight();
    }

    _updateRangeHighlight() {
      const f = this._from._value, t = this._to._value;
      this._from.setRangeHighlight(f, t);
      this._to.setRangeHighlight(f, t);
    }

    setFromValue(date) { this._from.value = date; this._updateRangeHighlight(); }
    setToValue(date)   { this._to.value   = date; this._updateRangeHighlight(); }

    get fromValue()    { return this._from._value; }
    get toValue()      { return this._to._value;   }
    get fromStr()      { return this._from.valueStr; }
    get toStr()        { return this._to.valueStr;  }
  }

  // Track open pickers to close others on open
  const openPickers = new Set();

  // Close all pickers on outside click
  document.addEventListener('click', () => {
    openPickers.forEach(p => p._close());
  });

  // Close all pickers when user scrolls (keeps popup anchored correctly)
  window.addEventListener('scroll', () => {
    openPickers.forEach(p => p._close());
    document.querySelectorAll('.tp-popup').forEach(p => p.remove());
  }, { passive: true });

  /* ══════════════════════════════════════════════
     TIME PICKER COMPONENT
  ══════════════════════════════════════════════ */

  // Inject TimePicker CSS
  if (!document.getElementById('tp-style')) {
    const ts = document.createElement('style');
    ts.id = 'tp-style';
    ts.textContent = `
/* ══════════════════════════════
   TIME PICKER — TRIGGER
══════════════════════════════ */
.tp-wrap { position: relative; width: 100%; }
.tp-trigger {
  width: 100%;
  background: var(--surface2);
  border: 1.5px solid var(--border);
  color: var(--text);
  padding: .72rem 1rem .72rem 2.7rem;
  border-radius: 10px;
  font-size: .88rem;
  font-family: 'DM Sans', sans-serif;
  cursor: pointer;
  text-align: left;
  display: flex;
  align-items: center;
  transition: border-color .18s, box-shadow .18s;
  white-space: nowrap;
  position: relative;
  box-sizing: border-box;
}
.tp-trigger::before {
  content: '⏰';
  position: absolute;
  left: .8rem;
  top: 50%;
  transform: translateY(-50%);
  font-size: .95rem;
  pointer-events: none;
  line-height: 1;
}
.tp-trigger:hover { border-color: var(--accent); }
.tp-trigger.open  { border-color: var(--accent); box-shadow: 0 0 0 3px rgba(240,192,64,.12); }
.tp-val { flex: 1; }
.tp-val.placeholder { color: var(--muted); }

/* ══════════════════════════════
   TIME PICKER — POPUP
══════════════════════════════ */
.tp-popup {
  z-index: 99999;
  background: #18181f;
  border: 1px solid rgba(255,255,255,.1);
  border-radius: 16px;
  box-shadow: 0 16px 48px rgba(0,0,0,.75), 0 4px 12px rgba(0,0,0,.4);
  overflow: hidden;
  animation: dpFadeIn .16s cubic-bezier(.22,1,.36,1);
  user-select: none;
}

/* ── Popup top section ── */
.tp-body { padding: 1.1rem 1.1rem .9rem; }

.tp-header {
  font-size: .65rem;
  font-weight: 700;
  color: #444;
  text-transform: uppercase;
  letter-spacing: 1.2px;
  margin-bottom: .9rem;
  text-align: center;
}

/* ── Clock display ── */
.tp-display {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  margin-bottom: 1.1rem;
  background: rgba(255,255,255,.03);
  border: 1px solid rgba(255,255,255,.06);
  border-radius: 12px;
  padding: .7rem .6rem;
}
.tp-seg-wrap {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
}
.tp-seg-btn {
  background: none;
  border: none;
  color: #444;
  font-size: .65rem;
  cursor: pointer;
  width: 28px;
  height: 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  border-radius: 4px;
  transition: color .12s, background .12s;
  line-height: 1;
}
.tp-seg-btn:hover { color: #f0c040; background: rgba(240,192,64,.1); }
.tp-seg-val {
  font-family: 'Syne', sans-serif;
  font-size: 2rem;
  font-weight: 800;
  color: #e8e7f0;
  min-width: 58px;
  text-align: center;
  line-height: 1.1;
  border-radius: 8px;
  padding: .1rem .15rem;
  cursor: default;
  transition: color .15s;
}
.tp-seg-val.active { color: #f0c040; }
.tp-colon {
  font-family: 'Syne', sans-serif;
  font-size: 1.6rem;
  font-weight: 800;
  color: #333;
  line-height: 1;
  padding: 0 2px;
  align-self: center;
  margin-bottom: 2px;
}
.tp-ampm-wrap {
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-left: 4px;
}
.tp-ampm-btn {
  background: rgba(255,255,255,.04);
  border: 1.5px solid rgba(255,255,255,.08);
  border-radius: 7px;
  padding: .28rem .6rem;
  font-size: .72rem;
  font-weight: 700;
  font-family: 'Syne', sans-serif;
  cursor: pointer;
  color: #555;
  transition: all .15s;
  letter-spacing: .4px;
  min-width: 38px;
  text-align: center;
}
.tp-ampm-btn:hover { border-color: rgba(240,192,64,.35); color: #f0c040; background: rgba(240,192,64,.06); }
.tp-ampm-btn.active {
  background: #f0c040;
  border-color: #f0c040;
  color: #000;
}

/* ── Quick-select grid ── */
.tp-quick-section {
  border-top: 1px solid rgba(255,255,255,.05);
  padding: .75rem 1.1rem;
  background: rgba(255,255,255,.015);
}
.tp-quick-label {
  font-size: .62rem;
  color: #444;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 1px;
  margin-bottom: .55rem;
}
.tp-quick-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 5px;
}
.tp-quick-item {
  text-align: center;
  padding: .4rem .1rem;
  border-radius: 8px;
  cursor: pointer;
  font-size: .72rem;
  font-weight: 600;
  color: #666;
  background: rgba(255,255,255,.04);
  border: 1px solid rgba(255,255,255,.06);
  transition: all .12s;
  font-family: 'DM Sans', sans-serif;
  line-height: 1.2;
}
.tp-quick-item:hover { background: rgba(240,192,64,.12); color: #f0c040; border-color: rgba(240,192,64,.25); }
.tp-quick-item.active { background: rgba(240,192,64,.18); color: #f0c040; border-color: rgba(240,192,64,.4); font-weight: 700; }

/* ── Footer ── */
.tp-footer {
  display: flex;
  justify-content: flex-end;
  padding: .65rem 1.1rem .75rem;
  border-top: 1px solid rgba(255,255,255,.05);
}
.tp-done-btn {
  background: #f0c040;
  border: none;
  color: #000;
  font-size: .78rem;
  font-weight: 700;
  padding: .38rem 1.2rem;
  border-radius: 7px;
  cursor: pointer;
  font-family: 'Syne', sans-serif;
  transition: background .15s;
  letter-spacing: .2px;
}
.tp-done-btn:hover { background: #ffd060; }
    `;
    document.head.appendChild(ts);
  }

  class TimePicker {
    constructor(opts) {
      // opts: { anchor, placeholder, value ('10:00'), onChange, alignRight }
      this.anchor      = opts.anchor;
      this.placeholder = opts.placeholder || 'Select time';
      this.alignRight  = opts.alignRight  || false;
      this.onChange    = opts.onChange    || null;
      this._open       = false;
      this._popup      = null;

      // Parse initial value
      const init = opts.value || '10:00';
      const [h, m] = init.split(':').map(Number);
      this._hours12 = h === 0 ? 12 : h > 12 ? h - 12 : h;
      this._minutes = m || 0;
      this._ampm    = h >= 12 ? 'PM' : 'AM';

      // Which segment is focused for scroll/click: 'h' or 'm'
      this._focus = 'h';

      this._buildTrigger();
    }

    get value24() {
      // Returns "HH:MM" in 24-hour
      let h = this._hours12 % 12;
      if (this._ampm === 'PM') h += 12;
      return `${String(h).padStart(2,'0')}:${String(this._minutes).padStart(2,'0')}`;
    }
    get displayValue() {
      return `${String(this._hours12).padStart(2,'0')}:${String(this._minutes).padStart(2,'0')} ${this._ampm}`;
    }

    _buildTrigger() {
      const wrap = document.createElement('div');
      wrap.className = 'tp-wrap';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'tp-trigger';

      const val = document.createElement('span');
      val.className = 'tp-val';
      val.textContent = this.displayValue;

      btn.appendChild(val);
      btn.addEventListener('click', e => { e.stopPropagation(); this._toggle(); });

      this._valEl = val;
      this._btn   = btn;
      wrap.appendChild(btn);
      this._wrap = wrap;

      this.anchor.innerHTML = '';
      this.anchor.appendChild(wrap);
    }

    _renderTrigger() {
      this._valEl.textContent = this.displayValue;
      this._valEl.classList.remove('placeholder');
    }

    _toggle() { this._open ? this._close() : this._openPopup(); }

    _positionPopup() {
      if (!this._popup || !this._btn) return;
      const rect = this._btn.getBoundingClientRect();
      this._popup.style.top  = (rect.bottom + 8) + 'px';
      this._popup.style.left = this.alignRight
        ? (rect.right - 260) + 'px'
        : rect.left + 'px';
    }

    _openPopup() {
      document.querySelectorAll('.tp-popup').forEach(p => p.remove());
      document.querySelectorAll('.dp-popup').forEach(p => p.remove());

      const popup = document.createElement('div');
      popup.className = 'tp-popup' + (this.alignRight ? ' align-right' : '');
      popup.addEventListener('click', e => e.stopPropagation());
      popup.style.position = 'fixed';
      popup.style.width    = '260px';

      this._popup = popup;
      document.body.appendChild(popup);
      this._open = true;
      this._btn.classList.add('open');

      this._positionPopup();

      // Keep popup anchored when page scrolls
      this._scrollHandler = () => this._positionPopup();
      window.addEventListener('scroll', this._scrollHandler, { passive: true });

      this._renderPopup();
    }

    _close() {
      if (this._popup) { this._popup.remove(); this._popup = null; }
      if (this._scrollHandler) {
        window.removeEventListener('scroll', this._scrollHandler);
        this._scrollHandler = null;
      }
      this._open = false;
      this._btn.classList.remove('open');
    }

    _renderPopup() {
      const popup = this._popup;
      popup.innerHTML = '';

      // ── Top body ──
      const body = document.createElement('div');
      body.className = 'tp-body';

      // Header
      const hdr = document.createElement('div');
      hdr.className = 'tp-header';
      hdr.textContent = 'Select Time';
      body.appendChild(hdr);

      // ── Main clock display ──
      const display = document.createElement('div');
      display.className = 'tp-display';

      // Hours segment
      const hWrap = document.createElement('div');
      hWrap.className = 'tp-seg-wrap';
      const hUp = document.createElement('button');
      hUp.type = 'button'; hUp.className = 'tp-seg-btn'; hUp.innerHTML = '▲';
      hUp.addEventListener('click', () => { this._hours12 = (this._hours12 % 12) + 1; this._notify(); this._renderPopup(); });
      const hVal = document.createElement('div');
      hVal.className = 'tp-seg-val active';
      hVal.textContent = String(this._hours12).padStart(2, '0');
      const hDn = document.createElement('button');
      hDn.type = 'button'; hDn.className = 'tp-seg-btn'; hDn.innerHTML = '▼';
      hDn.addEventListener('click', () => { this._hours12 = this._hours12 === 1 ? 12 : this._hours12 - 1; this._notify(); this._renderPopup(); });
      hWrap.appendChild(hUp); hWrap.appendChild(hVal); hWrap.appendChild(hDn);
      display.appendChild(hWrap);

      // Colon
      const colon = document.createElement('div');
      colon.className = 'tp-colon'; colon.textContent = ':';
      display.appendChild(colon);

      // Minutes segment
      const mWrap = document.createElement('div');
      mWrap.className = 'tp-seg-wrap';
      const mUp = document.createElement('button');
      mUp.type = 'button'; mUp.className = 'tp-seg-btn'; mUp.innerHTML = '▲';
      mUp.addEventListener('click', () => { this._minutes = (this._minutes + 15) % 60; this._notify(); this._renderPopup(); });
      const mVal = document.createElement('div');
      mVal.className = 'tp-seg-val';
      mVal.textContent = String(this._minutes).padStart(2, '0');
      const mDn = document.createElement('button');
      mDn.type = 'button'; mDn.className = 'tp-seg-btn'; mDn.innerHTML = '▼';
      mDn.addEventListener('click', () => { this._minutes = ((this._minutes - 15) + 60) % 60; this._notify(); this._renderPopup(); });
      mWrap.appendChild(mUp); mWrap.appendChild(mVal); mWrap.appendChild(mDn);
      display.appendChild(mWrap);

      // AM/PM
      const ampmWrap = document.createElement('div');
      ampmWrap.className = 'tp-ampm-wrap';
      ['AM', 'PM'].forEach(ap => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'tp-ampm-btn' + (this._ampm === ap ? ' active' : '');
        btn.textContent = ap;
        btn.addEventListener('click', () => { this._ampm = ap; this._notify(); this._renderPopup(); });
        ampmWrap.appendChild(btn);
      });
      display.appendChild(ampmWrap);
      body.appendChild(display);
      popup.appendChild(body);

      // ── Quick select section ──
      const quickSection = document.createElement('div');
      quickSection.className = 'tp-quick-section';

      const ql = document.createElement('div');
      ql.className = 'tp-quick-label'; ql.textContent = 'Quick Select';
      quickSection.appendChild(ql);

      const presets = [
        { label: '6 AM',  h: 6,  m: 0,  ap: 'AM' },
        { label: '8 AM',  h: 8,  m: 0,  ap: 'AM' },
        { label: '10 AM', h: 10, m: 0,  ap: 'AM' },
        { label: '12 PM', h: 12, m: 0,  ap: 'PM' },
        { label: '2 PM',  h: 2,  m: 0,  ap: 'PM' },
        { label: '4 PM',  h: 4,  m: 0,  ap: 'PM' },
        { label: '6 PM',  h: 6,  m: 0,  ap: 'PM' },
        { label: '8 PM',  h: 8,  m: 0,  ap: 'PM' },
      ];
      const qg = document.createElement('div');
      qg.className = 'tp-quick-grid';
      presets.forEach(ps => {
        const item = document.createElement('div');
        item.className = 'tp-quick-item';
        if (this._hours12 === ps.h && this._minutes === ps.m && this._ampm === ps.ap) item.classList.add('active');
        item.textContent = ps.label;
        item.addEventListener('click', () => {
          this._hours12 = ps.h; this._minutes = ps.m; this._ampm = ps.ap;
          this._notify(); this._renderPopup();
        });
        qg.appendChild(item);
      });
      quickSection.appendChild(qg);
      popup.appendChild(quickSection);

      // ── Footer ──
      const footer = document.createElement('div');
      footer.className = 'tp-footer';
      const doneBtn = document.createElement('button');
      doneBtn.type = 'button'; doneBtn.className = 'tp-done-btn';
      doneBtn.textContent = 'Confirm';
      doneBtn.addEventListener('click', () => this._close());
      footer.appendChild(doneBtn);
      popup.appendChild(footer);
    }

    _notify() {
      this._renderTrigger();
      if (this.onChange) this.onChange(this.value24, this.displayValue);
    }
  }

  // Close open time popups on outside click
  document.addEventListener('click', () => {
    document.querySelectorAll('.tp-popup').forEach(p => p.remove());
  });

  // Expose globally
  window.DatePicker  = DatePicker;
  window.RangePicker = RangePicker;
  window.TimePicker  = TimePicker;
  window._dpFmt      = fmt;
  window._dpParse    = parse;
  window._dpToday    = today;
  window._dpAddDays  = addDays;

})();
