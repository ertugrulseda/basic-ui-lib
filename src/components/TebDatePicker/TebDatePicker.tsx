import React, { FC, useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { Icon } from 'tebicons';
import classNames from 'classnames';
import styles from './TebDatePicker.module.scss';
import { TebDatePickerProps } from '../../utils/props';
import { InputSize } from '../../utils';

// ─── Türkçe yerelleştirme ────────────────────────────────────────────────────
const TR_MONTHS = [
  'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
  'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık',
];
const TR_DAYS = ['Pt', 'Sa', 'Ça', 'Pe', 'Cu', 'Ct', 'Pz'];

// ─── Yardımcı fonksiyonlar ────────────────────────────────────────────────────
const formatDate = (date: Date): string => {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
};

/** JS getDay() → Pazartesi=0 … Pazar=6 */
const toMondayIndex = (date: Date): number => {
  const d = date.getDay();
  return d === 0 ? 6 : d - 1;
};

const getDaysInMonth = (year: number, month: number): number =>
  new Date(year, month + 1, 0).getDate();

const isSameDay = (a: Date, b: Date): boolean =>
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();

const startOfDay = (year: number, month: number, day: number): Date => {
  const d = new Date(year, month, day);
  d.setHours(0, 0, 0, 0);
  return d;
};

const todayStart = (): Date => {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
};

/** Grid hücrelerini döndürür: null = boş, number = gün */
const buildGrid = (year: number, month: number): (number | null)[] => {
  const offset = toMondayIndex(new Date(year, month, 1));
  const total = getDaysInMonth(year, month);
  const cells: (number | null)[] = Array(offset).fill(null);
  for (let d = 1; d <= total; d++) cells.push(d);
  while (cells.length % 7 !== 0) cells.push(null);
  return cells;
};

// ─── Navigasyon okları ────────────────────────────────────────────────────────
const ChevronLeft: FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
);

const ChevronRight: FC = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
);

// ─── Component ────────────────────────────────────────────────────────────────
const TebDatePicker: FC<TebDatePickerProps> = ({
  // Değer & etiket
  value,
  label,
  // Kontrollü açık/kapalı
  open = false,
  // Kısıtlamalar
  disablePast = false,
  disableFuture = false,
  disableHighlightToday = false,
  minDate,
  maxDate,
  shouldDisableDate,
  // Durum
  disabled = false,
  readOnly = false,
  error = false,
  // Görünüm
  size = InputSize.small,
  width = '100%',
  margin = 0,
  clearable = true,
  tabIndex,
  assistiveText,
  // Olaylar — MUI DatePickerProps isimleri
  onChange,
  onOpen,
  onClose,
  onError,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(open);
  const [focused, setFocused] = useState<boolean>(false);
  const [displayMonth, setDisplayMonth] = useState<number>(
    value ? value.getMonth() : new Date().getMonth(),
  );
  const [displayYear, setDisplayYear] = useState<number>(
    value ? value.getFullYear() : new Date().getFullYear(),
  );

  const wrapperRef = useRef<HTMLDivElement>(null);
  const popupRef = useRef<HTMLDivElement>(null);
  const [popupPos, setPopupPos] = useState<{ top: number; left: number } | null>(null);
  const today = todayStart();

  // ── Popup pozisyonu hesapla ───────────────────────────────────────────────
  const calcPopupPos = (): { top: number; left: number } | null => {
    if (!wrapperRef.current) return null;
    const rect = wrapperRef.current.getBoundingClientRect();
    return { top: rect.bottom + 6, left: rect.left };
  };

  // ── Dış tıklama — wrapper ve popup ayrı ref'ler ──────────────────────────
  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      const target = e.target as Node;
      const insideWrapper = wrapperRef.current?.contains(target) ?? false;
      const insidePopup = popupRef.current?.contains(target) ?? false;
      if (!insideWrapper && !insidePopup) {
        closeCalendar();
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  // ── Scroll / resize: pozisyonu güncelle ──────────────────────────────────
  useEffect(() => {
    if (!isOpen) return;
    const update = () => {
      const pos = calcPopupPos();
      if (pos) setPopupPos(pos);
    };
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
    };
  }, [isOpen]);

  // ── Prop senkronizasyonu ──────────────────────────────────────────────────
  useEffect(() => {
    if (open) {
      const pos = calcPopupPos();
      setPopupPos(pos);
      setFocused(true);
    }
    setIsOpen(open);
  }, [open]);

  useEffect(() => {
    if (error) onError?.(error);
  }, [error]);

  useEffect(() => {
    if (value) {
      setDisplayMonth(value.getMonth());
      setDisplayYear(value.getFullYear());
    }
  }, [value]);

  // ── Takvim aç/kapat ──────────────────────────────────────────────────────
  const openCalendar = () => {
    if (disabled || readOnly) return;
    const pos = calcPopupPos();
    setPopupPos(pos);
    setIsOpen(true);
    setFocused(true);
    onOpen?.();
  };

  const closeCalendar = () => {
    setIsOpen(false);
    setFocused(false);
    onClose?.();
  };

  // ── Gün devre dışı kontrolü ──────────────────────────────────────────────
  const isDayDisabled = (year: number, month: number, day: number): boolean => {
    const date = startOfDay(year, month, day);
    if (disablePast && date < today) return true;
    if (disableFuture && date > today) return true;
    if (minDate) {
      const min = new Date(minDate); min.setHours(0, 0, 0, 0);
      if (date < min) return true;
    }
    if (maxDate) {
      const max = new Date(maxDate); max.setHours(0, 0, 0, 0);
      if (date > max) return true;
    }
    if (shouldDisableDate?.(date)) return true;
    return false;
  };

  // ── Gün seçimi ───────────────────────────────────────────────────────────
  const handleSelectDay = (day: number) => {
    if (isDayDisabled(displayYear, displayMonth, day)) return;
    const selected = new Date(displayYear, displayMonth, day);
    onChange(selected);
    closeCalendar();
  };

  // ── Temizle ──────────────────────────────────────────────────────────────
  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(null);
  };

  // ── Ay navigasyonu ───────────────────────────────────────────────────────
  const prevMonth = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDisplayMonth(m => {
      if (m === 0) { setDisplayYear(y => y - 1); return 11; }
      return m - 1;
    });
  };

  const nextMonth = (e: React.MouseEvent) => {
    e.stopPropagation();
    setDisplayMonth(m => {
      if (m === 11) { setDisplayYear(y => y + 1); return 0; }
      return m + 1;
    });
  };

  // ── CSS değişkenleri ─────────────────────────────────────────────────────
  const wrapperStyle = {
    '--dp-width': typeof width === 'number' ? `${width}px` : width,
    '--dp-margin': typeof margin === 'number' ? `${margin}px` : margin,
  } as React.CSSProperties;

  // ── Sınıflar ─────────────────────────────────────────────────────────────
  const isFloating = focused || !!value;

  const containerClass = classNames(styles.container, {
    [styles.small]: size === InputSize.small,
    [styles.medium]: size === InputSize.medium,
    [styles.large]: size === InputSize.large,
    [styles.focused]: focused,
    [styles.hasError]: error,
    [styles.disabled]: disabled,
  });

  const placeholderClass = classNames(styles.placeholder, {
    [styles.floating]: isFloating,
    [styles.floatingError]: isFloating && error,
    [styles.floatingDisabled]: isFloating && disabled,
  });

  const assistiveClass = classNames(styles.assistiveText, {
    [styles.assistiveError]: error,
    [styles.assistiveDisabled]: disabled,
  });

  // ── Grid ─────────────────────────────────────────────────────────────────
  const gridCells = buildGrid(displayYear, displayMonth);

  return (
    <div ref={wrapperRef} className={styles.wrapper} style={wrapperStyle}>

      {/* ── Input alanı ── */}
      <div
        className={containerClass}
        tabIndex={disabled ? -1 : (tabIndex ?? 0)}
        onClick={openCalendar}
        onFocus={() => !disabled && setFocused(true)}
        onBlur={() => !isOpen && setFocused(false)}
        role="button"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
      >
        <div className={styles.inputWrapper}>
          {value && (
            <span className={classNames(styles.dateText, { [styles.disabledText]: disabled })}>
              {formatDate(value)}
            </span>
          )}
          <span className={placeholderClass}>{label}</span>
        </div>

        <div className={styles.actions}>
          {clearable && value && !disabled && !readOnly && (
            <button
              className={styles.actionBtn}
              onClick={handleClear}
              tabIndex={-1}
              type="button"
              aria-label="Tarihi temizle"
            >
              <Icon name="close" width={16} height={16} />
            </button>
          )}
          <button
            className={styles.actionBtn}
            onClick={e => { e.stopPropagation(); openCalendar(); }}
            tabIndex={-1}
            type="button"
            aria-label="Takvimi aç"
          >
            <Icon name="calendar" width={20} height={20} />
          </button>
        </div>
      </div>

      {/* ── Yardımcı metin ── */}
      {assistiveText && (
        <div className={assistiveClass}>
          {error && <Icon name="circle-warning" width={14} height={14} />}
          {assistiveText}
        </div>
      )}

      {/* ── Takvim popup — body'e portal ── */}
      {isOpen && popupPos && createPortal(
        <div
          ref={popupRef}
          className={styles.calendarPopup}
          style={{ position: 'fixed', top: popupPos.top, left: popupPos.left }}
          role="dialog"
          aria-label="Takvim"
        >

          {/* Başlık */}
          <div className={styles.calendarHeader}>
            <button className={styles.navBtn} onClick={prevMonth} type="button" aria-label="Önceki ay">
              <ChevronLeft />
            </button>
            <span className={styles.monthYear}>
              {TR_MONTHS[displayMonth]} {displayYear}
            </span>
            <button className={styles.navBtn} onClick={nextMonth} type="button" aria-label="Sonraki ay">
              <ChevronRight />
            </button>
          </div>

          {/* Gün başlıkları */}
          <div className={styles.dayHeaders}>
            {TR_DAYS.map(d => (
              <div key={d} className={styles.dayHeader}>{d}</div>
            ))}
          </div>

          {/* Gün grid */}
          <div className={styles.dayGrid}>
            {gridCells.map((day, idx) => {
              if (day === null) {
                return <div key={`e-${idx}`} className={styles.dayCell} />;
              }

              const disabled_day = isDayDisabled(displayYear, displayMonth, day);
              const isToday = !disableHighlightToday &&
                isSameDay(today, startOfDay(displayYear, displayMonth, day));
              const isSelected = value
                ? isSameDay(value, startOfDay(displayYear, displayMonth, day))
                : false;

              return (
                <div key={`d-${day}`} className={styles.dayCell}>
                  <button
                    className={classNames(styles.dayBtn, {
                      [styles.dayToday]: isToday,
                      [styles.daySelected]: isSelected,
                      [styles.dayDisabled]: disabled_day,
                    })}
                    onClick={() => handleSelectDay(day)}
                    type="button"
                    disabled={disabled_day}
                    aria-label={`${day} ${TR_MONTHS[displayMonth]} ${displayYear}`}
                    aria-selected={isSelected}
                  >
                    {day}
                  </button>
                </div>
              );
            })}
          </div>

        </div>,
        document.body,
      )}
    </div>
  );
};

export default TebDatePicker;
