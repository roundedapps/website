import type { Locale } from "@/lib/i18n";

export type ImportPasswordsCopy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  steps: { question: string; answer: string }[];
  whatGetsImported: { title: string; body: string };
  privacyCallout: { title: string; body: string };
  backLink: string;
  contactLink: string;
};

export const importPasswordsPath = "/accessbox/learn/import-passwords";

// Apple UI labels ("Move to another app" and the Passwords app name) follow
// Apple's own localization — check them on a device in that language when iOS
// renames anything.
export const importPasswordsCopy: Record<Locale, ImportPasswordsCopy> = {
  en: {
    metaTitle: "Import your passwords into Accessbox — Accessbox",
    metaDescription:
      "How to move your passwords, passkeys, and verification codes into Accessbox directly from Apple Passwords or another password manager.",
    eyebrow: "Getting Started",
    title: "Import your passwords",
    intro:
      "On iOS 26, iPadOS 26, and macOS 26 or later, Accessbox can receive your passwords, passkeys, and verification codes directly from Apple Passwords — or from any other password manager that supports Apple's credential exchange feature, like 1Password or Bitwarden. No file exports, no copy-pasting.",
    steps: [
      {
        question: "1. Open Passwords",
        answer:
          "On your iPhone, iPad, or Mac, open Settings (or the standalone Passwords app), go to Passwords, then select an item or your whole list, and choose \"Move to another app.\"",
      },
      {
        question: "2. Choose Accessbox",
        answer:
          "Accessbox will appear as one of the destination apps. Select it, and authenticate with Face ID, Touch ID, or your passcode when prompted — this happens twice: once to release the data from Passwords, and once when Accessbox reads it.",
      },
      {
        question: "3. Review before anything is imported",
        answer:
          "Accessbox opens with a checklist of everything it received — nothing is saved to your vault yet. Turn off anything you don't want, then tap Import. Items that already exist in your vault are flagged and left unchecked by default, so re-importing never creates duplicates.",
      },
    ],
    whatGetsImported: {
      title: "What gets imported",
      body: "Passwords, passkeys, verification codes (2FA), and Wi-Fi networks all come across. Wi-Fi networks arrive as Wi-Fi cards. A few less common item types — notes, credit cards, identity documents, and a handful of others — aren't supported by Accessbox yet; those are clearly marked as unsupported in the review screen rather than silently skipped.",
    },
    privacyCallout: {
      title: "Nothing leaves your device",
      body: "This transfer happens entirely on-device, app to app — there are no servers involved, and Accessbox only writes to your vault after you've reviewed the checklist and tapped Import.",
    },
    backLink: "← Back to Accessbox",
    contactLink: "Questions? Contact us",
  },
  es: {
    metaTitle: "Importa tus contraseñas en Accessbox — Accessbox",
    metaDescription:
      "Cómo pasar tus contraseñas, llaves de acceso y códigos de verificación a Accessbox directamente desde Contraseñas de Apple u otro gestor de contraseñas.",
    eyebrow: "Primeros pasos",
    title: "Importa tus contraseñas",
    intro:
      "En iOS 26, iPadOS 26 y macOS 26 o posterior, Accessbox puede recibir tus contraseñas, llaves de acceso y códigos de verificación directamente desde Contraseñas de Apple, o desde cualquier otro gestor de contraseñas compatible con la función de intercambio de credenciales de Apple, como 1Password o Bitwarden. Sin exportar archivos ni copiar y pegar.",
    steps: [
      {
        question: "1. Abre Contraseñas",
        answer:
          "En tu iPhone, iPad o Mac, abre Ajustes (o la app Contraseñas), ve a Contraseñas, selecciona un elemento o toda tu lista y elige \"Trasladar a otra app\".",
      },
      {
        question: "2. Elige Accessbox",
        answer:
          "Accessbox aparecerá como una de las apps de destino. Selecciónala y autentícate con Face ID, Touch ID o tu código cuando se te pida. Esto ocurre dos veces: una para liberar los datos de Contraseñas y otra cuando Accessbox los lee.",
      },
      {
        question: "3. Revisa antes de importar nada",
        answer:
          "Accessbox se abre con una lista de todo lo que recibió; todavía no se guarda nada en tu bóveda. Desactiva lo que no quieras y toca Importar. Los elementos que ya existen en tu bóveda se marcan y quedan sin seleccionar por defecto, así que volver a importar nunca crea duplicados.",
      },
    ],
    whatGetsImported: {
      title: "Qué se importa",
      body: "Se importan contraseñas, llaves de acceso, códigos de verificación (2FA) y redes Wi-Fi, que llegan como tarjetas Wi-Fi. Algunos tipos de elementos menos comunes —notas, tarjetas de crédito, documentos de identidad y algunos más— aún no son compatibles con Accessbox; en la pantalla de revisión aparecen claramente marcados como no compatibles en lugar de omitirse sin avisar.",
    },
    privacyCallout: {
      title: "Nada sale de tu dispositivo",
      body: "Esta transferencia ocurre por completo en el dispositivo, de app a app: no intervienen servidores, y Accessbox solo escribe en tu bóveda después de que hayas revisado la lista y tocado Importar.",
    },
    backLink: "← Volver a Accessbox",
    contactLink: "¿Preguntas? Contáctanos",
  },
  "pt-br": {
    metaTitle: "Importe suas senhas para o Accessbox — Accessbox",
    metaDescription:
      "Como transferir suas senhas, chaves de acesso e códigos de verificação para o Accessbox diretamente do app Senhas da Apple ou de outro gerenciador de senhas.",
    eyebrow: "Primeiros passos",
    title: "Importe suas senhas",
    intro:
      "No iOS 26, iPadOS 26 e macOS 26 ou posterior, o Accessbox pode receber suas senhas, chaves de acesso e códigos de verificação diretamente do app Senhas da Apple — ou de qualquer outro gerenciador de senhas compatível com o recurso de troca de credenciais da Apple, como 1Password ou Bitwarden. Sem exportar arquivos, sem copiar e colar.",
    steps: [
      {
        question: "1. Abra o Senhas",
        answer:
          "No iPhone, iPad ou Mac, abra os Ajustes (ou o app Senhas), vá até Senhas, selecione um item ou a lista inteira e escolha \"Mover para outro app\".",
      },
      {
        question: "2. Escolha o Accessbox",
        answer:
          "O Accessbox aparecerá como um dos apps de destino. Selecione-o e autentique-se com Face ID, Touch ID ou seu código quando solicitado — isso acontece duas vezes: uma para liberar os dados do Senhas e outra quando o Accessbox os lê.",
      },
      {
        question: "3. Revise antes de importar",
        answer:
          "O Accessbox abre com uma lista de verificação de tudo o que recebeu — nada é salvo no seu cofre ainda. Desative o que você não quiser e toque em Importar. Itens que já existem no seu cofre são sinalizados e ficam desmarcados por padrão, então importar de novo nunca cria duplicatas.",
      },
    ],
    whatGetsImported: {
      title: "O que é importado",
      body: "Senhas, chaves de acesso, códigos de verificação (2FA) e redes Wi-Fi são todos importados; as redes Wi-Fi chegam como cartões de Wi-Fi. Alguns tipos de item menos comuns — notas, cartões de crédito, documentos de identidade e alguns outros — ainda não são compatíveis com o Accessbox; eles aparecem claramente marcados como não compatíveis na tela de revisão, em vez de serem ignorados sem aviso.",
    },
    privacyCallout: {
      title: "Nada sai do seu dispositivo",
      body: "Essa transferência acontece inteiramente no dispositivo, de app para app — nenhum servidor está envolvido, e o Accessbox só grava no seu cofre depois que você revisa a lista e toca em Importar.",
    },
    backLink: "← Voltar para o Accessbox",
    contactLink: "Dúvidas? Fale com a gente",
  },
  de: {
    metaTitle: "Passwörter in Accessbox importieren — Accessbox",
    metaDescription:
      "So übertragen Sie Ihre Passwörter, Passkeys und Bestätigungscodes direkt aus Apple Passwörter oder einem anderen Passwortmanager in Accessbox.",
    eyebrow: "Erste Schritte",
    title: "Importieren Sie Ihre Passwörter",
    intro:
      "Ab iOS 26, iPadOS 26 und macOS 26 kann Accessbox Ihre Passwörter, Passkeys und Bestätigungscodes direkt aus Apple Passwörter übernehmen — oder aus jedem anderen Passwortmanager, der Apples Funktion zum Austausch von Anmeldedaten unterstützt, etwa 1Password oder Bitwarden. Kein Dateiexport, kein Kopieren und Einfügen.",
    steps: [
      {
        question: "1. Passwörter öffnen",
        answer:
          "Öffnen Sie auf Ihrem iPhone, iPad oder Mac die Einstellungen (oder die App „Passwörter“), gehen Sie zu Passwörter, wählen Sie ein Objekt oder Ihre gesamte Liste aus und tippen Sie auf „In andere App bewegen“.",
      },
      {
        question: "2. Accessbox auswählen",
        answer:
          "Accessbox erscheint als eine der Ziel-Apps. Wählen Sie es aus und authentifizieren Sie sich bei Aufforderung mit Face ID, Touch ID oder Ihrem Code — das passiert zweimal: einmal, um die Daten aus Passwörter freizugeben, und einmal, wenn Accessbox sie liest.",
      },
      {
        question: "3. Prüfen, bevor etwas importiert wird",
        answer:
          "Accessbox öffnet sich mit einer Checkliste aller empfangenen Einträge — noch wird nichts in Ihrem Tresor gespeichert. Deaktivieren Sie, was Sie nicht möchten, und tippen Sie auf „Importieren“. Einträge, die bereits in Ihrem Tresor vorhanden sind, werden markiert und sind standardmäßig abgewählt, sodass ein erneuter Import nie Duplikate erzeugt.",
      },
    ],
    whatGetsImported: {
      title: "Was importiert wird",
      body: "Passwörter, Passkeys, Bestätigungscodes (2FA) und WLAN-Netzwerke werden vollständig übernommen; WLAN-Netzwerke kommen als WLAN-Karten an. Einige seltenere Objekttypen — Notizen, Kreditkarten, Ausweisdokumente und ein paar weitere — unterstützt Accessbox noch nicht; sie werden im Prüfbildschirm deutlich als nicht unterstützt gekennzeichnet, statt stillschweigend übersprungen zu werden.",
    },
    privacyCallout: {
      title: "Nichts verlässt Ihr Gerät",
      body: "Die Übertragung findet vollständig auf dem Gerät statt, von App zu App — es sind keine Server beteiligt, und Accessbox schreibt erst in Ihren Tresor, nachdem Sie die Checkliste geprüft und auf „Importieren“ getippt haben.",
    },
    backLink: "← Zurück zu Accessbox",
    contactLink: "Fragen? Kontaktieren Sie uns",
  },
  fr: {
    metaTitle: "Importez vos mots de passe dans Accessbox — Accessbox",
    metaDescription:
      "Comment transférer vos mots de passe, clés d’accès et codes de vérification dans Accessbox directement depuis l’app Mots de passe d’Apple ou un autre gestionnaire de mots de passe.",
    eyebrow: "Premiers pas",
    title: "Importez vos mots de passe",
    intro:
      "Sur iOS 26, iPadOS 26 et macOS 26 ou version ultérieure, Accessbox peut recevoir vos mots de passe, clés d’accès et codes de vérification directement depuis l’app Mots de passe d’Apple — ou depuis tout autre gestionnaire de mots de passe compatible avec la fonction d’échange d’identifiants d’Apple, comme 1Password ou Bitwarden. Pas d’export de fichier, pas de copier-coller.",
    steps: [
      {
        question: "1. Ouvrez Mots de passe",
        answer:
          "Sur votre iPhone, iPad ou Mac, ouvrez Réglages (ou l’app Mots de passe), accédez à Mots de passe, sélectionnez un élément ou toute votre liste, puis choisissez « Déplacer vers une autre app ».",
      },
      {
        question: "2. Choisissez Accessbox",
        answer:
          "Accessbox apparaîtra parmi les apps de destination. Sélectionnez-la et authentifiez-vous avec Face ID, Touch ID ou votre code lorsque cela vous est demandé — cela se produit deux fois : une fois pour libérer les données de Mots de passe, et une fois lorsque Accessbox les lit.",
      },
      {
        question: "3. Vérifiez avant toute importation",
        answer:
          "Accessbox s’ouvre sur une liste de tout ce qu’il a reçu — rien n’est encore enregistré dans votre coffre. Désactivez ce que vous ne voulez pas, puis touchez Importer. Les éléments déjà présents dans votre coffre sont signalés et décochés par défaut, donc une nouvelle importation ne crée jamais de doublons.",
      },
    ],
    whatGetsImported: {
      title: "Ce qui est importé",
      body: "Les mots de passe, clés d’accès, codes de vérification (2FA) et réseaux Wi-Fi sont tous transférés ; les réseaux Wi-Fi arrivent sous forme de cartes Wi-Fi. Quelques types d’éléments moins courants — notes, cartes bancaires, pièces d’identité et quelques autres — ne sont pas encore pris en charge par Accessbox ; ils sont clairement signalés comme non pris en charge dans l’écran de vérification au lieu d’être ignorés sans prévenir.",
    },
    privacyCallout: {
      title: "Rien ne quitte votre appareil",
      body: "Ce transfert se fait entièrement sur l’appareil, d’app à app — aucun serveur n’intervient, et Accessbox n’écrit dans votre coffre qu’après que vous avez vérifié la liste et touché Importer.",
    },
    backLink: "← Retour à Accessbox",
    contactLink: "Des questions ? Contactez-nous",
  },
};
