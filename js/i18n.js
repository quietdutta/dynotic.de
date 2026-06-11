/* ════════════════════════════════════════════════════════════════
   DAS PORTFOLIO — bilingual content (EN / DE)
   Every key maps to a [data-i18n] element in index.html.
   ════════════════════════════════════════════════════════════════ */

const I18N = {
  en: {
    "a11y.skip": "Skip to content",

    "ticker.text": "BREAKING — Robot rehearses jet-engine surgery in simulation +++ PPO agent balances pendulum after 2M steps +++ Hamburg's bus stops now planned in VR +++ YOLO model spots cars from above +++ Student claims C++ and Python can coexist peacefully +++ Solar panels installed, planet marginally cooler +++ ",

    "m.location": "Hamburg, Germany",
    "m.tagline": "“All the Code That’s Fit to Print”",
    "m.price": "Price: free of charge",

    "nav.editorial": "Editorial",
    "nav.experience": "Experience",
    "nav.projects": "Projects",
    "nav.education": "Education",
    "nav.contact": "Letters",

    "book.prev": "← Previous page",
    "book.next": "Next page →",
    "book.t1": "The Front Page",
    "book.t2": "Experience",
    "book.t3": "Projects",
    "book.t4": "Education & Letters",

    "hero.kicker": "The Lead Story",
    "hero.headline": "Notes on Making Machines Move",
    "hero.deck": "Robotics in simulation, city infrastructure in XR, the occasional solar panel — built quietly in Hamburg.",
    "hero.byline": "By ANIRBAN DUTTA — Robotics Desk, Hamburg",

    "ed.kicker": "From the Editor",
    "ed.title": "The Work Should Speak First",
    "ed.p1": "HAMBURG — I study engineering sciences at TUHH and spend most of my time on software that meets the physical world: a policy that moves a joint, a model that reads a drone image, a pipeline that helps keep an engine flying. Most of it is simulation — the patient business of letting things fail a thousand times cheaply before they may fail once, expensively.",
    "ed.p2": "This page is set like a newspaper so the work can carry the story; the sections below hold the positions, the projects and the tools, and they say it better than I would. What began with solar panels on school roofs continues with robot arms — the thread is the same: understand a system from the ground up, then build something real. I’m looking for work in robotics simulation.",
    "ed.figcaption": "fig. 1 — A robot arm in twelve shades of punctuation. After a1k0n’s spinning donut.",
    "ed.figalt": "Animated ASCII rendering of a rotating robot arm waving its gripper",

    "sb.title": "Skills, at a Glance",
    "sb.prog": "Programming",
    "sb.prog.note": "Working knowledge: C#, Kotlin, JavaScript",
    "sb.ml": "ML & Robotics",
    "sb.tools": "Tools",
    "sb.lang": "Languages",
    "sb.lang.1": "English (C2)",
    "sb.lang.2": "German (B1 passive / A2 active)",
    "sb.lang.3": "Mandarin (HSK 2) · Spanish (A2) · Thai (A1)",
    "sb.lang.4": "Native: Bengali, Hindi, Tamil",
    "sb.weather.title": "Today’s Forecast",
    "sb.weather.body": "Scattered segfaults in the morning, clearing by afternoon. Compiler warnings expected to persist through the weekend.",

    "exp.title": "Experience",
    "exp.sub": "Feature stories from the field",

    "exp0.place": "HAMBURG",
    "exp0.dates": "Jun 2026 – present",
    "exp0.headline": "Teaching Robots to Repair Jet Engines From the Inside",
    "exp0.role": "Working Student (Werkstudent), Robotics Team — DLR Institute of Maintenance, Repair and Overhaul (MRO), Hamburg · Project GreenMES",
    "exp0.p1": "GreenMES is a joint project of the German Aerospace Center’s Institute of Maintenance, Repair and Overhaul, Lufthansa Technik and TUHH’s Institute of Aircraft Production Technology: repairing aircraft-engine compressor blades while they remain installed — no disassembly, no downtime measured in weeks.",
    "exp0.p2": "Blades deep inside a high-pressure compressor can only be reached through openings a few centimetres wide; that demands miniaturized kinematics, and a great deal of simulation. My part: building and validating the robotic workflows in NVIDIA Isaac Sim and ROS 2 before they ever touch an engine.",
    "exp0.link": "GreenMES — project page ↗",

    "exp1.place": "HAMBURG",
    "exp1.dates": "Feb 2026 – present",
    "exp1.headline": "Molecular Dynamics Meets Open Source at TUHH",
    "exp1.role": "Research Assistant (HiWi), MAICoS — Molecular Analysis for Interfacial and Confined Systems · 20 hrs/month",
    "exp1.p1": "MAICoS is an open-source Python toolkit, developed at TUHH, for analyzing molecular-dynamics simulations of interfacial and confined systems. The work here: new analysis modules and simulation pipelines for materials-science research — public and peer-reviewed.",

    "exp2.place": "HAMBURG",
    "exp2.dates": "Jul 2024 – Sep 2025",
    "exp2.headline": "The City That Plans Its Bus Stops in Virtual Reality",
    "exp2.role": "Working Student, XR DigiLab — LSBG (Hamburg’s Agency for Roads, Bridges and Waters) · 20 hrs/week",
    "exp2.p1": "Fourteen months of open-source Unity and WebXR applications for the City of Hamburg — among them a 3D CAD editor for bus-stop planning on Meta Quest 2 and Apple Vision Pro, developed under the Hamburg-Takt initiative.",
    "exp2.p2": "On the research side: YOLO models trained on drone imagery to classify vehicles for smart-traffic studies, and Munich’s open-source traffic portal DAVe rebuilt for Hamburg’s digital-twin data layer — Docker, Java, PostgreSQL and Keycloak included.",
    "exp2.p3": "And an indoor-navigation app in Unity with AR Foundation and Cloud Anchors, guiding visitors through public buildings by SLAM-based spatial anchoring.",

    "fold.label": "✂ — below the fold — ",

    "proj.title": "Projects",
    "proj.sub": "Published work & upcoming editions",

    "proj1.stamp": "Published",
    "proj1.date": "March 2026 · Bachelor-thesis groundwork",
    "proj1.title": "PPO, From Scratch",
    "proj1.body": "PPO-Clip (Schulman et al., 2017) implemented in plain PyTorch for Gymnasium’s Pendulum-v1, without RL frameworks — an exercise in understanding every moving part. The architecture is laid out for 6-DOF joint control of the PAROL6 desktop robot arm, with modular environment wrappers and a sim-to-real transfer plan built on domain randomization.",

    "proj2.stamp": "Archive",
    "proj2.date": "Aug 2019 – Aug 2021 · Founder",
    "proj2.title": "Thirty Students, Four Countries, One Sun",
    "proj2.body": "Before the robots, renewable energy: LEAP, a student environmental initiative — thirty students in four countries putting solar panels on school roofs, and €3,000 crowdfunded for lake-restoration projects together with the Rotary Club and the IIT Alumni Association.",

    "pp.title": "In the Pipeline — Coming Editions",
    "pp.sub": "Four robotics-simulation builds, scheduled for print",
    "pp.stamp": "Planned",
    "pp.note.label": "Editor’s note:",

    "pp1.date": "Q3 2026 · ~10 weeks",
    "pp1.title": "PAROL6 Grasp Lab — Sim-to-Real Pick & Place",
    "pp1.body": "A complete manipulation pipeline for the PAROL6 desktop arm: URDF modeling, motion planning with MoveIt2 on ROS 2, and a reinforcement-learning grasp policy trained in NVIDIA Isaac Lab with domain randomization — benchmarked against the classical planner before a staged sim-to-real transfer. Builds directly on the from-scratch PPO work above.",
    "pp1.note": "Manipulation plus sim-to-real is the single most requested portfolio piece in robotics-simulation interviews — and continuing an existing project shows follow-through.",

    "pp2.date": "Q4 2026 · ~12 weeks",
    "pp2.title": "Aisle Nine — Autonomous Warehouse Navigation in Isaac Sim",
    "pp2.body": "A differential-drive mobile robot navigating a photorealistic warehouse in NVIDIA Isaac Sim: Nav2 with custom behavior trees, costmap tuning for dynamic obstacles (forklifts, pedestrians), and fused 2D-lidar + depth-camera perception. Ships with reproducible benchmark scenarios — success rate, time-to-goal — and Docker-based CI.",
    "pp2.note": "Nav2 plus Isaac Sim mirrors the exact production stack of warehouse-robotics teams across the US and EU; metrics and CI make it read like industry work, not a tutorial.",

    "pp3.date": "Q1 2027 · ~8 weeks",
    "pp3.title": "FuseKF — Sensor-Fusion Localization in Modern C++",
    "pp3.body": "An Extended and an Unscented Kalman filter written from first principles in modern C++ as ROS 2 nodes, fusing wheel odometry, IMU and GPS. Validated in Gazebo and on recorded rosbags, benchmarked head-to-head against the standard robot_localization package — with RViz visualizations and unit-tested math.",
    "pp3.note": "From-scratch state estimation in C++ answers the two questions every robotics interviewer asks: can you do the math, and can you write production C++?",

    "pp4.date": "Q2 2027 · ~8 weeks",
    "pp4.title": "SynthSet — Synthetic Training Data with Isaac Sim Replicator",
    "pp4.body": "A domain-randomized synthetic-data factory built on Isaac Sim Replicator: procedurally varied lighting, textures and camera poses generate labeled datasets for a YOLO detector, deployed as a real-time ROS 2 perception node. The headline experiment quantifies the synthetic-to-real gap against a hand-labeled validation set — a continuation of the drone-imagery YOLO work for the City of Hamburg above.",
    "pp4.note": "Synthetic data is one of the fastest-growing line items in robotics budgets; pairing it with real YOLO experience from a city government makes a rare, credible story.",

    "edu.title": "The Record — Education",
    "edu1.degree": "B.Sc. Engineering Sciences",
    "edu1.school": "Hamburg University of Technology (TUHH)",
    "edu1.meta": "Oct 2022 – present · current grade 2.4",
    "edu2.degree": "International Baccalaureate Diploma",
    "edu2.school": "The International School Bangalore",
    "edu2.meta": "Aug 2019 – Jun 2021 · German grade equivalent 2.1",

    "contact.title": "Letters to the Editor",
    "contact.pitch": "Hiring for robotics simulation? The editor responds within one business day.",
    "contact.colophon": "Das Portfolio is published continuously at dynotic.de. Set in Playfair Display & Inter. Printed in your browser; no trees were harmed. © 2026 Anirban Dutta."
  },

  de: {
    "a11y.skip": "Zum Inhalt springen",

    "ticker.text": "EILMELDUNG — Roboter probt Triebwerks-OP in der Simulation +++ PPO-Agent balanciert Pendel nach 2 Mio. Schritten +++ Hamburgs Bushaltestellen werden jetzt in VR geplant +++ YOLO-Modell erkennt Autos aus der Luft +++ Student behauptet, C++ und Python könnten friedlich koexistieren +++ Solaranlagen installiert, Planet minimal kühler +++ ",

    "m.location": "Hamburg, Deutschland",
    "m.tagline": "„Alle Zeilen Code, die druckreif sind“",
    "m.price": "Preis: kostenlos",

    "nav.editorial": "Leitartikel",
    "nav.experience": "Berufserfahrung",
    "nav.projects": "Projekte",
    "nav.education": "Bildung",
    "nav.contact": "Leserbriefe",

    "book.prev": "← Vorherige Seite",
    "book.next": "Nächste Seite →",
    "book.t1": "Titelseite",
    "book.t2": "Berufserfahrung",
    "book.t3": "Projekte",
    "book.t4": "Bildung & Leserbriefe",

    "hero.kicker": "Die Titelgeschichte",
    "hero.headline": "Notizen zu Maschinen in Bewegung",
    "hero.deck": "Robotik in der Simulation, Stadtinfrastruktur in XR, gelegentlich eine Solaranlage — leise gebaut in Hamburg.",
    "hero.byline": "Von ANIRBAN DUTTA — Ressort Robotik, Hamburg",

    "ed.kicker": "In eigener Sache",
    "ed.title": "Die Arbeit soll zuerst sprechen",
    "ed.p1": "HAMBURG — Ich studiere Ingenieurwissenschaften an der TUHH und verbringe die meiste Zeit mit Software, die auf die physische Welt trifft: eine Policy, die ein Gelenk bewegt, ein Modell, das ein Drohnenbild liest, eine Pipeline, die hilft, ein Triebwerk am Fliegen zu halten. Das meiste davon ist Simulation — die geduldige Arbeit, Dinge tausendmal günstig scheitern zu lassen, bevor sie ein einziges Mal teuer scheitern dürfen.",
    "ed.p2": "Diese Seite ist wie eine Zeitung gesetzt, damit die Arbeit die Geschichte trägt; die Abschnitte unten enthalten die Stationen, die Projekte und die Werkzeuge — und sagen es besser, als ich es könnte. Was mit Solaranlagen auf Schuldächern begann, geht mit Roboterarmen weiter; der Faden ist derselbe: ein System von Grund auf verstehen und dann etwas Reales bauen. Ich suche Arbeit in der Robotik-Simulation.",
    "ed.figcaption": "Abb. 1 — Ein Roboterarm in zwölf Schattierungen aus Satzzeichen. Nach a1k0ns rotierendem Donut.",
    "ed.figalt": "Animierte ASCII-Darstellung eines rotierenden Roboterarms mit beweglichem Greifer",

    "sb.title": "Fähigkeiten im Überblick",
    "sb.prog": "Programmiersprachen",
    "sb.prog.note": "Kenntnisse: C#, Kotlin, JavaScript",
    "sb.ml": "ML & Robotik",
    "sb.tools": "Werkzeuge",
    "sb.lang": "Sprachen",
    "sb.lang.1": "Englisch (C2)",
    "sb.lang.2": "Deutsch (B1 passiv / A2 aktiv)",
    "sb.lang.3": "Mandarin (HSK 2) · Spanisch (A2) · Thailändisch (A1)",
    "sb.lang.4": "Muttersprachen: Bengalisch, Hindi, Tamilisch",
    "sb.weather.title": "Wettervorhersage",
    "sb.weather.body": "Vormittags vereinzelte Segfaults, nachmittags auflockernd. Compiler-Warnungen halten sich voraussichtlich bis zum Wochenende.",

    "exp.title": "Berufserfahrung",
    "exp.sub": "Reportagen aus der Praxis",

    "exp0.place": "HAMBURG",
    "exp0.dates": "Juni 2026 – heute",
    "exp0.headline": "Roboter lernen, Triebwerke von innen zu reparieren",
    "exp0.role": "Werkstudent, Robotik-Team — DLR-Institut für Instandhaltung und Modifikation, Hamburg · Projekt GreenMES",
    "exp0.p1": "GreenMES ist ein Verbundprojekt des DLR-Instituts für Instandhaltung und Modifikation, von Lufthansa Technik und dem Institut für Flugzeug-Produktionstechnik der TUHH: Verdichterschaufeln von Triebwerken werden im eingebauten Zustand repariert — ohne Demontage, ohne wochenlange Standzeiten.",
    "exp0.p2": "Schaufeln tief im Hochdruckverdichter sind nur durch wenige Zentimeter große Öffnungen erreichbar; das verlangt miniaturisierte Kinematiken — und viel Simulation. Mein Anteil: die robotischen Abläufe in NVIDIA Isaac Sim und ROS 2 aufbauen und validieren, bevor sie je ein Triebwerk berühren.",
    "exp0.link": "GreenMES — Projektseite ↗",

    "exp1.place": "HAMBURG",
    "exp1.dates": "Feb. 2026 – heute",
    "exp1.headline": "Molekulardynamik trifft Open Source an der TUHH",
    "exp1.role": "Wissenschaftliche Hilfskraft (HiWi), MAICoS — Molekulare Analyse für Grenzflächen- und Einschlusssysteme · 20 Std./Monat",
    "exp1.p1": "MAICoS ist ein an der TUHH entwickeltes Open-Source-Python-Toolkit für die Analyse von Molekulardynamik-Simulationen von Grenzflächen- und Einschlusssystemen. Die Arbeit hier: neue Analyse-Module und Simulations-Pipelines für die materialwissenschaftliche Forschung — öffentlich und peer-reviewt.",

    "exp2.place": "HAMBURG",
    "exp2.dates": "Juli 2024 – Sep. 2025",
    "exp2.headline": "Die Stadt, die ihre Bushaltestellen in Virtual Reality plant",
    "exp2.role": "Werkstudent, XR DigiLab — Landesbetrieb Straßen, Brücken und Gewässer (LSBG), Hamburg · 20 Std./Woche",
    "exp2.p1": "Vierzehn Monate Open-Source-Unity- und WebXR-Anwendungen für die Stadt Hamburg — darunter ein 3D-CAD-Editor für die Bushaltestellen-Planung auf Meta Quest 2 und Apple Vision Pro, entstanden im Rahmen der Hamburg-Takt-Initiative.",
    "exp2.p2": "Auf der Forschungsseite: YOLO-Modelle, trainiert auf Drohnenaufnahmen zur Fahrzeugklassifizierung für die Smart-Traffic-Forschung, und das Münchner Open-Source-Verkehrsportal DAVe, neu aufgebaut für die Digital-Twin-Datenschicht Hamburgs — inklusive Docker, Java, PostgreSQL und Keycloak.",
    "exp2.p3": "Dazu eine Indoor-Navigations-App in Unity mit AR Foundation und Cloud Anchors, die Besucher per SLAM-basierter räumlicher Verankerung durch öffentliche Gebäude führt.",

    "fold.label": "✂ — unter dem Falz — ",

    "proj.title": "Projekte",
    "proj.sub": "Veröffentlichte Arbeiten & kommende Ausgaben",

    "proj1.stamp": "Veröffentlicht",
    "proj1.date": "März 2026 · Grundlage der Bachelorarbeit",
    "proj1.title": "PPO, von Grund auf",
    "proj1.body": "PPO-Clip (Schulman et al., 2017), in reinem PyTorch implementiert für Gymnasiums Pendulum-v1, ohne RL-Frameworks — eine Übung darin, jedes bewegliche Teil zu verstehen. Die Architektur ist auf die 6-DOF-Gelenksteuerung des PAROL6-Desktop-Roboterarms ausgelegt, mit modularen Umgebungs-Wrappern und einem Sim-to-Real-Transferplan auf Basis von Domain Randomization.",

    "proj2.stamp": "Archiv",
    "proj2.date": "Aug. 2019 – Aug. 2021 · Gründer",
    "proj2.title": "Dreißig Schüler, vier Länder, eine Sonne",
    "proj2.body": "Vor den Robotern: erneuerbare Energie. LEAP, eine studentische Umweltinitiative — dreißig Schülerinnen und Schüler in vier Ländern, Solaranlagen auf Schuldächern und 3.000 € Crowdfunding für See-Renaturierungsprojekte, gemeinsam mit dem Rotary Club und der IIT Alumni Association.",

    "pp.title": "In der Pipeline — Kommende Ausgaben",
    "pp.sub": "Vier Robotik-Simulationsprojekte, zum Druck eingeplant",
    "pp.stamp": "Geplant",
    "pp.note.label": "Anmerkung der Redaktion:",

    "pp1.date": "Q3 2026 · ca. 10 Wochen",
    "pp1.title": "PAROL6 Grasp Lab — Sim-to-Real Pick & Place",
    "pp1.body": "Eine vollständige Manipulations-Pipeline für den PAROL6-Desktop-Roboterarm: URDF-Modellierung, Bewegungsplanung mit MoveIt2 auf ROS 2 und eine per Reinforcement Learning in NVIDIA Isaac Lab trainierte Greif-Policy mit Domain Randomization — verglichen mit dem klassischen Planer, bevor ein gestufter Sim-to-Real-Transfer folgt. Baut direkt auf der oben gezeigten PPO-Eigenimplementierung auf.",
    "pp1.note": "Manipulation plus Sim-to-Real ist das meistgefragte Portfolio-Thema in Interviews für Robotik-Simulation — und die Fortführung eines bestehenden Projekts zeigt Beharrlichkeit.",

    "pp2.date": "Q4 2026 · ca. 12 Wochen",
    "pp2.title": "Aisle Nine — Autonome Lagernavigation in Isaac Sim",
    "pp2.body": "Ein mobiler Roboter mit Differentialantrieb navigiert durch ein fotorealistisches Lager in NVIDIA Isaac Sim: Nav2 mit eigenen Behavior Trees, Costmap-Tuning für dynamische Hindernisse (Gabelstapler, Fußgänger) und fusionierte 2D-Lidar- und Tiefenkamera-Wahrnehmung. Inklusive reproduzierbarer Benchmark-Szenarien — Erfolgsquote, Zeit bis zum Ziel — und Docker-basierter CI.",
    "pp2.note": "Nav2 plus Isaac Sim entspricht exakt dem Produktions-Stack von Lagerrobotik-Teams in den USA und der EU; Metriken und CI lassen es wie Industriearbeit wirken, nicht wie ein Tutorial.",

    "pp3.date": "Q1 2027 · ca. 8 Wochen",
    "pp3.title": "FuseKF — Sensorfusion-Lokalisierung in modernem C++",
    "pp3.body": "Ein Extended und ein Unscented Kalman-Filter, von Grund auf in modernem C++ als ROS-2-Nodes geschrieben, fusionieren Radodometrie, IMU und GPS. Validiert in Gazebo und auf aufgezeichneten Rosbags, im direkten Vergleich mit dem Standardpaket robot_localization — mit RViz-Visualisierungen und unit-getesteter Mathematik.",
    "pp3.note": "Zustandsschätzung von Grund auf in C++ beantwortet die zwei Fragen, die jedes Robotik-Interview stellt: Beherrschen Sie die Mathematik, und schreiben Sie produktionsreifes C++?",

    "pp4.date": "Q2 2027 · ca. 8 Wochen",
    "pp4.title": "SynthSet — Synthetische Trainingsdaten mit Isaac Sim Replicator",
    "pp4.body": "Eine Fabrik für domain-randomisierte synthetische Daten auf Basis von Isaac Sim Replicator: prozedural variierte Beleuchtung, Texturen und Kameraposen erzeugen gelabelte Datensätze für einen YOLO-Detektor, ausgeliefert als Echtzeit-ROS-2-Wahrnehmungs-Node. Das Hauptexperiment quantifiziert die Synthetic-to-Real-Lücke gegen einen handgelabelten Validierungsdatensatz — eine Fortführung der oben beschriebenen YOLO-Arbeit mit Drohnenaufnahmen für die Stadt Hamburg.",
    "pp4.note": "Synthetische Daten gehören zu den am schnellsten wachsenden Budgetposten der Robotik; kombiniert mit echter YOLO-Erfahrung aus einer Stadtverwaltung ergibt das eine seltene, glaubwürdige Geschichte.",

    "edu.title": "Werdegang — Bildung",
    "edu1.degree": "B.Sc. Ingenieurwissenschaften",
    "edu1.school": "Technische Universität Hamburg (TUHH)",
    "edu1.meta": "Okt. 2022 – heute · Note bisher 2,4",
    "edu2.degree": "Internationales Abitur (IB Diploma)",
    "edu2.school": "The International School Bangalore",
    "edu2.meta": "Aug. 2019 – Juni 2021 · Note 2,1",

    "contact.title": "Leserbriefe",
    "contact.pitch": "Sie suchen Verstärkung in der Robotik-Simulation? Die Redaktion antwortet innerhalb eines Werktags.",
    "contact.colophon": "Das Portfolio erscheint fortlaufend auf dynotic.de. Gesetzt in Playfair Display & Inter. Gedruckt in Ihrem Browser; kein Baum kam zu Schaden. © 2026 Anirban Dutta."
  }
};
