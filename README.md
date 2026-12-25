<div align="center">

# FRAUDVEDA

**Explainable social media threat monitoring and fraud-awareness prototype**

Team 37 · TETRATECH · IEEE IGNITE 2026 · SKIT004

![Status](https://img.shields.io/badge/status-hackathon%20prototype-0e7490?style=flat-square)
![Python](https://img.shields.io/badge/Python-3.10%2B-3776AB?style=flat-square&logo=python&logoColor=white)
![Frontend](https://img.shields.io/badge/frontend-HTML%20%7C%20CSS%20%7C%20JavaScript-F7DF1E?style=flat-square)
![Platform](https://img.shields.io/badge/platform-Windows-0078D4?style=flat-square)

[Getting started](#getting-started) · [Architecture](#architecture) · [Testing](#testing) · [Security](SECURITY.md)

</div>

## Overview

FRAUDVEDA is a hackathon prototype for identifying suspicious patterns in social media content and supporting human review. Developed by **Team 37 — TETRATECH** for the **SKIT004: Social Media Threat Monitoring** problem statement at IEEE IGNITE, SKIT Jaipur, the project combines a local desktop watchdog with a web-based security operations dashboard.

The goal is to make potentially harmful messages easier to recognize, understand and investigate, without presenting automated flags as verified accusations.

## Problem and approach

Social engineering, phishing, fake investment promises, impersonation, and misleading content can spread quickly through social networks. FRAUDVEDA uses local, explainable rule-based analysis to surface risk indicators and their underlying evidence for review.

| Component | What it does |
| --- | --- |
| Desktop watchdog | Opt-in monitoring of active YouTube browser window titles on Windows. |
| Risk scoring | Local phrase and rule matching, including Hindi transliteration and contextual signals. |
| Threat alert | Surfaces high-risk indicators with evidence and review, skip, or continue actions. |
| SOC dashboard | Displays synthetic demonstration content, live scan history, risk indicators, and human review state. |
| Demo data | Includes a curated 60-entry SKIT004 rule dataset and synthetic sample posts. |
| Companion demo | Includes a YouTube Shorts-inspired demonstration page and a chatbot interface. |

## Checking Shorts and Reels

For YouTube Shorts, enable the Windows widget to scan eligible foreground titles. For Instagram Reels, manually paste a caption into the dashboard. The attached video is for playback only. The scanner cannot determine whether a video is genuine or a deepfake.

With the local Python service running, try **Double paise! 750 rupaye bhejo**. The scanner flags the doubling promise together with a request for a specific amount. Compare it with **Double paisa explained** to see how context changes the result. The offline demo uses separate rules.

## Architecture

```mermaid
flowchart LR
    A[Opt-in YouTube title monitoring] --> B[Python watchdog]
    B --> C[Local rule-based scanner]
    D[Manual dashboard scan] --> C
    C --> E[Risk score and evidence]
    E --> F[Desktop alert]
    E --> G[Local HTTP API]
    H[Synthetic demo feed] --> I[SOC dashboard]
    G --> I
    I --> J[Human review]
    J --> G
```

The desktop scanner is deterministic and heuristic; it does **not** require a trained ML model or paid AI API. The web project also contains JavaScript detector modules for cybercrime, misinformation, coordinated activity, emerging topics and social tension. The prototype's demo datasets are not a live social media ingestion service.

### Core technology

- **Python 3.10+** — scanner, local HTTP server, background monitoring
- **Tkinter and Windows APIs** — floating desktop widget and opt-in foreground window detection
- **HTML, CSS and JavaScript** — browser interface and demonstration modules
- **JSON and CSV** — curated local examples and rules
- **Python unittest** — regression tests

## Getting started

### Requirements

- Windows 10 or 11 for the full desktop experience
- Python 3.10+ with Tkinter installed
- A modern browser

No external Python packages are required by the bundled source.

### 1. Clone the repository

```powershell
git clone https://github.com/dhruvsanu/team-37-tetratech-fraudveda.git
cd team-37-tetratech-fraudveda
```

### 2. Launch FRAUDVEDA

Double-click `START_FRAUDVEDA.bat` or execute:

```powershell
.\START_FRAUDVEDA.bat
```

The launcher opens the dashboard at **http://127.0.0.1:8765/index.html** once the local service is listening. Monitoring starts paused. Enable it only when intentionally testing a public YouTube page.

Alternatively, run `python watchdog_widget.py` and open the local dashboard manually.

### 3. Explore and stop

Use the dashboard to inspect synthetic posts, try the scan interface, and review evidence. To stop the local service and widget, run:

```powershell
.\STOP_FRAUDVEDA.bat
```

For the latest scanner and tests, use the main branch. The original submitted package is preserved as [FraudVeda-fixed-v6.zip](FraudVeda-fixed-v6.zip); cloning the repository no longer requires extracting it.

## Repository structure

```text
.
├── index.html                  # Main SOC dashboard
├── watchdog_widget.py          # Desktop watchdog and local API
├── posts.js                    # Synthetic demo feed
├── youtube_shorts_demo.html    # Companion demo
├── START_FRAUDVEDA.bat          # Windows launcher
├── STOP_FRAUDVEDA.bat           # Windows shutdown helper
├── css/                        # Stylesheets
├── js/                         # Dashboard and detection modules
├── data/                       # Curated JSON, CSV and rule examples
├── test_*.py                   # Synthetic regression suites
├── docs/                       # Technical notes
└── FraudVeda-fixed-v6.zip        # Original project archive
```

## Testing

From the repository root:

```powershell
python -m unittest -v test_signal_scoring.py
python test_50_videos.py
python test_audit.py
python test_extended_audit.py
```

These tests use curated synthetic examples; their results must not be interpreted as real-world performance, precision, recall, or guaranteed protection. The audit scripts report results in their console output.

## Privacy, scope and limitations

- The local API binds to `127.0.0.1:8765`; do not expose it publicly.
- The widget starts paused and monitors only an eligible foreground YouTube window title after explicit enablement. It may request public YouTube oEmbed title/author metadata if a video ID is present.
- It does not inspect a webpage DOM, captions, audio, private messages, credentials, or actual link destinations. It is not a browser extension.
- The clipboard is not monitored. Session scan history is kept in memory; some dashboard state uses browser local storage.
- Desktop scores above 75/100 trigger a high-risk alert; scores and labels are heuristic indications for human review, never proof of fraud. The separate JavaScript demo engine uses its own thresholds.
- False positives and missed threats are possible. The prototype is not production-ready.

See [Technical notes](docs/TECHNICAL_NOTES.md) and [Security policy](SECURITY.md).

## Roadmap

- [ ] Evaluate detection performance against a representative, labeled dataset.
- [ ] Improve multilingual and context-aware detection.
- [ ] Expand automated regression coverage and document failure cases.
- [ ] Improve accessibility and dashboard usability.
- [ ] Explore permission-based integrations, with clear privacy controls.

## Team and project credit

| | |
| --- | --- |
| Project | FRAUDVEDA |
| Team | TETRATECH — Team 37 |
| Event | IEEE IGNITE 2026, SKIT Jaipur |
| Problem statement | SKIT004 — Social Media Threat Monitoring |
| Repository maintainer | [Dhruv Mishra (@dhruvsanu)](https://github.com/dhruvsanu) |

This repository records the team's hackathon prototype. See [Contributing](CONTRIBUTING.md) for suggested improvements.

## License

No open-source license has been selected in this repository. Please contact the maintainers before redistributing or reusing the project.


