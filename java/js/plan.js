/* plan.js — sommaire figé (cf. ROADMAP.md).
   Un chapitre apparaît « à venir » tant que son fichier js/chapters/chXX.js
   n'est pas chargé dans index.html.
   couleur : y (jaune) · p (rose) · b (bleu) · g (vert) · v (violet)            */
JR.plan = [
  { id: 'ch02', num: '02', titre: 'Bases du langage Java', court: 'Bases', tp: 'TP1', couleur: 'y',
    titreHtml: 'Les <mark>bases</mark> du langage Java',
    desc: 'Du fichier .java à la JVM, la pile et le tas, variables, boucles, tableaux, méthodes et classes wrapper.',
    topics: ['JVM', 'Pile / tas', 'switch', 'Tableaux', 'Scanner', 'static'] },
  { id: 'ch03', num: '03', titre: 'Classes et Objets', court: 'Objets', tp: 'TP2', couleur: 'p',
    titreHtml: '<mark>Classes</mark> et objets',
    desc: 'Écrire une classe, créer des objets avec new, les comparer, les passer aux méthodes, les relier entre eux.',
    topics: ['new', 'Constructeur', 'this', '== / equals', 'Composition', 'static'] },
  { id: 'ch04', num: '04', titre: 'Héritage', court: 'Héritage', tp: 'TP3', couleur: 'b',
    titreHtml: 'L\'<mark>héritage</mark>', desc: 'extends, super, redéfinition, constructeurs en chaîne, la classe Object, protected, final.',
    topics: ['extends', 'super', 'Object'] },
  { id: 'ch05', num: '05', titre: 'Héritage et Polymorphisme', court: 'Polymorphisme', tp: 'TP3 + TP4', couleur: 'g',
    titreHtml: '<mark>Polymorphisme</mark>', desc: 'Surclassement, liaison dynamique, classes abstraites, interfaces, classes internes.',
    topics: ['Liaison dynamique', 'abstract', 'interface'] },
  { id: 'ch06', num: '06', titre: 'Packages, Javadoc, Exceptions, Sérialisation', court: 'Exceptions', tp: 'TP4', couleur: 'v',
    titreHtml: 'Packages et <mark>exceptions</mark>', desc: 'Organiser son code, documenter, gérer les erreurs, sauvegarder des objets.',
    topics: ['try / catch', 'throw', 'Serializable'] },
  { id: 'ch07', num: '07', titre: 'Les collections', court: 'Collections', tp: '—', couleur: 'v', locked: true,
    note: 'Support non encore fourni', desc: 'Annoncé dans le plan du cours.', topics: [] }
];
