import type { Locale } from "@/lib/i18n";

export type PwnedPasswordsCopy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  sections: { question: string; answer: string }[];
  privacyCallout: { title: string; body: string };
  hibp: { title: string; body: string; button: string };
  backLink: string;
  contactLink: string;
};

export const pwnedPasswordsPath = "/accessbox/learn/pwned-passwords";

export const pwnedPasswordsCopy: Record<Locale, PwnedPasswordsCopy> = {
  en: {
    metaTitle: "What is a breached password? — Accessbox",
    metaDescription:
      "Learn what it means when Accessbox flags a password as breached, how the privacy-preserving check works, and what you should do about it.",
    eyebrow: "Security",
    title: "What is a breached password?",
    intro:
      "Accessbox flagged one of your passwords as exposed. This doesn't mean your device or Accessbox was compromised — it means this is a bad password that should not be used. Here's what likely happened and what to do about it.",
    sections: [
      {
        question: "What happened?",
        answer:
          "When companies get hacked, stolen data — including passwords — gets compiled into large public databases. Cybercriminals use these lists to automatically try breaking into accounts across the internet. This is called a credential stuffing attack, and it's one of the most common ways accounts get taken over.",
      },
      {
        question: "Was I hacked?",
        answer:
          "No. Seeing this warning does not mean your device, Accessbox, or this specific account was compromised. It means the same password appeared in data stolen from some other service — possibly years ago — or it's common enough that attackers already have it on their lists. Your device is safe.",
      },
      {
        question: "How does the check work?",
        answer:
          "Accessbox uses a technique called k-anonymity. Only a short coded fragment of your password is ever sent to the server — never the password itself. The server returns a list of matches, and all the comparison happens locally on your device. This is an industry-standard method used by all major password managers.",
      },
      {
        question: "Your action is needed",
        answer:
          "Generate a new unique password for this account. If you used the same password on other sites, update it there too. Every account should have its own password — that way, a breach on one site can't affect the others.",
      },
    ],
    privacyCallout: {
      title: "Your password never leaves your device",
      body: "The breach check sends only a 5-character fragment of a one-way hash — mathematically impossible to reverse back into your password. Even if the check server were compromised, your actual password would remain safe.",
    },
    hibp: {
      title: "Want to see which breaches affected your email?",
      body: "Have I Been Pwned is a free, trusted service that lets you check whether your email address appeared in any known data breaches. Seeing the specific breach (e.g., \"LinkedIn 2012\") makes it clear the leak came from that company — not from your device or Accessbox.",
      button: "Check my email on HaveIBeenPwned.com",
    },
    backLink: "← Back to Accessbox",
    contactLink: "Questions? Contact us",
  },
  es: {
    metaTitle: "¿Qué es una contraseña filtrada? — Accessbox",
    metaDescription:
      "Descubre qué significa que Accessbox marque una contraseña como filtrada, cómo funciona la comprobación que protege tu privacidad y qué debes hacer al respecto.",
    eyebrow: "Seguridad",
    title: "¿Qué es una contraseña filtrada?",
    intro:
      "Accessbox marcó una de tus contraseñas como expuesta. Esto no significa que tu dispositivo o Accessbox se hayan visto comprometidos: significa que es una contraseña insegura que no deberías usar. Esto es lo que probablemente ocurrió y qué hacer al respecto.",
    sections: [
      {
        question: "¿Qué pasó?",
        answer:
          "Cuando una empresa sufre un ataque, los datos robados —incluidas las contraseñas— se recopilan en grandes bases de datos públicas. Los ciberdelincuentes usan estas listas para intentar entrar automáticamente en cuentas de todo internet. Esto se llama relleno de credenciales (credential stuffing) y es una de las formas más comunes de robar una cuenta.",
      },
      {
        question: "¿Me hackearon?",
        answer:
          "No. Ver esta advertencia no significa que tu dispositivo, Accessbox o esta cuenta en concreto se hayan visto comprometidos. Significa que la misma contraseña apareció en datos robados de otro servicio —quizá hace años— o que es tan común que los atacantes ya la tienen en sus listas. Tu dispositivo está seguro.",
      },
      {
        question: "¿Cómo funciona la comprobación?",
        answer:
          "Accessbox usa una técnica llamada k-anonimato. Al servidor solo se envía un breve fragmento codificado de tu contraseña, nunca la contraseña en sí. El servidor devuelve una lista de coincidencias y toda la comparación se hace localmente en tu dispositivo. Es un método estándar del sector que usan todos los principales gestores de contraseñas.",
      },
      {
        question: "Necesitas actuar",
        answer:
          "Genera una nueva contraseña única para esta cuenta. Si usaste la misma contraseña en otros sitios, cámbiala también allí. Cada cuenta debería tener su propia contraseña: así, una filtración en un sitio no puede afectar a los demás.",
      },
    ],
    privacyCallout: {
      title: "Tu contraseña nunca sale de tu dispositivo",
      body: "La comprobación de filtraciones solo envía un fragmento de 5 caracteres de un hash unidireccional, que es matemáticamente imposible de revertir para obtener tu contraseña. Aunque el servidor de comprobación se viera comprometido, tu contraseña real seguiría a salvo.",
    },
    hibp: {
      title: "¿Quieres ver qué filtraciones afectaron a tu correo?",
      body: "Have I Been Pwned es un servicio gratuito y de confianza que te permite comprobar si tu dirección de correo apareció en alguna filtración de datos conocida. Ver la filtración concreta (por ejemplo, \"LinkedIn 2012\") deja claro que los datos se filtraron desde esa empresa, no desde tu dispositivo ni desde Accessbox.",
      button: "Comprobar mi correo en HaveIBeenPwned.com",
    },
    backLink: "← Volver a Accessbox",
    contactLink: "¿Preguntas? Contáctanos",
  },
  "pt-br": {
    metaTitle: "O que é uma senha vazada? — Accessbox",
    metaDescription:
      "Saiba o que significa quando o Accessbox marca uma senha como vazada, como funciona a verificação que preserva sua privacidade e o que você deve fazer.",
    eyebrow: "Segurança",
    title: "O que é uma senha vazada?",
    intro:
      "O Accessbox marcou uma das suas senhas como exposta. Isso não significa que seu dispositivo ou o Accessbox foram comprometidos — significa que essa é uma senha ruim que não deve ser usada. Veja o que provavelmente aconteceu e o que fazer.",
    sections: [
      {
        question: "O que aconteceu?",
        answer:
          "Quando empresas são invadidas, os dados roubados — incluindo senhas — são reunidos em grandes bancos de dados públicos. Criminosos usam essas listas para tentar invadir contas automaticamente em toda a internet. Isso se chama ataque de preenchimento de credenciais (credential stuffing) e é uma das formas mais comuns de sequestro de contas.",
      },
      {
        question: "Fui hackeado?",
        answer:
          "Não. Ver este aviso não significa que seu dispositivo, o Accessbox ou esta conta específica foram comprometidos. Significa que a mesma senha apareceu em dados roubados de outro serviço — talvez anos atrás — ou que ela é tão comum que os atacantes já a têm em suas listas. Seu dispositivo está seguro.",
      },
      {
        question: "Como funciona a verificação?",
        answer:
          "O Accessbox usa uma técnica chamada k-anonimato. Apenas um pequeno fragmento codificado da sua senha é enviado ao servidor — nunca a senha em si. O servidor devolve uma lista de correspondências, e toda a comparação acontece localmente no seu dispositivo. É um método padrão do setor, usado por todos os principais gerenciadores de senhas.",
      },
      {
        question: "Você precisa agir",
        answer:
          "Gere uma nova senha exclusiva para esta conta. Se você usou a mesma senha em outros sites, troque-a lá também. Cada conta deve ter sua própria senha — assim, um vazamento em um site não afeta os outros.",
      },
    ],
    privacyCallout: {
      title: "Sua senha nunca sai do seu dispositivo",
      body: "A verificação de vazamentos envia apenas um fragmento de 5 caracteres de um hash unidirecional — matematicamente impossível de reverter para a sua senha. Mesmo que o servidor de verificação fosse comprometido, sua senha real continuaria segura.",
    },
    hibp: {
      title: "Quer ver quais vazamentos afetaram seu e-mail?",
      body: "O Have I Been Pwned é um serviço gratuito e confiável que permite verificar se o seu endereço de e-mail apareceu em algum vazamento de dados conhecido. Ver o vazamento específico (por exemplo, \"LinkedIn 2012\") deixa claro que os dados vazaram daquela empresa — não do seu dispositivo nem do Accessbox.",
      button: "Verificar meu e-mail no HaveIBeenPwned.com",
    },
    backLink: "← Voltar para o Accessbox",
    contactLink: "Dúvidas? Fale com a gente",
  },
  de: {
    metaTitle: "Was ist ein kompromittiertes Passwort? — Accessbox",
    metaDescription:
      "Erfahren Sie, was es bedeutet, wenn Accessbox ein Passwort als kompromittiert markiert, wie die datenschutzfreundliche Prüfung funktioniert und was Sie tun sollten.",
    eyebrow: "Sicherheit",
    title: "Was ist ein kompromittiertes Passwort?",
    intro:
      "Accessbox hat eines Ihrer Passwörter als offengelegt markiert. Das bedeutet nicht, dass Ihr Gerät oder Accessbox kompromittiert wurde — es bedeutet, dass dieses Passwort unsicher ist und nicht mehr verwendet werden sollte. Hier erfahren Sie, was wahrscheinlich passiert ist und was Sie tun können.",
    sections: [
      {
        question: "Was ist passiert?",
        answer:
          "Wenn Unternehmen gehackt werden, landen gestohlene Daten — auch Passwörter — in großen öffentlichen Datenbanken. Kriminelle nutzen diese Listen, um automatisch in Konten im ganzen Internet einzudringen. Das nennt man Credential Stuffing, und es ist einer der häufigsten Wege, wie Konten übernommen werden.",
      },
      {
        question: "Wurde ich gehackt?",
        answer:
          "Nein. Diese Warnung bedeutet nicht, dass Ihr Gerät, Accessbox oder genau dieses Konto kompromittiert wurde. Sie bedeutet, dass dasselbe Passwort in gestohlenen Daten eines anderen Dienstes aufgetaucht ist — vielleicht schon vor Jahren — oder dass es so verbreitet ist, dass Angreifer es längst auf ihren Listen haben. Ihr Gerät ist sicher.",
      },
      {
        question: "Wie funktioniert die Prüfung?",
        answer:
          "Accessbox nutzt ein Verfahren namens k-Anonymität. An den Server wird nur ein kurzes codiertes Fragment Ihres Passworts gesendet — nie das Passwort selbst. Der Server liefert eine Liste möglicher Treffer, und der gesamte Abgleich findet lokal auf Ihrem Gerät statt. Dieses branchenübliche Verfahren nutzen alle großen Passwortmanager.",
      },
      {
        question: "Sie sollten handeln",
        answer:
          "Erzeugen Sie ein neues, einzigartiges Passwort für dieses Konto. Wenn Sie dasselbe Passwort auch auf anderen Websites verwendet haben, ändern Sie es dort ebenfalls. Jedes Konto sollte ein eigenes Passwort haben — so kann eine Datenpanne bei einem Dienst die anderen nicht gefährden.",
      },
    ],
    privacyCallout: {
      title: "Ihr Passwort verlässt nie Ihr Gerät",
      body: "Die Prüfung sendet nur ein 5-stelliges Fragment eines Einweg-Hashes — daraus lässt sich Ihr Passwort mathematisch nicht zurückgewinnen. Selbst wenn der Prüfserver kompromittiert würde, bliebe Ihr eigentliches Passwort sicher.",
    },
    hibp: {
      title: "Möchten Sie sehen, welche Datenpannen Ihre E-Mail-Adresse betreffen?",
      body: "Have I Been Pwned ist ein kostenloser, vertrauenswürdiger Dienst, mit dem Sie prüfen können, ob Ihre E-Mail-Adresse in bekannten Datenpannen aufgetaucht ist. Wenn Sie die konkrete Datenpanne sehen (z. B. „LinkedIn 2012“), wird klar, dass die Daten bei diesem Unternehmen abgeflossen sind — nicht auf Ihrem Gerät oder bei Accessbox.",
      button: "Meine E-Mail auf HaveIBeenPwned.com prüfen",
    },
    backLink: "← Zurück zu Accessbox",
    contactLink: "Fragen? Kontaktieren Sie uns",
  },
  fr: {
    metaTitle: "Qu’est-ce qu’un mot de passe compromis ? — Accessbox",
    metaDescription:
      "Découvrez ce que signifie un mot de passe signalé comme compromis par Accessbox, comment fonctionne la vérification qui préserve votre vie privée et ce que vous devez faire.",
    eyebrow: "Sécurité",
    title: "Qu’est-ce qu’un mot de passe compromis ?",
    intro:
      "Accessbox a signalé l’un de vos mots de passe comme exposé. Cela ne signifie pas que votre appareil ou Accessbox a été compromis : cela signifie que ce mot de passe n’est pas sûr et ne doit plus être utilisé. Voici ce qui s’est probablement passé et ce qu’il faut faire.",
    sections: [
      {
        question: "Que s’est-il passé ?",
        answer:
          "Lorsque des entreprises sont piratées, les données volées — y compris les mots de passe — sont compilées dans de grandes bases de données publiques. Les cybercriminels utilisent ces listes pour tenter automatiquement de s’introduire dans des comptes partout sur internet. C’est ce qu’on appelle le bourrage d’identifiants (credential stuffing), l’un des moyens les plus courants de prendre le contrôle d’un compte.",
      },
      {
        question: "Ai-je été piraté ?",
        answer:
          "Non. Cet avertissement ne signifie pas que votre appareil, Accessbox ou ce compte en particulier a été compromis. Il signifie que le même mot de passe est apparu dans des données volées à un autre service — peut-être il y a des années — ou qu’il est si courant que les attaquants l’ont déjà dans leurs listes. Votre appareil est en sécurité.",
      },
      {
        question: "Comment fonctionne la vérification ?",
        answer:
          "Accessbox utilise une technique appelée k-anonymat. Seul un court fragment codé de votre mot de passe est envoyé au serveur — jamais le mot de passe lui-même. Le serveur renvoie une liste de correspondances, et toute la comparaison se fait localement sur votre appareil. C’est une méthode standard du secteur, utilisée par tous les grands gestionnaires de mots de passe.",
      },
      {
        question: "Une action de votre part est nécessaire",
        answer:
          "Générez un nouveau mot de passe unique pour ce compte. Si vous avez utilisé le même mot de passe sur d’autres sites, changez-le là aussi. Chaque compte devrait avoir son propre mot de passe : ainsi, une fuite sur un site ne peut pas affecter les autres.",
      },
    ],
    privacyCallout: {
      title: "Votre mot de passe ne quitte jamais votre appareil",
      body: "La vérification n’envoie qu’un fragment de 5 caractères d’un hachage à sens unique — mathématiquement impossible à inverser pour retrouver votre mot de passe. Même si le serveur de vérification était compromis, votre véritable mot de passe resterait en sécurité.",
    },
    hibp: {
      title: "Vous voulez savoir quelles fuites ont touché votre adresse e-mail ?",
      body: "Have I Been Pwned est un service gratuit et fiable qui vous permet de vérifier si votre adresse e-mail est apparue dans des fuites de données connues. Voir la fuite précise (par exemple « LinkedIn 2012 ») montre clairement que les données provenaient de cette entreprise — et non de votre appareil ni d’Accessbox.",
      button: "Vérifier mon e-mail sur HaveIBeenPwned.com",
    },
    backLink: "← Retour à Accessbox",
    contactLink: "Des questions ? Contactez-nous",
  },
};
