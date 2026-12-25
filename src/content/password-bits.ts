import type { Locale } from "@/lib/i18n";

export type PasswordBitsCopy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  whatIsABit: {
    question: string;
    paragraphs: string[];
    table: { bitsHeading: string; countHeading: string; rows: [number, string][] };
  };
  bigDifference: { question: string; paragraphs: string[] };
  levels: {
    question: string;
    table: {
      levelHeading: string;
      bitsHeading: string;
      countHeading: string;
      rows: [string, string, string][];
    };
    note: string;
  };
  sections: { question: string; paragraphs: string[] }[];
  relatedLink: string;
  backLink: string;
  contactLink: string;
};

export const passwordBitsPath = "/accessbox/learn/password-bits";

// Linked from the green "Strength: Strong · 66 bits · Learn more" banner, which only
// appears for passwords Accessbox generated at 45 bits or more. Tiers and the floor
// mirror PasswordStrengthTier in the app (Standard 45 / Strong 64 / Maximum 80).
// No crack times here, by design: Standard is a common pick (and was the default before
// 1.4), and a time table would put
// most users' fresh green password at minutes against a carelessly stored database.
//
// Large numbers use each language's own scale: "billón", "Billion" and "billion" are
// 10^12 in Spanish, German and French, while Brazilian Portuguese counts like English.
export const passwordBitsCopy: Record<Locale, PasswordBitsCopy> = {
  en: {
    metaTitle: "What the bit count means — Accessbox",
    metaDescription:
      "What the bit count (password entropy) on an Accessbox password means, how the Standard, Strong and Maximum levels compare, and why Accessbox measures strength in bits rather than length.",
    eyebrow: "Security",
    title: "What the bit count means",
    intro:
      "When Accessbox creates a password, it shows how strong it is, like Strong · 66 bits. That number is the password's bit count, also known as its entropy. It's how Accessbox measures strength. Here's what it means.",
    whatIsABit: {
      question: "What is a bit?",
      paragraphs: [
        "Accessbox builds every password from random choices: which words, which syllables, which characters. Because it made those choices itself, it can count exactly how many different passwords it could have created. The bit count is a short way to write that number.",
        "Each bit doubles it.",
      ],
      table: {
        bitsHeading: "Bits",
        countHeading: "Possible passwords",
        rows: [
          [10, "about a thousand"],
          [20, "about a million"],
          [30, "about a billion"],
          [40, "about a trillion"],
        ],
      },
    },
    bigDifference: {
      question: "Why a few bits make a big difference",
      paragraphs: [
        "Because every bit doubles the count, the numbers grow fast. A Strong password (64 bits) isn't a little stronger than a Standard one (45 bits). It has about half a million times as many possibilities for an attacker to try.",
      ],
    },
    levels: {
      question: "Standard, Strong and Maximum",
      table: {
        levelHeading: "Level",
        bitsHeading: "At least",
        countHeading: "Possible passwords",
        rows: [
          ["Standard", "45 bits", "about 35 trillion"],
          ["Strong", "64 bits", "about 18 billion billion"],
          ["Maximum", "80 bits", "about a trillion trillion"],
        ],
      },
      note: "Standard is the least Accessbox will create. When you add a card, Accessbox asks how you’ll enter the password: Maximum for AutoFill or copy and paste, Strong for typing on a keyboard, Standard for a TV remote. You can set a Default Strength in Settings, or change the level when you generate a password for a card.",
    },
    sections: [
      {
        question: "Why bits and not length?",
        paragraphs: [
          "Length tells you how many characters a password has, not how hard it is to guess. A long password made of predictable pieces can be easier to crack than a short random one. Bits count what an attacker actually has to search through.",
          "That's why Accessbox passwords come in different shapes depending on what a site allows: a phrase of words, syllables, or random characters. They have different lengths but aim for the same strength.",
        ],
      },
      {
        question: "Can I trust the number?",
        paragraphs: [
          "Accessbox only counts choices it made at random, and it rounds down. The number may undersell a password, but it never oversells it.",
        ],
      },
      {
        question: "Why don't some passwords show a bit count?",
        paragraphs: [
          "Accessbox can only count possibilities for passwords it created. For a password you typed or imported, it has no way of knowing how it was chosen. Instead, it checks for shortcuts attackers use. If it finds none, you'll see No known weaknesses found. That isn't a strength rating. It only means Accessbox didn't find an easy way in.",
          "The same applies when a site allows only short passwords and Accessbox can't reach Standard.",
        ],
      },
    ],
    relatedLink: "What makes a password easy to guess →",
    backLink: "← Back to Accessbox",
    contactLink: "Questions? Contact us",
  },
  es: {
    metaTitle: "Qué significa el número de bits — Accessbox",
    metaDescription:
      "Qué significa el número de bits (entropía de la contraseña) en una contraseña de Accessbox, cómo se comparan los niveles Estándar, Fuerte y Máxima, y por qué Accessbox mide la seguridad en bits y no por la longitud.",
    eyebrow: "Seguridad",
    title: "Qué significa el número de bits",
    intro:
      "Cuando Accessbox crea una contraseña, muestra qué tan segura es, por ejemplo Seguridad: Fuerte · 66 bits. Ese número es la cantidad de bits de la contraseña, también conocida como su entropía. Es la forma en que Accessbox mide la seguridad. Esto es lo que significa.",
    whatIsABit: {
      question: "¿Qué es un bit?",
      paragraphs: [
        "Accessbox construye cada contraseña a partir de elecciones al azar: qué palabras, qué sílabas, qué caracteres. Como hizo esas elecciones por sí mismo, puede contar exactamente cuántas contraseñas distintas podría haber creado. El número de bits es una forma corta de escribir esa cifra.",
        "Cada bit la duplica.",
      ],
      table: {
        bitsHeading: "Bits",
        countHeading: "Contraseñas posibles",
        rows: [
          [10, "unas mil"],
          [20, "alrededor de un millón"],
          [30, "alrededor de mil millones"],
          [40, "alrededor de un billón"],
        ],
      },
    },
    bigDifference: {
      question: "Por qué unos pocos bits marcan una gran diferencia",
      paragraphs: [
        "Como cada bit duplica la cifra, los números crecen muy rápido. Una contraseña Fuerte (64 bits) no es solo un poco más segura que una Estándar (45 bits): tiene alrededor de medio millón de veces más posibilidades que un atacante tendría que probar.",
      ],
    },
    levels: {
      question: "Estándar, Fuerte y Máxima",
      table: {
        levelHeading: "Nivel",
        bitsHeading: "Al menos",
        countHeading: "Contraseñas posibles",
        rows: [
          ["Estándar", "45 bits", "alrededor de 35 billones"],
          ["Fuerte", "64 bits", "alrededor de 18 millones de billones"],
          ["Máxima", "80 bits", "alrededor de un billón de billones"],
        ],
      },
      note: "Estándar es el mínimo que Accessbox va a crear. Al añadir una tarjeta, Accessbox te pregunta cómo vas a introducir la contraseña: Máxima para Autorrelleno o copiar y pegar, Fuerte para escribirla en un teclado, Estándar para el control remoto de un televisor. Puedes fijar la Seguridad predeterminada en Ajustes, o cambiar el nivel al generar una contraseña para una tarjeta.",
    },
    sections: [
      {
        question: "¿Por qué bits y no longitud?",
        paragraphs: [
          "La longitud te dice cuántos caracteres tiene una contraseña, no qué tan difícil es adivinarla. Una contraseña larga hecha de piezas predecibles puede ser más fácil de descifrar que una corta y aleatoria. Los bits cuentan lo que un atacante realmente tiene que recorrer.",
          "Por eso las contraseñas de Accessbox tienen distintas formas según lo que permita cada sitio: una frase de palabras, sílabas o caracteres aleatorios. Tienen longitudes diferentes, pero apuntan a la misma seguridad.",
        ],
      },
      {
        question: "¿Puedo confiar en el número?",
        paragraphs: [
          "Accessbox solo cuenta las elecciones que hizo al azar, y redondea hacia abajo. El número puede quedarse corto, pero nunca exagera.",
        ],
      },
      {
        question: "¿Por qué algunas contraseñas no muestran el número de bits?",
        paragraphs: [
          "Accessbox solo puede contar las posibilidades de las contraseñas que creó. Para una contraseña que escribiste o importaste, no tiene forma de saber cómo se eligió. En su lugar, busca los atajos que usan los atacantes. Si no encuentra ninguno, verás No se encontraron debilidades conocidas. Eso no es una calificación de seguridad. Solo significa que Accessbox no encontró una forma fácil de entrar.",
          "Lo mismo ocurre cuando un sitio solo permite contraseñas cortas y Accessbox no puede llegar al nivel Estándar.",
        ],
      },
    ],
    relatedLink: "Qué hace que una contraseña sea fácil de adivinar →",
    backLink: "← Volver a Accessbox",
    contactLink: "¿Preguntas? Contáctanos",
  },
  "pt-br": {
    metaTitle: "O que significa a contagem de bits — Accessbox",
    metaDescription:
      "O que significa a contagem de bits (entropia da senha) em uma senha do Accessbox, como os níveis Padrão, Forte e Máxima se comparam e por que o Accessbox mede a força em bits, e não pelo tamanho.",
    eyebrow: "Segurança",
    title: "O que significa a contagem de bits",
    intro:
      "Quando o Accessbox cria uma senha, ele mostra o quanto ela é forte, por exemplo Segurança: Forte · 66 bits. Esse número é a contagem de bits da senha, também conhecida como entropia. É assim que o Accessbox mede a força. Veja o que isso significa.",
    whatIsABit: {
      question: "O que é um bit?",
      paragraphs: [
        "O Accessbox monta cada senha a partir de escolhas aleatórias: quais palavras, quais sílabas, quais caracteres. Como ele mesmo fez essas escolhas, consegue contar exatamente quantas senhas diferentes poderia ter criado. A contagem de bits é uma forma curta de escrever esse número.",
        "Cada bit dobra esse número.",
      ],
      table: {
        bitsHeading: "Bits",
        countHeading: "Senhas possíveis",
        rows: [
          [10, "cerca de mil"],
          [20, "cerca de um milhão"],
          [30, "cerca de um bilhão"],
          [40, "cerca de um trilhão"],
        ],
      },
    },
    bigDifference: {
      question: "Por que poucos bits fazem uma grande diferença",
      paragraphs: [
        "Como cada bit dobra a contagem, os números crescem rápido. Uma senha Forte (64 bits) não é só um pouco mais forte que uma Padrão (45 bits). Ela tem cerca de meio milhão de vezes mais possibilidades para um atacante testar.",
      ],
    },
    levels: {
      question: "Padrão, Forte e Máxima",
      table: {
        levelHeading: "Nível",
        bitsHeading: "No mínimo",
        countHeading: "Senhas possíveis",
        rows: [
          ["Padrão", "45 bits", "cerca de 35 trilhões"],
          ["Forte", "64 bits", "cerca de 18 bilhões de bilhões"],
          ["Máxima", "80 bits", "cerca de um trilhão de trilhões"],
        ],
      },
      note: "Padrão é o mínimo que o Accessbox cria. Ao adicionar um cartão, o Accessbox pergunta como você vai digitar a senha: Máxima para Preenchimento Automático ou copiar e colar, Forte para digitar em um teclado, Padrão para o controle remoto de uma TV. Você pode definir a Segurança padrão nos Ajustes ou mudar o nível ao gerar uma senha para um cartão.",
    },
    sections: [
      {
        question: "Por que bits e não tamanho?",
        paragraphs: [
          "O tamanho diz quantos caracteres uma senha tem, não o quanto ela é difícil de adivinhar. Uma senha longa feita de partes previsíveis pode ser mais fácil de quebrar do que uma senha curta e aleatória. Os bits contam o que um atacante realmente precisa vasculhar.",
          "Por isso as senhas do Accessbox têm formatos diferentes, dependendo do que o site permite: uma frase com palavras, sílabas ou caracteres aleatórios. Elas têm tamanhos diferentes, mas buscam a mesma força.",
        ],
      },
      {
        question: "Posso confiar no número?",
        paragraphs: [
          "O Accessbox só conta as escolhas que fez aleatoriamente, e arredonda para baixo. O número pode subestimar uma senha, mas nunca a superestima.",
        ],
      },
      {
        question: "Por que algumas senhas não mostram a contagem de bits?",
        paragraphs: [
          "O Accessbox só consegue contar as possibilidades das senhas que ele criou. Para uma senha que você digitou ou importou, não há como saber como ela foi escolhida. Em vez disso, ele procura os atalhos que os atacantes usam. Se não encontrar nenhum, você verá Nenhuma fraqueza conhecida encontrada. Isso não é uma nota de força. Significa apenas que o Accessbox não encontrou um jeito fácil de entrar.",
          "O mesmo vale quando um site só aceita senhas curtas e o Accessbox não consegue chegar ao nível Padrão.",
        ],
      },
    ],
    relatedLink: "O que torna uma senha fácil de adivinhar →",
    backLink: "← Voltar para o Accessbox",
    contactLink: "Dúvidas? Fale com a gente",
  },
  de: {
    metaTitle: "Was die Bit-Zahl bedeutet — Accessbox",
    metaDescription:
      "Was die Bit-Zahl (Passwort-Entropie) bei einem Accessbox-Passwort bedeutet, wie sich die Stufen Standard, Stark und Maximal unterscheiden und warum Accessbox Stärke in Bit statt in Länge misst.",
    eyebrow: "Sicherheit",
    title: "Was die Bit-Zahl bedeutet",
    intro:
      "Wenn Accessbox ein Passwort erstellt, zeigt es an, wie stark es ist, zum Beispiel Stärke: Stark · 66 Bit. Diese Zahl ist die Bit-Zahl des Passworts, auch Entropie genannt. So misst Accessbox die Stärke. Hier erfahren Sie, was sie bedeutet.",
    whatIsABit: {
      question: "Was ist ein Bit?",
      paragraphs: [
        "Accessbox setzt jedes Passwort aus zufälligen Entscheidungen zusammen: welche Wörter, welche Silben, welche Zeichen. Weil Accessbox diese Entscheidungen selbst getroffen hat, kann es genau zählen, wie viele verschiedene Passwörter es hätte erzeugen können. Die Bit-Zahl ist eine kurze Schreibweise für diese Anzahl.",
        "Jedes Bit verdoppelt sie.",
      ],
      table: {
        bitsHeading: "Bit",
        countHeading: "Mögliche Passwörter",
        rows: [
          [10, "etwa tausend"],
          [20, "etwa eine Million"],
          [30, "etwa eine Milliarde"],
          [40, "etwa eine Billion"],
        ],
      },
    },
    bigDifference: {
      question: "Warum wenige Bit einen großen Unterschied machen",
      paragraphs: [
        "Weil jedes Bit die Anzahl verdoppelt, wachsen die Zahlen schnell. Ein Passwort der Stufe Stark (64 Bit) ist nicht nur ein wenig stärker als eines der Stufe Standard (45 Bit). Es bietet einem Angreifer etwa eine halbe Million Mal so viele Möglichkeiten zum Durchprobieren.",
      ],
    },
    levels: {
      question: "Standard, Stark und Maximal",
      table: {
        levelHeading: "Stufe",
        bitsHeading: "Mindestens",
        countHeading: "Mögliche Passwörter",
        rows: [
          ["Standard", "45 Bit", "etwa 35 Billionen"],
          ["Stark", "64 Bit", "etwa 18 Milliarden Milliarden"],
          ["Maximal", "80 Bit", "etwa eine Billion Billionen"],
        ],
      },
      note: "Standard ist das Minimum, das Accessbox erzeugt. Beim Hinzufügen einer Karte fragt Accessbox, wie Sie das Passwort eingeben werden: Maximal für automatisches Ausfüllen oder Kopieren und Einsetzen, Stark für die Eingabe per Tastatur, Standard für eine TV-Fernbedienung. Die Standardstärke legen Sie in den Einstellungen fest, oder Sie ändern die Stufe beim Generieren eines Passworts für eine Karte.",
    },
    sections: [
      {
        question: "Warum Bit und nicht Länge?",
        paragraphs: [
          "Die Länge sagt, wie viele Zeichen ein Passwort hat, nicht wie schwer es zu erraten ist. Ein langes Passwort aus vorhersehbaren Teilen kann leichter zu knacken sein als ein kurzes zufälliges. Bit zählen, was ein Angreifer tatsächlich durchsuchen muss.",
          "Deshalb haben Accessbox-Passwörter je nachdem, was eine Website erlaubt, unterschiedliche Formen: eine Wortfolge, Silben oder zufällige Zeichen. Sie sind unterschiedlich lang, zielen aber auf dieselbe Stärke.",
        ],
      },
      {
        question: "Kann ich der Zahl trauen?",
        paragraphs: [
          "Accessbox zählt nur Entscheidungen, die es zufällig getroffen hat, und rundet ab. Die Zahl kann ein Passwort unterschätzen, aber nie überschätzen.",
        ],
      },
      {
        question: "Warum zeigen manche Passwörter keine Bit-Zahl?",
        paragraphs: [
          "Accessbox kann die Möglichkeiten nur bei Passwörtern zählen, die es selbst erstellt hat. Bei einem Passwort, das Sie eingegeben oder importiert haben, kann es nicht wissen, wie es gewählt wurde. Stattdessen sucht es nach Abkürzungen, die Angreifer nutzen. Findet es keine, sehen Sie Keine bekannten Schwachstellen gefunden. Das ist keine Stärkebewertung. Es bedeutet nur, dass Accessbox keinen einfachen Weg hinein gefunden hat.",
          "Dasselbe gilt, wenn eine Website nur kurze Passwörter erlaubt und Accessbox die Stufe Standard nicht erreichen kann.",
        ],
      },
    ],
    relatedLink: "Was ein Passwort leicht zu erraten macht →",
    backLink: "← Zurück zu Accessbox",
    contactLink: "Fragen? Kontaktieren Sie uns",
  },
  fr: {
    metaTitle: "Ce que signifie le nombre de bits — Accessbox",
    metaDescription:
      "Ce que signifie le nombre de bits (entropie du mot de passe) d’un mot de passe Accessbox, comment se comparent les niveaux Standard, Robuste et Maximale, et pourquoi Accessbox mesure la robustesse en bits plutôt qu’en longueur.",
    eyebrow: "Sécurité",
    title: "Ce que signifie le nombre de bits",
    intro:
      "Quand Accessbox crée un mot de passe, il indique sa robustesse, par exemple Robustesse : Robuste · 66 bits. Ce chiffre correspond au nombre de bits du mot de passe, aussi appelé son entropie. C’est ainsi qu’Accessbox mesure la robustesse. Voici ce qu’il signifie.",
    whatIsABit: {
      question: "Qu’est-ce qu’un bit ?",
      paragraphs: [
        "Accessbox construit chaque mot de passe à partir de choix aléatoires : quels mots, quelles syllabes, quels caractères. Comme il a fait ces choix lui-même, il peut compter exactement combien de mots de passe différents il aurait pu créer. Le nombre de bits est une façon courte d’écrire ce total.",
        "Chaque bit le double.",
      ],
      table: {
        bitsHeading: "Bits",
        countHeading: "Mots de passe possibles",
        rows: [
          [10, "environ mille"],
          [20, "environ un million"],
          [30, "environ un milliard"],
          [40, "environ mille milliards"],
        ],
      },
    },
    bigDifference: {
      question: "Pourquoi quelques bits font une grande différence",
      paragraphs: [
        "Comme chaque bit double le total, les nombres grandissent vite. Un mot de passe Robuste (64 bits) n’est pas juste un peu plus fort qu’un mot de passe Standard (45 bits) : il offre environ un demi-million de fois plus de possibilités à tester pour un attaquant.",
      ],
    },
    levels: {
      question: "Standard, Robuste et Maximale",
      table: {
        levelHeading: "Niveau",
        bitsHeading: "Au moins",
        countHeading: "Mots de passe possibles",
        rows: [
          ["Standard", "45 bits", "environ 35 000 milliards"],
          ["Robuste", "64 bits", "environ 18 milliards de milliards"],
          ["Maximale", "80 bits", "environ mille milliards de mille milliards"],
        ],
      },
      note: "Standard est le minimum qu’Accessbox crée. Quand vous ajoutez une carte, Accessbox vous demande comment vous saisirez le mot de passe : Maximale pour le remplissage automatique ou le copier-coller, Robuste pour la saisie au clavier, Standard pour une télécommande de téléviseur. Vous pouvez définir la Robustesse par défaut dans Réglages, ou changer le niveau quand vous générez un mot de passe pour une carte.",
    },
    sections: [
      {
        question: "Pourquoi des bits et pas la longueur ?",
        paragraphs: [
          "La longueur indique combien de caractères compte un mot de passe, pas à quel point il est difficile à deviner. Un long mot de passe fait de morceaux prévisibles peut être plus facile à casser qu’un mot de passe court et aléatoire. Les bits comptent ce qu’un attaquant doit réellement passer en revue.",
          "C’est pourquoi les mots de passe Accessbox prennent différentes formes selon ce que le site autorise : une phrase de mots, des syllabes ou des caractères aléatoires. Leurs longueurs diffèrent, mais ils visent la même robustesse.",
        ],
      },
      {
        question: "Puis-je me fier à ce chiffre ?",
        paragraphs: [
          "Accessbox ne compte que les choix qu’il a faits au hasard, et il arrondit à l’inférieur. Le chiffre peut sous-estimer un mot de passe, mais jamais le surestimer.",
        ],
      },
      {
        question: "Pourquoi certains mots de passe n’affichent-ils pas de nombre de bits ?",
        paragraphs: [
          "Accessbox ne peut compter les possibilités que pour les mots de passe qu’il a créés. Pour un mot de passe que vous avez saisi ou importé, il n’a aucun moyen de savoir comment il a été choisi. À la place, il recherche les raccourcis qu’utilisent les attaquants. S’il n’en trouve aucun, vous verrez Aucune faiblesse connue détectée. Ce n’est pas une note de robustesse. Cela signifie seulement qu’Accessbox n’a pas trouvé de moyen facile d’entrer.",
          "Il en va de même lorsqu’un site n’autorise que des mots de passe courts et qu’Accessbox ne peut pas atteindre le niveau Standard.",
        ],
      },
    ],
    relatedLink: "Ce qui rend un mot de passe facile à deviner →",
    backLink: "← Retour à Accessbox",
    contactLink: "Des questions ? Contactez-nous",
  },
};
