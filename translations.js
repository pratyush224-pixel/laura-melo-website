
document.addEventListener("DOMContentLoaded", () => {

  const translations = [

    // NAVIGATION
    ["Day", "Día"],
    ["Night", "Noche"],
    ["About me", "Sobre mí"],
    ["Journal", "Diario"],

    // HERO SECTION
    ["Decide as yourself.",
     "Decide desde tu esencia."],

    ["I’m Laura, a psychologist. I use your natal chart, your Human Design and clinical hypnosis so you can make more aligned decisions, with clarity and without outside noise.",
     "Soy Laura, psicóloga. Utilizo tu carta natal, tu Diseño Humano y la hipnosis clínica para que puedas tomar decisiones más alineadas contigo, con claridad y sin ruido externo."],

    ["Decision Session", "Sesión de orientación"],

    ["15 minutes to find the right session for you.",
     "15 minutos para encontrar la sesión adecuada para ti."],

    ["Day · What already shows of you",
     "Día · Lo que ya se manifiesta en ti"],

    ["Night · What you can't see yet",
     "Noche · Lo que aún no puedes ver"],

    // WHAT BROUGHT YOU HERE
    ["What may have brought you here",
     "Lo que quizás te ha traído hasta aquí"],

    ["Maybe you don’t need more information. You need to hear yourself better.",
     "Quizás no necesitas más información. Necesitas escucharte mejor."],

    ["A big decision", "Una gran decisión"],

    ["A move, a job, a relationship, and you don’t know what your real answer is.",
     "Una mudanza, un trabajo, una relación, y no sabes cuál es tu verdadera respuesta."],

    ["The same pattern", "El mismo patrón"],

    ["You keep landing in the same place, even though you’ve tried everything from logic.",
     "Sigues llegando al mismo lugar, aunque hayas intentado resolverlo todo desde la lógica."],

    ["Too many voices", "Demasiadas voces"],

    ["Everyone has an opinion, and yours gets lost among other people’s expectations.",
     "Todo el mundo tiene una opinión, y la tuya se pierde entre las expectativas de los demás."],

    // DECISION SESSION
    ["The clearing in the forest",
     "El claro del bosque"],

    ["This is an orientation call only. No readings or clinical work will take place during this session.",
     "Esta es únicamente una llamada de orientación. Durante esta sesión no se realizarán lecturas ni intervenciones clínicas."],

    ["It is simply an opportunity for me to listen, understand where you are in your journey, explore what you are looking for, and recommend the most suitable path using the different tools and approaches I have developed over the years.",
     "Es simplemente una oportunidad para escucharte, comprender en qué momento de tu camino te encuentras, explorar lo que estás buscando y recomendarte el camino más adecuado utilizando las diferentes herramientas y enfoques que he desarrollado a lo largo de los años."],

    ["The range of approaches I can recommend may include tarot, chakra cleansing, crystal healing, pendulum work, couples readings, synastry readings, and many other modalities.",
     "Entre los enfoques que puedo recomendar se incluyen el tarot, la limpieza de chakras, la cristaloterapia, el trabajo con péndulo, las lecturas de pareja, las lecturas de sinastría y muchas otras modalidades."],

    ["Not sure where to start?",
     "¿No sabes por dónde empezar?"],

    ["15-minute orientation call",
     "Llamada de orientación de 15 minutos"],

    ["Free", "Gratis"],

    ["Book your Decision Session",
     "Reserva tu sesión de orientación"],

    // DAY AND NIGHT
    ["Two paths through the forest",
     "Dos caminos a través del bosque"],

    ["☀ Day", "☀ Día"],
    ["☾ Night", "☾ Noche"],

    ["What already shows of you?",
     "¿Qué se manifiesta ya en ti?"],

    ["Learn how you work and where you thrive.",
     "Descubre cómo funcionas y dónde puedes florecer."],

    ["Natal Chart + Human Design",
     "Carta Natal + Diseño Humano"],

    ["Who am I and how do I work?",
     "¿Quién soy y cómo funciono?"],

    ["Astrocartography", "Astrocartografía"],

    ["Where do I thrive?",
     "¿Dónde puedo florecer?"],

    ["60–75 minutes", "60–75 minutos"],

    ["What can’t you see yet?",
     "¿Qué es lo que aún no puedes ver?"],

    ["Explore what moves beneath your decisions.",
     "Explora lo que hay detrás de tus decisiones."],

    ["Transpersonal Hypnotherapy",
     "Hipnoterapia Transpersonal"],

    ["Explore what may be holding you back.",
     "Explora lo que podría estar impidiéndote avanzar."],

    ["Regression & Inner Child Healing",
     "Regresión y Sanación del Niño Interior"],

    ["Past Life Regression",
     "Regresión a Vidas Pasadas"],

    ["Womb and Age Regression",
     "Regresión al Vientre Materno y a Edades Tempranas"],

    ["Inner Child Healing",
     "Sanación del Niño Interior"],

    ["90–120 minutes, depending on your case",
     "90–120 minutos, dependiendo de tu caso"],

    ["COP prices are approximate, based on the reference exchange rate of 3,490.60 COP per USD on December 2, 2026. Final conversion may vary.",
     "Los precios en COP son aproximados y se basan en la tasa de cambio de referencia de 3.490,60 COP por USD del 2 de diciembre de 2026. La conversión final puede variar."],

    // HOW IT WORKS
    ["How it works", "Cómo funciona"],

    ["Book", "Reserva"],

    ["Choose your session and your time.",
     "Elige tu sesión y el horario que prefieras."],

    ["Pay", "Paga"],

    ["By bank transfer or card.",
     "Mediante transferencia bancaria o tarjeta."],

    ["Meet online", "Encuentro virtual"],

    ["By video call, from wherever you are.",
     "Por videollamada, desde donde estés."],

    // DISCLAIMER
    ["Astrology and Human Design readings are frameworks for reflection, not predictions or psychotherapy. Regression experiences should not be treated as verified historical memories. This service does not replace psychiatric care or emergency services. If your life is at risk, please contact your local emergency services.",
     "Las lecturas de astrología y Diseño Humano son herramientas de reflexión, no predicciones ni psicoterapia. Las experiencias de regresión no deben considerarse recuerdos históricos verificados. Este servicio no sustituye la atención psiquiátrica ni los servicios de emergencia. Si tu vida está en riesgo, contacta con los servicios de emergencia de tu localidad."],

    // ABOUT LAURA
    ["About me · Day", "Sobre mí · Día"],

    ["Laura, psychologist · Human Design & astrology",
     "Laura, psicóloga · Diseño Humano y astrología"],

    ["Laura’s photograph", "Fotografía de Laura"],

    ["I’m Laura, a psychologist from Universidad de La Sabana, with a master’s degree in third-generation therapies (ACT and EMDR) and another in project management. I’m trained in clinical hypnosis and have spent three years studying Human Design, which I read alongside the natal chart.",
     "Soy Laura, psicóloga de la Universidad de La Sabana, con una maestría en terapias de tercera generación (ACT y EMDR) y otra en gestión de proyectos. Tengo formación en hipnosis clínica y llevo tres años estudiando Diseño Humano, que interpreto junto con la carta natal."],

    ["I’ve traveled to more than 60 countries, and if there’s one thing they taught me, it’s that places move us, but life’s most important decisions are made within. That’s why this site has two halves: the day, to understand what already shows of you, and the night, to explore what you can’t yet see.",
     "He viajado a más de 60 países, y si algo me han enseñado es que los lugares nos transforman, pero las decisiones más importantes de la vida se toman en nuestro interior. Por eso este sitio tiene dos mitades: el día, para comprender lo que ya se manifiesta en ti, y la noche, para explorar lo que aún no puedes ver."],

    ["For me, astrology and Human Design are frameworks for reflection, not predictions or therapy. I use them so you can listen to yourself better and decide with more confidence.",
     "Para mí, la astrología y el Diseño Humano son herramientas de reflexión, no predicciones ni terapia. Las utilizo para que puedas escucharte mejor y tomar decisiones con mayor confianza."],

    ["Clinical hypnosis", "Hipnosis clínica"],

    ["3 years of Human Design",
     "3 años de Diseño Humano"],

    ["Spanish · English", "Español · Inglés"],

    // JOURNAL
    ["Journal · Night", "Diario · Noche"],

    ["Travel journal", "Diario de viajes"],

    ["Reflections on images and roads traveled.",
     "Reflexiones sobre imágenes y caminos recorridos."],

    ["Photo or video", "Foto o video"],

    ["Coming soon", "Próximamente"],

    // FOOTER
    ["Gift card · Instagram",
     "Tarjeta de regalo · Instagram"],

    ["© 2026 Soulmap Codes. All rights reserved.",
     "© 2026 Soulmap Codes. Todos los derechos reservados."],

    ["Online booking will be available soon.",
     "Las reservas en línea estarán disponibles próximamente."]

  ];

  // NORMALISE TEXT
  const normalise = text =>
    text.replace(/\s+/g, " ").trim();

  const dictionary = new Map(
    translations.map(([en, es]) => [
      normalise(en), es
    ])
  );

  const originalTexts = new Map();

  // FIND WEBSITE TEXT
  const walker = document.createTreeWalker(
    document.body,
    NodeFilter.SHOW_TEXT
  );

  let node;

  while ((node = walker.nextNode())) {

    const parent = node.parentElement;

    if (!parent ||
        parent.closest("script, style, noscript")) {
      continue;
    }

    const text = normalise(node.nodeValue);

    if (dictionary.has(text)) {
      originalTexts.set(node, node.nodeValue);
    }
  }

  // CREATE LANGUAGE SWITCHER
  const switcher = document.createElement("div");

  switcher.className = "language-switcher";

  switcher.innerHTML = `
    <button type="button" data-lang="en">EN</button>
    <span>|</span>
    <button type="button" data-lang="es">ES</button>
  `;

  const nav = document.querySelector("nav");

  if (nav) {
    nav.appendChild(switcher);
  }

  // LANGUAGE SWITCHER DESIGN
  const style = document.createElement("style");

  style.textContent = `
    .language-switcher {
      display: flex;
      align-items: center;
      gap: 6px;
      padding: 5px;
      background: #f7f2e6;
      border-radius: 30px;
      color: #344b38;
    }

    .language-switcher button {
      border: none;
      background: transparent;
      color: #344b38;
      font-size: 13px;
      font-weight: 600;
      padding: 8px 12px;
      border-radius: 25px;
      cursor: pointer;
      transition: 0.25s;
    }

    .language-switcher button.active {
      background: #344b38;
      color: white;
    }

    .language-switcher button:hover {
      opacity: 0.8;
    }
  `;

  document.head.appendChild(style);

  // CHANGE WEBSITE LANGUAGE
  function setLanguage(language) {

    document.documentElement.lang = language;

    originalTexts.forEach((original, textNode) => {

      textNode.nodeValue =
        language === "es"
          ? dictionary.get(normalise(original))
          : original;

    });

    document.title =
      language === "es"
        ? "Soulmap Codes | Laura Melo – Psicóloga"
        : "Soulmap Codes | Laura Melo";

    switcher.querySelectorAll("button").forEach(button => {

      const active = button.dataset.lang === language;

      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", active);

    });

    try {
      localStorage.setItem("soulmap-language", language);
    } catch (error) {}

  }

  // BUTTON EVENTS
  switcher.querySelectorAll("button").forEach(button => {

    button.addEventListener("click", () => {
      setLanguage(button.dataset.lang);
    });

  });

  // TRANSLATE BOOKING PLACEHOLDER
  const bookingButton = document.querySelector(
    ".free-card button"
  );

  if (bookingButton) {

    bookingButton.onclick = () => {

      alert(
        document.documentElement.lang === "es"
          ? "Las reservas en línea estarán disponibles próximamente."
          : "Online booking will be available soon."
      );

    };
  }

  // REMEMBER VISITOR'S LANGUAGE
  let savedLanguage = null;

  try {
    savedLanguage = localStorage.getItem("soulmap-language");
  } catch (error) {}

  const browserLanguage =
    navigator.language.toLowerCase().startsWith("es")
      ? "es"
      : "en";

  setLanguage(
    savedLanguage === "en" || savedLanguage === "es"
      ? savedLanguage
      : browserLanguage
  );

});

