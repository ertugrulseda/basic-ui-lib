import React, { FC } from 'react';
import { AskLunaProps } from '../../utils';
import LunaIcon from './LunaIcon';

const readFormValues = (): string[] => {
  const lines: string[] = [];

  const formEls = document.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>(
    'input:not([type="hidden"]), textarea, select'
  );

  formEls.forEach((el) => {
    const value = el instanceof HTMLSelectElement
      ? el.options[el.selectedIndex]?.text ?? el.value
      : el.value;

    if (!value.trim()) return;

    const label =
      (el.id && document.querySelector<HTMLLabelElement>(`label[for="${el.id}"]`)?.innerText?.trim()) ||
      el.getAttribute('aria-label')?.trim() ||
      el.getAttribute('placeholder')?.trim() ||
      el.getAttribute('name')?.trim() ||
      el.id ||
      'Alan';

    lines.push(`${label}: ${value.trim()}`);
  });

  return lines;
};

const readGridValues = (): string[] => {
  const lines: string[] = [];

  const grids = document.querySelectorAll<HTMLElement>('.ag-root-wrapper');
  if (grids.length === 0) return lines;

  grids.forEach((grid, gridIndex) => {
    const gridLabel = grids.length > 1 ? `Grid ${gridIndex + 1}` : 'Grid';

    // Kolon başlıklarını col-id ile eşleştir
    const colMap: Record<string, string> = {};
    grid.querySelectorAll<HTMLElement>('.ag-header-cell[col-id]').forEach((headerCell) => {
      const colId = headerCell.getAttribute('col-id') ?? '';
      const headerText = headerCell.querySelector('.ag-header-cell-text')?.textContent?.trim() ?? colId;
      if (colId) colMap[colId] = headerText;
    });

    if (Object.keys(colMap).length === 0) return;

    lines.push(`\n[${gridLabel}]`);
    lines.push(Object.values(colMap).join(' | '));
    lines.push('-'.repeat(60));

    // Satırları oku
    grid.querySelectorAll<HTMLElement>('.ag-row').forEach((row) => {
      const cells: string[] = [];
      Object.keys(colMap).forEach((colId) => {
        const cell = row.querySelector<HTMLElement>(`.ag-cell[col-id="${colId}"]`);
        const cellValue = cell?.textContent?.trim() ?? '';
        cells.push(`${colMap[colId]}: ${cellValue}`);
      });
      if (cells.some((c) => c.split(': ')[1])) {
        lines.push(cells.join(' | '));
      }
    });
  });

  return lines;
};

const buildPageSummary = (): string => {
  const parts: string[] = [];

  const formLines = readFormValues();
  if (formLines.length > 0) {
    parts.push('[Form Alanları]');
    parts.push(...formLines);
  }

  const gridLines = readGridValues();
  if (gridLines.length > 0) {
    parts.push(...gridLines);
  }

  return parts.length > 0 ? parts.join('\n') : 'Sayfada okunacak değer bulunamadı.';
};

const AskLuna: FC<AskLunaProps> = ({ id, token, environment, location = 'HEADER' }: AskLunaProps) => {
  if (!id?.trim()) {
    throw new Error('[AskLuna] "id" prop zorunludur ve boş bırakılamaz.');
  }
  if (!token?.trim()) {
    throw new Error('[AskLuna] "token" prop zorunludur ve boş bırakılamaz.');
  }
  if (!environment?.trim()) {
    throw new Error('[AskLuna] "environment" prop zorunludur ve boş bırakılamaz.');
  }

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>): void => {
    e.stopPropagation();
    const summary = buildPageSummary();
    console.log(summary + '\n\nToken: ' + token);

    const env = environment;
    const url = env === 'prod'
      ? 'https://chatgpt.com/'
      : 'https://chatlyai.app/';
    window.open(url, '_blank');
  };

  const footerStyle: React.CSSProperties = location === 'FOOTER'
    ? { position: 'fixed', bottom: 16, right: 16, zIndex: 1000 }
    : {};

  return (
    <button
      id={id}
      type="button"
      onClick={handleClick}
      style={{
        padding: 0,
        border: 'none',
        background: 'transparent',
        borderRadius: '50%',
        cursor: 'pointer',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 40,
        height: 40,
        ...footerStyle,
      }}
    >
      <LunaIcon />
    </button>
  );
};

export default AskLuna;
