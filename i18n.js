// ── Language switcher (English / Deutsch / 한국어) ─────────────────────
// The page ships in English. Every visible text node is looked up in the
// dictionary below by its English text (whitespace collapsed); a hit is swapped
// for the German [0] or Korean [1] version. Anything without an entry (names,
// paper titles, venues, tool names) stays as written. Text added later by
// script.js (updates, publications, "Read more" buttons) is picked up by a
// MutationObserver, so new content is translated automatically.
//
// To translate a new string, add:  "English text": ["Deutsch", "한국어"],
(function () {
  "use strict";

  const LANGS = {
    en: { short: "EN", html: "en", idx: -1 },
    de: { short: "DE", html: "de", idx: 0 },
    ko: { short: "KO", html: "ko", idx: 1 },
  };
  const STORAGE_KEY = "lang";

  const T = {
    // ── Navigation & hero ────────────────────────────────
    "Main navigation": ["Hauptnavigation", "메인 내비게이션"],
    "Toggle navigation": ["Navigation umschalten", "내비게이션 열기/닫기"],
    "Change language": ["Sprache ändern", "언어 변경"],
    "Back to top": ["Nach oben", "맨 위로"],
    "About": ["Über mich", "소개"],
    "Updates": ["Neuigkeiten", "소식"],
    "Research": ["Forschung", "연구"],
    "Experience": ["Erfahrung", "경력"],
    "Education": ["Ausbildung", "학력"],
    "Publications": ["Publikationen", "논문"],
    "Projects": ["Projekte", "프로젝트"],
    "Skills": ["Fähigkeiten", "기술"],
    "Awards": ["Auszeichnungen", "수상"],
    "Contact": ["Kontakt", "연락처"],
    "Hello, I am": ["Hallo, ich bin", "안녕하세요, 저는"],
    "PhD Student · Silicon Austria Labs / University of Innsbruck": [
      "Doktorand:in · Silicon Austria Labs / Universität Innsbruck",
      "박사과정 · Silicon Austria Labs / 인스브루크 대학교",
    ],
    "Deep learning researcher focused on efficient distributed learning, EdgeAI, and TinyML.": [
      "Deep-Learning-Forschung mit Schwerpunkt auf effizientem verteiltem Lernen, EdgeAI und TinyML.",
      "효율적인 분산 학습, EdgeAI, TinyML을 연구하는 딥러닝 연구자입니다.",
    ],
    "Email": ["E-Mail", "이메일"],

    // ── About ────────────────────────────────────────────
    "I am a PhD Student at": ["Ich promoviere bei", "저는"],
    "and the": ["und an der", "및"],
    "University of Innsbruck": ["Universität Innsbruck", "인스브루크 대학교"],
    ", Austria, where my doctoral research centres on full model-heterogeneous federated learning methods for edge platforms. My work sits at the intersection of efficient machine learning, embedded systems, and distributed intelligence — spanning neural network quantization, pruning, knowledge distillation, and federated learning tailored to resource-constrained hardware.": [
      ", Österreich, wo sich meine Doktorarbeit auf vollständig modellheterogene Federated-Learning-Methoden für Edge-Plattformen konzentriert. Meine Arbeit liegt an der Schnittstelle von effizientem maschinellem Lernen, eingebetteten Systemen und verteilter Intelligenz — von Quantisierung und Pruning neuronaler Netze über Knowledge Distillation bis hin zu Federated Learning, zugeschnitten auf ressourcenbeschränkte Hardware.",
      "(오스트리아)에서 박사과정을 밟고 있으며, 박사 연구는 엣지 플랫폼을 위한 완전 모델 이종(heterogeneous) 연합학습 방법론에 초점을 두고 있습니다. 제 연구는 효율적인 머신러닝, 임베디드 시스템, 분산 지능의 접점에 있으며, 신경망 양자화, 가지치기, 지식 증류, 그리고 자원이 제한된 하드웨어에 맞춘 연합학습을 아우릅니다.",
    ],
    "Prior to my PhD, I worked as an AI Researcher at": [
      "Vor meiner Promotion arbeitete ich als KI-Forscher:in bei",
      "박사과정 이전에는 AI 연구원으로",
    ],
    "in Seoul, collaborating with Hyundai-Mobis and KIA on end-to-end deep learning pipelines for automotive applications including Driver Monitoring Systems and In-Cabin Monitoring Systems. This industry experience gave me hands-on expertise in hardware-software co-design and the deployment of optimised models on embedded platforms such as NVIDIA Jetson, Texas Instruments TDA4X, and HAILO. Earlier, as a Graduate Research Assistant at": [
      "in Seoul und arbeitete mit Hyundai-Mobis und KIA an durchgängigen Deep-Learning-Pipelines für Automobilanwendungen, darunter Fahrerüberwachungssysteme und Innenraum-Überwachungssysteme. Diese Industrieerfahrung verschaffte mir praktische Expertise im Hardware-Software-Co-Design und im Einsatz optimierter Modelle auf eingebetteten Plattformen wie NVIDIA Jetson, Texas Instruments TDA4X und HAILO. Zuvor war ich als wissenschaftliche Hilfskraft am",
      "서울에서 근무하며 현대모비스, 기아와 협력하여 운전자 모니터링 시스템(DMS)과 실내 모니터링 시스템(ICMS) 등 자동차 애플리케이션을 위한 엔드투엔드 딥러닝 파이프라인을 개발했습니다. 이 경험을 통해 하드웨어-소프트웨어 공동 설계와, NVIDIA Jetson, Texas Instruments TDA4X, HAILO와 같은 임베디드 플랫폼에서의 최적화된 모델 배포에 대한 실무 전문성을 쌓았습니다. 그 이전에는 가천대학교",
    ],
    ", Gachon University, I conducted foundational research on TinyML, publishing peer-reviewed work on CNN quantization and efficient inference on ARM Cortex-M microcontrollers.": [
      ", Gachon University, tätig und betrieb Grundlagenforschung zu TinyML. Dabei veröffentlichte ich begutachtete Arbeiten zur CNN-Quantisierung und zu effizienter Inferenz auf ARM-Cortex-M-Mikrocontrollern.",
      "의 대학원 연구조교로서 TinyML 기초 연구를 수행했고, ARM Cortex-M 마이크로컨트롤러에서의 CNN 양자화와 효율적인 추론에 관한 동료 심사 논문을 발표했습니다.",
    ],
    "More": ["Mehr", "더 보기"],
    "Less": ["Weniger", "접기"],
    "Position": ["Position", "직위"],
    "PhD Student / Junior Scientist": ["Doktorand:in / Junior Scientist", "박사과정 / 주니어 연구원"],
    "Affiliation": ["Zugehörigkeit", "소속"],
    "Doctoral programme": ["Doktoratsprogramm", "박사 프로그램"],
    "CRYSTALLINE cofunded by Marie Skłodowska-Curie Action": [
      "CRYSTALLINE, kofinanziert durch die Marie-Skłodowska-Curie-Maßnahme",
      "Marie Skłodowska-Curie Action 공동 지원 CRYSTALLINE",
    ],

    // ── Latest updates ───────────────────────────────────
    "Latest Updates": ["Aktuelle Neuigkeiten", "최신 소식"],
    "Poster presentation at the IEEE International Conference on Image Processing (ICIP) 2026 for YawDD+: Frame-level Annotations for Accurate Yawn Prediction.": [
      "Posterpräsentation auf der IEEE International Conference on Image Processing (ICIP) 2026 zu YawDD+: Frame-level Annotations for Accurate Yawn Prediction.",
      "IEEE International Conference on Image Processing (ICIP) 2026에서 YawDD+: Frame-level Annotations for Accurate Yawn Prediction 포스터 발표.",
    ],
    "Poster presentation at the 28th International Conference on Pattern Recognition (ICPR) 2026 for FedADAS: Communication-Efficient Federated Distillation for On-Device Driver Yawn Recognition in Vehicular Networks.": [
      "Posterpräsentation auf der 28. International Conference on Pattern Recognition (ICPR) 2026 zu FedADAS: Communication-Efficient Federated Distillation for On-Device Driver Yawn Recognition in Vehicular Networks.",
      "제28회 International Conference on Pattern Recognition (ICPR) 2026에서 FedADAS: Communication-Efficient Federated Distillation for On-Device Driver Yawn Recognition in Vehicular Networks 포스터 발표.",
    ],
    "Paper accepted at ICIP 2026 conference, YawDD+: Frame-level Annotations for Accurate Yawn Prediction.": [
      "Paper bei der ICIP 2026 angenommen: YawDD+: Frame-level Annotations for Accurate Yawn Prediction.",
      "ICIP 2026 학회에 논문 채택: YawDD+: Frame-level Annotations for Accurate Yawn Prediction.",
    ],
    "Paper accepted at ICPR 2026 conference, FedADAS: Communication-Efficient Federated Distillation for On-Device Driver Yawn Recognition in Vehicular Networks.": [
      "Paper bei der ICPR 2026 angenommen: FedADAS: Communication-Efficient Federated Distillation for On-Device Driver Yawn Recognition in Vehicular Networks.",
      "ICPR 2026 학회에 논문 채택: FedADAS: Communication-Efficient Federated Distillation for On-Device Driver Yawn Recognition in Vehicular Networks.",
    ],
    "Presentating my paper \"Federated Distillation on Edge Devices: Efficient Client-Side Filtering for Non-IID Data\" at FLTA 2025, Dubrovnik, Croatia.": [
      "Präsentation meines Papers „Federated Distillation on Edge Devices: Efficient Client-Side Filtering for Non-IID Data“ auf der FLTA 2025 in Dubrovnik, Kroatien.",
      "크로아티아 두브로브니크 FLTA 2025에서 논문 \"Federated Distillation on Edge Devices: Efficient Client-Side Filtering for Non-IID Data\" 발표.",
    ],
    "Presentation on the topic \"Collaborative Learning on the Edge\" at the annual SAL-DC Summit, 2025.": [
      "Vortrag zum Thema „Collaborative Learning on the Edge“ beim jährlichen SAL-DC Summit 2025.",
      "2025년 연례 SAL-DC Summit에서 \"Collaborative Learning on the Edge\" 주제로 발표.",
    ],
    "Paper accepted at FLTA conference, Federated Distillation on Edge Devices: Efficient Client-Side Filtering for Non-IID Data.": [
      "Paper bei der FLTA-Konferenz angenommen: Federated Distillation on Edge Devices: Efficient Client-Side Filtering for Non-IID Data.",
      "FLTA 학회에 논문 채택: Federated Distillation on Edge Devices: Efficient Client-Side Filtering for Non-IID Data.",
    ],
    "Joined Silicon Austria Labs, GmbH as a PhD Student, Graz, Austria.": [
      "Eintritt bei Silicon Austria Labs, GmbH als Doktorand:in, Graz, Österreich.",
      "오스트리아 그라츠의 Silicon Austria Labs, GmbH에 박사과정 학생으로 입사.",
    ],
    "Joined DeltaX Co., Ltd. as an AI researcher, Seoul, South Korea.": [
      "Eintritt bei DeltaX Co., Ltd. als KI-Forscher:in, Seoul, Südkorea.",
      "대한민국 서울의 DeltaX Co., Ltd.에 AI 연구원으로 입사.",
    ],
    "Graduated in M.S Computer Engineering from Gachon University, Global Campus, South Korea.": [
      "Master-Abschluss (M.S.) in Computer Engineering an der Gachon University, Global Campus, Südkorea.",
      "가천대학교 글로벌캠퍼스(대한민국)에서 컴퓨터공학 석사(M.S.) 학위 취득.",
    ],
    "Successfully defended my Masters thesis on, TinyML: Efficient Quantization and Deployment of Deep Neural Networks for Embedded IoT Applications, at Gachon University, Global Campus, South Korea.": [
      "Masterarbeit zum Thema TinyML: Efficient Quantization and Deployment of Deep Neural Networks for Embedded IoT Applications an der Gachon University, Global Campus, Südkorea, erfolgreich verteidigt.",
      "가천대학교 글로벌캠퍼스(대한민국)에서 석사 학위논문 TinyML: Efficient Quantization and Deployment of Deep Neural Networks for Embedded IoT Applications 심사 통과.",
    ],
    "Paper accepted at NeurIPS workshop, MLOps: Open Challenges from Hardware and Software Perspective in TinyML Devices.": [
      "Paper beim NeurIPS-Workshop angenommen: MLOps: Open Challenges from Hardware and Software Perspective in TinyML Devices.",
      "NeurIPS 워크숍에 논문 채택: MLOps: Open Challenges from Hardware and Software Perspective in TinyML Devices.",
    ],
    "Paper accepted at IEEE Transaction on Circuit and Systems II - Express Briefs, Low Latency Implementations of CNN for Resource-Constrained IoT Devices.": [
      "Paper bei IEEE Transactions on Circuits and Systems II – Express Briefs angenommen: Low Latency Implementations of CNN for Resource-Constrained IoT Devices.",
      "IEEE Transactions on Circuits and Systems II – Express Briefs에 논문 채택: Low Latency Implementations of CNN for Resource-Constrained IoT Devices.",
    ],
    "Joined as a Graduate Research Assistant in Information Security and Machine Learning Lab, and started M.S in Computer Engineering, Gachon university, South Korea": [
      "Eintritt als wissenschaftliche Hilfskraft im Information Security and Machine Learning Lab und Beginn des Master-Studiums (M.S.) in Computer Engineering an der Gachon University, Südkorea.",
      "정보보안 및 머신러닝 연구실(ISML Lab)에 대학원 연구조교로 합류하여 가천대학교(대한민국) 컴퓨터공학 석사과정 시작.",
    ],
    "Graduated in B.Sc Electrical Engineering from University of Engineering and Technology, Taxila, Pakistan.": [
      "Bachelor-Abschluss (B.Sc.) in Electrical Engineering an der University of Engineering and Technology, Taxila, Pakistan.",
      "파키스탄 탁실라의 University of Engineering and Technology에서 전기공학 학사(B.Sc.) 학위 취득.",
    ],

    // ── Research interests ───────────────────────────────
    "Research Interests": ["Forschungsinteressen", "연구 관심 분야"],
    "Deploying intelligent models directly on edge devices with minimal latency and power consumption.": [
      "Intelligente Modelle direkt auf Edge-Geräten einsetzen – mit minimaler Latenz und minimalem Energieverbrauch.",
      "지연 시간과 전력 소모를 최소화하면서 지능형 모델을 엣지 디바이스에서 직접 구동합니다.",
    ],
    "Running machine learning inference on microcontrollers and ultra-constrained embedded systems.": [
      "Machine-Learning-Inferenz auf Mikrocontrollern und extrem ressourcenbeschränkten eingebetteten Systemen.",
      "마이크로컨트롤러와 극도로 제한된 임베디드 시스템에서 머신러닝 추론을 수행합니다.",
    ],
    "Distributed Learning on Edge Devices": ["Verteiltes Lernen auf Edge-Geräten", "엣지 디바이스 분산 학습"],
    "Model-Heterogeneous Federated Learning, Knowledge Distillation, EdgeAI": [
      "Modellheterogenes Federated Learning, Knowledge Distillation, EdgeAI",
      "모델 이종 연합학습, 지식 증류, EdgeAI",
    ],

    // ── Experience ───────────────────────────────────────
    "Ph.D. Student": ["Doktorand:in", "박사과정 연구원"],
    "AI Researcher": ["KI-Forscher:in", "AI 연구원"],
    "Graduate Research Assistant": ["Wissenschaftliche Hilfskraft", "대학원 연구조교"],
    "Research Intern": ["Forschungspraktikum", "연구 인턴"],
    "· Graz, Austria": ["· Graz, Österreich", "· 오스트리아 그라츠"],
    "· Seoul, South Korea": ["· Seoul, Südkorea", "· 대한민국 서울"],
    "· South Korea": ["· Südkorea", "· 대한민국"],
    "QONCEPT LABS · Islamabad, Pakistan": ["QONCEPT LABS · Islamabad, Pakistan", "QONCEPT LABS · 파키스탄 이슬라마바드"],
    "Presented EdgeFD framework - A lightweight federated distillation framework for edge devices that beats SOTA frameworks.": [
      "EdgeFD-Framework vorgestellt – ein schlankes Federated-Distillation-Framework für Edge-Geräte, das SOTA-Frameworks übertrifft.",
      "EdgeFD 프레임워크 발표 – 최신(SOTA) 프레임워크를 능가하는 엣지 디바이스용 경량 연합 증류 프레임워크.",
    ],
    "Further conducting doctoral research on updated EdgeFD versions such as knowledge distillation without pretrained teacher model under severe non-IID scenarios.": [
      "Weiterführung der Doktorarbeit zu aktualisierten EdgeFD-Versionen, etwa Knowledge Distillation ohne vortrainiertes Lehrermodell unter stark Non-IID-Bedingungen.",
      "극심한 non-IID 환경에서 사전 학습된 교사 모델 없이 수행하는 지식 증류 등, EdgeFD 개선 버전에 대한 박사 연구를 이어가고 있습니다.",
    ],
    "Investigating federated distillation in automotive applications (DMS) and reinforcement learning.": [
      "Untersuchung von Federated Distillation in Automobilanwendungen (DMS) und im Reinforcement Learning.",
      "자동차 애플리케이션(DMS)과 강화학습 분야에서의 연합 증류를 연구하고 있습니다.",
    ],
    "Motivated to publish at high-ranked international conferences and journals.": [
      "Ziel ist die Veröffentlichung auf hochrangigen internationalen Konferenzen und in Fachzeitschriften.",
      "상위권 국제 학회 및 학술지에 논문을 게재하는 것을 목표로 합니다.",
    ],
    "Delivered end-to-end deep learning solutions for automotive AI in collaboration with Hyundai-Mobis and KIA, including Driver Monitoring Systems (DMS) and In-Cabin Monitoring Systems (ICMS).": [
      "Durchgängige Deep-Learning-Lösungen für Automotive-KI in Zusammenarbeit mit Hyundai-Mobis und KIA geliefert, darunter Fahrerüberwachungssysteme (DMS) und Innenraum-Überwachungssysteme (ICMS).",
      "현대모비스, 기아와 협력하여 운전자 모니터링 시스템(DMS)과 실내 모니터링 시스템(ICMS)을 포함한 자동차 AI용 엔드투엔드 딥러닝 솔루션을 구축했습니다.",
    ],
    "Designed and deployed hardware-software co-optimised models on NVIDIA Jetson, TI TDA4X ADAS chips, and HAILO accelerators.": [
      "Hardware-Software-optimierte Modelle für NVIDIA Jetson, TI-TDA4X-ADAS-Chips und HAILO-Beschleuniger entworfen und eingesetzt.",
      "NVIDIA Jetson, TI TDA4X ADAS 칩, HAILO 가속기에서 하드웨어-소프트웨어 공동 최적화 모델을 설계하고 배포했습니다.",
    ],
    "Built complete application deployment pipelines for computer vision solutions on embedded edge platforms.": [
      "Vollständige Deployment-Pipelines für Computer-Vision-Lösungen auf eingebetteten Edge-Plattformen aufgebaut.",
      "임베디드 엣지 플랫폼에서 컴퓨터 비전 솔루션을 위한 전체 애플리케이션 배포 파이프라인을 구축했습니다.",
    ],
    "Applied model compression techniques (quantization, pruning) to meet strict latency and memory budgets, and developed efficient inference pipelines using Python multi-threading and multiprocessing for real-time performance.": [
      "Modellkomprimierung (Quantisierung, Pruning) eingesetzt, um strenge Latenz- und Speicherbudgets einzuhalten, und effiziente Inferenz-Pipelines mit Python-Multithreading und -Multiprocessing für Echtzeitleistung entwickelt.",
      "엄격한 지연 시간 및 메모리 제약을 맞추기 위해 모델 압축 기법(양자화, 가지치기)을 적용하고, 실시간 성능을 위해 Python 멀티스레딩·멀티프로세싱 기반의 효율적인 추론 파이프라인을 개발했습니다.",
    ],
    "Researched TinyML with a focus on quantization and pruning of CNNs for image classification and object detection.": [
      "TinyML erforscht, mit Schwerpunkt auf Quantisierung und Pruning von CNNs für Bildklassifikation und Objekterkennung.",
      "이미지 분류와 객체 탐지를 위한 CNN의 양자화 및 가지치기를 중심으로 TinyML을 연구했습니다.",
    ],
    "Deployed deep neural networks on ARM Cortex-M processors using CMSIS-NN and CMix-NN libraries.": [
      "Tiefe neuronale Netze mit den Bibliotheken CMSIS-NN und CMix-NN auf ARM-Cortex-M-Prozessoren eingesetzt.",
      "CMSIS-NN 및 CMix-NN 라이브러리를 사용해 ARM Cortex-M 프로세서에 심층 신경망을 배포했습니다.",
    ],
    "Published peer-reviewed journal and conference papers on efficient DNN deployment for resource-constrained IoT devices.": [
      "Begutachtete Zeitschriften- und Konferenzbeiträge zum effizienten DNN-Einsatz auf ressourcenbeschränkten IoT-Geräten veröffentlicht.",
      "자원이 제한된 IoT 기기를 위한 효율적인 DNN 배포에 관한 동료 심사 학술지 및 학회 논문을 발표했습니다.",
    ],
    "Developed and benchmarked optimised quantization libraries targeting the STM32H7 microcontroller.": [
      "Optimierte Quantisierungsbibliotheken für den Mikrocontroller STM32H7 entwickelt und bewertet.",
      "STM32H7 마이크로컨트롤러를 대상으로 최적화된 양자화 라이브러리를 개발하고 벤치마크했습니다.",
    ],
    "Surveyed state-of-the-art research in Natural Language Processing and Large Language Models.": [
      "Aktuellen Forschungsstand in Natural Language Processing und Large Language Models untersucht.",
      "자연어 처리와 대규모 언어 모델 분야의 최신 연구를 조사했습니다.",
    ],
    "Compiled and presented a comprehensive literature review on ongoing LLM research directions.": [
      "Eine umfassende Literaturübersicht zu aktuellen LLM-Forschungsrichtungen erstellt und präsentiert.",
      "진행 중인 LLM 연구 동향에 대한 종합 문헌 조사를 작성하고 발표했습니다.",
    ],
    "Federated Learning & Distillation": ["Federated Learning & Distillation", "연합학습 및 증류"],
    "Federated Learning": ["Federated Learning", "연합학습"],
    "Knowledge Distillation": ["Knowledge Distillation", "지식 증류"],
    "Reinforcement Learning": ["Reinforcement Learning", "강화학습"],
    "Computer Vision": ["Computer Vision", "컴퓨터 비전"],
    "Driver Monitoring Systems": ["Fahrerüberwachungssysteme", "운전자 모니터링 시스템"],
    "In-Cabin Monitoring Systems": ["Innenraum-Überwachungssysteme", "실내 모니터링 시스템"],
    "Model Compression": ["Modellkomprimierung", "모델 압축"],
    "Quantization": ["Quantisierung", "양자화"],
    "Deep Learning": ["Deep Learning", "딥러닝"],

    // ── Education ────────────────────────────────────────
    "Ph.D. in Computer Science": ["Promotion in Informatik (Ph.D.)", "컴퓨터과학 박사 (Ph.D.)"],
    "M.S. Computer Engineering": ["M.S. Computer Engineering", "컴퓨터공학 석사 (M.S.)"],
    "B.S. Electrical Engineering": ["B.S. Electrical Engineering", "전기공학 학사 (B.S.)"],
    "University of Innsbruck · Austria": ["Universität Innsbruck · Österreich", "인스브루크 대학교 · 오스트리아"],
    "Gachon University · Republic of Korea": ["Gachon University · Republik Korea", "가천대학교 · 대한민국"],
    "University of Engineering & Technology (UET) · Taxila, Pakistan": [
      "University of Engineering & Technology (UET) · Taxila, Pakistan",
      "UET(University of Engineering & Technology) · 파키스탄 탁실라",
    ],
    "Thesis:": ["Dissertation:", "학위논문:"],
    "CGPA: 4.19 / 4.5 (93.25%) · Graduated with Best Paper Award": [
      "CGPA: 4,19 / 4,5 (93,25 %) · Abschluss mit Best Paper Award",
      "CGPA: 4.19 / 4.5 (93.25%) · 우수 논문상과 함께 졸업",
    ],
    "CGPA: 3.53 / 4.0 (88.25%) · Graduated with Distinction": [
      "CGPA: 3,53 / 4,0 (88,25 %) · Abschluss mit Auszeichnung",
      "CGPA: 3.53 / 4.0 (88.25%) · 우등 졸업",
    ],
    "Supervisor:": ["Betreuung:", "지도교수:"],
    "Co-supervisor:": ["Zweitbetreuung:", "공동 지도교수:"],

    // ── Publications & patent ────────────────────────────
    "Journal Articles": ["Zeitschriftenartikel", "학술지 논문"],
    "Conference Papers": ["Konferenzbeiträge", "학회 논문"],
    "Workshops": ["Workshops", "워크숍"],
    "Paper": ["Paper", "논문"],
    "Code": ["Code", "코드"],
    "Poster": ["Poster", "포스터"],
    "PPT": ["Präsentation", "발표 자료"],
    "Patent": ["Patent", "특허"],
    "Korean Patent Application No. 1020230032595 · Filed 13 March 2023": [
      "Koreanische Patentanmeldung Nr. 1020230032595 · Eingereicht am 13. März 2023",
      "한국 특허출원 제1020230032595호 · 2023년 3월 13일 출원",
    ],

    // ── Projects ─────────────────────────────────────────
    "Research Projects": ["Forschungsprojekte", "연구 프로젝트"],
    "Funded from Horizon Europe’s Excellent Science programme under the Marie Skłodowska-Curie COFUND Action, grant agreement No: 101126571.": [
      "Gefördert aus dem Programm „Excellent Science“ von Horizon Europe im Rahmen der Marie-Skłodowska-Curie-COFUND-Maßnahme, Finanzhilfevereinbarung Nr. 101126571.",
      "Horizon Europe ‘Excellent Science’ 프로그램의 Marie Skłodowska-Curie COFUND Action 지원(보조금 협약 번호 101126571).",
    ],
    "For a duration of 4 years, with the expectation of gaining a PhD at the end of this period.": [
      "Laufzeit von 4 Jahren, mit dem Ziel, am Ende der Laufzeit den Doktortitel zu erlangen.",
      "기간은 4년이며, 종료 시점에 박사 학위 취득을 목표로 합니다.",
    ],
    "Successful admission to the PhD program of the partner university and to the SAL-DC required.": [
      "Voraussetzung ist die erfolgreiche Zulassung zum Doktoratsstudium der Partneruniversität und zum SAL-DC.",
      "파트너 대학의 박사 과정 및 SAL-DC 입학 승인이 필요합니다.",
    ],
    "Conducting research in edge-oriented model-agnostic distributed learning under severe non-IID conditions.": [
      "Forschung zu edge-orientiertem, modellagnostischem verteiltem Lernen unter stark Non-IID-Bedingungen.",
      "극심한 non-IID 조건에서 엣지 지향 모델 비종속(model-agnostic) 분산 학습을 연구합니다.",
    ],
    "Austrian Research Promotion Agency (FFG)": ["Österreichische Forschungsförderungsgesellschaft (FFG)", "오스트리아 연구진흥청(FFG)"],
    "Edge AI-based Decentralized Storage Optimization for Smart Energy Networks": [
      "Edge-AI-basierte dezentrale Speicheroptimierung für intelligente Energienetze",
      "스마트 에너지 네트워크를 위한 엣지 AI 기반 분산 저장 최적화",
    ],
    "Conducting research on mulit-site federated learning for smart energy management at virtual power plants.": [
      "Forschung zu Multi-Site-Federated-Learning für intelligentes Energiemanagement in virtuellen Kraftwerken.",
      "가상 발전소의 스마트 에너지 관리를 위한 다중 사이트 연합학습을 연구합니다.",
    ],
    "Ablation study on existing federated learning algorithms for home energy management systems.": [
      "Ablationsstudie zu bestehenden Federated-Learning-Algorithmen für Heimenergiemanagementsysteme.",
      "가정용 에너지 관리 시스템을 위한 기존 연합학습 알고리즘의 ablation 연구를 수행합니다.",
    ],
    "Exploring the applicability of federated distillation for home energy management systems.": [
      "Untersuchung der Anwendbarkeit von Federated Distillation für Heimenergiemanagementsysteme.",
      "가정용 에너지 관리 시스템에 대한 연합 증류의 적용 가능성을 탐구합니다.",
    ],
    "BK21 FOUR — Ministry of Education, Republic of Korea": [
      "BK21 FOUR — Bildungsministerium der Republik Korea",
      "BK21 FOUR — 대한민국 교육부",
    ],
    "Fast, Advanced, Secure and Transaction Artificial Intelligence Convergence": [
      "Fast, Advanced, Secure and Transaction Artificial Intelligence Convergence",
      "Fast, Advanced, Secure and Transaction Artificial Intelligence Convergence",
    ],
    "Surveyed edge-based lightweight deep learning model deployment strategies.": [
      "Strategien zum Einsatz schlanker Deep-Learning-Modelle auf Edge-Geräten untersucht.",
      "엣지 기반 경량 딥러닝 모델 배포 전략을 조사했습니다.",
    ],
    "Proposed and experimentally validated novel optimisation techniques to reduce DNN inference latency on edge hardware.": [
      "Neue Optimierungsverfahren zur Reduzierung der DNN-Inferenzlatenz auf Edge-Hardware vorgeschlagen und experimentell validiert.",
      "엣지 하드웨어에서 DNN 추론 지연 시간을 줄이기 위한 새로운 최적화 기법을 제안하고 실험적으로 검증했습니다.",
    ],
    "Produced peer-reviewed publications in premium international journals.": [
      "Begutachtete Publikationen in renommierten internationalen Fachzeitschriften erarbeitet.",
      "저명 국제 학술지에 동료 심사 논문을 발표했습니다.",
    ],
    "Korean IITP International Collaboration Funding · Collaborator: University of Birmingham, UK": [
      "Koreanische IITP-Förderung für internationale Zusammenarbeit · Kooperationspartner: University of Birmingham, UK",
      "한국 IITP 국제협력 지원 · 협력 기관: 영국 버밍엄 대학교",
    ],
    "Efficient Quantization Techniques for Deep Learning in Embedded Systems": [
      "Effiziente Quantisierungsverfahren für Deep Learning in eingebetteten Systemen",
      "임베디드 시스템 딥러닝을 위한 효율적인 양자화 기법",
    ],
    "Identified and characterised suitable microcontroller platforms for on-device DNN inference.": [
      "Geeignete Mikrocontroller-Plattformen für DNN-Inferenz auf dem Gerät identifiziert und charakterisiert.",
      "온디바이스 DNN 추론에 적합한 마이크로컨트롤러 플랫폼을 식별하고 특성을 분석했습니다.",
    ],
    "Implemented and benchmarked a baseline quantization framework optimised for the STM32H7 MCU.": [
      "Ein auf den STM32H7-MCU optimiertes Basis-Quantisierungs-Framework implementiert und bewertet.",
      "STM32H7 MCU에 최적화된 기준 양자화 프레임워크를 구현하고 벤치마크했습니다.",
    ],
    "Extended CMSIS-NN and CMix-NN libraries to better exploit STM32H7 hardware resources for accelerated inference, and published a peer-reviewed article in IEEE TCAS-II journal.": [
      "CMSIS-NN- und CMix-NN-Bibliotheken erweitert, um die STM32H7-Hardwareressourcen für beschleunigte Inferenz besser zu nutzen, und einen begutachteten Artikel in IEEE TCAS-II veröffentlicht.",
      "가속 추론을 위해 STM32H7 하드웨어 자원을 더 잘 활용하도록 CMSIS-NN 및 CMix-NN 라이브러리를 확장했고, 그 결과를 IEEE TCAS-II 학술지에 발표했습니다.",
    ],

    // ── Skills ───────────────────────────────────────────
    "Programming": ["Programmierung", "프로그래밍"],
    "AI Frameworks": ["KI-Frameworks", "AI 프레임워크"],
    "Hardware Platforms": ["Hardware-Plattformen", "하드웨어 플랫폼"],
    "Deployment & DevOps": ["Deployment & DevOps", "배포 및 DevOps"],
    "Collaboration Tools": ["Kollaborationstools", "협업 도구"],

    // ── Awards ───────────────────────────────────────────
    "Honours & Awards": ["Ehrungen & Auszeichnungen", "수상 및 영예"],
    "SAL Doctoral College": ["SAL Doctoral College", "SAL 박사 칼리지"],
    "Fully-funded doctoral scholarship under MSCA-COFUND Action, grant agreement No: 101126571.": [
      "Vollfinanziertes Doktoratsstipendium im Rahmen der MSCA-COFUND-Maßnahme, Finanzhilfevereinbarung Nr. 101126571.",
      "MSCA-COFUND Action에 따른 전액 지원 박사 장학금(보조금 협약 번호 101126571).",
    ],
    "Best Paper Award": ["Best Paper Award", "우수 논문상"],
    "Gachon University": ["Gachon University", "가천대학교"],
    "Awarded for publication in": ["Verliehen für die Veröffentlichung in", "다음 학술지 논문 게재로 수상:"],
    "Global Scholarship": ["Global Scholarship", "글로벌 장학금"],
    "Fully-funded scholarship awarded by Gachon University, South Korea, for Master's in Computer Engineering.": [
      "Vollstipendium der Gachon University, Südkorea, für das Master-Studium in Computer Engineering.",
      "대한민국 가천대학교가 컴퓨터공학 석사과정 학생에게 수여한 전액 장학금.",
    ],
    "Bachelor's Degree with Distinction": ["Bachelor-Abschluss mit Auszeichnung", "우등 학사 학위"],
    "UET Taxila, Pakistan": ["UET Taxila, Pakistan", "UET 탁실라, 파키스탄"],
    "Graduated with distinction in Electrical Engineering with a CGPA of 3.53/4.0 (88.25%).": [
      "Abschluss in Electrical Engineering mit Auszeichnung und einem CGPA von 3,53/4,0 (88,25 %).",
      "전기공학 전공을 CGPA 3.53/4.0(88.25%)의 우등 성적으로 졸업.",
    ],
    "Ignite Grant (NGIRI)": ["Ignite Grant (NGIRI)", "Ignite 지원금 (NGIRI)"],
    "National Technology Fund, Pakistan": ["National Technology Fund, Pakistan", "파키스탄 국가기술기금"],
    "Received NGIRI funding from Ignite – National Technology Fund for the final-year project on Swarm Communication via MANETs.": [
      "NGIRI-Förderung von Ignite – National Technology Fund für das Abschlussprojekt zu Schwarmkommunikation über MANETs erhalten.",
      "MANET 기반 군집 통신에 관한 졸업 프로젝트로 Ignite – 국가기술기금의 NGIRI 지원을 받았습니다.",
    ],

    // ── Leadership ───────────────────────────────────────
    "Leadership & Service": ["Führung & Engagement", "리더십 및 봉사"],
    "Student Head · SAL-DC Student Board": ["Leitung der Studierendenvertretung · SAL-DC Student Board", "학생 대표 · SAL-DC 학생 위원회"],
    "Silicon Austria Labs, Doctoral College": ["Silicon Austria Labs, Doctoral College", "Silicon Austria Labs, 박사 칼리지"],
    "Acting as the communication link between the SAL-DC Core Team and the SAL-DC student body.": [
      "Schnittstelle für die Kommunikation zwischen dem SAL-DC Core Team und den SAL-DC-Studierenden.",
      "SAL-DC 핵심 팀과 SAL-DC 학생 사이의 소통 창구 역할을 합니다.",
    ],
    "Organizing regular meetings (once per month) together with the student body and communicating any issues or topics raised to the Core Team, thereby representing the student body within the Core Team.": [
      "Organisation regelmäßiger Treffen (einmal pro Monat) mit den Studierenden und Weitergabe von Anliegen und Themen an das Core Team – und damit Vertretung der Studierenden im Core Team.",
      "학생들과 정기 모임(월 1회)을 주관하고 제기된 문제와 안건을 핵심 팀에 전달하여 핵심 팀 내에서 학생을 대표합니다.",
    ],
    "Organizing an “All Hands Students Meeting” twice per year.": [
      "Organisation eines „All Hands Students Meeting“ zweimal pro Jahr.",
      "연 2회 “All Hands Students Meeting”을 개최합니다.",
    ],
    "Chairperson": ["Vorsitz", "의장"],
    "Member": ["Mitglied", "회원"],
    "IEEE Sensors Council Student Branch Chapter": ["IEEE Sensors Council Student Branch Chapter", "IEEE Sensors Council 학생 지부"],
    "Gachon University · Seoul Section, Region 10": ["Gachon University · Seoul Section, Region 10", "가천대학교 · IEEE 서울 지부, Region 10"],
    "Organised and led invited talks, technical gatherings, mentoring activities, and networking programmes for the student branch community.": [
      "Gastvorträge, fachliche Treffen, Mentoring-Aktivitäten und Networking-Programme für die Studierendengruppe organisiert und geleitet.",
      "학생 지부 구성원을 위한 초청 강연, 기술 모임, 멘토링 활동, 네트워킹 프로그램을 기획하고 이끌었습니다.",
    ],
    "IEEE Student Branch": ["IEEE Student Branch", "IEEE 학생 지부"],
    "IEEE CASE Student Branch": ["IEEE CASE Student Branch", "IEEE CASE 학생 지부"],
    "Islamabad Section, Region 10 · General Secretary, Computer Science Society": [
      "Islamabad Section, Region 10 · Generalsekretär:in, Computer Science Society",
      "이슬라마바드 지부, Region 10 · 컴퓨터과학 학회 총무",
    ],

    // ── Contact, footer, PDF notice ──────────────────────
    "Interested in research collaboration? Feel free to reach out.": [
      "Interesse an einer Forschungskooperation? Melden Sie sich gerne.",
      "공동 연구에 관심이 있으신가요? 편하게 연락 주세요.",
    ],
    "Ahmed Mujtaba. All rights reserved.": ["Ahmed Mujtaba. Alle Rechte vorbehalten.", "Ahmed Mujtaba. 모든 권리 보유."],
    "Before you continue": ["Bevor Sie fortfahren", "계속하기 전에"],
    "Please include the citation before reusing any figures, data, or text from the content.": [
      "Bitte geben Sie die Quelle an, bevor Sie Abbildungen, Daten oder Texte aus diesem Inhalt weiterverwenden.",
      "이 자료의 그림, 데이터 또는 텍스트를 재사용하기 전에 반드시 출처를 표기해 주세요.",
    ],
    "Cancel": ["Abbrechen", "취소"],
    "Continue": ["Weiter", "계속"],
    "Download CV": ["CV herunterladen", "이력서 다운로드"],
    "Choose the language of your CV.": ["Wählen Sie die Sprache Ihres Lebenslaufs.", "이력서 언어를 선택해 주세요."],
    "Close": ["Schließen", "닫기"],
    "Connecting to the portfolio…": ["Verbindung zum Portfolio wird hergestellt …", "포트폴리오에 연결하는 중…"],
    "Fetching the latest content…": ["Aktuelle Inhalte werden geladen …", "최신 콘텐츠를 가져오는 중…"],
    "Fetching publications…": ["Publikationen werden geladen …", "논문 목록을 가져오는 중…"],
    "Reading the content…": ["Inhalte werden gelesen …", "콘텐츠를 읽는 중…"],
    "Translating into the selected language…": ["Übersetzung in die gewählte Sprache …", "선택한 언어로 번역하는 중…"],
    "Designing the CV layout…": ["CV-Layout wird erstellt …", "이력서 레이아웃을 구성하는 중…"],
    "Loading the photo…": ["Foto wird geladen …", "사진을 불러오는 중…"],
    "Your CV is ready. In the print dialog, choose “Save as PDF”.": [
      "Ihr CV ist fertig. Wählen Sie im Druckdialog „Als PDF speichern“.",
      "이력서가 준비되었습니다. 인쇄 창에서 “PDF로 저장”을 선택해 주세요.",
    ],
    "Something went wrong while preparing the CV. Please try again.": [
      "Beim Erstellen des CV ist ein Fehler aufgetreten. Bitte versuchen Sie es erneut.",
      "이력서를 만드는 중 문제가 발생했습니다. 다시 시도해 주세요.",
    ],
    "Read more": ["Mehr lesen", "더 읽기"],
    "Show less": ["Weniger anzeigen", "접기"],
  };

  // ── Dates: "Oct 2024 – Present", "February 2023", "Sept 2016 – Aug 2020" ──
  const MONTHS = {
    jan: ["Jan", "1월"], feb: ["Feb", "2월"], mar: ["Mär", "3월"], apr: ["Apr", "4월"],
    may: ["Mai", "5월"], jun: ["Jun", "6월"], jul: ["Jul", "7월"], aug: ["Aug", "8월"],
    sep: ["Sep", "9월"], oct: ["Okt", "10월"], nov: ["Nov", "11월"], dec: ["Dez", "12월"],
  };
  const MONTH_RE = "(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\\.?\\s+\\d{4}";
  const DATE_RE = new RegExp(`^${MONTH_RE}(?:\\s*[–-]\\s*(?:${MONTH_RE}|Present|present))?$`);
  const PART_RE = new RegExp(`(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\\.?\\s+(\\d{4})|Present|present`, "g");

  function translateDate(text, idx) {
    if (!DATE_RE.test(text)) return null;
    return text.replace(PART_RE, (m, mon, year) => {
      if (!mon) return idx === 0 ? "heute" : "현재";
      const name = MONTHS[mon.toLowerCase()][idx];
      return idx === 0 ? `${name} ${year}` : `${year}년 ${name}`;
    });
  }

  function translate(text, idx) {
    const m = text.match(/^(\s*)([\s\S]*?)(\s*)$/);
    const key = m[2].replace(/\s+/g, " ");
    if (!key) return text;
    const hit = T[key];
    const out = hit ? hit[idx] : translateDate(key, idx);
    return out ? m[1] + out + m[3] : text;
  }

  // ── Applying a language ──────────────────────────────
  const originals = new WeakMap();     // text node -> its English text
  const attrOriginals = new WeakMap(); // element   -> { aria-label: English }
  let lang = "en";

  function translateTextNode(node) {
    if (!originals.has(node)) originals.set(node, node.nodeValue);
    const orig = originals.get(node);
    const out = lang === "en" ? orig : translate(orig, LANGS[lang].idx);
    if (node.nodeValue !== out) node.nodeValue = out;
  }

  function translateSubtree(root) {
    if (root.nodeType === Node.TEXT_NODE) { translateTextNode(root); return; }
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let n = walker.nextNode(); n; n = walker.nextNode()) translateTextNode(n);
  }

  function translateAriaLabels() {
    document.querySelectorAll("[aria-label]").forEach(el => {
      let saved = attrOriginals.get(el);
      if (!saved) attrOriginals.set(el, (saved = el.getAttribute("aria-label")));
      el.setAttribute("aria-label", lang === "en" ? saved : translate(saved, LANGS[lang].idx));
    });
  }

  // Text inserted by script.js after load (updates, publications, buttons).
  new MutationObserver(mutations => {
    if (lang === "en") return;
    mutations.forEach(mu => mu.addedNodes.forEach(translateSubtree));
  }).observe(document.body, { childList: true, subtree: true });

  const langBtn     = document.getElementById("langBtn");
  const langMenu    = document.getElementById("langMenu");
  const langCurrent = document.getElementById("langCurrent");

  function setLang(next, persist) {
    if (!LANGS[next]) next = "en";
    lang = next;
    document.documentElement.lang = LANGS[next].html;
    translateSubtree(document.body);
    translateAriaLabels();
    if (langCurrent) langCurrent.textContent = LANGS[next].short;
    langMenu.querySelectorAll("[data-lang]").forEach(opt => {
      opt.setAttribute("aria-selected", String(opt.dataset.lang === next));
    });
    if (persist) {
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) { /* storage unavailable */ }
    }
  }

  // Used by cv.js to translate the CV it builds from freshly fetched content.
  window.siteI18n = {
    translateText: (text, code) => (code === "en" || !LANGS[code] ? text : translate(text, LANGS[code].idx)),
  };

  // ── Dropdown behaviour ───────────────────────────────
  function toggleMenu(open) {
    langMenu.hidden = !open;
    langBtn.setAttribute("aria-expanded", String(open));
  }

  langBtn.addEventListener("click", () => toggleMenu(langMenu.hidden));
  langMenu.addEventListener("click", e => {
    const opt = e.target.closest("[data-lang]");
    if (!opt) return;
    setLang(opt.dataset.lang, true);
    toggleMenu(false);
    langBtn.focus();
  });
  langMenu.addEventListener("keydown", e => {
    if ((e.key === "Enter" || e.key === " ") && e.target.dataset.lang) {
      e.preventDefault();
      e.target.click();
    }
  });
  document.addEventListener("click", e => {
    if (!langMenu.hidden && !e.target.closest("#langSwitch")) toggleMenu(false);
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && !langMenu.hidden) { toggleMenu(false); langBtn.focus(); }
  });

  let saved = "en";
  try { saved = localStorage.getItem(STORAGE_KEY) || "en"; } catch (e) { /* storage unavailable */ }
  setLang(saved, false);
})();
