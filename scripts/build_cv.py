"""Generate the French and English one-page CVs (requires ReportLab 4)."""
from pathlib import Path
from xml.sax.saxutils import escape

from reportlab.lib import colors
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfgen import canvas
from reportlab.platypus import Paragraph

ROOT = Path(__file__).resolve().parents[1]
PORTFOLIO = "https://cvanzetta.github.io/Portfolio/"
GITHUB = "https://github.com/CVanzetta"
LINKEDIN = "https://www.linkedin.com/in/charles-vanzetta/"
EMAIL = "charles.vanzetta@gmail.com"

CV = {
    "francais.pdf": {
        "title": "IA appliquée · Systèmes agentiques",
        "location": "France · Poitiers / Niort",
        "sections": [
            ("Expérience", [
                ("Fortil · Consultant en informatique", "CDI depuis octobre 2026 · Mission dans l’assurance"),
                ("", "J’ai piloté la refonte technique et co-développé une plateforme de tests de non-régression avec Playwright, TypeScript, GitLab CI et ReportPortal."),
                ("", "Je contribue à un POC agentique qui propose un premier diagnostic à partir des rapports et des logs. L’équipe valide le diagnostic. Ce POC s’appuie sur la plateforme existante."),
                ("Fortil · Alternance en développement logiciel", "Avril 2024 à octobre 2026"),
                ("Développement full-stack", "2023–2024 · Site et outil de réservation en PHP et Angular."),
                ("Sous-chef · Séoul, Corée du Sud", "2018–2019 · Coordination quotidienne de l’équipe dans un environnement interculturel."),
            ]),
            ("Projets sélectionnés", [
                ("Cang Jié · prototype personnel", "Console de supervision d’agents de code : traces d’exécution, demandes d’autorisation et notes de revue. Démo locale sur une tâche fictive."),
                ("ENERVISION · projet de formation", "Pipeline ETL et modèle prédictif ; contribution à l’entraînement, à la mise en place et aux alertes."),
            ]),
            ("Formation", [
                ("Architecture et développement logiciel", "ENI · Institut d’ingénierie informatique de Limoges, 2026 · 5 blocs de compétences du titre RNCP39765 certifiés."),
                ("Concepteur développeur d’applications", "ENI, 2025"),
            ]),
            ("Compétences & langues", [
                ("", "TypeScript · Python · Java · Playwright · FastAPI · GitLab CI · ReportPortal"),
                ("", "Français natif · Anglais : TOEIC Listening & Reading 880/990 · Coréen A2"),
            ]),
        ],
    },
    "Anglais.pdf": {
        "title": "Applied AI Engineering · Agentic Systems",
        "location": "France · Poitiers / Niort",
        "sections": [
            ("Experience", [
                ("Fortil · Software Consultant", "Permanent role since October 2026 · Insurance software engagement"),
                ("", "Led the technical refactor and co-built a regression testing platform with Playwright, TypeScript, GitLab CI, and ReportPortal."),
                ("", "Contribute to an agentic AI proof of concept built on that platform. It proposes an initial diagnosis from test reports and logs for the team to validate."),
                ("Fortil · Software Development Apprentice", "April 2024 to October 2026"),
                ("Full-stack development", "2023–2024 · Website and booking system using PHP and Angular."),
                ("Sous-chef · Seoul, South Korea", "2018–2019 · Coordinated the team’s day-to-day work in a cross-cultural environment."),
            ]),
            ("Selected projects", [
                ("Cang Jié · personal prototype", "Operator console for coding agents: execution traces, permission requests, and review notes. Local demo with a synthetic task."),
                ("ENERVISION · academic project", "ETL pipeline and predictive model; contributed to model training, deployment, and alerts."),
            ]),
            ("Education", [
                ("Software Architecture & Development", "ENI · Institut d’ingénierie informatique de Limoges, 2026 · Five certified competency blocks for French qualification RNCP39765."),
                ("Software Application Design & Development", "ENI, 2025"),
            ]),
            ("Skills & languages", [
                ("", "TypeScript · Python · Java · Playwright · FastAPI · GitLab CI · ReportPortal"),
                ("", "Native French · English: TOEIC Listening & Reading 880/990 · Korean A2"),
            ]),
        ],
    },
}


def render(filename, cv):
    width, height = A4
    left = 48
    body_width = width - 2 * left
    ink = colors.HexColor("#251c3d")
    blue = colors.HexColor("#5945a9")
    document = canvas.Canvas(str(ROOT / "public" / filename), pagesize=A4, invariant=True)
    document.setTitle(f"Charles Vanzetta | {cv['title']}")
    document.setAuthor("Charles Vanzetta")
    document.setFillColor(ink)
    document.setFont("Helvetica-Bold", 27)
    document.drawString(left, height - 60, "Charles Vanzetta")
    document.setFillColor(blue)
    document.setFont("Helvetica-Bold", 15)
    document.drawString(left, height - 83, cv["title"])
    document.setFillColor(ink)
    document.setFont("Helvetica", 10)
    document.drawString(left, height - 105, cv["location"])
    x = left
    for label, url in [(EMAIL, f"mailto:{EMAIL}"), ("Portfolio", PORTFOLIO + ("?lang=en" if filename == "Anglais.pdf" else "?lang=fr")), ("GitHub", GITHUB), ("LinkedIn", LINKEDIN)]:
        document.setFillColor(blue)
        document.drawString(x, height - 123, label)
        text_width = document.stringWidth(label, "Helvetica", 10)
        document.linkURL(url, (x, height - 126, x + text_width, height - 112))
        x += text_width + 19

    style = ParagraphStyle("CV", fontName="Helvetica", fontSize=10.4, leading=14, textColor=ink)
    y = height - 145
    for heading, items in cv["sections"]:
        document.setStrokeColor(colors.HexColor("#cbc0d7"))
        document.line(left, y, width - left, y)
        document.setFillColor(blue)
        document.setFont("Helvetica-Bold", 12)
        document.drawString(left, y - 17, heading)
        y -= 25
        for title, body in items:
            text = (f"<b>{escape(title)}</b><br/>" if title else "") + escape(body)
            paragraph = Paragraph(text, style)
            _, text_height = paragraph.wrap(body_width, height)
            y -= text_height
            paragraph.drawOn(document, left, y)
            y -= 5
        y -= 9
    if y < 36:
        raise ValueError(f"{filename} exceeds one page")
    document.showPage()
    document.save()


if __name__ == "__main__":
    for cv_filename, cv_content in CV.items():
        render(cv_filename, cv_content)
