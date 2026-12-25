import type { Locale } from "@/lib/i18n";

export type LearnArticleCopy = {
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  title: string;
  intro: string;
  stepsHeading: string;
  steps: { title: string; detail: string }[];
  sections: { question: string; answer: string }[];
  callout: { title: string; body: string };
  backLink: string;
  contactLink: string;
};

export const familySharingPath = "/accessbox/learn/family-sharing";

export const familySharingCopy: Record<Locale, LearnArticleCopy> = {
  en: {
    metaTitle: "How family sharing works — Accessbox",
    metaDescription:
      "Accessbox family sharing is set up in person, on purpose. Learn how the in-person key exchange works, why the organizer scans a code, and why iCloud never sees your passwords.",
    eyebrow: "Family Sharing",
    title: "Set up in person, on purpose.",
    intro:
      "You can’t add someone to your Accessbox family from across the internet. The key that decrypts your family’s passwords is handed device-to-device, in the same room — so the list of people who can read your passwords is exactly the list of people you’ve stood next to. That sounds like a limitation. It’s the security model.",
    stepsHeading: "How setup works",
    steps: [
      {
        title: "One person starts as the organizer",
        detail:
          "Whoever sets things up becomes the organizer. They start the setup and their device begins looking for family members nearby.",
      },
      {
        title: "Everyone gathers in the same room",
        detail:
          "Each member opens Accessbox on their own device and joins. Devices find each other directly over Bluetooth and Wi-Fi, without going through the internet.",
      },
      {
        title: "The organizer scans a code",
        detail:
          "The member’s screen shows a QR code. The organizer taps Scan to Allow and points their camera at it — the scan is what lets the member in. If scanning isn’t possible, the member can show a 6-digit code for the organizer to type instead.",
      },
    ],
    sections: [
      {
        question: "Why in person?",
        answer:
          "Most password managers add family members by email invitation. That’s convenient, and it’s also the weak point: an invitation is just a message, and messages can be intercepted, forwarded, or sent to an address someone else controls. Accessbox removes that path entirely. The key that unlocks your family’s shared passwords is handed from one device to another while both are in the same room. The practical effect is a rule that’s easy to remember and hard to get wrong — you can only share passwords with people you can physically stand next to.",
      },
      {
        question: "Why scan a code?",
        answer:
          "When two devices meet, they run two key agreements together: a classic one, where each keeps a private half and exchanges a public half, and a post-quantum one, where one device locks a fresh secret to the other’s public key. Both arrive at the same shared secret without it ever crossing the air, and someone who recorded the exchange couldn’t open it later, even with a quantum computer. The QR code adds a second secret that never goes over the air at all: it only travels through the organizer’s camera. The family key is sealed with both, so only the device whose screen was scanned can open it, and only a device that scanned it can send it. Something relaying the exchange from radio range never sees the code, so it can’t join, and it can’t pose as the organizer either. The 6-digit fallback is protected too — each device locks in its half before seeing the other’s, so the codes can’t be made to match — but only the organizer checks it, which is why scanning is the default.",
      },
      {
        question: "What does iCloud actually see?",
        answer:
          "Shared cards travel through iCloud, but they travel encrypted. Each card is sealed with the family key before it leaves your device, and that key is never uploaded — it only ever moves device-to-device during setup. This is why access and readability are two different things in Accessbox: even someone who somehow obtained access to the iCloud records would hold nothing but ciphertext, because the key that opens it was never there to take.",
      },
      {
        question: "Who decides who gets in?",
        answer:
          "The organizer approves every member individually, by scanning the code on that member’s screen (or typing it) before anything is sent. Nobody joins silently. Members who join later do the same in-person step. Nothing that arrives over the internet — a link, a message, a shared iCloud record — can substitute for it, because none of those carry the key.",
      },
      {
        question: "Which devices can do this?",
        answer:
          "Setup runs on iPhone and iPad, since it depends on devices discovering each other directly. Once you’re part of a family, shared cards sync to your Mac like any other Accessbox card — it’s only the initial key exchange that needs to happen on a phone or tablet. Everyone pairing needs Accessbox 1.4 or later, so if devices don’t find each other, check that each one is up to date.",
      },
      {
        question: "What if someone leaves?",
        answer:
          "A member can leave on their own, and the organizer can stop family sharing for everyone. In both cases the family key is deleted from the device’s Keychain and the cards stop syncing — but nobody loses data: previously shared cards stay on every device as ordinary personal cards. Rejoining later means doing the in-person setup again, which is the point. If someone left on bad terms, change the shared passwords; no password manager can un-see a password a person already read.",
      },
    ],
    callout: {
      title: "The key never travels over the internet",
      body: "Your family’s encryption key is created during the in-person exchange and stored in the Keychain on each member’s device. It is never uploaded, never emailed, and never held by Roundedapps — which also means we cannot recover it for you, and cannot hand it to anyone who asks.",
    },
    backLink: "← Back to Accessbox",
    contactLink: "Questions? Contact us",
  },

  es: {
    metaTitle: "Cómo funciona Compartir Familiar — Accessbox",
    metaDescription:
      "Compartir Familiar en Accessbox se configura en persona, a propósito. Descubre cómo funciona el intercambio de claves en persona, por qué el organizador escanea un código y por qué iCloud nunca ve tus contraseñas.",
    eyebrow: "Compartir Familiar",
    title: "Configuración en persona, a propósito.",
    intro:
      "No puedes añadir a nadie a tu familia de Accessbox a través de internet. La clave que descifra las contraseñas de tu familia se entrega de un dispositivo a otro, en la misma habitación: así, la lista de personas que pueden leer tus contraseñas es exactamente la lista de personas junto a las que te has puesto. Parece una limitación. Es el modelo de seguridad.",
    stepsHeading: "Cómo funciona la configuración",
    steps: [
      {
        title: "Una persona empieza como organizador",
        detail:
          "Quien realiza la configuración se convierte en el organizador. Inicia el proceso y su dispositivo empieza a buscar miembros de la familia cercanos.",
      },
      {
        title: "Todos se reúnen en la misma habitación",
        detail:
          "Cada miembro abre Accessbox en su propio dispositivo y se une. Los dispositivos se encuentran directamente por Bluetooth y Wi-Fi, sin pasar por internet.",
      },
      {
        title: "El organizador escanea un código",
        detail:
          "La pantalla del miembro muestra un código QR. El organizador toca Escanear para permitir y apunta la cámara hacia él: ese escaneo es lo que deja entrar al miembro. Si no se puede escanear, el miembro puede mostrar un código de 6 dígitos para que el organizador lo escriba.",
      },
    ],
    sections: [
      {
        question: "¿Por qué en persona?",
        answer:
          "La mayoría de los gestores de contraseñas añaden miembros de la familia mediante una invitación por correo electrónico. Es cómodo, y también es el punto débil: una invitación no es más que un mensaje, y los mensajes se pueden interceptar, reenviar o enviar a una dirección que controla otra persona. Accessbox elimina esa vía por completo. La clave que abre las contraseñas compartidas de tu familia pasa de un dispositivo a otro mientras ambos están en la misma habitación. El efecto práctico es una regla fácil de recordar y difícil de equivocar: solo puedes compartir contraseñas con personas junto a las que puedes estar físicamente.",
      },
      {
        question: "¿Por qué escanear un código?",
        answer:
          "Cuando dos dispositivos se encuentran, realizan dos acuerdos de claves a la vez: uno clásico, en el que cada uno guarda una mitad privada e intercambia una mitad pública, y otro poscuántico, en el que un dispositivo sella un secreto nuevo con la clave pública del otro. Ambos llegan al mismo secreto compartido sin que este viaje nunca por el aire, y quien grabara el intercambio no podría abrirlo después, ni siquiera con un ordenador cuántico. El código QR añade un segundo secreto que no viaja por el aire en absoluto: solo pasa por la cámara del organizador. La clave familiar se sella con los dos, así que solo el dispositivo cuya pantalla se escaneó puede abrirla, y solo un dispositivo que la escaneó puede enviarla. Algo que retransmita el intercambio desde el alcance de radio nunca ve el código, así que no puede unirse ni hacerse pasar por el organizador. El código de 6 dígitos de respaldo también está protegido —cada dispositivo fija su mitad antes de ver la del otro, así que no se puede forzar que los códigos coincidan—, pero solo lo comprueba el organizador; por eso escanear es la opción predeterminada.",
      },
      {
        question: "¿Qué ve realmente iCloud?",
        answer:
          "Las tarjetas compartidas viajan por iCloud, pero viajan cifradas. Cada tarjeta se sella con la clave de la familia antes de salir de tu dispositivo, y esa clave nunca se sube: solo se mueve de un dispositivo a otro durante la configuración. Por eso el acceso y la legibilidad son dos cosas distintas en Accessbox: incluso alguien que de algún modo consiguiera acceso a los registros de iCloud no tendría más que texto cifrado, porque la clave que lo abre nunca estuvo allí para ser tomada.",
      },
      {
        question: "¿Quién decide quién entra?",
        answer:
          "El organizador aprueba a cada miembro individualmente, escaneando el código de su pantalla (o escribiéndolo) antes de enviar nada. Nadie se une en silencio. Los miembros que se unan después hacen el mismo paso en persona. Nada que llegue por internet —un enlace, un mensaje, un registro compartido de iCloud— puede sustituirlo, porque nada de eso lleva la clave.",
      },
      {
        question: "¿Qué dispositivos pueden hacerlo?",
        answer:
          "La configuración se realiza en iPhone y iPad, ya que depende de que los dispositivos se descubran entre sí directamente. Una vez que formas parte de una familia, las tarjetas compartidas se sincronizan con tu Mac como cualquier otra tarjeta de Accessbox: solo el intercambio inicial de claves tiene que hacerse en un teléfono o una tableta. Todos necesitan Accessbox 1.4 o posterior para emparejarse; si los dispositivos no se encuentran, comprueba que cada uno esté actualizado.",
      },
      {
        question: "¿Y si alguien se va?",
        answer:
          "Un miembro puede marcharse por su cuenta, y el organizador puede detener el uso compartido familiar para todos. En ambos casos, la clave de la familia se elimina del Llavero del dispositivo y las tarjetas dejan de sincronizarse, pero nadie pierde datos: las tarjetas compartidas anteriormente permanecen en todos los dispositivos como tarjetas personales normales. Volver a unirse más adelante implica repetir la configuración en persona, que es justamente la idea. Si alguien se fue en malos términos, cambia las contraseñas compartidas; ningún gestor de contraseñas puede hacer que alguien deje de haber visto una contraseña que ya leyó.",
      },
    ],
    callout: {
      title: "La clave nunca viaja por internet",
      body: "La clave de cifrado de tu familia se crea durante el intercambio en persona y se guarda en el Llavero del dispositivo de cada miembro. Nunca se sube, nunca se envía por correo y Roundedapps nunca la tiene, lo que también significa que no podemos recuperarla por ti ni entregársela a nadie que la pida.",
    },
    backLink: "← Volver a Accessbox",
    contactLink: "¿Preguntas? Contáctanos",
  },

  "pt-br": {
    metaTitle: "Como funciona o Compartilhamento Familiar — Accessbox",
    metaDescription:
      "O Compartilhamento Familiar do Accessbox é configurado presencialmente, de propósito. Saiba como funciona a troca de chaves presencial, por que a pessoa organizadora escaneia um código e por que o iCloud nunca vê suas senhas.",
    eyebrow: "Compartilhamento Familiar",
    title: "Configuração presencial, de propósito.",
    intro:
      "Você não pode adicionar ninguém à sua família do Accessbox pela internet. A chave que descriptografa as senhas da sua família é entregue de um dispositivo para outro, na mesma sala — então a lista de pessoas que podem ler suas senhas é exatamente a lista de pessoas ao lado de quem você esteve. Parece uma limitação. É o modelo de segurança.",
    stepsHeading: "Como funciona a configuração",
    steps: [
      {
        title: "Uma pessoa começa como organizadora",
        detail:
          "Quem faz a configuração se torna a pessoa organizadora. Ela inicia o processo e o dispositivo começa a procurar membros da família por perto.",
      },
      {
        title: "Todos se reúnem na mesma sala",
        detail:
          "Cada membro abre o Accessbox no próprio dispositivo e entra. Os dispositivos se encontram diretamente por Bluetooth e Wi-Fi, sem passar pela internet.",
      },
      {
        title: "A pessoa organizadora escaneia um código",
        detail:
          "A tela do membro mostra um código QR. A pessoa organizadora toca em Escanear para permitir e aponta a câmera para ele — é esse escaneamento que deixa o membro entrar. Se não for possível escanear, o membro pode mostrar um código de 6 dígitos para a pessoa organizadora digitar.",
      },
    ],
    sections: [
      {
        question: "Por que presencialmente?",
        answer:
          "A maioria dos gerenciadores de senhas adiciona membros da família por convite de e-mail. É prático — e também é o ponto fraco: um convite é apenas uma mensagem, e mensagens podem ser interceptadas, encaminhadas ou enviadas para um endereço controlado por outra pessoa. O Accessbox elimina esse caminho por completo. A chave que abre as senhas compartilhadas da sua família passa de um dispositivo para outro enquanto os dois estão na mesma sala. O efeito prático é uma regra fácil de lembrar e difícil de errar: você só pode compartilhar senhas com pessoas ao lado de quem consegue estar fisicamente.",
      },
      {
        question: "Por que escanear um código?",
        answer:
          "Quando dois dispositivos se encontram, eles fazem dois acordos de chaves ao mesmo tempo: um clássico, em que cada um guarda uma metade privada e troca uma metade pública, e um pós-quântico, em que um dispositivo sela um segredo novo com a chave pública do outro. Ambos chegam ao mesmo segredo compartilhado sem que ele jamais passe pelo ar, e quem gravasse a troca não conseguiria abri-la depois, nem mesmo com um computador quântico. O código QR acrescenta um segundo segredo que nunca passa pelo ar: ele só viaja pela câmera da pessoa organizadora. A chave da família é selada com os dois, então só o dispositivo cuja tela foi escaneada consegue abri-la, e só um dispositivo que a escaneou consegue enviá-la. Algo que retransmita a troca dentro do alcance do rádio nunca vê o código, então não consegue entrar nem se passar pela pessoa organizadora. O código de 6 dígitos alternativo também é protegido — cada dispositivo fixa sua metade antes de ver a do outro, então os códigos não podem ser forçados a coincidir —, mas só a pessoa organizadora o confere, e por isso escanear é o padrão.",
      },
      {
        question: "O que o iCloud realmente vê?",
        answer:
          "Os cartões compartilhados trafegam pelo iCloud, mas trafegam criptografados. Cada cartão é selado com a chave da família antes de sair do seu dispositivo, e essa chave nunca é enviada — ela só se move de um dispositivo para outro durante a configuração. É por isso que acesso e legibilidade são coisas diferentes no Accessbox: mesmo quem de alguma forma obtivesse acesso aos registros do iCloud teria apenas texto cifrado, porque a chave que o abre nunca esteve lá para ser levada.",
      },
      {
        question: "Quem decide quem entra?",
        answer:
          "A pessoa organizadora aprova cada membro individualmente, escaneando o código na tela dele (ou digitando-o) antes que qualquer coisa seja enviada. Ninguém entra em silêncio. Quem entrar depois passa pela mesma etapa presencial. Nada que chegue pela internet — um link, uma mensagem, um registro compartilhado do iCloud — pode substituí-la, porque nada disso carrega a chave.",
      },
      {
        question: "Quais dispositivos podem fazer isso?",
        answer:
          "A configuração acontece no iPhone e no iPad, porque depende de os dispositivos se descobrirem diretamente. Depois que você faz parte de uma família, os cartões compartilhados sincronizam com o seu Mac como qualquer outro cartão do Accessbox — apenas a troca inicial de chaves precisa acontecer em um telefone ou tablet. Todos precisam do Accessbox 1.4 ou posterior para parear; se os dispositivos não se encontrarem, verifique se cada um está atualizado.",
      },
      {
        question: "E se alguém sair?",
        answer:
          "Um membro pode sair por conta própria, e a pessoa organizadora pode encerrar o compartilhamento familiar para todos. Nos dois casos, a chave da família é apagada das Chaves do dispositivo e os cartões param de sincronizar — mas ninguém perde dados: os cartões compartilhados anteriormente permanecem em todos os dispositivos como cartões pessoais comuns. Voltar a entrar mais tarde exige refazer a configuração presencial, que é justamente o objetivo. Se alguém saiu em más condições, troque as senhas compartilhadas; nenhum gerenciador de senhas consegue fazer alguém desver uma senha que já leu.",
      },
    ],
    callout: {
      title: "A chave nunca trafega pela internet",
      body: "A chave de criptografia da sua família é criada durante a troca presencial e guardada nas Chaves do dispositivo de cada membro. Ela nunca é enviada, nunca vai por e-mail e a Roundedapps nunca a possui — o que também significa que não podemos recuperá-la para você nem entregá-la a quem quer que peça.",
    },
    backLink: "← Voltar para o Accessbox",
    contactLink: "Dúvidas? Fale com a gente",
  },

  de: {
    metaTitle: "So funktioniert die Familienfreigabe — Accessbox",
    metaDescription:
      "Die Familienfreigabe von Accessbox wird bewusst persönlich eingerichtet. Erfahren Sie, wie der persönliche Schlüsselaustausch funktioniert, warum der Organisator einen Code scannt und warum iCloud Ihre Passwörter nie sieht.",
    eyebrow: "Familienfreigabe",
    title: "Persönlich eingerichtet — mit Absicht.",
    intro:
      "Sie können niemanden über das Internet zu Ihrer Accessbox-Familie hinzufügen. Der Schlüssel, der die Passwörter Ihrer Familie entschlüsselt, wird von Gerät zu Gerät übergeben — im selben Raum. Die Liste der Personen, die Ihre Passwörter lesen können, ist damit genau die Liste der Personen, neben denen Sie gestanden haben. Das klingt nach einer Einschränkung. Es ist das Sicherheitsmodell.",
    stepsHeading: "So läuft die Einrichtung ab",
    steps: [
      {
        title: "Eine Person beginnt als Organisator",
        detail:
          "Wer die Einrichtung startet, wird zum Organisator. Das Gerät sucht daraufhin nach Familienmitgliedern in der Nähe.",
      },
      {
        title: "Alle versammeln sich im selben Raum",
        detail:
          "Jedes Mitglied öffnet Accessbox auf dem eigenen Gerät und tritt bei. Die Geräte finden einander direkt über Bluetooth und WLAN, ohne den Umweg über das Internet.",
      },
      {
        title: "Der Organisator scannt einen Code",
        detail:
          "Auf dem Bildschirm des Mitglieds erscheint ein QR-Code. Der Organisator tippt auf „Zum Erlauben scannen“ und richtet die Kamera darauf – erst dieser Scan lässt das Mitglied hinein. Ist Scannen nicht möglich, kann das Mitglied einen 6-stelligen Code anzeigen, den der Organisator eintippt.",
      },
    ],
    sections: [
      {
        question: "Warum persönlich?",
        answer:
          "Die meisten Passwortmanager fügen Familienmitglieder per E-Mail-Einladung hinzu. Das ist bequem — und zugleich die Schwachstelle: Eine Einladung ist nur eine Nachricht, und Nachrichten lassen sich abfangen, weiterleiten oder an eine Adresse schicken, die jemand anderes kontrolliert. Accessbox schließt diesen Weg vollständig. Der Schlüssel zu den geteilten Passwörtern Ihrer Familie wird von einem Gerät an ein anderes übergeben, während beide im selben Raum sind. Praktisch ergibt das eine Regel, die leicht zu merken und schwer falsch zu machen ist: Sie können Passwörter nur mit Menschen teilen, neben denen Sie physisch stehen können.",
      },
      {
        question: "Warum einen Code scannen?",
        answer:
          "Wenn zwei Geräte aufeinandertreffen, führen sie zwei Schlüsselaustausche zugleich durch: einen klassischen, bei dem jedes eine private Hälfte behält und eine öffentliche übermittelt, und einen Post-Quanten-Austausch, bei dem ein Gerät ein neues Geheimnis mit dem öffentlichen Schlüssel des anderen versiegelt. Beide gelangen zum selben gemeinsamen Geheimnis, ohne dass dieses jemals durch die Luft geht, und wer den Austausch aufzeichnet, könnte ihn später nicht öffnen, auch nicht mit einem Quantencomputer. Der QR-Code fügt ein zweites Geheimnis hinzu, das überhaupt nicht durch die Luft geht: Es gelangt nur über die Kamera des Organisators. Der Familienschlüssel wird mit beiden versiegelt – nur das Gerät, dessen Bildschirm gescannt wurde, kann ihn öffnen, und nur ein Gerät, das gescannt hat, kann ihn senden. Etwas, das den Austausch in Funkreichweite weiterleitet, sieht den Code nie: Es kann weder beitreten noch sich als Organisator ausgeben. Auch der 6-stellige Ersatzcode ist geschützt – jedes Gerät legt seine Hälfte fest, bevor es die andere sieht, sodass sich die Codes nicht zur Übereinstimmung zwingen lassen –, aber nur der Organisator prüft ihn. Deshalb ist Scannen der Standard.",
      },
      {
        question: "Was sieht iCloud tatsächlich?",
        answer:
          "Geteilte Karten laufen über iCloud, aber sie laufen verschlüsselt. Jede Karte wird mit dem Familienschlüssel versiegelt, bevor sie Ihr Gerät verlässt, und dieser Schlüssel wird nie hochgeladen — er wandert ausschließlich während der Einrichtung von Gerät zu Gerät. Deshalb sind Zugriff und Lesbarkeit in Accessbox zwei verschiedene Dinge: Selbst wer sich irgendwie Zugriff auf die iCloud-Datensätze verschaffte, hielte nichts als Chiffretext in den Händen, weil der Schlüssel, der ihn öffnet, dort nie zu holen war.",
      },
      {
        question: "Wer entscheidet, wer beitreten darf?",
        answer:
          "Der Organisator bestätigt jedes Mitglied einzeln, indem er den Code auf dessen Bildschirm scannt (oder eintippt), bevor irgendetwas gesendet wird. Niemand tritt unbemerkt bei. Wer später dazukommt, durchläuft denselben persönlichen Schritt. Nichts, was über das Internet eintrifft — ein Link, eine Nachricht, ein geteilter iCloud-Datensatz — kann ihn ersetzen, denn nichts davon trägt den Schlüssel.",
      },
      {
        question: "Welche Geräte können das?",
        answer:
          "Die Einrichtung läuft auf iPhone und iPad, weil sie darauf beruht, dass sich die Geräte direkt finden. Sobald Sie Teil einer Familie sind, werden geteilte Karten wie jede andere Accessbox-Karte mit Ihrem Mac synchronisiert — nur der erste Schlüsselaustausch muss auf einem Telefon oder Tablet stattfinden. Zum Koppeln brauchen alle Accessbox 1.4 oder neuer; finden sich die Geräte nicht, prüfen Sie, ob jedes auf dem neuesten Stand ist.",
      },
      {
        question: "Was, wenn jemand die Familie verlässt?",
        answer:
          "Ein Mitglied kann von sich aus austreten, und der Organisator kann die Familienfreigabe für alle beenden. In beiden Fällen wird der Familienschlüssel aus dem Schlüsselbund des Geräts gelöscht und die Karten synchronisieren nicht mehr — aber niemand verliert Daten: zuvor geteilte Karten bleiben auf jedem Gerät als gewöhnliche persönliche Karten erhalten. Ein späterer Wiedereintritt bedeutet, die persönliche Einrichtung erneut durchzuführen — genau das ist der Sinn. Wenn jemand im Streit gegangen ist, ändern Sie die geteilten Passwörter; kein Passwortmanager kann ein bereits gelesenes Passwort ungesehen machen.",
      },
    ],
    callout: {
      title: "Der Schlüssel reist nie über das Internet",
      body: "Der Verschlüsselungsschlüssel Ihrer Familie entsteht beim persönlichen Austausch und liegt im Schlüsselbund auf dem Gerät jedes Mitglieds. Er wird nie hochgeladen, nie per E-Mail verschickt und nie von Roundedapps gespeichert — was auch bedeutet, dass wir ihn weder für Sie wiederherstellen noch an irgendjemanden herausgeben können.",
    },
    backLink: "← Zurück zu Accessbox",
    contactLink: "Fragen? Kontaktieren Sie uns",
  },

  fr: {
    metaTitle: "Comment fonctionne le partage familial — Accessbox",
    metaDescription:
      "Le partage familial d’Accessbox se configure en personne, délibérément. Découvrez comment fonctionne l’échange de clés en personne, pourquoi l’organisateur scanne un code et pourquoi iCloud ne voit jamais vos mots de passe.",
    eyebrow: "Partage familial",
    title: "Une configuration en personne, délibérément.",
    intro:
      "Vous ne pouvez ajouter personne à votre famille Accessbox depuis Internet. La clé qui déchiffre les mots de passe de votre famille passe d’un appareil à l’autre, dans la même pièce — la liste des personnes pouvant lire vos mots de passe est donc exactement celle des personnes à côté desquelles vous vous êtes tenu. Cela ressemble à une limite. C’est le modèle de sécurité.",
    stepsHeading: "Comment se déroule la configuration",
    steps: [
      {
        title: "Une personne démarre en tant qu’organisateur",
        detail:
          "La personne qui lance la configuration devient l’organisateur. Son appareil commence alors à chercher les membres de la famille à proximité.",
      },
      {
        title: "Tout le monde se réunit dans la même pièce",
        detail:
          "Chaque membre ouvre Accessbox sur son propre appareil et rejoint la famille. Les appareils se trouvent directement via Bluetooth et Wi-Fi, sans passer par Internet.",
      },
      {
        title: "L’organisateur scanne un code",
        detail:
          "L’écran du membre affiche un code QR. L’organisateur touche Scanner pour autoriser et vise ce code avec l’appareil photo — c’est ce scan qui fait entrer le membre. Si le scan est impossible, le membre peut afficher un code à 6 chiffres que l’organisateur saisit à la place.",
      },
    ],
    sections: [
      {
        question: "Pourquoi en personne ?",
        answer:
          "La plupart des gestionnaires de mots de passe ajoutent les membres d’une famille par invitation e-mail. C’est pratique, et c’est aussi le point faible : une invitation n’est qu’un message, et les messages peuvent être interceptés, transférés ou envoyés à une adresse contrôlée par quelqu’un d’autre. Accessbox supprime entièrement cette voie. La clé qui ouvre les mots de passe partagés de votre famille passe d’un appareil à un autre pendant que les deux se trouvent dans la même pièce. En pratique, cela donne une règle facile à retenir et difficile à mal appliquer : vous ne pouvez partager des mots de passe qu’avec des personnes à côté desquelles vous pouvez physiquement vous tenir.",
      },
      {
        question: "Pourquoi scanner un code ?",
        answer:
          "Lorsque deux appareils se rencontrent, ils effectuent deux accords de clés à la fois : un accord classique, où chacun conserve une moitié privée et échange une moitié publique, et un accord post-quantique, où un appareil scelle un nouveau secret avec la clé publique de l’autre. Tous deux aboutissent au même secret partagé sans que celui-ci ne circule jamais dans les airs, et quiconque aurait enregistré l’échange ne pourrait pas l’ouvrir plus tard, même avec un ordinateur quantique. Le code QR ajoute un second secret qui ne circule pas du tout dans les airs : il ne passe que par l’appareil photo de l’organisateur. La clé familiale est scellée avec les deux : seul l’appareil dont l’écran a été scanné peut l’ouvrir, et seul un appareil qui l’a scanné peut l’envoyer. Un intermédiaire qui relaie l’échange à portée radio ne voit jamais le code : il ne peut ni rejoindre la famille ni se faire passer pour l’organisateur. Le code à 6 chiffres de secours est lui aussi protégé — chaque appareil fige sa moitié avant de voir celle de l’autre, si bien que les codes ne peuvent pas être forcés à correspondre —, mais seul l’organisateur le vérifie ; c’est pourquoi le scan est l’option par défaut.",
      },
      {
        question: "Que voit réellement iCloud ?",
        answer:
          "Les cartes partagées transitent par iCloud, mais elles transitent chiffrées. Chaque carte est scellée avec la clé familiale avant de quitter votre appareil, et cette clé n’est jamais téléversée : elle ne circule que d’un appareil à l’autre, pendant la configuration. C’est pourquoi l’accès et la lisibilité sont deux choses distinctes dans Accessbox : même quelqu’un qui obtiendrait d’une manière ou d’une autre l’accès aux enregistrements iCloud ne détiendrait que du texte chiffré, car la clé qui l’ouvre n’y a jamais été disponible.",
      },
      {
        question: "Qui décide qui peut entrer ?",
        answer:
          "L’organisateur approuve chaque membre individuellement, en scannant le code affiché sur son écran (ou en le saisissant) avant tout envoi. Personne ne rejoint la famille en silence. Les membres qui arrivent plus tard suivent la même étape en personne. Rien de ce qui arrive par Internet — un lien, un message, un enregistrement iCloud partagé — ne peut s’y substituer, car aucun d’eux ne transporte la clé.",
      },
      {
        question: "Quels appareils peuvent le faire ?",
        answer:
          "La configuration s’effectue sur iPhone et iPad, car elle repose sur la découverte directe entre appareils. Une fois que vous faites partie d’une famille, les cartes partagées se synchronisent avec votre Mac comme n’importe quelle autre carte Accessbox : seul l’échange de clés initial doit avoir lieu sur un téléphone ou une tablette. Pour s’associer, chacun a besoin d’Accessbox 1.4 ou ultérieur ; si les appareils ne se trouvent pas, vérifiez que chacun est à jour.",
      },
      {
        question: "Et si quelqu’un s’en va ?",
        answer:
          "Un membre peut partir de lui-même, et l’organisateur peut arrêter le partage familial pour tout le monde. Dans les deux cas, la clé familiale est supprimée du trousseau de l’appareil et les cartes cessent de se synchroniser — mais personne ne perd de données : les cartes précédemment partagées restent sur chaque appareil en tant que cartes personnelles ordinaires. Rejoindre plus tard suppose de refaire la configuration en personne, et c’est bien l’objectif. Si quelqu’un est parti en mauvais termes, changez les mots de passe partagés ; aucun gestionnaire de mots de passe ne peut faire oublier un mot de passe déjà lu.",
      },
    ],
    callout: {
      title: "La clé ne transite jamais par Internet",
      body: "La clé de chiffrement de votre famille est créée lors de l’échange en personne et conservée dans le trousseau de l’appareil de chaque membre. Elle n’est jamais téléversée, jamais envoyée par e-mail et jamais détenue par Roundedapps — ce qui signifie aussi que nous ne pouvons ni la récupérer pour vous, ni la remettre à qui que ce soit.",
    },
    backLink: "← Retour à Accessbox",
    contactLink: "Des questions ? Contactez-nous",
  },
};
