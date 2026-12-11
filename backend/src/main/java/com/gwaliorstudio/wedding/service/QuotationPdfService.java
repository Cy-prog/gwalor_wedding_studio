package com.gwaliorstudio.wedding.service;

import com.gwaliorstudio.wedding.dto.AdminDtos.QuotationItemDto;
import com.gwaliorstudio.wedding.entity.Enquiry;
import com.gwaliorstudio.wedding.entity.Quotation;
import com.gwaliorstudio.wedding.entity.SiteSettings;
import com.lowagie.text.Document;
import com.lowagie.text.Element;
import com.lowagie.text.Font;
import com.lowagie.text.FontFactory;
import com.lowagie.text.PageSize;
import com.lowagie.text.Paragraph;
import com.lowagie.text.Phrase;
import com.lowagie.text.pdf.PdfPCell;
import com.lowagie.text.pdf.PdfPTable;
import com.lowagie.text.pdf.PdfWriter;
import java.awt.Color;
import java.io.ByteArrayOutputStream;
import java.math.BigDecimal;
import java.text.NumberFormat;
import java.util.List;
import java.util.Locale;
import org.springframework.stereotype.Service;

@Service
public class QuotationPdfService {

    public byte[] generatePdf(SiteSettings settings, Enquiry enquiry, Quotation quotation, List<QuotationItemDto> items) {
        try (ByteArrayOutputStream out = new ByteArrayOutputStream()) {
            Document doc = new Document(PageSize.A4, 42, 42, 46, 46);
            PdfWriter.getInstance(doc, out);
            doc.open();

            Color ink = new Color(35, 31, 27);
            Color muted = new Color(90, 80, 70);
            Color gold = new Color(168, 130, 70);
            Color cream = new Color(244, 239, 230);

            Font titleFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 20, ink);
            Font subtitleFont = FontFactory.getFont(FontFactory.HELVETICA, 10, muted);
            Font headingFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 12, gold);
            Font labelFont = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 10, ink);
            Font bodyFont = FontFactory.getFont(FontFactory.HELVETICA, 10, ink);

            Paragraph header = new Paragraph(settings.getAgencyName(), titleFont);
            header.setSpacingAfter(2);
            doc.add(header);

            Paragraph sub = new Paragraph(
                    settings.getTagline() + "  |  " + settings.getPhone() + "  |  " + settings.getEmail(),
                    subtitleFont
            );
            sub.setSpacingAfter(16);
            doc.add(sub);

            Paragraph quoBanner = new Paragraph("PERSONALISED WEDDING QUOTATION", headingFont);
            quoBanner.setSpacingAfter(10);
            doc.add(quoBanner);

            // Metadata block
            PdfPTable meta = new PdfPTable(2);
            meta.setWidthPercentage(100);
            meta.setSpacingAfter(14);
            addMetaCell(meta, "Quotation No: " + quotation.getQuotationCode(), bodyFont, cream);
            addMetaCell(meta, "Enquiry Ref: " + enquiry.getEnquiryCode(), bodyFont, cream);
            addMetaCell(meta, "Prepared For: " + enquiry.getFullName(), bodyFont, cream);
            addMetaCell(meta, "Mobile: " + enquiry.getPhone(), bodyFont, cream);
            addMetaCell(
                    meta,
                    "Venue / City: " + (enquiry.getWeddingLocation() != null ? enquiry.getWeddingLocation() : "Gwalior"),
                    bodyFont,
                    cream
            );
            addMetaCell(
                    meta,
                    "Wedding Date: " + (enquiry.getWeddingDate() != null ? enquiry.getWeddingDate() : "To be confirmed"),
                    bodyFont,
                    cream
            );
            doc.add(meta);

            Paragraph quoTitle = new Paragraph(quotation.getTitle(), labelFont);
            quoTitle.setSpacingAfter(8);
            doc.add(quoTitle);

            // Items table
            PdfPTable table = new PdfPTable(new float[]{4.5f, 1f, 2f});
            table.setWidthPercentage(100);
            table.setSpacingAfter(12);

            addTableHeader(table, "Description", labelFont, cream, Element.ALIGN_LEFT);
            addTableHeader(table, "Qty", labelFont, cream, Element.ALIGN_CENTER);
            addTableHeader(table, "Amount (INR)", labelFont, cream, Element.ALIGN_RIGHT);

            NumberFormat inrFormat = NumberFormat.getNumberInstance(Locale.forLanguageTag("en-IN"));
            inrFormat.setMaximumFractionDigits(2);

            for (QuotationItemDto item : items) {
                PdfPCell c1 = new PdfPCell(new Phrase(item.description(), bodyFont));
                c1.setPadding(8);
                table.addCell(c1);

                PdfPCell c2 = new PdfPCell(new Phrase(String.valueOf(Math.max(1, item.quantity())), bodyFont));
                c2.setHorizontalAlignment(Element.ALIGN_CENTER);
                c2.setPadding(8);
                table.addCell(c2);

                BigDecimal lineAmt = item.amount() != null ? item.amount() : BigDecimal.ZERO;
                PdfPCell c3 = new PdfPCell(new Phrase("Rs. " + inrFormat.format(lineAmt), bodyFont));
                c3.setHorizontalAlignment(Element.ALIGN_RIGHT);
                c3.setPadding(8);
                table.addCell(c3);
            }

            // Total row
            PdfPCell totalLabel = new PdfPCell(new Phrase("Total Estimated Package", labelFont));
            totalLabel.setColspan(2);
            totalLabel.setPadding(9);
            totalLabel.setBackgroundColor(cream);
            table.addCell(totalLabel);

            PdfPCell totalValue = new PdfPCell(new Phrase("Rs. " + inrFormat.format(quotation.getTotalAmount()), labelFont));
            totalValue.setHorizontalAlignment(Element.ALIGN_RIGHT);
            totalValue.setPadding(9);
            totalValue.setBackgroundColor(cream);
            table.addCell(totalValue);

            doc.add(table);

            if (quotation.getNotes() != null && !quotation.getNotes().isBlank()) {
                Paragraph notesTitle = new Paragraph("Notes & Terms:", labelFont);
                notesTitle.setSpacingAfter(4);
                doc.add(notesTitle);

                Paragraph notesBody = new Paragraph(quotation.getNotes(), bodyFont);
                notesBody.setSpacingAfter(10);
                doc.add(notesBody);
            }

            if (quotation.getValidUntil() != null) {
                Paragraph validity = new Paragraph("Quotation Valid Until: " + quotation.getValidUntil(), subtitleFont);
                validity.setSpacingAfter(14);
                doc.add(validity);
            }

            Paragraph footer = new Paragraph(
                    "Thank you for considering " + settings.getAgencyName() + ". Reply on WhatsApp or phone to confirm your dates.",
                    subtitleFont
            );
            doc.add(footer);

            doc.close();
            return out.toByteArray();
        } catch (Exception ex) {
            throw new IllegalStateException("Failed to generate quotation PDF", ex);
        }
    }

    private void addMetaCell(PdfPTable table, String text, Font font, Color bg) {
        PdfPCell cell = new PdfPCell(new Phrase(text, font));
        cell.setPadding(6);
        cell.setBackgroundColor(bg);
        cell.setBorderColor(new Color(221, 210, 192));
        table.addCell(cell);
    }

    private void addTableHeader(PdfPTable table, String text, Font font, Color bg, int align) {
        PdfPCell cell = new PdfPCell(new Phrase(text, font));
        cell.setPadding(8);
        cell.setBackgroundColor(bg);
        cell.setHorizontalAlignment(align);
        table.addCell(cell);
    }
}
