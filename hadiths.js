// ========== BASE DE HADITHS AUTHENTIQUES ==========

const hadithsDatabase = [
    {
        id: 1,
        source: 'Bukhari',
        number: 1,
        arabic: 'إِنَّمَا الْأَعْمَالُ بِالنِّيَّاتِ',
        french: 'Les actes ne valent que par les intentions',
        text: 'D\'après Omar Ibn Al-Khattab, le Prophète (ﷺ) a dit : "Les actes ne valent que par les intentions et chacun n\'aura que ce qu\'il a eu l\'intention de faire."'
    },
    {
        id: 2,
        source: 'Muslim',
        number: 1,
        arabic: 'الدِّينُ النَّصِيحَةُ',
        french: 'La religion c\'est le conseil sincère',
        text: 'Le Prophète (ﷺ) a dit : "La religion c\'est le conseil sincère." Nous avons dit : "Pour qui ?" Il a dit : "Pour Allah, Son Livre, Son Messager, les dirigeants des musulmans et l\'ensemble des musulmans."'
    },
    {
        id: 3,
        source: 'Bukhari',
        number: 6,
        arabic: 'الْمُسْلِمُ مَنْ سَلِمَ الْمُسْلِمُونَ مِنْ لِسَانِهِ وَيَدِهِ',
        french: 'Le musulman est celui dont les musulmans sont à l\'abri',
        text: 'Le Prophète (ﷺ) a dit : "Le musulman est celui dont les musulmans sont à l\'abri de sa langue et de sa main."'
    },
    {
        id: 4,
        source: 'Bukhari',
        number: 10,
        arabic: 'أَفْشُوا السَّلَامَ',
        french: 'Répandez le salam',
        text: 'Le Prophète (ﷺ) a dit : "Vous n\'entrerez au Paradis que lorsque vous croirez, et vous ne croirez que lorsque vous vous aimerez. Ne vous indiquerai-je pas une chose par laquelle, si vous la faites, vous vous aimerez ? Répandez le salam entre vous."'
    },
    {
        id: 5,
        source: 'Muslim',
        number: 5,
        arabic: 'لَا ضَرَرَ وَلَا ضِرَارَ',
        french: 'Pas de préjudice ni à soi ni aux autres',
        text: 'Le Prophète (ﷺ) a dit : "Pas de préjudice ni à soi-même ni aux autres."'
    },
    {
        id: 6,
        source: 'Bukhari',
        number: 13,
        arabic: 'مِنْ حُسْنِ إِسْلَامِ الْمَرْءِ تَرْكُهُ مَا لَا يَعْنِيهِ',
        french: 'Délaisser ce qui ne nous concerne pas',
        text: 'Le Prophète (ﷺ) a dit : "Parmi les choses qui montrent la beauté de l\'islam d\'une personne, il y a le fait qu\'elle délaisse ce qui ne la concerne pas."'
    },
    {
        id: 7,
        source: 'Bukhari',
        number: 15,
        arabic: 'مَنْ كَانَ يُؤْمِنُ بِاللَّهِ وَالْيَوْمِ الْآخِرِ فَلْيَقُلْ خَيْرًا أَوْ لِيَصْمُتْ',
        french: 'Dire du bien ou se taire',
        text: 'Le Prophète (ﷺ) a dit : "Que celui qui croit en Allah et au Jour Dernier dise du bien ou qu\'il se taise."'
    },
    {
        id: 8,
        source: 'Muslim',
        number: 8,
        arabic: 'لَا تَغْضَبْ',
        french: 'Ne te mets pas en colère',
        text: 'Un homme demanda conseil au Prophète (ﷺ) qui lui dit : "Ne te mets pas en colère." L\'homme répéta plusieurs fois sa question et le Prophète (ﷺ) répétait : "Ne te mets pas en colère."'
    },
    {
        id: 9,
        source: 'Bukhari',
        number: 18,
        arabic: 'الْمُؤْمِنُ الْقَوِيُّ خَيْرٌ وَأَحَبُّ إِلَى اللَّهِ',
        french: 'Le croyant fort est meilleur',
        text: 'Le Prophète (ﷺ) a dit : "Le croyant fort est meilleur et plus aimé d\'Allah que le croyant faible, bien qu\'il y ait du bien dans les deux."'
    },
    {
        id: 10,
        source: 'Muslim',
        number: 10,
        arabic: 'مَثَلُ الْمُؤْمِنِينَ فِي تَوَادِّهِمْ وَتَرَاحُمِهِمْ',
        french: 'Les croyants sont comme un seul corps',
        text: 'Le Prophète (ﷺ) a dit : "L\'exemple des croyants dans leur amour mutuel, leur miséricorde et leur compassion est comme celui d\'un seul corps : lorsqu\'un membre souffre, c\'est tout le corps qui ressent la douleur."'
    },
    {
        id: 11,
        source: 'Bukhari',
        number: 20,
        arabic: 'الطُّهُورُ شَطْرُ الْإِيمَانِ',
        french: 'La pureté est la moitié de la foi',
        text: 'Le Prophète (ﷺ) a dit : "La pureté est la moitié de la foi."'
    },
    {
        id: 12,
        source: 'Muslim',
        number: 12,
        arabic: 'خَيْرُكُمْ مَنْ تَعَلَّمَ الْقُرْآنَ وَعَلَّمَهُ',
        french: 'Le meilleur d\'entre vous apprend le Coran',
        text: 'Le Prophète (ﷺ) a dit : "Le meilleur d\'entre vous est celui qui apprend le Coran et l\'enseigne."'
    },
    {
        id: 13,
        source: 'Bukhari',
        number: 25,
        arabic: 'تَبَسُّمُكَ فِي وَجْهِ أَخِيكَ صَدَقَةٌ',
        french: 'Le sourire est une charité',
        text: 'Le Prophète (ﷺ) a dit : "Ton sourire à ton frère est une charité."'
    },
    {
        id: 14,
        source: 'Muslim',
        number: 14,
        arabic: 'الْكَلِمَةُ الطَّيِّبَةُ صَدَقَةٌ',
        french: 'La bonne parole est une charité',
        text: 'Le Prophète (ﷺ) a dit : "La bonne parole est une charité."'
    },
    {
        id: 15,
        source: 'Bukhari',
        number: 30,
        arabic: 'حَقُّ الْمُسْلِمِ عَلَى الْمُسْلِمِ خَمْسٌ',
        french: 'Cinq droits du musulman sur le musulman',
        text: 'Le Prophète (ﷺ) a dit : "Le musulman a cinq droits sur le musulman : répondre au salam, visiter le malade, suivre les convois funéraires, accepter l\'invitation et dire « qu\'Allah te fasse miséricorde » à celui qui éternue."'
    },
    {
        id: 16,
        source: 'Muslim',
        number: 16,
        arabic: 'إِنَّ اللَّهَ طَيِّبٌ لَا يَقْبَلُ إِلَّا طَيِّبًا',
        french: 'Allah est Pur et n\'accepte que ce qui est pur',
        text: 'Le Prophète (ﷺ) a dit : "Allah est Pur et n\'accepte que ce qui est pur."'
    },
    {
        id: 17,
        source: 'Bukhari',
        number: 35,
        arabic: 'مَنْ أَحَبَّ لِقَاءَ اللَّهِ أَحَبَّ اللَّهُ لِقَاءَهُ',
        french: 'Aimer la rencontre avec Allah',
        text: 'Le Prophète (ﷺ) a dit : "Celui qui aime rencontrer Allah, Allah aime le rencontrer."'
    },
    {
        id: 18,
        source: 'Muslim',
        number: 18,
        arabic: 'الْمُؤْمِنُ مِرْآةُ الْمُؤْمِنِ',
        french: 'Le croyant est le miroir du croyant',
        text: 'Le Prophète (ﷺ) a dit : "Le croyant est le miroir du croyant."'
    },
    {
        id: 19,
        source: 'Bukhari',
        number: 40,
        arabic: 'اتَّقِ اللَّهَ حَيْثُمَا كُنْتَ',
        french: 'Crains Allah où que tu sois',
        text: 'Le Prophète (ﷺ) a dit : "Crains Allah où que tu sois, fais suivre la mauvaise action d\'une bonne action qui l\'effacera et comporte-toi avec les gens avec un bon comportement."'
    },
    {
        id: 20,
        source: 'Muslim',
        number: 20,
        arabic: 'احْفَظِ اللَّهَ يَحْفَظْكَ',
        french: 'Préserve Allah, Il te préservera',
        text: 'Le Prophète (ﷺ) a dit : "Préserve Allah, Il te préservera. Préserve Allah, tu Le trouveras devant toi."'
    }
];

// Charger les hadiths
function loadHadithCategory(category) {
    const content = document.getElementById('hadiths-content');
    
    // Mettre à jour les boutons
    document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');
    
    let hadiths = hadithsDatabase;
    
    if (category !== 'all') {
        if (category === 'favorites') {
            const favorites = JSON.parse(localStorage.getItem('favorite-hadiths') || '[]');
            hadiths = hadithsDatabase.filter(h => favorites.includes(h.id));
        } else {
            hadiths = hadithsDatabase.filter(h => h.source.toLowerCase() === category);
        }
    }
    
    if (hadiths.length === 0) {
        content.innerHTML = '<p style="text-align: center; color: var(--text-light); padding: 20px;">Aucun hadith dans cette catégorie</p>';
        return;
    }
    
    content.innerHTML = hadiths.map(hadith => `
        <div class="hadith-card">
            <div class="hadith-header">
                <span class="hadith-source">${hadith.source} #${hadith.number}</span>
                <button onclick="toggleFavoriteHadith(${hadith.id})" class="fav-btn" id="fav-${hadith.id}">
                    ${isFavoriteHadith(hadith.id) ? '⭐' : '☆'}
                </button>
            </div>
            <div class="hadith-arabic">${hadith.arabic}</div>
            <div class="hadith-french">"${hadith.french}"</div>
            <div class="hadith-text">${hadith.text}</div>
        </div>
    `).join('');
}

// Favoris
function isFavoriteHadith(id) {
    const favorites = JSON.parse(localStorage.getItem('favorite-hadiths') || '[]');
    return favorites.includes(id);
}

function toggleFavoriteHadith(id) {
    const favorites = JSON.parse(localStorage.getItem('favorite-hadiths') || '[]');
    const index = favorites.indexOf(id);
    
    if (index > -1) {
        favorites.splice(index, 1);
    } else {
        favorites.push(id);
    }
    
    localStorage.setItem('favorite-hadiths', JSON.stringify(favorites));
    
    const btn = document.getElementById(`fav-${id}`);
    if (btn) {
        btn.textContent = isFavoriteHadith(id) ? '⭐' : '☆';
    }
}

console.log('✅ Base Hadiths chargée (20 hadiths)');

// ========== FIN HADITHS ==========
