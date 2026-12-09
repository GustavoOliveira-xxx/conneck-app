package com.conneck.relatorio;

import org.openpdf.text.Document;
import org.openpdf.text.Element;
import org.openpdf.text.Font;
import org.openpdf.text.FontFactory;
import org.openpdf.text.PageSize;
import org.openpdf.text.Paragraph;
import org.openpdf.text.Phrase;
import org.openpdf.text.pdf.PdfPCell;
import org.openpdf.text.pdf.PdfPTable;
import org.openpdf.text.pdf.PdfWriter;
import org.dhatim.fastexcel.Workbook;
import org.dhatim.fastexcel.Worksheet;

import java.io.ByteArrayOutputStream;
import java.nio.charset.StandardCharsets;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;

public final class Exportador {
    private Exportador() {
    }

    public record Tabela(String titulo, List<String> colunas, List<List<Object>> linhas) {
    }

    private static String texto(Object o) {
        return o == null ? "" : String.valueOf(o);
    }

    public static byte[] csv(Tabela t) {
        StringBuilder sb = new StringBuilder("﻿");
        sb.append(String.join(";", t.colunas().stream().map(Exportador::celulaCsv).toList())).append("\r\n");
        for (List<Object> l : t.linhas()) sb.append(String.join(";", l.stream().map(Exportador::celulaCsv).toList())).append("\r\n");
        return sb.toString().getBytes(StandardCharsets.UTF_8);
    }

    private static String celulaCsv(Object o) {
        String s = texto(o);
        if (!s.isEmpty() && "=+-@\t\r".indexOf(s.charAt(0)) >= 0) s = "'" + s;
        return "\"" + s.replace("\"", "\"\"") + "\"";
    }

    public static byte[] xlsx(Tabela t) throws Exception {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        try (Workbook wb = new Workbook(out, "ConneCK", "1.0")) {
            Worksheet ws = wb.newWorksheet(t.titulo().length() > 31 ? t.titulo().substring(0, 31) : t.titulo());
            for (int c = 0; c < t.colunas().size(); c++) {
                ws.value(0, c, t.colunas().get(c));
                ws.style(0, c).bold().set();
            }
            for (int r = 0; r < t.linhas().size(); r++) {
                List<Object> l = t.linhas().get(r);
                for (int c = 0; c < l.size(); c++) {
                    Object v = l.get(c);
                    if (v instanceof Number n) ws.value(r + 1, c, n);
                    else ws.value(r + 1, c, texto(v));
                }
            }
        }
        return out.toByteArray();
    }

    public static byte[] pdf(Tabela t) {
        ByteArrayOutputStream out = new ByteArrayOutputStream();
        Document doc = new Document(t.colunas().size() > 5 ? PageSize.A4.rotate() : PageSize.A4, 32, 32, 32, 32);
        PdfWriter.getInstance(doc, out);
        doc.open();
        Font titulo = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 14);
        Font cab = FontFactory.getFont(FontFactory.HELVETICA_BOLD, 9);
        Font corpo = FontFactory.getFont(FontFactory.HELVETICA, 9);
        doc.add(new Paragraph("ConneCK · " + t.titulo(), titulo));
        doc.add(new Paragraph("Gerado em " + LocalDateTime.now().format(DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm")), corpo));
        doc.add(new Paragraph(" "));
        PdfPTable tabela = new PdfPTable(t.colunas().size());
        tabela.setWidthPercentage(100);
        tabela.setHeaderRows(1);
        for (String c : t.colunas()) {
            PdfPCell cell = new PdfPCell(new Phrase(c, cab));
            cell.setHorizontalAlignment(Element.ALIGN_LEFT);
            cell.setPadding(4);
            tabela.addCell(cell);
        }
        for (List<Object> l : t.linhas())
            for (Object v : l) {
                PdfPCell cell = new PdfPCell(new Phrase(texto(v), corpo));
                cell.setPadding(3);
                tabela.addCell(cell);
            }
        if (t.linhas().isEmpty()) {
            PdfPCell vazio = new PdfPCell(new Phrase("Sem dados no período.", corpo));
            vazio.setColspan(t.colunas().size());
            tabela.addCell(vazio);
        }
        doc.add(tabela);
        doc.close();
        return out.toByteArray();
    }
}
