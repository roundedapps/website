import type { Locale } from "@/lib/i18n";

type Section = {
  question: string;
  paragraphs: string[];
  /** Unprefixed path; the article localizes it. */
  link?: { label: string; href: string };
};

export type PasswordStrengthCopy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  sectionsBeforeTable: Section[];
  crackTimes: {
    question: string;
    paragraphs: string[];
    headings: [string, string, string];
    /** "{n}" is replaced with the character count. */
    rowLabel: string;
    rows: [number, string, string][];
    footnote: string;
  };
  sectionsAfterTable: Section[];
  backLink: string;
  contactLink: string;
};

export const passwordStrengthPath = "/accessbox/learn/password-strength";

// Linked from the app's caution banner ("Why this matters"), which only appears for
// passwords built from dictionary words. The page never sees the password, so it
// deliberately offers no example to compare against — only the banner describes it.
//
// Crack times: time to try every possible password, 94^n candidates at ~100 billion
// guesses/sec (fast hash) and ~10,000 guesses/sec (bcrypt). Each cell is rounded
// toward the shorter time so the table never overstates how safe a password is.
//
// App labels quoted in "What should I do?" match Localizable.xcstrings
// (edit_password_update_assistant, Generate new password, password_keep_as_typed).
export const passwordStrengthCopy: Record<Locale, PasswordStrengthCopy> = {
  en: {
    metaTitle: "Why this password is easy to guess — Accessbox",
    metaDescription:
      "Why Accessbox flags passwords built from dictionary words, what happens to passwords when a site is breached, and what to do about it.",
    eyebrow: "Security",
    title: "Why this password is easy to guess",
    intro:
      "Accessbox flagged this password because it's built from ordinary dictionary words. It still works, and nothing has been changed. But if a site that stores it is ever breached, a password like this can be cracked far faster than it looks. Here's why, and what to do about it.",
    sectionsBeforeTable: [
      {
        question: "Does my password still work?",
        paragraphs: [
          "Yes. Accessbox hasn't changed anything, and this doesn't mean your account was hacked. The warning is about how the password is built, not about something that happened to it.",
        ],
      },
      {
        question: "What's the actual risk?",
        paragraphs: [
          "Not someone guessing at the login screen. Sites block that after a few wrong tries.",
          "The risk is a breach. Most sites don't store your password itself. They store a scrambled version that can't be turned back into the original. When a site is hacked, attackers can take a copy of those scrambled passwords and try to crack them on their own computers. They guess a password, scramble it the same way, and check for a match. There's no lockout, no limit, and nobody watching. They can make billions of guesses, and they start with the most likely ones, such as everyday words.",
          "A password that's hard to guess makes each of those guesses count for less.",
        ],
      },
      {
        question: "Why are words easy to guess?",
        paragraphs: [
          "Attackers don't guess one letter at a time. They guess whole words, then pairs of words, then those same words with numbers and symbols swapped in.",
          "A password built from everyday words can look long. To an attacker, it's just a few picks from a dictionary. Swapping letters for symbols, like 3 for e or 0 for o, doesn't help much. Attackers try those swaps too.",
          "Words themselves aren't the problem. Accessbox uses words too, but it picks them at random from a large list, not the ones that come to mind. People tend to choose familiar words in familiar orders, and that's exactly what attackers try first. With random picks, an attacker has to try every combination, and Accessbox can count exactly how many there are.",
        ],
        link: {
          label: "What the bit count means →",
          href: "/accessbox/learn/password-bits",
        },
      },
    ],
    crackTimes: {
      question: "How long would it take?",
      paragraphs: [
        "Every random character multiplies the number of possible passwords by 94, one for each letter, number, and symbol an attacker has to try. That's why a few extra characters make such a big difference.",
        "How fast attackers can guess depends on how carefully the site scrambled its passwords. You won't know which kind of site you're dealing with until it's breached, so it's safest to assume the worst.",
      ],
      headings: ["As hard to guess as", "Careless site", "Careful site"],
      rowLabel: "{n} random characters",
      rows: [
        [4, "Instantly", "About 2 hours"],
        [5, "Instantly", "About a week"],
        [6, "Seconds", "About 2 years"],
        [8, "Hours", "Thousands of years"],
        [10, "About 17 years", "Millions of years"],
        [12, "Over 100,000 years", "Longer than the universe has existed"],
      ],
      footnote:
        "These are the times to try every possible password. On average, attackers find it in about half that time.",
    },
    sectionsAfterTable: [
      {
        question: "If there's no warning, does that mean a password is safe?",
        paragraphs: [
          "Not necessarily. Accessbox can spot some of the shortcuts an attacker would use. When it finds one, it tells you. When it doesn't, that isn't a promise the password is strong. It only means Accessbox didn't find an easy way in.",
        ],
      },
      {
        question: "What should I do?",
        paragraphs: [
          "Open the card and tap Password Update Assistant to change the password on the site, or tap Generate new password to have Accessbox create one.",
          "If you typed this password yourself, turn off Keep password as typed first so Accessbox can create a new one for you.",
        ],
      },
      {
        question: "What if the site won't let me change it?",
        paragraphs: [
          "That's okay. Some sites make it hard to change a password. The most important thing is to not use this password anywhere else. Some sites store passwords carelessly, and when one of those is breached, no password is strong enough. When each site has its own password, a breach on one site can't unlock your other accounts.",
        ],
      },
    ],
    backLink: "← Back to Accessbox",
    contactLink: "Questions? Contact us",
  },
  es: {
    metaTitle: "Por qué esta contraseña es fácil de adivinar — Accessbox",
    metaDescription:
      "Por qué Accessbox marca las contraseñas formadas por palabras del diccionario, qué les pasa a las contraseñas cuando un sitio sufre una filtración y qué hacer al respecto.",
    eyebrow: "Seguridad",
    title: "Por qué esta contraseña es fácil de adivinar",
    intro:
      "Accessbox marcó esta contraseña porque está formada por palabras comunes del diccionario. Sigue funcionando y no se ha cambiado nada. Pero si un sitio que la guarda sufre una filtración, una contraseña así se puede descifrar mucho más rápido de lo que parece. Te explicamos por qué y qué hacer al respecto.",
    sectionsBeforeTable: [
      {
        question: "¿Mi contraseña sigue funcionando?",
        paragraphs: [
          "Sí. Accessbox no ha cambiado nada, y esto no significa que hayan hackeado tu cuenta. La advertencia trata sobre cómo está construida la contraseña, no sobre algo que le haya pasado.",
        ],
      },
      {
        question: "¿Cuál es el riesgo real?",
        paragraphs: [
          "No que alguien intente adivinarla en la pantalla de inicio de sesión. Los sitios lo bloquean tras unos pocos intentos fallidos.",
          "El riesgo es una filtración. La mayoría de los sitios no guardan tu contraseña tal cual. Guardan una versión codificada que no se puede convertir de nuevo en la original. Cuando atacan un sitio, los atacantes pueden llevarse una copia de esas contraseñas codificadas e intentar descifrarlas en sus propios equipos. Prueban una contraseña, la codifican de la misma manera y comprueban si coincide. No hay bloqueos, ni límites, ni nadie vigilando. Pueden hacer miles de millones de intentos, y empiezan por los más probables, como las palabras de uso diario.",
          "Una contraseña difícil de adivinar hace que cada uno de esos intentos valga menos.",
        ],
      },
      {
        question: "¿Por qué las palabras son fáciles de adivinar?",
        paragraphs: [
          "Los atacantes no adivinan letra por letra. Prueban palabras completas, luego pares de palabras, y después esas mismas palabras con números y símbolos en lugar de algunas letras.",
          "Una contraseña hecha con palabras cotidianas puede parecer larga. Para un atacante, son solo unas cuantas palabras sacadas de un diccionario. Cambiar letras por símbolos, como 3 por e o 0 por o, no ayuda mucho. Los atacantes también prueban esos cambios.",
          "El problema no son las palabras en sí. Accessbox también usa palabras, pero las elige al azar de una lista grande, no las que se te vienen a la mente. Las personas tienden a elegir palabras conocidas en un orden conocido, y eso es justo lo que los atacantes prueban primero. Con palabras elegidas al azar, un atacante tiene que probar todas las combinaciones, y Accessbox puede contar exactamente cuántas hay.",
        ],
        link: {
          label: "Qué significa el número de bits →",
          href: "/accessbox/learn/password-bits",
        },
      },
    ],
    crackTimes: {
      question: "¿Cuánto tardarían?",
      paragraphs: [
        "Cada carácter aleatorio multiplica por 94 el número de contraseñas posibles: uno por cada letra, número y símbolo que un atacante tiene que probar. Por eso unos pocos caracteres más marcan una diferencia tan grande.",
        "La velocidad a la que pueden adivinar depende de con cuánto cuidado el sitio codificó sus contraseñas. No sabrás con qué tipo de sitio estás tratando hasta que sufra una filtración, así que lo más seguro es suponer lo peor.",
      ],
      headings: ["Tan difícil de adivinar como", "Sitio descuidado", "Sitio cuidadoso"],
      rowLabel: "{n} caracteres aleatorios",
      rows: [
        [4, "Al instante", "Unas 2 horas"],
        [5, "Al instante", "Alrededor de una semana"],
        [6, "Segundos", "Unos 2 años"],
        [8, "Horas", "Miles de años"],
        [10, "Unos 17 años", "Millones de años"],
        [12, "Más de 100.000 años", "Más que la edad del universo"],
      ],
      footnote:
        "Estos son los tiempos para probar todas las contraseñas posibles. En promedio, los atacantes la encuentran en aproximadamente la mitad de ese tiempo.",
    },
    sectionsAfterTable: [
      {
        question: "Si no hay advertencia, ¿significa que la contraseña es segura?",
        paragraphs: [
          "No necesariamente. Accessbox puede detectar algunos de los atajos que usaría un atacante. Cuando encuentra uno, te avisa. Cuando no, eso no garantiza que la contraseña sea fuerte. Solo significa que Accessbox no encontró una forma fácil de entrar.",
        ],
      },
      {
        question: "¿Qué debo hacer?",
        paragraphs: [
          "Abre la tarjeta y toca Asistente de Actualización de Contraseña para cambiar la contraseña en el sitio, o toca Generar nueva contraseña para que Accessbox cree una.",
          "Si esta contraseña la escribiste tú, primero desactiva Mantener la contraseña tal como se escribe para que Accessbox pueda crear una nueva.",
        ],
      },
      {
        question: "¿Y si el sitio no me deja cambiarla?",
        paragraphs: [
          "No pasa nada. Algunos sitios ponen difícil cambiar la contraseña. Lo más importante es no usar esta contraseña en ningún otro lugar. Algunos sitios guardan las contraseñas sin cuidado, y cuando uno de ellos sufre una filtración, ninguna contraseña es lo bastante fuerte. Si cada sitio tiene su propia contraseña, una filtración en uno no puede abrir tus otras cuentas.",
        ],
      },
    ],
    backLink: "← Volver a Accessbox",
    contactLink: "¿Preguntas? Contáctanos",
  },
  "pt-br": {
    metaTitle: "Por que esta senha é fácil de adivinhar — Accessbox",
    metaDescription:
      "Por que o Accessbox sinaliza senhas formadas por palavras do dicionário, o que acontece com as senhas quando um site sofre um vazamento e o que fazer.",
    eyebrow: "Segurança",
    title: "Por que esta senha é fácil de adivinhar",
    intro:
      "O Accessbox sinalizou esta senha porque ela é formada por palavras comuns do dicionário. Ela continua funcionando, e nada foi alterado. Mas, se um site que a armazena sofrer um vazamento, uma senha assim pode ser quebrada muito mais rápido do que parece. Veja por quê e o que fazer.",
    sectionsBeforeTable: [
      {
        question: "Minha senha ainda funciona?",
        paragraphs: [
          "Sim. O Accessbox não alterou nada, e isso não significa que sua conta foi invadida. O aviso é sobre como a senha foi construída, não sobre algo que aconteceu com ela.",
        ],
      },
      {
        question: "Qual é o risco real?",
        paragraphs: [
          "Não é alguém tentando adivinhar na tela de login. Os sites bloqueiam isso depois de algumas tentativas erradas.",
          "O risco é um vazamento. A maioria dos sites não guarda a sua senha em si. Eles guardam uma versão embaralhada que não pode ser transformada de volta na original. Quando um site é invadido, os atacantes podem levar uma cópia dessas senhas embaralhadas e tentar quebrá-las nos próprios computadores. Eles chutam uma senha, embaralham do mesmo jeito e verificam se bate. Não há bloqueio, nem limite, nem ninguém olhando. Eles podem fazer bilhões de tentativas, e começam pelas mais prováveis, como palavras do dia a dia.",
          "Uma senha difícil de adivinhar faz cada uma dessas tentativas valer menos.",
        ],
      },
      {
        question: "Por que palavras são fáceis de adivinhar?",
        paragraphs: [
          "Os atacantes não adivinham uma letra de cada vez. Eles tentam palavras inteiras, depois pares de palavras, e depois essas mesmas palavras com números e símbolos no lugar de letras.",
          "Uma senha feita de palavras do dia a dia pode parecer longa. Para um atacante, são só algumas escolhas de um dicionário. Trocar letras por símbolos, como 3 por e ou 0 por o, não ajuda muito. Os atacantes também testam essas trocas.",
          "O problema não são as palavras em si. O Accessbox também usa palavras, mas escolhe ao acaso de uma lista grande, e não as que vêm à cabeça. As pessoas tendem a escolher palavras conhecidas em ordens conhecidas, e é exatamente isso que os atacantes tentam primeiro. Com escolhas aleatórias, um atacante precisa testar todas as combinações, e o Accessbox consegue contar exatamente quantas existem.",
        ],
        link: {
          label: "O que significa a contagem de bits →",
          href: "/accessbox/learn/password-bits",
        },
      },
    ],
    crackTimes: {
      question: "Quanto tempo levaria?",
      paragraphs: [
        "Cada caractere aleatório multiplica por 94 o número de senhas possíveis, uma para cada letra, número e símbolo que um atacante precisa testar. É por isso que alguns caracteres a mais fazem tanta diferença.",
        "A velocidade dos atacantes depende do cuidado com que o site embaralhou as senhas. Você não vai saber com que tipo de site está lidando até ele sofrer um vazamento, então o mais seguro é supor o pior.",
      ],
      headings: ["Tão difícil de adivinhar quanto", "Site descuidado", "Site cuidadoso"],
      rowLabel: "{n} caracteres aleatórios",
      rows: [
        [4, "Instantaneamente", "Cerca de 2 horas"],
        [5, "Instantaneamente", "Cerca de uma semana"],
        [6, "Segundos", "Cerca de 2 anos"],
        [8, "Horas", "Milhares de anos"],
        [10, "Cerca de 17 anos", "Milhões de anos"],
        [12, "Mais de 100 mil anos", "Mais do que a idade do universo"],
      ],
      footnote:
        "Esses são os tempos para testar todas as senhas possíveis. Em média, os atacantes encontram a senha em cerca de metade desse tempo.",
    },
    sectionsAfterTable: [
      {
        question: "Se não há aviso, isso significa que a senha é segura?",
        paragraphs: [
          "Não necessariamente. O Accessbox consegue identificar alguns dos atalhos que um atacante usaria. Quando encontra um, ele avisa. Quando não encontra, isso não é uma garantia de que a senha é forte. Significa apenas que o Accessbox não encontrou um jeito fácil de entrar.",
        ],
      },
      {
        question: "O que devo fazer?",
        paragraphs: [
          "Abra o cartão e toque em Assistente de atualização de senha para trocar a senha no site, ou toque em Gerar nova senha para o Accessbox criar uma.",
          "Se foi você quem digitou esta senha, desative primeiro Manter a senha como digitada para que o Accessbox possa criar uma nova.",
        ],
      },
      {
        question: "E se o site não deixar trocar a senha?",
        paragraphs: [
          "Tudo bem. Alguns sites dificultam a troca de senha. O mais importante é não usar esta senha em nenhum outro lugar. Alguns sites guardam senhas sem cuidado e, quando um deles sofre um vazamento, nenhuma senha é forte o bastante. Quando cada site tem a sua própria senha, um vazamento em um site não abre as suas outras contas.",
        ],
      },
    ],
    backLink: "← Voltar para o Accessbox",
    contactLink: "Dúvidas? Fale com a gente",
  },
  de: {
    metaTitle: "Warum dieses Passwort leicht zu erraten ist — Accessbox",
    metaDescription:
      "Warum Accessbox Passwörter aus Wörterbuchwörtern markiert, was bei einer Datenpanne mit Passwörtern passiert und was Sie tun können.",
    eyebrow: "Sicherheit",
    title: "Warum dieses Passwort leicht zu erraten ist",
    intro:
      "Accessbox hat dieses Passwort markiert, weil es aus gewöhnlichen Wörterbuchwörtern besteht. Es funktioniert weiterhin, und nichts wurde geändert. Doch wenn eine Website, die es speichert, von einer Datenpanne betroffen ist, lässt sich ein solches Passwort viel schneller knacken, als es aussieht. Hier erfahren Sie, warum, und was Sie tun können.",
    sectionsBeforeTable: [
      {
        question: "Funktioniert mein Passwort noch?",
        paragraphs: [
          "Ja. Accessbox hat nichts geändert, und das bedeutet nicht, dass Ihr Konto gehackt wurde. Die Warnung betrifft den Aufbau des Passworts, nicht etwas, das damit passiert ist.",
        ],
      },
      {
        question: "Worin besteht das eigentliche Risiko?",
        paragraphs: [
          "Nicht darin, dass jemand auf der Anmeldeseite rät. Websites blockieren das nach wenigen Fehlversuchen.",
          "Das Risiko ist eine Datenpanne. Die meisten Websites speichern nicht Ihr Passwort selbst, sondern eine umgewandelte Version, die sich nicht in das Original zurückverwandeln lässt. Wird eine Website gehackt, können Angreifer eine Kopie dieser umgewandelten Passwörter mitnehmen und versuchen, sie auf ihren eigenen Computern zu knacken. Sie raten ein Passwort, wandeln es auf dieselbe Weise um und prüfen, ob es übereinstimmt. Es gibt keine Sperre, kein Limit und niemanden, der zusieht. Sie können Milliarden von Versuchen unternehmen und beginnen mit den wahrscheinlichsten, etwa mit Alltagswörtern.",
          "Ein schwer zu erratendes Passwort sorgt dafür, dass jeder dieser Versuche weniger bringt.",
        ],
      },
      {
        question: "Warum sind Wörter leicht zu erraten?",
        paragraphs: [
          "Angreifer raten nicht Buchstabe für Buchstabe. Sie probieren ganze Wörter, dann Wortpaare und dann dieselben Wörter, in denen Buchstaben durch Zahlen und Symbole ersetzt sind.",
          "Ein Passwort aus Alltagswörtern kann lang aussehen. Für einen Angreifer sind es nur ein paar Griffe ins Wörterbuch. Buchstaben durch Symbole zu ersetzen, etwa 3 für e oder 0 für o, hilft kaum. Auch diese Ersetzungen probieren Angreifer aus.",
          "Das Problem sind nicht die Wörter an sich. Auch Accessbox verwendet Wörter, wählt sie aber zufällig aus einer großen Liste, statt die zu nehmen, die einem gerade einfallen. Menschen wählen gern vertraute Wörter in vertrauter Reihenfolge, und genau das probieren Angreifer zuerst. Bei zufällig gewählten Wörtern muss ein Angreifer jede Kombination durchprobieren, und Accessbox kann genau zählen, wie viele es gibt.",
        ],
        link: {
          label: "Was die Bit-Zahl bedeutet →",
          href: "/accessbox/learn/password-bits",
        },
      },
    ],
    crackTimes: {
      question: "Wie lange würde das dauern?",
      paragraphs: [
        "Jedes zufällige Zeichen vervielfacht die Zahl möglicher Passwörter um den Faktor 94, eins für jeden Buchstaben, jede Ziffer und jedes Symbol, das ein Angreifer ausprobieren muss. Deshalb machen ein paar zusätzliche Zeichen so viel aus.",
        "Wie schnell Angreifer raten können, hängt davon ab, wie sorgfältig die Website ihre Passwörter umgewandelt hat. Welche Art von Website Sie vor sich haben, erfahren Sie erst nach einer Datenpanne. Gehen Sie daher sicherheitshalber vom schlimmsten Fall aus.",
      ],
      headings: ["So schwer zu erraten wie", "Nachlässige Website", "Sorgfältige Website"],
      rowLabel: "{n} zufällige Zeichen",
      rows: [
        [4, "Sofort", "Etwa 2 Stunden"],
        [5, "Sofort", "Etwa eine Woche"],
        [6, "Sekunden", "Etwa 2 Jahre"],
        [8, "Stunden", "Tausende Jahre"],
        [10, "Etwa 17 Jahre", "Millionen Jahre"],
        [12, "Über 100.000 Jahre", "Länger, als das Universum existiert"],
      ],
      footnote:
        "Das sind die Zeiten, um alle möglichen Passwörter durchzuprobieren. Im Durchschnitt finden Angreifer das Passwort in etwa der Hälfte dieser Zeit.",
    },
    sectionsAfterTable: [
      {
        question: "Bedeutet keine Warnung, dass ein Passwort sicher ist?",
        paragraphs: [
          "Nicht unbedingt. Accessbox erkennt einige der Abkürzungen, die ein Angreifer nutzen würde. Findet es eine, sagt es Ihnen Bescheid. Findet es keine, ist das kein Versprechen, dass das Passwort stark ist. Es bedeutet nur, dass Accessbox keinen einfachen Weg hinein gefunden hat.",
        ],
      },
      {
        question: "Was sollte ich tun?",
        paragraphs: [
          "Öffnen Sie die Karte und tippen Sie auf Passwort-Aktualisierungsassistent, um das Passwort auf der Website zu ändern, oder tippen Sie auf Neues Passwort generieren, damit Accessbox eines erstellt.",
          "Wenn Sie dieses Passwort selbst eingegeben haben, deaktivieren Sie zuerst Passwort wie eingegeben behalten, damit Accessbox ein neues erstellen kann.",
        ],
      },
      {
        question: "Was, wenn die Website keine Änderung zulässt?",
        paragraphs: [
          "Das ist in Ordnung. Manche Websites machen es schwer, ein Passwort zu ändern. Am wichtigsten ist, dieses Passwort nirgendwo sonst zu verwenden. Manche Websites speichern Passwörter nachlässig, und wenn eine davon von einer Datenpanne betroffen ist, ist kein Passwort stark genug. Wenn jede Website ihr eigenes Passwort hat, kann eine Datenpanne bei einer Website Ihre anderen Konten nicht öffnen.",
        ],
      },
    ],
    backLink: "← Zurück zu Accessbox",
    contactLink: "Fragen? Kontaktieren Sie uns",
  },
  fr: {
    metaTitle: "Pourquoi ce mot de passe est facile à deviner — Accessbox",
    metaDescription:
      "Pourquoi Accessbox signale les mots de passe composés de mots du dictionnaire, ce qui arrive aux mots de passe lors d’une fuite de données et ce qu’il faut faire.",
    eyebrow: "Sécurité",
    title: "Pourquoi ce mot de passe est facile à deviner",
    intro:
      "Accessbox a signalé ce mot de passe parce qu’il est composé de mots courants du dictionnaire. Il fonctionne toujours, et rien n’a été modifié. Mais si un site qui le conserve est victime d’une fuite de données, un mot de passe de ce type peut être cassé bien plus vite qu’il n’y paraît. Voici pourquoi, et ce qu’il faut faire.",
    sectionsBeforeTable: [
      {
        question: "Mon mot de passe fonctionne-t-il toujours ?",
        paragraphs: [
          "Oui. Accessbox n’a rien modifié, et cela ne signifie pas que votre compte a été piraté. L’avertissement porte sur la façon dont le mot de passe est construit, pas sur quelque chose qui lui serait arrivé.",
        ],
      },
      {
        question: "Quel est le risque réel ?",
        paragraphs: [
          "Pas quelqu’un qui essaie de deviner sur l’écran de connexion. Les sites bloquent cela après quelques essais ratés.",
          "Le risque, c’est une fuite de données. La plupart des sites ne conservent pas votre mot de passe lui-même, mais une version brouillée qui ne peut pas être reconvertie en l’original. Quand un site est piraté, les attaquants peuvent emporter une copie de ces mots de passe brouillés et tenter de les casser sur leurs propres ordinateurs. Ils devinent un mot de passe, le brouillent de la même façon et vérifient s’il correspond. Pas de blocage, pas de limite, personne pour surveiller. Ils peuvent faire des milliards d’essais, en commençant par les plus probables, comme les mots de tous les jours.",
          "Un mot de passe difficile à deviner rend chacun de ces essais moins efficace.",
        ],
      },
      {
        question: "Pourquoi les mots sont-ils faciles à deviner ?",
        paragraphs: [
          "Les attaquants ne devinent pas une lettre à la fois. Ils essaient des mots entiers, puis des paires de mots, puis ces mêmes mots avec des chiffres et des symboles à la place de certaines lettres.",
          "Un mot de passe fait de mots courants peut sembler long. Pour un attaquant, ce n’est que quelques mots tirés d’un dictionnaire. Remplacer des lettres par des symboles, comme 3 pour e ou 0 pour o, n’aide pas beaucoup. Les attaquants essaient aussi ces remplacements.",
          "Le problème, ce ne sont pas les mots en eux-mêmes. Accessbox utilise aussi des mots, mais il les choisit au hasard dans une grande liste, pas ceux qui viennent à l’esprit. Les gens ont tendance à choisir des mots familiers dans un ordre familier, et c’est exactement ce que les attaquants essaient en premier. Avec des mots tirés au hasard, un attaquant doit essayer toutes les combinaisons, et Accessbox peut compter exactement combien il y en a.",
        ],
        link: {
          label: "Ce que signifie le nombre de bits →",
          href: "/accessbox/learn/password-bits",
        },
      },
    ],
    crackTimes: {
      question: "Combien de temps cela prendrait-il ?",
      paragraphs: [
        "Chaque caractère aléatoire multiplie par 94 le nombre de mots de passe possibles : un pour chaque lettre, chiffre et symbole qu’un attaquant doit essayer. C’est pourquoi quelques caractères de plus font une telle différence.",
        "La vitesse des attaquants dépend du soin avec lequel le site a brouillé ses mots de passe. Vous ne saurez pas à quel type de site vous avez affaire avant qu’il soit victime d’une fuite, alors le plus prudent est de supposer le pire.",
      ],
      headings: ["Aussi difficile à deviner que", "Site négligent", "Site soigneux"],
      rowLabel: "{n} caractères aléatoires",
      rows: [
        [4, "Instantanément", "Environ 2 heures"],
        [5, "Instantanément", "Environ une semaine"],
        [6, "Quelques secondes", "Environ 2 ans"],
        [8, "Quelques heures", "Des milliers d’années"],
        [10, "Environ 17 ans", "Des millions d’années"],
        [12, "Plus de 100 000 ans", "Plus longtemps que l’âge de l’univers"],
      ],
      footnote:
        "Ce sont les durées nécessaires pour essayer tous les mots de passe possibles. En moyenne, les attaquants le trouvent en environ la moitié de ce temps.",
    },
    sectionsAfterTable: [
      {
        question: "Pas d’avertissement, cela veut-il dire qu’un mot de passe est sûr ?",
        paragraphs: [
          "Pas forcément. Accessbox sait repérer certains des raccourcis qu’un attaquant utiliserait. Quand il en trouve un, il vous le signale. Quand il n’en trouve pas, ce n’est pas une garantie que le mot de passe est robuste. Cela signifie seulement qu’Accessbox n’a pas trouvé de moyen facile d’entrer.",
        ],
      },
      {
        question: "Que dois-je faire ?",
        paragraphs: [
          "Ouvrez la carte et touchez Assistant de mise à jour du mot de passe pour changer le mot de passe sur le site, ou touchez Générer un nouveau mot de passe pour qu’Accessbox en crée un.",
          "Si vous avez saisi ce mot de passe vous-même, désactivez d’abord Conserver le mot de passe tel quel pour qu’Accessbox puisse en créer un nouveau.",
        ],
      },
      {
        question: "Et si le site ne me laisse pas le changer ?",
        paragraphs: [
          "Ce n’est pas grave. Certains sites compliquent le changement de mot de passe. Le plus important est de ne pas utiliser ce mot de passe ailleurs. Certains sites conservent les mots de passe sans précaution, et quand l’un d’eux est victime d’une fuite, aucun mot de passe n’est assez robuste. Quand chaque site a son propre mot de passe, une fuite sur un site ne peut pas ouvrir vos autres comptes.",
        ],
      },
    ],
    backLink: "← Retour à Accessbox",
    contactLink: "Des questions ? Contactez-nous",
  },
};
