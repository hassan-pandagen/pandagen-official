"""Build the downloads offered on /blog/website-rfp-template.

    py -3.13 scripts/make_rfp_files.py template  -> public/resources/website-rfp-template.docx
    py -3.13 scripts/make_rfp_files.py example   -> public/resources/website-rfp-example.docx
    py -3.13 scripts/make_rfp_files.py scoring   -> public/resources/website-rfp-scoring-sheet.xlsx
    py -3.13 scripts/make_rfp_files.py all

The page renders the same JSON (src/data/website-rfp-template.json,
website-rfp-example.json and website-rfp-forms.json), so rerun this after any
of them changes. Needs python-docx and openpyxl.
"""
import json
import re
import sys
from pathlib import Path

from docx import Document
from docx.enum.section import WD_ORIENT, WD_SECTION
from docx.enum.text import WD_ALIGN_PARAGRAPH, WD_BREAK
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Cm, Pt, RGBColor

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "src/data"
OUT = ROOT / "public/resources"
PAGE_URL = "pandacodegen.com/blog/website-rfp-template"
CHARCOAL = RGBColor(0x2B, 0x2B, 0x2B)
COGNAC = RGBColor(0x9A, 0x5B, 0x2E)
GREY = RGBColor(0x78, 0x71, 0x6C)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)


def load(name):
    return json.loads((DATA / name).read_text(encoding="utf-8"))


FORMS = load("website-rfp-forms.json")


# ---------- Word ----------

def shade(cell, fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), fill)
    tc_pr.append(shd)


def cell_text(cell, text, bold=False, color=None, size=10, italic=False):
    p = cell.paragraphs[0]
    run = p.add_run(text)
    run.bold = bold
    run.italic = italic
    run.font.size = Pt(size)
    if color is not None:
        run.font.color.rgb = color


def grid(doc, headers, rows, widths, bold_last=False):
    """A table with a dark header row that repeats on every page."""
    table = doc.add_table(rows=1, cols=len(headers))
    table.style = "Table Grid"
    table.autofit = False
    head = table.rows[0]
    tr_pr = head._tr.get_or_add_trPr()
    repeat = OxmlElement("w:tblHeader")
    repeat.set(qn("w:val"), "true")
    tr_pr.append(repeat)
    for cell, text in zip(head.cells, headers):
        shade(cell, "2B2B2B")
        cell_text(cell, text, bold=True, color=WHITE)
    for i, values in enumerate(rows):
        cells = table.add_row().cells
        last = bold_last and i == len(rows) - 1
        for cell, text in zip(cells, values):
            cell_text(cell, text, bold=last)
    # Keep the header with the first row, and short tables on one page.
    held = table.rows[:-1] if len(rows) <= 8 else table.rows[:2]
    for row in table.rows:
        for cell, width in zip(row.cells, widths):
            cell.width = Cm(width)
    for row in held:
        for cell in row.cells:
            for p in cell.paragraphs:
                p.paragraph_format.keep_with_next = True
    doc.add_paragraph()
    return table


def callout(doc, lead, text, fill, italic=False):
    """A one-cell shaded table: reads as a callout in Word and Google Docs."""
    cell = doc.add_table(rows=1, cols=1).cell(0, 0)
    shade(cell, fill)
    cell._tc.getparent().get_or_add_trPr().append(OxmlElement("w:cantSplit"))
    p = cell.paragraphs[0]
    run = p.add_run(lead + " ")
    run.bold = True
    run.font.color.rgb = COGNAC
    run = p.add_run(text)
    run.italic = italic
    doc.add_paragraph()


def split_label(item):
    label, _, value = item.partition(": ")
    return label, value


def find(sections, prefix):
    for section in sections:
        for item in section["items"]:
            if item.startswith(prefix + ": "):
                return item[len(prefix) + 2:]
    return ""


def footer(section, text):
    p = section.footer.paragraphs[0]
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    run = p.add_run(text + ". Page ")
    run.font.size = Pt(8)
    run.font.color.rgb = GREY
    run = p.add_run()
    run.font.size = Pt(8)
    run.font.color.rgb = GREY
    for kind, text_ in (("begin", None), (None, "PAGE"), ("end", None)):
        if kind:
            el = OxmlElement("w:fldChar")
            el.set(qn("w:fldCharType"), kind)
        else:
            el = OxmlElement("w:instrText")
            el.set(qn("xml:space"), "preserve")
            el.text = text_
        run._r.append(el)


def new_document():
    doc = Document()
    sec = doc.sections[0]
    sec.page_width, sec.page_height = Cm(21.59), Cm(27.94)
    for side in ("left_margin", "right_margin", "top_margin", "bottom_margin"):
        setattr(sec, side, Cm(2.2))
    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(11)
    for name, color in (("Title", CHARCOAL), ("Heading 1", COGNAC), ("Heading 2", CHARCOAL)):
        doc.styles[name].font.name = "Calibri"
        doc.styles[name].font.color.rgb = color
    return doc


def cover(doc, title, org_line, issued, glance, note_lead, note):
    p = doc.add_paragraph()
    run = p.add_run("REQUEST FOR PROPOSAL")
    run.bold = True
    run.font.size = Pt(10)
    run.font.color.rgb = COGNAC
    doc.add_heading(title, 0)
    doc.add_paragraph(org_line)
    doc.add_paragraph(f"Issued: {issued}")
    callout(doc, note_lead, note, "FBEFE4")
    doc.add_heading("At a glance", 1)
    table = doc.add_table(rows=0, cols=2)
    table.style = "Table Grid"
    table.autofit = False
    for label, value in glance:
        cells = table.add_row().cells
        shade(cells[0], "F5F5F4")
        cell_text(cells[0], label, bold=True, size=11)
        cell_text(cells[1], value, size=11)
        cells[0].width, cells[1].width = Cm(4.5), Cm(12.69)
    doc.add_paragraph().add_run().add_break(WD_BREAK.PAGE)


def body(doc, sections):
    width = 17.19
    for section in sections:
        doc.add_heading(section["h"], 1)
        items = section["items"]
        number = section["h"].split(".")[0]
        if number in ("1", "7"):
            grid(doc, ["Item", "Detail"], [split_label(i) for i in items], [5.5, width - 5.5])
        elif number == "5":
            rows = []
            for n, item in enumerate(items, 1):
                priority, requirement = split_label(item)
                rows.append([f"5.{n}", priority, requirement[:1].upper() + requirement[1:]])
            grid(doc, ["Ref", "Priority", "Requirement"], rows, [1.4, 2.8, width - 4.2])
        elif number == "9":
            rows, rest = [], []
            for item in items:
                weighted = re.match(r"^(.*): (\d+%)$", item)
                placeholder = re.match(r"^\[Criterion\], \[weight\], for example: (.*) (\d+%)$", item)
                if weighted:
                    rows.append(list(weighted.groups()))
                elif placeholder:
                    rows.append([f"[Criterion] (for example: {placeholder.group(1)})",
                                 f"[weight] (for example: {placeholder.group(2)})"])
                else:
                    rest.append(item)
            rows.append(["Total", "100%"])
            grid(doc, ["Criterion", "Weight"], rows, [width - 5, 5], bold_last=True)
            for item in rest:
                doc.add_paragraph(item, style="List Bullet")
        else:
            for item in items:
                doc.add_paragraph(item, style="List Bullet")
        if section.get("tip"):
            callout(doc, "Why it's written this way:", section["tip"], "F5F5F4", italic=True)


def annexes(doc, sections):
    sec = doc.add_section(WD_SECTION.NEW_PAGE)
    sec.orientation = WD_ORIENT.LANDSCAPE
    sec.page_width, sec.page_height = Cm(27.94), Cm(21.59)
    width = 27.94 - 4.4

    doc.add_heading("Annex A: Response form", 1)
    doc.add_paragraph(
        "Fill in one row for each requirement in section 5 and keep our refs, so we can compare "
        "every proposal line by line. If something isn't in your fixed price, say so here and "
        "price it under optional extras in Annex B."
    )
    scope = next(s for s in sections if s["h"].startswith("5."))
    rows = []
    for n, item in enumerate(scope["items"], 1):
        priority, requirement = split_label(item)
        if priority == "Out of scope":
            continue
        rows.append([f"5.{n}", requirement[:1].upper() + requirement[1:], priority, "", "", "", ""])
    grid(doc, FORMS["responseColumns"], rows, [1.1, 6.6, 2.0, 2.4, 5.0, 2.4, width - 19.5])

    doc.add_heading("Annex B: Pricing schedule", 1)
    doc.add_paragraph(
        "Price the whole scope in section 5. We score price on the three-year total in B3, "
        "so include every running cost you know of."
    ).paragraph_format.keep_with_next = True
    doc.add_heading("B1. One-off costs", 2)
    rows = [[line, "", ""] for line in FORMS["oneOffLines"]] + [["Total one-off", "", ""]]
    grid(doc, ["Phase", "Price", "What's included"], rows, [7, 4, width - 11], bold_last=True)
    doc.add_heading("B2. Running costs for three years", 2)
    rows = [[line, "", "", "", ""] for line in FORMS["runningLines"]]
    rows.append(["Total running costs", "", "", "", ""])
    grid(doc, ["Item", "Year 1", "Year 2", "Year 3", "Notes (what's included, what can change)"],
         rows, [7, 3, 3, 3, width - 16], bold_last=True)
    doc.add_heading("B3. Three-year total", 2)
    grid(doc, ["", "Amount"], [
        ["Total one-off (B1)", ""],
        ["Total running costs, years 1 to 3 (B2)", ""],
        ["Three-year total (B1 + B2): the figure we score", ""],
    ], [12, width - 12], bold_last=True)
    doc.add_heading("Optional extras (not in the totals above)", 2)
    grid(doc, ["Item", "Price", "Notes"], [["", "", ""]] * 2, [9, 4, width - 13])
    # Word needs a paragraph after the last table; keep it too small to spill onto a blank page.
    end = doc.paragraphs[-1].paragraph_format
    end.space_before = end.space_after = Pt(0)
    end.line_spacing = Pt(1)


def build_template(out):
    sections = load("website-rfp-template.json")
    doc = new_document()
    budget = f"Build {find(sections, 'Build')}; running costs {find(sections, 'Ongoing hosting, maintenance and support')}"
    cover(
        doc,
        "Website [Redesign / New Build] for [Organization name]",
        "[Organization name], [city, state or country]",
        "[date]",
        [
            ["What we're buying", "A website [redesign / new build] to [what the website must help you do]"],
            ["Budget", budget],
            ["Questions due", find(sections, "Questions due")],
            ["Proposals due", find(sections, "Proposals due")],
            ["Launch target", find(sections, "Launch target")],
            ["Contact", sections[-1]["items"][0]],
        ],
        "How to use this template.",
        "Replace everything in [square brackets], delete what doesn't apply, and save it as a PDF "
        f"before you send it. Keep Annexes A and B: they make the proposals comparable. From {PAGE_URL}, "
        "free to use and change.",
    )
    body(doc, sections)
    annexes(doc, sections)
    footer(doc.sections[0], f"Website RFP template from {PAGE_URL}")
    doc.core_properties.author = "PandaCodeGen"
    doc.core_properties.title = "Website RFP template"
    doc.save(out)


def build_example(out):
    data = load("website-rfp-example.json")
    sections = data["sections"]
    doc = new_document()
    budget = f"Build {find(sections, 'Build')}; running costs {find(sections, 'Ongoing hosting, maintenance and support')}"
    cover(
        doc,
        data["title"].removeprefix("Request for Proposal: "),
        "Alder Creek Literacy Council, Alder Creek County",
        find(sections, "RFP issued"),
        [
            ["What we're buying", "A website redesign to " + find(sections, "What the website must help us do")],
            ["Budget", budget],
            ["Questions due", find(sections, "Questions due")],
            ["Proposals due", find(sections, "Proposals due")],
            ["Launch target", find(sections, "Launch target")],
            ["Contact", sections[-1]["items"][0]],
        ],
        "EXAMPLE.",
        data["note"],
    )
    body(doc, sections)
    annexes(doc, sections)
    footer(doc.sections[0], f"Filled-in example from {PAGE_URL}. Organization and figures are fictional")
    doc.core_properties.author = "PandaCodeGen"
    doc.core_properties.title = "Website RFP example (fictional nonprofit)"
    doc.save(out)


# ---------- Excel ----------

SOURCES = [
    ("Oregon DAS, proposal evaluation guidance: cost formula, 0 to 5 scale, price kept from the panel",
     "https://www.oregon.gov/das/opm/pages/evaluation.aspx"),
    ("2 CFR 200.320: publish every evaluation factor and its relative importance",
     "https://www.law.cornell.edu/cfr/text/2/200.320"),
    ("2 CFR 200.318: no one with a conflict of interest takes part in selection",
     "https://www.law.cornell.edu/cfr/text/2/200.318"),
    ("UK Cabinet Office, Bid Evaluation Guidance Note (May 2021): a consensus score is not an average",
     "https://assets.publishing.service.gov.uk/media/60a387e48fa8f56a3e32fa9a/Bid_evaluation_guidance_note_May_2021.pdf"),
    ("UK Procurement Act 2023 guidance, Assessing competitive tenders: assess life-cycle cost",
     "https://www.gov.uk/government/publications/procurement-act-2023-guidance-documents-procure-phase/assessing-competitive-tenders-html"),
]


def build_scoring(out):
    from openpyxl import Workbook
    from openpyxl.formatting.rule import FormulaRule
    from openpyxl.styles import Alignment, Font, PatternFill
    from openpyxl.worksheet.datavalidation import DataValidation

    example = load("website-rfp-example.json")["sections"]
    weights = [re.match(r"^(.*): (\d+)%$", i) for i in example[8]["items"]]
    weights = [(m.group(1), int(m.group(2))) for m in weights if m]
    price_name, price_weight = next(w for w in weights if w[0].startswith("Price"))
    quality = [w for w in weights if not w[0].startswith("Price")]
    bids = FORMS["exampleBids"]
    scores = FORMS["exampleScores"]
    agreed = FORMS["exampleConsensus"]

    BIDDERS, CRITERIA = 6, 4
    input_fill = PatternFill("solid", fgColor="FFF4CC")
    head_fill = PatternFill("solid", fgColor="2B2B2B")
    discuss_fill = PatternFill("solid", fgColor="F8D7C4")
    head_font = Font(bold=True, color="FFFFFF")
    wrap = Alignment(wrap_text=True, vertical="top")

    def title(ws, text, note=None):
        ws["A1"] = text
        ws["A1"].font = Font(bold=True, size=14)
        if note:
            ws["A2"] = note
            ws["A2"].alignment = Alignment(wrap_text=False)

    def header(ws, row, labels, col=1):
        for i, label in enumerate(labels):
            c = ws.cell(row=row, column=col + i, value=label)
            c.fill, c.font, c.alignment = head_fill, head_font, wrap

    def widths(ws, values):
        for i, w in enumerate(values):
            ws.column_dimensions[chr(65 + i)].width = w

    def score_rule(ws, ref):
        dv = DataValidation(type="whole", operator="between", formula1="0", formula2="5", allow_blank=True,
                            error="Scores run from 0 to 5.", errorTitle="Score out of range")
        ws.add_data_validation(dv)
        for part in ref.split():
            dv.add(part)

    wb = Workbook()

    # Start here
    ws = wb.active
    ws.title = "Start here"
    title(ws, "Website RFP scoring sheet",
          f"From {PAGE_URL}. Free to use and change. Yellow cells are for you to fill in.")
    ws["A3"] = ("It comes filled in with three made-up bidders for the Alder Creek example RFP, so you can see "
                "how it works. Clear the yellow cells to use it for your own RFP.")
    steps = [
        "1 Setup: enter your criteria and weights exactly as your RFP published them (they must add up to 100), then your bidders' names.",
        "Before anyone reads a proposal, every panel member fills in a row of the conflict-of-interest declaration below.",
        "2 Price: someone who isn't scoring enters each bidder's Annex B figures. Hide this tab from the panel until the quality scores are agreed.",
        "3 Scorer 1 to 3: each panel member scores every bidder on every criterion from 0 to 5 on their own, with a one-line reason. The Scale tab says what each score means.",
        "4 Consensus: the panel meets, talks through every row marked Discuss, and agrees one score per criterion. Agree it on the evidence; don't just average.",
        "Read the result table at the bottom of 4 Consensus. Price points come in from 2 Price.",
    ]
    ws["A5"] = "Steps"
    ws["A5"].font = Font(bold=True, size=12)
    for i, step in enumerate(steps):
        ws.cell(row=6 + i, column=1, value=f"{i + 1}. {step}")
    ws["A13"] = "Conflict-of-interest declaration"
    ws["A13"].font = Font(bold=True, size=12)
    ws["A14"] = ("I have no financial or personal interest in any bidder, or I have declared it below and "
                 "stepped back from scoring.")
    header(ws, 15, ["Name", "Role", "Interest in a bidder? (No, or describe it)", "Signed", "Date"])
    for r in range(16, 20):
        for c in range(1, 6):
            ws.cell(row=r, column=c).fill = input_fill
    ws["A21"] = "Sources"
    ws["A21"].font = Font(bold=True, size=12)
    for i, (label, url) in enumerate(SOURCES):
        c = ws.cell(row=22 + i, column=1, value=label)
        c.hyperlink = url
        c.font = Font(color="1F5F9E", underline="single")
    widths(ws, [30, 20, 40, 16, 14])

    # 1 Setup
    ws = wb.create_sheet("1 Setup")
    title(ws, "Criteria, weights and bidders", "Use the criteria and weights you published in the RFP.")
    header(ws, 4, ["Criterion", "Weight (points)"])
    for i in range(CRITERIA):
        name, weight = quality[i] if i < len(quality) else ("", None)
        ws.cell(row=5 + i, column=1, value=name or None).fill = input_fill
        ws.cell(row=5 + i, column=2, value=weight).fill = input_fill
    ws["A9"] = f"{price_name} (scored on 2 Price)"
    ws["B9"] = price_weight
    ws["B9"].fill = input_fill
    ws["A10"] = "Total"
    ws["A10"].font = Font(bold=True)
    ws["B10"] = "=SUM(B5:B9)"
    ws["B10"].font = Font(bold=True)
    ws["C10"] = '=IF(B10=100,"Adds up to 100","Weights must add up to 100")'
    header(ws, 12, ["Bidder"])
    for i in range(BIDDERS):
        ws.cell(row=13 + i, column=1, value=bids[i]["name"] if i < len(bids) else None).fill = input_fill
    widths(ws, [58, 16, 28])

    def bidder_ref(i):
        return f"'1 Setup'!$A${13 + i}"

    def criterion_ref(c):
        return f"'1 Setup'!$A${5 + c}"

    # 2 Price
    ws = wb.create_sheet("2 Price")
    title(ws, "Price over three years",
          "Filled in by someone who isn't scoring. Show the panel only after quality scores are agreed.")
    header(ws, 4, ["Bidder", "One-off total (B1)", "Running costs year 1", "Year 2", "Year 3",
                   "Three-year total", "Price points", "Build-only points (for comparison)", "Rank on price"])
    for i in range(BIDDERS):
        r = 5 + i
        ws[f"A{r}"] = f'=IF({bidder_ref(i)}="","",{bidder_ref(i)})'
        if i < len(bids):
            ws[f"B{r}"] = bids[i]["build"]
            for col in "CDE":
                ws[f"{col}{r}"] = bids[i]["monthly"] * 12
        for col in "BCDE":
            ws[f"{col}{r}"].fill = input_fill
            ws[f"{col}{r}"].number_format = "$#,##0"
        ws[f"F{r}"] = f'=IF(OR(A{r}="",B{r}=""),"",SUM(B{r}:E{r}))'
        ws[f"F{r}"].number_format = "$#,##0"
        ws[f"G{r}"] = f'=IF(F{r}="","",MIN($F$5:$F$10)/F{r}*\'1 Setup\'!$B$9)'
        ws[f"H{r}"] = f'=IF(OR(A{r}="",B{r}=""),"",MIN($B$5:$B$10)/B{r}*\'1 Setup\'!$B$9)'
        for col in "GH":
            ws[f"{col}{r}"].number_format = "0.00"
        ws[f"I{r}"] = f'=IF(F{r}="","",RANK(F{r},$F$5:$F$10,1))'
    ws["A12"] = ("Price points = the lowest three-year total, divided by this bidder's three-year total, times "
                 "the price weight. Build-only points show what the score would be if you priced the build alone.")
    widths(ws, [14, 16, 16, 12, 12, 16, 12, 18, 12])
    ws.freeze_panes = "B5"

    # 3 Scorer 1 to 3: a Score and a Reason column per criterion
    score_col = {c: 2 + 2 * c for c in range(CRITERIA)}  # B, D, F, H
    names = [b["name"] for b in bids]
    for s in range(3):
        ws = wb.create_sheet(f"3 Scorer {s + 1}")
        title(ws, f"Scorer {s + 1}",
              "Score each bidder from 0 to 5 on each criterion, on your own, before the panel meets. "
              "Add a one-line reason for every score.")
        ws["A3"] = "Your name:"
        ws["B3"].fill = input_fill
        header(ws, 5, ["Bidder"])
        header(ws, 6, [""])
        for c in range(CRITERIA):
            col = score_col[c]
            name = ws.cell(row=5, column=col, value=f'=IF({criterion_ref(c)}="","",{criterion_ref(c)})')
            name.fill, name.font, name.alignment = head_fill, head_font, wrap
            ws.merge_cells(start_row=5, start_column=col, end_row=5, end_column=col + 1)
            header(ws, 6, ["Score", "Reason"], col=col)
        for i in range(BIDDERS):
            r = 7 + i
            ws.cell(row=r, column=1, value=f'=IF({bidder_ref(i)}="","",{bidder_ref(i)})')
            for c in range(CRITERIA):
                col = score_col[c]
                value = None
                if i < len(names) and c < len(quality):
                    value = scores[names[i]][s][c]
                ws.cell(row=r, column=col, value=value).fill = input_fill
                ws.cell(row=r, column=col + 1).fill = input_fill
        score_rule(ws, " ".join(f"{chr(64 + score_col[c])}7:{chr(64 + score_col[c])}12" for c in range(CRITERIA)))
        widths(ws, [14, 8, 30, 8, 30, 8, 30, 8, 30])
        ws.freeze_panes = "B7"

    # 4 Consensus: one row per bidder and criterion
    ws = wb.create_sheet("4 Consensus")
    title(ws, "Panel consensus",
          "Talk through every row marked Discuss, then agree one score. The agreed score is a judgement on the evidence, not an average.")
    header(ws, 4, ["Bidder", "Criterion", "Scorer 1", "Scorer 2", "Scorer 3", "Spread", "Discuss?",
                   "Agreed score", "Weight", "Points"])
    first = 5
    for i in range(BIDDERS):
        for c in range(CRITERIA):
            r = first + i * CRITERIA + c
            col = chr(64 + score_col[c])
            ws[f"A{r}"] = f'=IF({bidder_ref(i)}="","",{bidder_ref(i)})'
            ws[f"B{r}"] = f'=IF({criterion_ref(c)}="","",{criterion_ref(c)})'
            for k, target in enumerate("CDE"):
                src = f"'3 Scorer {k + 1}'!{col}{7 + i}"
                ws[f"{target}{r}"] = f'=IF(OR($A{r}="",$B{r}="",{src}=""),"",{src})'
            ws[f"F{r}"] = f'=IF(COUNT(C{r}:E{r})<2,"",MAX(C{r}:E{r})-MIN(C{r}:E{r}))'
            ws[f"G{r}"] = f'=IF(F{r}="","",IF(F{r}>=2,"Discuss",""))'
            value = None
            if i < len(names) and c < len(quality):
                value = agreed[names[i]][c]
            ws[f"H{r}"] = value
            ws[f"H{r}"].fill = input_fill
            ws[f"I{r}"] = f'=IF(B{r}="","",\'1 Setup\'!$B${5 + c})'
            ws[f"J{r}"] = f'=IF(OR(H{r}="",I{r}=""),"",H{r}/5*I{r})'
            ws[f"J{r}"].number_format = "0.00"
    last = first + BIDDERS * CRITERIA - 1
    score_rule(ws, f"H{first}:H{last}")
    ws.conditional_formatting.add(f"A{first}:J{last}",
                                  FormulaRule(formula=[f'$G{first}="Discuss"'], fill=discuss_fill))
    top = last + 2
    ws[f"A{top}"] = "Result"
    ws[f"A{top}"].font = Font(bold=True, size=12)
    header(ws, top + 1, ["Bidder", "Quality points", "Price points", "Total", "Rank"])
    for i in range(BIDDERS):
        r = top + 2 + i
        ws[f"A{r}"] = f'=IF({bidder_ref(i)}="","",{bidder_ref(i)})'
        ws[f"B{r}"] = f'=IF(A{r}="","",SUMIF($A${first}:$A${last},A{r},$J${first}:$J${last}))'
        ws[f"C{r}"] = f"=IF(A{r}=\"\",\"\",'2 Price'!G{5 + i})"
        ws[f"D{r}"] = f'=IF(OR(A{r}="",C{r}=""),"",B{r}+C{r})'
        ws[f"E{r}"] = f'=IF(D{r}="","",RANK(D{r},$D${top + 2}:$D${top + 1 + BIDDERS},0))'
        for col in "BCD":
            ws[f"{col}{r}"].number_format = "0.00"
    widths(ws, [14, 44, 10, 10, 10, 9, 10, 13, 9, 9])
    ws.freeze_panes = "C5"

    # Scale
    ws = wb.create_sheet("Scale")
    title(ws, "What each score means", "Adapted from Oregon DAS's 0 to 5 evaluation scale.")
    header(ws, 4, ["Score", "Label", "Meaning"])
    for i, level in enumerate(FORMS["scoreScale"]):
        ws.cell(row=5 + i, column=1, value=level["score"])
        ws.cell(row=5 + i, column=2, value=level["label"])
        ws.cell(row=5 + i, column=3, value=level["meaning"])
    widths(ws, [8, 16, 80])

    wb.properties.creator = "PandaCodeGen"
    wb.properties.title = "Website RFP scoring sheet"
    wb.save(out)


TARGETS = {
    "template": (build_template, OUT / "website-rfp-template.docx"),
    "example": (build_example, OUT / "website-rfp-example.docx"),
    "scoring": (build_scoring, OUT / "website-rfp-scoring-sheet.xlsx"),
}

if __name__ == "__main__":
    kind = sys.argv[1] if len(sys.argv) > 1 else ""
    chosen = list(TARGETS) if kind == "all" else [kind]
    if not all(k in TARGETS for k in chosen):
        sys.exit("usage: make_rfp_files.py template|example|scoring|all")
    for k in chosen:
        build, path = TARGETS[k]
        build(path)
        print("saved", path.relative_to(ROOT))
