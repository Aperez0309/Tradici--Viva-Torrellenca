/*
  LISTA DE ACTIVIDADES (se muestran solas en la web)

  Para añadir una actividad nueva:
  1. Guarda la foto en la carpeta img/ (por ejemplo img/calcotada.jpg)
  2. Copia uno de los bloques de abajo, pégalo AL PRINCIPIO de la lista y cambia los textos.

  Campos:
    titol   -> nombre de la actividad
    text    -> descripción corta
    foto    -> ruta de la foto (opcional si hay vídeo)
    alt     -> descripción de la foto para personas con lector de pantalla
    data    -> fecha en formato AAAA-MM-DD (opcional)
    video / poster -> si hay vídeo (opcional)
    ajust: "sencera" -> para carteles o vídeos verticales que no se deben recortar
    posicio -> punto de la foto que queda centrado, por ejemplo "center 70%"
*/
const ACTIVITATS = [
  {
    titol: "Fira de talents locals",
    data: "2026-05-24",
    text: "Una fira oberta a tothom que volgués mostrar el seu talent en dansa, música, escriptura, pintura i arts manuals. A Torrelles de Foix, amb la col·laboració de l'Associació del Santuari de Foix i l'Ajuntament.",
    foto: "img/fira-de-talents.jpg",
    alt: "Cartell de la Fira de Talents Locals, 24 de maig de 2026, Torrelles de Foix",
    ajust: "sencera",
    vertical: true
  },
  {
    titol: "Sant Jordi",
    text: "Llibres, roses i manualitats a la parada de Sant Jordi.",
    video: "img/sant-jordi.mp4",
    poster: "img/sant-jordi-poster.jpg",
    alt: "Vídeo de la parada de Sant Jordi",
    ajust: "sencera",
    vertical: true
  },
  {
    titol: "Trobada de capoeira",
    text: "Diversos grups de capoeira es van trobar per fer una trobada conjunta i compartir l'afició plegats.",
    foto: "img/trobada-capoeira.jpg",
    alt: "Foto de grup de la trobada de capoeira"
  },
  {
    titol: "Xerrada saludable",
    text: "Conversa i tast al voltant d'una taula amb herbes aromàtiques i productes saludables.",
    foto: "img/xerrada-saludable.jpg",
    alt: "Assistents a la xerrada saludable al voltant d'una taula amb herbes aromàtiques",
    posicio: "center 68%"
  },
  {
    titol: "Xerrada feminista",
    text: "Una trobada per parlar i compartir, amb pica-pica al voltant d'una taula.",
    foto: "img/xerrada-feminista.jpg",
    alt: "Grup de persones després de la xerrada feminista",
    ajust: "sencera"
  },
  {
    titol: "Gitanes petites",
    text: "Les més petites amb faldilles negres, cintes de colors i flors, per ballar la tradició.",
    foto: "img/gitanes-petites.jpg",
    alt: "Nenes de les gitanes petites amb faldilles negres i cintes de colors"
  },
  {
    titol: "Pessebre vivent",
    text: "Veïns i veïnes caracteritzats de pastors, àngels i reis, tots junts a la plaça.",
    foto: "img/pessebre-vivent.jpg",
    alt: "Participants del pessebre vivent caracteritzats a la plaça"
  },
  {
    titol: "Primer mercat",
    text: "El primer mercat de l'associació: parades de roba, joguines i llibres en un dia de sol.",
    foto: "img/primer-mercat.jpg",
    alt: "Parades del primer mercat de l'associació al carrer"
  }
];
