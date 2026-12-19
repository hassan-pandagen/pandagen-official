"""Build the Word files offered on /blog/website-rfp-template.

    py -3.13 scripts/make_rfp_docx.py template   -> public/resources/website-rfp-template.docx
    py -3.13 scripts/make_rfp_docx.py example    -> public/resources/website-rfp-example.docx

The page renders the same JSON files (src/data/website-rfp-template.json and
src/data/website-rfp-example.json), so rerun this after either JSON changes.
Needs python-docx.
"""
import json
import sys
from pathlib import Path

from docx import Document
from docx.enum.text import WD_ALIGN_PARAGRAPH
from docx.oxml import OxmlElement
from docx.oxml.ns import qn
from docx.shared import Pt, RGBColor

ROOT = Path(__file__).resolve().parent.parent
CHARCOAL = RGBColor(0x2B, 0x2B, 0x2B)
COGNAC = RGBColor(0x9A, 0x5B, 0x2E)
PAGE_URL = "pandacodegen.com/blog/website-rfp-template"


def shade(cell, hex_fill):
    tc_pr = cell._tc.get_or_add_tcPr()
    shd = OxmlElement("w:shd")
    shd.set(qn("w:val"), "clear")
    shd.set(qn("w:color"), "auto")
    shd.set(qn("w:fill"), hex_fill)
    tc_pr.append(shd)


def boxed(doc, text, fill, bold_lead=None, italic=False):
    """A one-cell shaded table: reads as a callout in Word and Google Docs."""
    cell = doc.add_table(rows=1, cols=1).cell(0, 0)
    shade(cell, fill)
    p = cell.paragraphs[0]
    if bold_lead:
        lead = p.add_run(bold_lead + " ")
        lead.bold = True
        lead.font.color.rgb = COGNAC
    run = p.add_run(text)
    run.italic = italic
    doc.add_paragraph()


def base_document(title_text):
    doc = Document()
    normal = doc.styles["Normal"]
    normal.font.name = "Calibri"
    normal.font.size = Pt(11)
    for level in (0, 1):
        style = doc.styles["Title" if level == 0 else "Heading 1"]
        style.font.name = "Calibri"
        style.font.color.rgb = CHARCOAL if level == 0 else COGNAC
    doc.add_heading(title_text, 0)
    return doc


def footer(doc, text):
    p = doc.sections[0].footer.paragraphs[0]
    p.text = text
    p.alignment = WD_ALIGN_PARAGRAPH.CENTER
    for run in p.runs:
        run.font.size = Pt(8)
        run.font.color.rgb = RGBColor(0x78, 0x71, 0x6C)


def build_template(out):
    sections = json.loads((ROOT / "src/data/website-rfp-template.json").read_text(encoding="utf-8"))
    doc = base_document("Request for Proposal: Website [Redesign / New Build] for [Organization name]")
    doc.add_paragraph(
        "Replace everything in [square brackets], delete what doesn't apply, and save as a PDF before you send it. "
        f"Template from {PAGE_URL} (free to use and change)."
    )
    for section in sections:
        doc.add_heading(section["h"], 1)
        for item in section["items"]:
            doc.add_paragraph(item, style="List Bullet")
    footer(doc, f"Website RFP template from {PAGE_URL}")
    doc.core_properties.author = "PandaCodeGen"
    doc.core_properties.title = "Website RFP template"
    doc.save(out)


def build_example(out):
    data = json.loads((ROOT / "src/data/website-rfp-example.json").read_text(encoding="utf-8"))
    doc = base_document(data["title"])
    boxed(doc, data["note"], "FBEFE4", bold_lead="EXAMPLE.")
    for section in data["sections"]:
        doc.add_heading(section["h"], 1)
        for item in section["items"]:
            doc.add_paragraph(item, style="List Bullet")
        if section.get("tip"):
            boxed(doc, section["tip"], "F5F5F4", bold_lead="Why it's written this way:", italic=True)
    footer(doc, f"Filled-in example of the website RFP template at {PAGE_URL}. Organization and figures are fictional.")
    doc.core_properties.author = "PandaCodeGen"
    doc.core_properties.title = "Website RFP example (fictional nonprofit)"
    doc.save(out)


if __name__ == "__main__":
    kind = sys.argv[1] if len(sys.argv) > 1 else ""
    targets = {
        "template": (build_template, ROOT / "public/resources/website-rfp-template.docx"),
        "example": (build_example, ROOT / "public/resources/website-rfp-example.docx"),
    }
    if kind not in targets:
        sys.exit("usage: make_rfp_docx.py template|example")
    build, path = targets[kind]
    build(path)
    print("saved", path.relative_to(ROOT))
