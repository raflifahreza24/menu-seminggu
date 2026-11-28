import jsPDF from 'jspdf';
import type { WeeklyPlan, UserShoppingState } from '../types';
import { calculateShoppingList, groupShoppingItems } from './shoppingCalc';
import { RECIPES_BY_ID } from '../data/recipes';

export function generatePdf(
  plan: WeeklyPlan,
  shoppingState: UserShoppingState,
  type: 'menu' | 'menu_and_shopping'
): void {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  let y = 18;

  const darkGreen = '#235235';
  const textTitle = '#0D2214';
  const textMuted = '#5E665E';
  const terracotta = '#B95D43';
  const creamBox = '#FBF7EE';
  const borderColor = '#DED6CB';

  // --- HEADER ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(18);
  doc.setTextColor(darkGreen);
  doc.text('Menu Seminggu', margin, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.setTextColor(textMuted);
  doc.text('oleh Menata Bareng', margin + 55, y);

  y += 7;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.setTextColor(textTitle);
  doc.text(`Rencana Menu Mingguan: ${plan.periodLabel}`, margin, y);

  y += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(textMuted);
  doc.text(`Standar porsi: ${plan.defaultServings} porsi | Tanggal unduh: ${new Date().toLocaleDateString('id-ID')}`, margin, y);

  y += 6;
  doc.setDrawColor(borderColor);
  doc.setLineWidth(0.4);
  doc.line(margin, y, pageWidth - margin, y);
  y += 7;

  // --- 7 DAYS SCHEDULE ---
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(darkGreen);
  doc.text('JADWAL MASAK 7 HARI', margin, y);
  y += 5;

  const cardHeight = 15;
  const gap = 3;

  plan.days.forEach((day) => {
    if (y + cardHeight > pageHeight - margin) {
      doc.addPage();
      y = margin;
    }

    doc.setFillColor(creamBox);
    doc.setDrawColor(borderColor);
    doc.roundedRect(margin, y, contentWidth, cardHeight, 2, 2, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(textTitle);
    const dayLabel = `${day.fullDateLabel} (${day.servings} porsi)`;
    doc.text(dayLabel, margin + 4, y + 6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(10);

    if (!day.isCook) {
      doc.setTextColor(terracotta);
      doc.setFont('helvetica', 'italic');
      doc.text('Tidak masak (makan di luar / habiskan masakan)', margin + 4, y + 11);
    } else if (day.dishType === 'single' && day.singleId) {
      const dish = RECIPES_BY_ID[day.singleId];
      doc.setTextColor(textTitle);
      doc.setFont('helvetica', 'bold');
      doc.text(`Hidangan Lengkap: ${dish?.name || day.singleId}`, margin + 4, y + 11);
    } else {
      const lauk = day.laukId ? RECIPES_BY_ID[day.laukId]?.name : null;
      const sayur = day.sayurId ? RECIPES_BY_ID[day.sayurId]?.name : null;
      doc.setTextColor(textTitle);
      if (lauk && sayur) {
        if (day.laukId === 'ayam-kecap' && day.sayurId === 'sayur-bening-bayam') {
          doc.text('Ayam kecap & sayur bening', margin + 4, y + 11);
        } else {
          doc.text(`${sayur} & ${lauk.toLowerCase()}`, margin + 4, y + 11);
        }
      } else if (lauk) {
        doc.text(lauk, margin + 4, y + 11);
      } else if (sayur) {
        doc.text(sayur, margin + 4, y + 11);
      } else {
        doc.text('-', margin + 4, y + 11);
      }
    }

    y += cardHeight + gap;
  });

  // --- IF MENU + SHOPPING LIST ---
  if (type === 'menu_and_shopping') {
    const shoppingItems = calculateShoppingList(plan, shoppingState);
    const groups = groupShoppingItems(shoppingItems.filter(i => !i.isCompleted));

    y += 4;
    if (y > pageHeight - 60) {
      doc.addPage();
      y = margin;
    }

    doc.setDrawColor(borderColor);
    doc.line(margin, y, pageWidth - margin, y);
    y += 7;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(darkGreen);
    doc.text('DAFTAR BELANJA (YANG MASIH PERLU DIBELI)', margin, y);

    y += 5;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(textMuted);
    doc.text('Kotak centang [  ] dapat digunakan saat berbelanja di pasar.', margin, y);
    y += 6;

    if (groups.length === 0) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(9.5);
      doc.setTextColor(textTitle);
      doc.text('Semua kebutuhan bahan sudah terpenuhi (sudah ada di rumah / sudah dibeli).', margin, y);
      y += 8;
    } else {
      for (const group of groups) {
        if (y + 15 > pageHeight - margin) {
          doc.addPage();
          y = margin;
        }

        doc.setFillColor('#EFE8DC');
        doc.roundedRect(margin, y, contentWidth, 6, 1.5, 1.5, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(9.5);
        doc.setTextColor(darkGreen);
        doc.text(group.categoryName.toUpperCase(), margin + 3, y + 4.3);
        y += 8;

        for (const item of group.items) {
          if (y + 7 > pageHeight - margin) {
            doc.addPage();
            y = margin;
          }

          doc.setDrawColor(textMuted);
          doc.rect(margin + 2, y - 3.2, 4, 4);

          doc.setFont('helvetica', 'bold');
          doc.setFontSize(9.5);
          doc.setTextColor(textTitle);
          doc.text(item.name, margin + 9, y);

          const amountText = `${item.remainingToBuy} ${item.unit}`;
          doc.setFont('helvetica', 'normal');
          doc.setTextColor(darkGreen);
          doc.text(amountText, pageWidth - margin - 25, y, { align: 'right' });

          if (item.stockAmount > 0) {
            doc.setFontSize(8);
            doc.setTextColor(textMuted);
            doc.text(`(ada ${item.stockAmount} di rumah)`, pageWidth - margin - 2, y, { align: 'right' });
          }

          y += 6;
        }
        y += 2;
      }
    }
  }

  const cleanStartDate = plan.startDate.replace(/[^0-9-]/g, '');
  const filename = `menu-seminggu-${cleanStartDate}-${type}.pdf`;
  doc.save(filename);
}
