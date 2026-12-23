---
layout: post
title: "Frosting des cartes Pokémon : ce qu'on sait, ce qu'on ignore"
description: "Le frosting, ce voile blanchâtre sur une carte Pokémon, n'a pas de cause établie. Ce que disent Cardmarket et les institutions de conservation, et quoi faire."
dek: "Un voile blanchâtre, pas de cause établie. Restent les repères des institutions de conservation pour le papier et les plastiques."
date: 2026-05-05 19:55:13 +0200
last_modified_at: 2026-12-10 16:00:00 +0100
n: 2
slug: frosting-cartes-pokemon-phenomene-et-solutions
sujet: etat
rarity: ar
read_time: 3
cover_image: /assets/images/posts/frosting-cartes-pokemon-phenomene-et-solutions-v2.png
cover_image_portrait: /assets/images/posts/portrait/frosting-cartes-pokemon-phenomene-et-solutions.png
theme_image: /assets/images/themes/frosting.png
tags:
  - conservation
  - frosting
  - sleeves
  - humidité
author: RareRadar
byline_kind: data
_cfds:
  generated_by: rareradar-editorial
  generated_at: "2026-05-05T17:55:13.675721+00:00"
  review_status: "published"
  last_pass: "2026-12-10 réécriture après audit de véracité (Fable) : causes, pourcentages, durées, prix et anecdote retirés ; ne restent que les repères lus à la source (Cardmarket, Library of Congress, National Archives, Institut canadien de conservation, Ultra PRO, BCW)."
  sources:
    - "https://help.cardmarket.com/fr/CardCondition"
    - "https://www.loc.gov/preservation/care/paper.html"
    - "https://ask.loc.gov/preservation/faq/445765"
    - "https://www.archives.gov/preservation/family-archives/storing"
    - "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/storing-works-paper.html"
    - "https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/care-rubber-plastic.html"
    - "https://ultrapro.com/blogs/news/a-top-to-bottom-guide-on-toploaders"
    - "https://www.bcwsupplies.com/Topload-Holder-Info"
    - "https://commons.wikimedia.org/wiki/File:Sleeved_playing_card.jpg"
---
Le **frosting** est un mot de collectionneurs. Il désigne un voile blanchâtre qui ternit la surface d'une carte, surtout visible quand on l'incline sous une lampe. Il n'a pas de définition officielle, et aucune source officielle consultée pour cet article (The Pokémon Company, fabricants, institutions de conservation) n'en établit la cause. Les explications qui circulent, humidité ou sleeves de mauvaise qualité, restent des hypothèses de forum.

## Ce que dit Cardmarket

La [page d'aide de Cardmarket sur l'état des cartes](https://help.cardmarket.com/fr/CardCondition) ne nomme pas le frosting. Elle décrit un défaut voisin, le *clouding* : une carte qui paraît terne sans dégât important visible. Cardmarket l'attribue à des dommages microscopiques de la surface, qui s'additionnent avec le temps. Un *clouding* visible exclut l'état Near Mint. Et pour être Near Mint, une carte doit apparaître nette quand on l'inspecte sous la lumière.

{% assign etat = site.posts | where: "slug", "etat-carte-pokemon-mint-near-mint-excellent" | first %}{% if etat %}Le détail des sept états est dans [le guide de l'état d'une carte]({{ etat.url | relative_url }}).{% endif %}

## Humidité et température : les repères pour le papier

Une carte Pokémon est du carton imprimé. À défaut d'étude sur les cartes, les repères disponibles sont ceux des institutions qui conservent du papier.

<figure class="illustration">
  <svg viewBox="0 0 600 230" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Échelle d'humidité relative de 0 à 100 % avec les repères de trois institutions pour la conservation du papier. En dessous de 15 % : le papier devient cassant, selon les National Archives américaines. Environ 35 à 50 % : plage conseillée par la Library of Congress. En dessous de 50 % : niveau recommandé par l'Institut canadien de conservation. Au-dessus de 60 % : la dégradation chimique et biologique s'accélère, selon l'Institut canadien de conservation. En dessous de 65 % : seuil des National Archives pour éviter les moisissures.">
    <defs>
      <linearGradient id="rh2-bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#161a26"/>
        <stop offset="100%" stop-color="#0d1018"/>
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="600" height="230" fill="url(#rh2-bg)"/>
    <text x="40" y="28" font-family="'JetBrains Mono', monospace" font-size="11" fill="#9b9789" letter-spacing="2">HUMIDITÉ RELATIVE · REPÈRES POUR LE PAPIER</text>

    <!-- Repères au-dessus de la barre -->
    <text x="118" y="62" font-family="'Space Grotesk', sans-serif" font-size="13" font-weight="700" fill="#f2eee2" text-anchor="middle">&lt; 15 %</text>
    <text x="118" y="78" font-family="'Space Grotesk', sans-serif" font-size="10" fill="#9b9789" text-anchor="middle">papier cassant · NARA</text>
    <text x="304" y="62" font-family="'Space Grotesk', sans-serif" font-size="13" font-weight="700" fill="#f2eee2" text-anchor="end">&lt; 50 %</text>
    <text x="304" y="78" font-family="'Space Grotesk', sans-serif" font-size="10" fill="#9b9789" text-anchor="end">recommandé · CCI</text>
    <text x="374" y="62" font-family="'Space Grotesk', sans-serif" font-size="13" font-weight="700" fill="#f2eee2">&lt; 65 %</text>
    <text x="374" y="78" font-family="'Space Grotesk', sans-serif" font-size="10" fill="#9b9789">contre les moisissures · NARA</text>

    <!-- Barre 0 à 100 % : x = 40 + 5,2 × HR -->
    <rect x="40" y="96" width="520" height="20" rx="3" fill="#161a26" stroke="#9b9789" stroke-width="1"/>
    <rect x="222" y="96" width="78" height="20" fill="#d97246"/>
    <line x1="118" y1="86" x2="118" y2="122" stroke="#f2eee2" stroke-width="1.5" stroke-dasharray="3 3"/>
    <line x1="300" y1="86" x2="300" y2="122" stroke="#f2eee2" stroke-width="1.5" stroke-dasharray="3 3"/>
    <line x1="352" y1="90" x2="352" y2="126" stroke="#f2eee2" stroke-width="1.5" stroke-dasharray="3 3"/>
    <line x1="378" y1="86" x2="378" y2="122" stroke="#f2eee2" stroke-width="1.5" stroke-dasharray="3 3"/>
    <text x="40" y="134" font-family="'JetBrains Mono', monospace" font-size="10" fill="#9b9789">0 %</text>
    <text x="560" y="134" font-family="'JetBrains Mono', monospace" font-size="10" fill="#9b9789" text-anchor="end">100 %</text>

    <!-- Repères sous la barre -->
    <text x="261" y="150" font-family="'Space Grotesk', sans-serif" font-size="13" font-weight="700" fill="#d97246" text-anchor="middle">35 à 50 %</text>
    <text x="261" y="166" font-family="'Space Grotesk', sans-serif" font-size="10" fill="#9b9789" text-anchor="middle">Library of Congress</text>
    <text x="348" y="150" font-family="'Space Grotesk', sans-serif" font-size="13" font-weight="700" fill="#f2eee2">&gt; 60 %</text>
    <text x="348" y="166" font-family="'Space Grotesk', sans-serif" font-size="10" fill="#9b9789">dégradation accélérée · CCI</text>

    <text x="40" y="208" font-family="'JetBrains Mono', monospace" font-size="9" fill="#9b9789">NARA : National Archives (États-Unis) · CCI : Institut canadien de conservation</text>
  </svg>
  <figcaption class="illustration__caption"><strong>Humidité relative</strong> · repères publiés pour le papier par la Library of Congress, les National Archives et l'Institut canadien de conservation</figcaption>
</figure>

- La **Library of Congress** conseille un lieu frais, à température ambiante ou en dessous, propre et stable, à [environ 35 %](https://www.loc.gov/preservation/care/paper.html) d'humidité relative. Sa [foire aux questions](https://ask.loc.gov/preservation/faq/445765) donne environ 35 à 50 %.
- L'**Institut canadien de conservation** [recommande moins de 50 %](https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/storing-works-paper.html) pour les collections de papier. Au-dessus de 60 %, la dégradation chimique et biologique s'accélère. Température maximale acceptable : 21 °C.
- Les **National Archives** américaines demandent de [rester sous 65 %](https://www.archives.gov/preservation/family-archives/storing) pour éviter les moisissures, sous 75 °F (environ 24 °C), et d'éviter une humidité très basse : sous 15 %, le papier devient cassant.

Aucune de ces sources ne parle de cartes à collectionner, ni de frosting.

## Plastiques : lesquels sont stables

Les National Archives citent trois plastiques stables pour le contact avec le papier : le polyester, le polypropylène et le polyéthylène. Elles rangent le PVC et les plastiques de nature inconnue parmi les matériaux instables. L'Institut canadien de conservation [précise](https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/care-rubber-plastic.html) que le PVC est particulièrement sujet à la perte de son plastifiant, l'additif qui le rend souple.

Deux conséquences pour une collection :

- **La sleeve.** Choisis une sleeve dont l'emballage annonce du polypropylène, sans PVC.
- **Le top-loader.** Il est en PVC rigide : Ultra PRO [l'écrit pour les siens](https://ultrapro.com/blogs/news/a-top-to-bottom-guide-on-toploaders), et BCW [précise](https://www.bcwsupplies.com/Topload-Holder-Info) que son PVC rigide ne contient pas de plastifiant. Ultra PRO demande de toujours glisser la carte dans une sleeve avant le top-loader, pour éviter le contact direct avec le PVC, qui peut la jaunir avec le temps.

<figure class="illustration">
  <img src="{{ '/assets/images/posts/frosting-cartes-pokemon-phenomene-et-solutions/carte-sous-sleeve.webp' | relative_url }}" alt="Une carte à jouer, un deux de trèfle, glissée dans une sleeve en plastique transparent posée sur une surface en carton. La sleeve dépasse légèrement de la carte sur les quatre côtés." width="1200" height="1352" loading="lazy" decoding="async" style="max-width:420px;">
  <figcaption class="illustration__caption"><strong>Une carte sous sleeve</strong> · la sleeve d'abord, le top-loader ensuite · photo Lord Belbury, <a href="https://commons.wikimedia.org/wiki/File:Sleeved_playing_card.jpg">Wikimedia Commons</a>, licence <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a></figcaption>
</figure>

## Ce que tu peux faire

- **Mesurer.** Un hygromètre dans la pièce où dorment les cartes dit si tu es dans les repères ci-dessus.
- **Choisir la pièce.** Un endroit qui reste durablement au-dessus de 60 % d'humidité ne convient pas au papier. La stabilité compte autant que le chiffre.
- **Vérifier les plastiques.** Sleeves annoncées sans PVC, et jamais de carte nue dans un top-loader.
- **Ne pas frotter.** Aucune méthode de retrait du voile n'est documentée par les sources consultées. Cardmarket attribue le *clouding* à des micro-dommages de surface : frotter en ajoute.

Le matériel est détaillé dans [le guide de conservation à long terme](/2026/conserver-cartes-pokemon-long-terme-humidite-lumiere-tempera/) et dans [le guide des deux sleeves](/2026/pourquoi-utiliser-2-sleeves-pokemon-pour-cartes-rare-mega-ex/).

## FAQ

**Q : Une carte avec du frosting peut-elle être vendue Near Mint ?**
R : Difficilement sur Cardmarket : une carte Near Mint doit apparaître nette sous la lumière, et un voile terne visible (*clouding*) exclut cet état.

**Q : Le frosting vient-il de l'humidité ?**
R : Aucune source officielle ne l'établit. L'humidité élevée dégrade le papier, c'est documenté. Le lien avec ce voile précis ne l'est pas.

---

*Repères relevés le 10 décembre 2026 : [« Conditions des cartes », Cardmarket](https://help.cardmarket.com/fr/CardCondition) · [Care, Handling and Storage of Works on Paper](https://www.loc.gov/preservation/care/paper.html) et [Ask a Librarian](https://ask.loc.gov/preservation/faq/445765), Library of Congress · [How to Preserve Family Archives](https://www.archives.gov/preservation/family-archives/storing), National Archives · Notes de l'ICC [11/2](https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/storing-works-paper.html) et [15/1](https://www.canada.ca/en/conservation-institute/services/conservation-preservation-publications/canadian-conservation-institute-notes/care-rubber-plastic.html), Institut canadien de conservation · [guide des top-loaders, Ultra PRO](https://ultrapro.com/blogs/news/a-top-to-bottom-guide-on-toploaders) · [Topload Holder Info, BCW](https://www.bcwsupplies.com/Topload-Holder-Info).*

*Photo de couverture : Lord Belbury, [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Sleeved_playing_card.jpg), licence [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).*
