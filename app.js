const MAX_POINTS = 71;
let pointsSpentTotal = 0;
let isRemoveMode = false;
let currentClassKey = "paladin";

const CLASSES = {
    warrior: {
    name: "Guerrero",
    color: "#C79C6E",
    trees: [
      {
        name: "Armas",
        bgImage: "Armswarrior.jpg",
        points: 0,
        talents: [
          { id: "w_imp_hs", name: "Golpe Heroico Mej.", icon: "ability_rogue_ambush", row: 0, col: 0, max: 3, current: 0, desc: "Reduce el coste de ira de tu facultad Golpe heroico en 1/2/3 p." },
          { id: "w_defl", name: "Desvío", icon: "ability_parry", row: 0, col: 1, max: 5, current: 0, desc: "Aumenta tu probabilidad de parar un 1/2/3/4/5%." },
          { id: "w_imp_rend", name: "Desgarrar Mej.", icon: "ability_gouge", row: 0, col: 2, max: 2, current: 0, desc: "Aumenta el daño de sangrado infligido por tu facultad Desgarrar un 10/20%." },
          { id: "w_imp_charge", name: "Cargar Mej.", icon: "ability_warrior_charge", row: 1, col: 0, max: 2, current: 0, desc: "Aumenta la cantidad de ira generada por tu facultad Cargar en 5/10 p." },
          { id: "w_iron_will", name: "Voluntad de Hierro", icon: "spell_magic_magearmor", row: 1, col: 1, max: 3, current: 0, desc: "Reduce la duración de todos los efectos de Aturdimiento y Embelesamiento usados contra ti un 7/14/20%." },
          { id: "w_tact_mast", name: "Maestría Táctica", icon: "spell_nature_enchantarmor", row: 1, col: 2, max: 3, current: 0, desc: "Conservas hasta 15/20/25 p. de ira cuando cambias de actitud. También aumenta la amenaza generada por Abrumar y Golpe mortal en Actitud defensiva." },
          { id: "w_imp_op", name: "Abrumar Mej.", icon: "inv_sword_05", row: 2, col: 0, max: 2, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tu facultad Abrumar un 25/50%." },
          { id: "w_anger_mgmt", name: "Control de la Ira", icon: "spell_holy_blessingofstamina", row: 2, col: 1, max: 1, current: 0, desc: "Genera 1 p. de ira cada 3 s." },
          { id: "w_impale", name: "Empalar", icon: "ability_searingarrow", row: 2, col: 2, max: 2, current: 0, desc: "Aumenta el bonus de daño de golpe crítico de tus facultades un 10/20%." },
          { id: "w_deep_wounds", name: "Heridas Profundas", icon: "ability_backstab", row: 2, col: 3, max: 3, current: 0, reqId: "w_impale", desc: "Tus golpes críticos hacen sangrar al objetivo un 16/32/48% del daño medio de tu arma cuerpo a cuerpo durante 6 s." },
          { id: "w_2h_spec", name: "Espec. Armas 2M", icon: "inv_axe_09", row: 3, col: 1, max: 3, current: 0, desc: "Aumenta el daño que infliges con armas cuerpo a cuerpo de dos manos un 2/4/6%." },
          { id: "w_taste_blood", name: "Gusto por la Sangre", icon: "ability_rogue_hungerforblood", row: 3, col: 2, max: 3, current: 0, desc: "Cada vez que tu Desgarrar inflige daño, tienes un 33/66/100% de probabilidad de activar Abrumar durante 9 s." },
          { id: "w_poleaxe_spec", name: "Espec. Astas/Hachas", icon: "inv_axe_06", row: 4, col: 0, max: 5, current: 0, desc: "Aumenta tu probabilidad de golpe crítico y daño crítico con hachas y armas de asta un 1/2/3/4/5%." },
          { id: "w_sweep_strikes", name: "Golpes de Barrido", icon: "ability_rogue_slicedice", row: 4, col: 1, max: 1, current: 0, desc: "Tus siguientes 5 ataques cuerpo a cuerpo golpean a un enemigo cercano adicional." },
          { id: "w_mace_spec", name: "Espec. en Mazas", icon: "inv_mace_01", row: 4, col: 2, max: 5, current: 0, desc: "Tus ataques con mazas ignoran hasta un 3/6/9/12/15% de la armadura de tu oponente." },
          { id: "w_sword_spec", name: "Espec. en Espadas", icon: "inv_sword_27", row: 4, col: 3, max: 5, current: 0, desc: "Otorga un 2/4/6/8/10% de probabilidad de conseguir un ataque extra tras golpear con una espada." },
          { id: "w_weap_mast", name: "Maestría en Armas", icon: "ability_warrior_weaponmastery", row: 5, col: 0, max: 2, current: 0, desc: "Reduce la probabilidad de que tus ataques sean esquivados un 1/2% y reduce la duración de Desarmar un 25/50%." },
          { id: "w_imp_hamstring", name: "Seccionar Mej.", icon: "ability_shockwave", row: 5, col: 2, max: 3, current: 0, desc: "Otorga a tu facultad Seccionar un 5/10/15% de probabilidad de inmovilizar al objetivo durante 5 s." },
          { id: "w_trauma", name: "Trauma", icon: "ability_warrior_bloodnova", row: 5, col: 3, max: 2, current: 0, desc: "Tus golpes críticos cuerpo a cuerpo aumentan la efectividad de los efectos de sangrado en el objetivo un 15/30% durante 1 min." },
          { id: "w_second_wind", name: "Segundo Aliento", icon: "ability_hunter_harass", row: 6, col: 0, max: 2, current: 0, desc: "Siempre que te aturden o inmovilizan, generas 10/20 p. de ira y un 5/10% de tu salud total durante 10 s." },
          { id: "w_mortal_strike", name: "Golpe Mortal", icon: "ability_warrior_savageblow", row: 6, col: 1, max: 1, current: 0, reqId: "w_sweep_strikes", desc: "Un golpe brutal que inflige daño con arma más 380 p. y reduce la sanación recibida por el objetivo un 50% durante 10 s." },
          { id: "w_str_arms", name: "Fuerza de Armas", icon: "ability_warrior_offensivestance", row: 6, col: 2, max: 2, current: 0, desc: "Aumenta tu fuerza y aguante totales un 2/4% y tu pericia en 2/4 p." },
          { id: "w_imp_slam", name: "Embate Mej.", icon: "ability_warrior_decisivestrike", row: 6, col: 3, max: 2, current: 0, desc: "Reduce el tiempo de lanzamiento de tu facultad Embate 0.5/1 s." },
          { id: "w_juggernaut", name: "Fuerza Irresistible", icon: "ability_warrior_bullrush", row: 7, col: 0, max: 1, current: 0, desc: "Tu facultad Cargar ahora se puede usar en combate, pero su tiempo de reutilización aumenta 5 s. Además aumenta el crítico de Embate o Golpe mortal un 25% durante 10 s." },
          { id: "w_imp_ms", name: "Golpe Mortal Mej.", icon: "ability_warrior_savageblow", row: 7, col: 1, max: 3, current: 0, reqId: "w_mortal_strike", desc: "Aumenta el daño de Golpe mortal un 3/6/10% y reduce su tiempo de reutilización 0.3/0.7/1 s." },
          { id: "w_unrelent_assault", name: "Asalto Implacable", icon: "ability_warrior_unrelentingassault", row: 7, col: 2, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de Abrumar y Revancha 2/4 s y aumenta su daño un 10/20%. Si golpeas con Abrumar mientras lanzan hechizos, reduce su daño mágico y sanación un 25/50% durante 6 s." },
          { id: "w_sudden_death", name: "Muerte Súbita", icon: "ability_warrior_improveddisciplines", row: 8, col: 0, max: 3, current: 0, desc: "Tus golpes cuerpo a cuerpo tienen un 3/6/9% de probabilidad de permitir el uso de Ejecutar sin importar la salud del objetivo, conservando al menos 3/7/10 p. de ira." },
          { id: "w_endless_rage", name: "Ira Interminable", icon: "ability_warrior_endlessrage", row: 8, col: 1, max: 1, current: 0, desc: "Generas un 25% más de ira al infligir daño." },
          { id: "w_blood_frenzy", name: "Frenesí Sangriento", icon: "ability_warrior_bloodfrenzy", row: 8, col: 2, max: 2, current: 0, desc: "Aumenta tu velocidad de ataque cuerpo a cuerpo un 5/10%. Además tus efectos de Desgarrar y Heridas profundas aumentan el daño físico recibido por el objetivo un 2/4%." },
          { id: "w_wrecking_crew", name: "Equipo de Demolición", icon: "ability_warrior_trauma", row: 9, col: 1, max: 5, current: 0, desc: "Tus golpes críticos cuerpo a cuerpo enfurecen al guerrero, aumentando todo el daño infligido un 2/4/6/8/10% durante 12 s." },
          { id: "w_bladestorm", name: "Filotormenta", icon: "ability_warrior_bladestorm", row: 10, col: 1, max: 1, current: 0, desc: "Te conviertes al instante en un torbellino de acero que golpea a hasta 4 objetivos cercanos cada 1 s durante 6 s, siendo inmune a efectos de pérdida de control." }
        ]
      },
      {
        name: "Furia",
        bgImage: "Furywarrior.jpg",
        points: 0,
        talents: [
          { id: "f_armored_teeth", name: "Armado hasta Dientes", icon: "inv_shoulder_22", row: 0, col: 0, max: 3, current: 0, desc: "Aumenta tu poder de ataque en 1/2/3 p. por cada 108 p. de armadura que tengas." },
          { id: "f_booming_voice", name: "Voz Retumbante", icon: "spell_nature_purge", row: 0, col: 1, max: 2, current: 0, desc: "Aumenta el área de efecto y la duración de Grito de batalla, Grito desmoralizador y Grito de orden un 25/50%." },
          { id: "f_cruelty", name: "Crueldad", icon: "ability_rogue_eviscerate", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta tu probabilidad de golpe crítico con armas cuerpo a cuerpo un 1/2/3/4/5%." },
          { id: "f_imp_demo", name: "Grito Desmor. Mej.", icon: "ability_warrior_warcry", row: 1, col: 1, max: 5, current: 0, desc: "Aumenta la reducción de poder de ataque cuerpo a cuerpo de tu Grito desmoralizador un 8/16/24/32/40%." },
          { id: "f_unbridled", name: "Cólera Desenfrenada", icon: "spell_nature_stoneclawtotem", row: 1, col: 2, max: 5, current: 0, desc: "Otorga una probabilidad de generar 1 p. de ira adicional cuando infliges daño cuerpo a cuerpo con un arma." },
          { id: "f_imp_cleave", name: "Rajar Mej.", icon: "ability_warrior_cleave", row: 2, col: 0, max: 3, current: 0, desc: "Aumenta el bonus de daño de tu facultad Rajar un 40/80/120%." },
          { id: "f_piercing_howl", name: "Aullido Perforador", icon: "spell_shadow_deathscream", row: 2, col: 1, max: 1, current: 0, desc: "Aturde a todos los enemigos en un radio de 10 m, reduciendo su velocidad de movimiento un 50% durante 6 s." },
          { id: "f_blood_craze", name: "Locura Sangrienta", icon: "spell_shadow_summonimp", row: 2, col: 2, max: 3, current: 0, desc: "Regenera un 2/4/6% de tu salud total durante 6 s tras recibir un golpe crítico." },
          { id: "f_comm_pres", name: "Presencia de Orden", icon: "spell_nature_focusedmind", row: 2, col: 3, max: 5, current: 0, desc: "Aumenta el bonus de poder de ataque de tu Grito de batalla y la salud de tu Grito de orden un 5/10/15/20/25%." },
          { id: "f_dual_wield", name: "Espec. Doble Emp.", icon: "ability_dualwield", row: 3, col: 0, max: 5, current: 0, desc: "Aumenta el daño infligido por tu arma de mano izquierda un 5/10/15/20/25%." },
          { id: "f_imp_exec", name: "Ejecutar Mej.", icon: "inv_sword_48", row: 3, col: 1, max: 2, current: 0, desc: "Reduce el coste de ira de tu facultad Ejecutar en 2/5 p." },
          { id: "f_enrage", name: "Enfurecer", icon: "spell_shadow_unholyfrenzy", row: 3, col: 2, max: 5, current: 0, desc: "Te otorga un 30% de probabilidad de recibir un bonus de daño físico del 2/4/6/8/10% durante 12 s tras recibir daño." },
          { id: "f_precision", name: "Precisión", icon: "ability_marksmanship", row: 4, col: 0, max: 3, current: 0, desc: "Aumenta tu probabilidad de golpear con armas cuerpo a cuerpo un 1/2/3%." },
          { id: "f_death_wish", name: "Deseo de la Muerte", icon: "spell_shadow_deathpact", row: 4, col: 1, max: 1, current: 0, desc: "Te enfureces, aumentando tu daño físico un 20% y otorgándote inmunidad al Miedo, pero aumentando todo el daño recibido un 5% durante 30 s." },
          { id: "f_imp_intercept", name: "Interceptar Mej.", icon: "ability_rogue_sprint", row: 4, col: 2, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tu facultad Interceptar 5/10 s." },
          { id: "f_imp_bers_rage", name: "Ira Rabiosa Mej.", icon: "spell_nature_ancestralguardian", row: 5, col: 0, max: 2, current: 0, desc: "Tu facultad Ira rabiosa genera 10/20 p. de ira al usarla." },
          { id: "f_flurry", name: "Aluvión", icon: "ability_ghoulfrenzy", row: 5, col: 2, max: 5, current: 0, desc: "Aumenta tu velocidad de ataque cuerpo a cuerpo un 5/10/15/20/25% para tus siguientes 3 golpes tras lograr un golpe crítico cuerpo a cuerpo." },
          { id: "f_intensify_rage", name: "Intensificar Ira", icon: "ability_warrior_endlessrage", row: 6, col: 0, max: 3, current: 0, desc: "Reduce el tiempo de reutilización de Ira sangrienta, Ira rabiosa, Temeridad y Deseo de la muerte un 11/22/33%." },
          { id: "f_bloodthirst", name: "Sed de Sangre", icon: "spell_nature_bloodlust", row: 6, col: 1, max: 1, current: 0, reqId: "f_death_wish", desc: "Ataca al instante al objetivo infligiendo daño igual al 50% de tu poder de ataque. Además tus siguientes 3 ataques cuerpo a cuerpo restauran un 1% de tu salud máxima." },
          { id: "f_imp_whirlwind", name: "Torbellino Mej.", icon: "ability_whirlwind", row: 6, col: 3, max: 2, current: 0, desc: "Aumenta el daño de tu facultad Torbellino un 10/20%." },
          { id: "f_furious_attacks", name: "Ataques Furiosos", icon: "ability_warrior_furiousresolve", row: 7, col: 0, max: 2, current: 0, desc: "Tus ataques cuerpo a cuerpo normales tienen probabilidad de reducir toda la sanación recibida por el objetivo un 25% durante 10 s. Se acumula hasta 2 veces." },
          { id: "f_imp_bers_stance", name: "Actitud Rabiosa Mej.", icon: "ability_racial_avatar", row: 7, col: 3, max: 5, current: 0, desc: "Aumenta la fuerza un 4/8/12/16/20% y reduce la amenaza generada un 2/4/6/8/10% mientras estás en Actitud rabiosa." },
          { id: "f_heroic_fury", name: "Furia Heroica", icon: "ability_heroicleap", row: 8, col: 0, max: 1, current: 0, desc: "Elimina todos los efectos de inmovilización y reinicia el tiempo de reutilización de tu facultad Interceptar." },
          { id: "f_rampage", name: "Desenfreno", icon: "ability_warrior_rampage", row: 8, col: 1, max: 1, current: 0, reqId: "f_bloodthirst", desc: "Aumenta la probabilidad de golpe crítico cuerpo a cuerpo y a distancia de todos los miembros del grupo o banda en un radio de 100 m un 5%." },
          { id: "f_bloodsurge", name: "Oleada de Sangre", icon: "ability_warrior_bloodsurge", row: 8, col: 2, max: 3, current: 0, desc: "Tus golpes con Golpe heroico, Sed de sangre y Torbellino tienen un 7/14/20% de probabilidad de hacer que tu siguiente Embate sea instantáneo durante 5 s." },
          { id: "f_unending_fury", name: "Furia Interminable", icon: "ability_warrior_intensifyrage", row: 9, col: 1, max: 5, current: 0, desc: "Aumenta el daño infligido por tus facultades Embate, Torbellino y Sed de sangre un 2/4/6/8/10%." },
          { id: "f_titans_grip", name: "Empuñadura de Titán", icon: "ability_warrior_titansgrip", row: 10, col: 1, max: 1, current: 0, desc: "Te permite equipar hachas, mazas y espadas de dos manos en una sola mano, pero reduce el daño físico que infliges un 10%." }
        ]
      },
      {
        name: "Protección",
        bgImage: "Protectionwarrior.jpg",
        points: 0,
        talents: [
          { id: "p_imp_bloodrage", name: "Ira Sangrienta Mej.", icon: "ability_racial_bloodrage", row: 0, col: 0, max: 2, current: 0, desc: "Aumenta la ira instantánea generada por tu facultad Ira sangrienta en 2/5 p. y la ira generada con el tiempo un 25/50%." },
          { id: "p_shield_spec", name: "Espec. en Escudos", icon: "inv_shield_06", row: 0, col: 1, max: 5, current: 0, desc: "Aumenta tu probabilidad de bloquear ataques con un escudo un 1/2/3/4/5% y tienes un 20/40/60/80/100% de probabilidad de generar 5 p. de ira al bloquear, esquivar o parar." },
          { id: "p_imp_tc", name: "Atronar Mej.", icon: "ability_thunderclap", row: 0, col: 2, max: 3, current: 0, desc: "Reduce el coste de ira de tu facultad Atronar en 1/2/4 p., aumenta su daño un 10/20/30% y aumenta su efecto de ralentización un 4/7/10%." },
          { id: "p_incite", name: "Incitar", icon: "ability_warrior_incite", row: 1, col: 1, max: 3, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tus facultades Golpe heroico, Atronar y Rajar un 5/10/15%." },
          { id: "p_anticipation", name: "Anticipación", icon: "spell_nature_mirrorimage", row: 1, col: 2, max: 5, current: 0, desc: "Aumenta tu probabilidad de esquivar un 1/2/3/4/5%." },
          { id: "p_last_stand", name: "Última Carga", icon: "spell_holy_ashestoashes", row: 2, col: 0, max: 1, current: 0, desc: "Cuando se activa, esta facultad te otorga temporalmente un 30% de tu salud máxima durante 20 s. Al expirar el efecto, la salud se pierde." },
          { id: "p_imp_revenge", name: "Revancha Mej.", icon: "ability_warrior_revenge", row: 2, col: 1, max: 2, current: 0, desc: "Aumenta el daño de tu facultad Revancha un 30/60% y hace que Revancha golpee a un objetivo adicional por la mitad de daño." },
          { id: "p_shield_mast", name: "Maestría con Escudos", icon: "ability_warrior_shieldmastery", row: 2, col: 2, max: 2, current: 0, desc: "Aumenta tu valor de bloqueo un 15/30% y reduce el tiempo de reutilización de tu facultad Bloquear con escudo 10/20 s." },
          { id: "p_toughness", name: "Consistencia", icon: "spell_holy_devotion", row: 2, col: 3, max: 5, current: 0, desc: "Aumenta tu valor de armadura de los objetos un 2/4/6/8/10% y reduce la duración de todos los efectos de reducción de movimiento un 6/12/18/24/30%." },
          { id: "p_imp_spell_refl", name: "Reflejo Hechizos Mej.", icon: "ability_warrior_shieldreflection", row: 3, col: 0, max: 2, current: 0, desc: "Reduce la probabilidad de que te alcancen los hechizos un 2/4% y cuando se usa Reflejo de hechizos ayudará a reflejar el primer hechizo lanzado contra los 2/4 miembros del grupo más cercanos." },
          { id: "p_imp_disarm", name: "Desarmar Mej.", icon: "ability_warrior_disarm", row: 3, col: 1, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tu facultad Desarmar 10/20 s y hace que el objetivo reciba un 5/10% más de daño mientras está desarmado." },
          { id: "p_puncture", name: "Punzón", icon: "ability_warrior_sunder", row: 3, col: 2, max: 3, current: 0, desc: "Reduce el coste de ira de tus facultades Hender armadura y Devastar en 1/2/3 p." },
          { id: "p_imp_disciplines", name: "Disciplinas Mej.", icon: "ability_warrior_improveddisciplines", row: 4, col: 0, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tus facultades Muro de escudo, Represalias y Temeridad 30/60 s." },
          { id: "p_conc_blow", name: "Golpe de Conmoción", icon: "ability_thunderbolt", row: 4, col: 1, max: 1, current: 0, desc: "Aturde al oponente durante 5 s e inflige daño basado en tu poder de ataque." },
          { id: "p_gag_order", name: "Orden de Mordaza", icon: "ability_warrior_shieldbash", row: 4, col: 2, max: 2, current: 0, desc: "Otorga a tus facultades Azote de escudo y Lanzamiento heroico un 50/100% de probabilidad de silenciar al objetivo durante 3 s y aumenta el daño de tu facultad Embate con escudo un 5/10%." },
          { id: "p_one_hand_spec", name: "Espec. Armas 1M", icon: "inv_sword_20", row: 5, col: 2, max: 5, current: 0, desc: "Aumenta el daño físico que infliges cuando llevas equipada un arma cuerpo a cuerpo de una mano un 2/4/6/8/10%." },
          { id: "p_imp_def_stance", name: "Actitud Defensiva Mej.", icon: "ability_warrior_defensivestance", row: 6, col: 0, max: 2, current: 0, desc: "Mientras estás en Actitud defensiva todo el daño de hechizos recibido se reduce un 3/6% y cuando bloqueas, paras o esquivas tienes un 50/100% de probabilidad de enfurecerte, aumentando el daño físico cuerpo a cuerpo un 5/10% durante 12 s." },
          { id: "p_vigilance", name: "Vigilancia", icon: "ability_warrior_vigilance", row: 6, col: 1, max: 1, current: 0, reqId: "p_conc_blow", desc: "Enfoca tu mirada protectora en un objetivo del grupo o banda, reduciendo el daño que recibe un 3% y transfiriendo el 10% de la amenaza que genera a ti. Además, cada vez que recibe un impacto, el tiempo de reutilización de tu Provocar se reinicia." },
          { id: "p_focused_rage", name: "Ira Enfocada", icon: "ability_warrior_focusedrage", row: 6, col: 2, max: 3, current: 0, desc: "Reduce el coste de ira de tus facultades ofensivas en 1/2/3 p." },
          { id: "p_vitality", name: "Vitalidad", icon: "inv_helmet_21", row: 7, col: 1, max: 3, current: 0, desc: "Aumenta tu aguante total un 3/6/9%, tu fuerza un 2/4/6% y tu pericia en 2/4/6 p." },
          { id: "p_safeguard", name: "Salvaguarda", icon: "ability_warrior_safeguard", row: 7, col: 2, max: 2, current: 0, desc: "Reduce el daño recibido por el objetivo de tu facultad Intervenir un 15/30% durante 6 s." },
          { id: "p_warbringer", name: "Belisario", icon: "ability_warrior_warbringer", row: 8, col: 0, max: 1, current: 0, desc: "Tus facultades Cargar, Interceptar e Intervenir ahora se pueden usar en combate y en cualquier actitud. Además Cargar e Interceptar eliminan todos los efectos de reducción de movimiento." },
          { id: "p_devastate", name: "Devastar", icon: "inv_sword_11", row: 8, col: 1, max: 1, current: 0, desc: "Hiende la armadura del objetivo provocando el efecto Hender armadura. Además inflige un 120% del daño con arma más 121 p. por cada aplicación de Hender armadura." },
          { id: "p_crit_block", name: "Bloqueo Crítico", icon: "ability_warrior_criticalblock", row: 8, col: 2, max: 3, current: 0, desc: "Tus bloqueos exitosos tienen un 20/40/60% de probabilidad de bloquear el doble de la cantidad normal y aumenta tu probabilidad de golpe crítico con Embate con escudo un 5/10/15%." },
          { id: "p_sword_board", name: "Espada y Escudo", icon: "ability_warrior_swordandboard", row: 9, col: 1, max: 3, current: 0, reqId: "p_devastate", desc: "Aumenta la probabilidad de golpe crítico de tu facultad Devastar un 5/10/15%, y cuando Devastar o Revancha infligen daño tienen un 10/20/30% de probabilidad de reiniciar el tiempo de reutilización de Embate con escudo y reducir su coste de ira un 100% durante 5 s." },
          { id: "p_damage_shield", name: "Escudo de Daño", icon: "inv_shield_31", row: 9, col: 2, max: 2, current: 0, desc: "Siempre que recibes un golpe cuerpo a cuerpo o bloqueas un ataque, infliges daño igual al 10/20% de tu valor de bloqueo." },
          { id: "p_shockwave", name: "Ola de Choque", icon: "ability_warrior_shockwave", row: 10, col: 1, max: 1, current: 0, desc: "Envía una onda de fuerza frente al guerrero que inflige daño (basado en poder de ataque) y aturde a todos los enemigos en un cono de 10 m durante 4 s." }
        ]
      }
    ]
  },
    paladin: {
    name: "Paladín",
    color: "#F58CBA",
    trees: [
            {
        name: "Sagrado",
        bgImage: "Holypaladin.jpg",
        points: 0,
        talents: [
          { id: "h_spir_focus", name: "Foco Espiritual", icon: "spell_arcane_blink", row: 0, col: 1, max: 5, current: 0, desc: "Otorga un 14/28/42/56/70% de probabilidad de evitar la pérdida de tiempo de lanzamiento al recibir daño mientras lanzas Destello de Luz o Luz Sagrada." },
          { id: "h_seals_pure", name: "Sellos Puros", icon: "ability_thunderbolt", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta el daño infligido por tus Sellos de Rectitud, Venganza y Corrupción y sus efectos de Sentencia un 3/6/9/12/15%." },
          { id: "h_heal_light", name: "Luz Sanadora", icon: "spell_holy_holybolt", row: 1, col: 0, max: 3, current: 0, desc: "Aumenta la sanación realizada por tus hechizos Luz Sagrada, Destello de Luz y Choque Sagrado un 4/8/12%." },
          { id: "h_div_int", name: "Intelecto Divino", icon: "spell_nature_sleep", row: 1, col: 1, max: 5, current: 0, desc: "Aumenta tu intelecto total un 2/4/6/8/10%." },
          { id: "h_unyield", name: "Fe Inquebrant.", icon: "spell_holy_unyieldingfaith", row: 1, col: 2, max: 2, current: 0, desc: "Reduce la duración de todos los efectos de Miedo y Desorientar usados contra ti un 15/30%." },
          { id: "h_aura_mast", name: "Maestría Auras", icon: "spell_holy_auramastery", row: 2, col: 0, max: 1, current: 0, desc: "Hace que tu Aura de concentración otorgue inmunidad a Silencio e Interrupción, y duplica el efecto de todas las demás auras durante 6 s." },
          { id: "h_illum", name: "Iluminación", icon: "spell_holy_greaterheal", row: 2, col: 1, max: 5, current: 0, desc: "Tras lograr un golpe crítico con Destello de Luz, Luz Sagrada o Choque Sagrado, tienes un 20/40/60/80/100% de probabilidad de ganar maná igual al 30% del coste base del hechizo." },
          { id: "h_imp_loh", name: "Impos. Manos Mej.", icon: "spell_holy_layonhands", row: 2, col: 2, max: 2, current: 0, desc: "Otorga al objetivo de tu Imposición de manos un 10/20% de armadura extra durante 15 s y reduce el tiempo de reutilización del hechizo 2/4 min." },
          { id: "h_imp_conc", name: "Aura Conc. Mej.", icon: "spell_holy_mindsooth", row: 3, col: 0, max: 3, current: 0, desc: "Aumenta el efecto de tu Aura de concentración un 5/10/15% y reduce la duración de Silencio e Interrupción un 10/20/30%." },
          { id: "h_imp_bow", name: "Bend. Sabiduría Mej.", icon: "spell_holy_sealofwisdom", row: 3, col: 2, max: 2, current: 0, desc: "Aumenta el efecto de tu Bendición de sabiduría un 10/20%." },
          { id: "h_blessed_hands", name: "Manos Benditas", icon: "ability_paladin_blessedhands", row: 3, col: 3, max: 2, current: 0, desc: "Reduce el coste de maná de Mano de libertad, Mano de salvación y Mano de sacrificio un 15/30% y aumenta su efectividad." },
          { id: "h_pure_heart", name: "Corazón Puro", icon: "spell_holy_pureofheart", row: 4, col: 0, max: 2, current: 0, desc: "Reduce la duración de los efectos de Maldición, Enfermedad y Veneno aplicados sobre ti un 15/30%." },
          { id: "h_div_favor", name: "Favor Divino", icon: "spell_holy_heal", row: 4, col: 1, max: 1, current: 0, reqId: "h_illum", desc: "Cuando se activa, otorga a tu siguiente Destello de Luz, Luz Sagrada o Choque Sagrado un 100% de probabilidad de golpe crítico." },
          { id: "h_sanc_light", name: "Luz Santificada", icon: "spell_holy_healingaura", row: 4, col: 2, max: 3, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tus hechizos Luz Sagrada y Choque Sagrado un 2/4/6%." },
          { id: "h_purif_power", name: "Poder Purificador", icon: "spell_holy_purifyingpower", row: 5, col: 0, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tus hechizos Purificar y Limpiar un 15/30% y aumenta el daño crítico de Exorcismo y Cólera Sagrada un 10/20%." },
          { id: "h_holy_power", name: "Poder Sagrado", icon: "spell_holy_power", row: 5, col: 2, max: 5, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tus hechizos Sagrados un 1/2/3/4/5%." },
          { id: "h_lights_grace", name: "Gracia de la Luz", icon: "spell_holy_lightsgrace", row: 6, col: 0, max: 3, current: 0, desc: "Otorga a tu Luz Sagrada un 33/66/100% de probabilidad de reducir el tiempo de lanzamiento de tu siguiente Luz Sagrada 0.5 s durante 15 s." },
          { id: "h_holy_shock", name: "Choque Sagrado", icon: "spell_holy_searinglight", row: 6, col: 1, max: 1, current: 0, reqId: "h_div_favor", desc: "Golpea instantáneamente al objetivo con energía Sagrada, infligiendo daño Sagrado a un enemigo o sanando a un aliado." },
          { id: "h_blessed_life", name: "Vida Bendita", icon: "spell_holy_blessedlife", row: 6, col: 2, max: 3, current: 0, desc: "Todos los ataques contra ti tienen un 4/7/10% de probabilidad de infligir la mitad de daño." },
          { id: "h_sacred_cleans", name: "Limpieza Sagrada", icon: "ability_paladin_sacredcleansing", row: 7, col: 0, max: 3, current: 0, desc: "Tu hechizo Limpiar tiene un 10/20/30% de probabilidad de aumentar la resistencia del objetivo a Enfermedades, Magia y Veneno un 30% durante 10 s." },
          { id: "h_holy_guid", name: "Guía Sagrada", icon: "spell_holy_holyguidance", row: 7, col: 2, max: 5, current: 0, desc: "Aumenta tu poder con hechizos en una cantidad igual al 4/8/12/16/20% de tu intelecto total." },
          { id: "h_div_illum", name: "Iluminación Divina", icon: "spell_holy_divineillumination", row: 8, col: 0, max: 1, current: 0, desc: "Reduce el coste de maná de todos los hechizos un 50% durante 15 s." },
          { id: "h_judg_pure", name: "Sentencia Pura", icon: "ability_paladin_judgementofthepure", row: 8, col: 2, max: 5, current: 0, desc: "Tus Sentencias aumentan tu celeridad de lanzamiento y cuerpo a cuerpo un 3/6/9/12/15% durante 1 min." },
          { id: "h_inf_light", name: "Infusión de Luz", icon: "ability_paladin_infusionoflight", row: 9, col: 1, max: 2, current: 0, reqId: "h_holy_shock", desc: "Tus golpes críticos con Choque Sagrado reducen el tiempo de lanzamiento de tu siguiente Destello de Luz 0.75/1.5 s o aumentan el crítico de Luz Sagrada un 10/20%." },
          { id: "h_enlight_judg", name: "Sentencias Ilum.", icon: "ability_paladin_enlightenedjudgements", row: 9, col: 2, max: 2, current: 0, desc: "Aumenta el alcance de tus Sentencias 15/30 m y aumenta tu índice de golpe un 2/4%." },
          { id: "h_beacon", name: "Señal de la Luz", icon: "ability_paladin_beaconoflight", row: 10, col: 1, max: 1, current: 0, desc: "El objetivo se convierte en una Señal de la Luz para todos los miembros en un radio de 60 m. Cualquier sanación que lances sobre ellos también sanará un 100% a la Señal durante 1 min." }
        ]
      },
           {
        name: "Protección",
        bgImage: "Protpaladin.jpg",
        points: 0,
        talents: [
          { id: "p_divinity", name: "Divinidad", icon: "spell_holy_blindingheal", row: 0, col: 1, max: 5, current: 0, desc: "Aumenta toda la sanación realizada por ti y toda la sanación recibida un 1/2/3/4/5%." },
          { id: "p_div_str", name: "Fuerza Divina", icon: "ability_golemthunderclap", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta tu fuerza total un 3/6/9/12/15%." },
          { id: "p_stoicism", name: "Estoicismo", icon: "spell_holy_stoicism", row: 1, col: 0, max: 3, current: 0, desc: "Reduce la duración de todos los efectos de Aturdimiento un 10/20/30% y reduce la probabilidad de que tus hechizos sean disipados un 10/20/30%." },
          { id: "p_guard_favor", name: "Favor Guardián", icon: "spell_holy_sealofprotection", row: 1, col: 1, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tu Mano de protección 60/120 s y aumenta la duración de Mano de libertad 2/4 s." },
          { id: "p_antic", name: "Anticipación", icon: "spell_magic_lesserinvisibilty", row: 1, col: 2, max: 5, current: 0, desc: "Aumenta tu probabilidad de esquivar un 1/2/3/4/5%." },
          { id: "p_div_sac", name: "Sacrificio Divino", icon: "spell_holy_powerwordbarrier", row: 2, col: 0, max: 1, current: 0, desc: "Transfiere un 30% de todo el daño recibido por los miembros del grupo al paladín durante 10 s (se cancela al bajar del 20% de salud)." },
          { id: "p_imp_rf", name: "Furia Recta Mej.", icon: "spell_holy_sealoffury", row: 2, col: 1, max: 3, current: 0, desc: "Mientras Furia recta está activa, todo el daño recibido se reduce un 2/4/6%." },
          { id: "p_toughness", name: "Consistencia", icon: "spell_holy_devotion", row: 2, col: 2, max: 5, current: 0, desc: "Aumenta el valor de armadura de los objetos un 2/4/6/8/10% y reduce la duración de los efectos de reducción de movimiento un 6/12/18/24/30%." },
          { id: "p_div_guard", name: "Guardián Divino", icon: "spell_holy_powerwordbarrier", row: 3, col: 0, max: 2, current: 0, reqId: "p_div_sac", desc: "Cuando Sacrificio divino está activo, el daño recibido por el grupo y banda se reduce un 10/20% adicional durante 6 s." },
          { id: "p_imp_hoj", name: "Martillo Just. Mej.", icon: "spell_holy_sealofmight", row: 3, col: 1, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tu hechizo Martillo de justicia 10/20 s." },
          { id: "p_imp_devo", name: "Aura Devoción Mej.", icon: "spell_holy_devotionaura", row: 3, col: 2, max: 3, current: 0, desc: "Aumenta el bonus de armadura de tu Aura de devoción un 17/34/50% y aumenta la sanación recibida por los afectados un 2/4/6%." },
          { id: "p_bless_sanc", name: "Bend. Salvaguardia", icon: "spell_nature_lightningshield", row: 4, col: 1, max: 1, current: 0, desc: "Otorga una bendición que reduce todo el daño recibido un 3%, aumenta fuerza y aguante un 10%, y restaura 2% de maná al bloquear, parar o esquivar." },
          { id: "p_reckoning", name: "Expiación", icon: "spell_holy_blessingofstrength", row: 4, col: 2, max: 5, current: 0, desc: "Otorga un 2/4/6/8/10% de probabilidad tras recibir daño de que tus próximos 4 golpes con arma generen un ataque extra." },
          { id: "p_sacred_duty", name: "Deber Sagrado", icon: "spell_holy_divineintervention", row: 5, col: 0, max: 2, current: 0, desc: "Aumenta tu aguante total un 2/4% y reduce el tiempo de reutilización de Escudo divino y Protección divina 30/60 s." },
          { id: "p_one_hand", name: "Espec. 1 Mano", icon: "inv_sword_20", row: 5, col: 2, max: 3, current: 0, desc: "Aumenta todo el daño que infliges un 4/7/10% cuando llevas equipada un arma cuerpo a cuerpo de una mano." },
          { id: "p_spir_attun", name: "Armonía Espiritual", icon: "spell_holy_revivechampion", row: 6, col: 0, max: 2, current: 0, desc: "Facultad pasiva que otorga al paladín maná igual al 5/10% de la cantidad sanada cuando otros aliados le sanan." },
          { id: "p_holy_shield", name: "Escudo Sagrado", icon: "spell_holy_blessingofprotection", row: 6, col: 1, max: 1, current: 0, reqId: "p_bless_sanc", desc: "Aumenta la probabilidad de bloquear un 30% durante 10 s e inflige daño Sagrado por cada bloqueo (8 cargas)." },
          { id: "p_ardent_def", name: "Defensor Ardiente", icon: "spell_holy_ardentdefender", row: 6, col: 2, max: 3, current: 0, desc: "El daño que te deje por debajo del 35% de salud se reduce un 7/13/20%. Además, un ataque que te mataría te sana hasta un 10/20/30% (2 min CD)." },
          { id: "p_redoubt", name: "Baluarte", icon: "ability_defend", row: 7, col: 0, max: 3, current: 0, desc: "Aumenta tu valor de bloqueo un 10/20/30% y los ataques dañinos contra ti tienen un 10% de probabilidad de aumentar tu bloqueo un 10/20/30%." },
          { id: "p_comb_exp", name: "Pericia Combate", icon: "spell_holy_weaponmastery", row: 7, col: 2, max: 3, current: 0, desc: "Aumenta tu pericia en 2/4/6, el aguante total un 2/4/6% y la probabilidad de golpe crítico un 2/4/6%." },
          { id: "p_touched_light", name: "Tocado por la Luz", icon: "ability_paladin_touchedbylight", row: 8, col: 0, max: 3, current: 0, desc: "Aumenta tu poder con hechizos en una cantidad igual al 20/40/60% de tu fuerza y aumenta la sanación crítica un 10/20/30%." },
          { id: "p_aveng_shield", name: "Escudo Vengador", icon: "spell_holy_avengersshield", row: 8, col: 1, max: 1, current: 0, reqId: "p_holy_shield", desc: "Lanza un escudo sagrado al enemigo que inflige daño Sagrado, lo atonta y salta hasta a 2 enemigos cercanos." },
          { id: "p_guarded_light", name: "Guía de la Luz", icon: "ability_paladin_gaurdedbythelight", row: 8, col: 2, max: 2, current: 0, desc: "Reduce el daño con hechizos recibido un 3/6% y otorga un 50/100% de probabilidad de reiniciar la duración de Súplica divina al golpear." },
          { id: "p_shield_temp", name: "Escudo Templario", icon: "ability_paladin_shieldofthetemplar", row: 9, col: 1, max: 3, current: 0, reqId: "p_aveng_shield", desc: "Reduce todo el daño recibido un 1/2/3% y otorga a Escudo de vengador un 33/66/100% de probabilidad de silenciar a los objetivos 3 s." },
          { id: "p_judg_just", name: "Sentencias Justos", icon: "ability_paladin_judgementsofthejust", row: 9, col: 2, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de Martillo del honrado 1/2 s y tus Sentencias reducen la velocidad de ataque cuerpo a cuerpo del objetivo un 10/20%." },
          { id: "p_hammer_right", name: "Martillo Honrado", icon: "ability_paladin_hammeroftherighteous", row: 10, col: 1, max: 1, current: 0, desc: "Golpea al objetivo actual y hasta a 2 objetivos cercanos más, infligiendo 4 veces el daño por segundo de tu arma principal como daño Sagrado." }
        ]
      },
            {
        name: "Reprensión",
        bgImage: "Reprepaladin.jpg",
        points: 0,
        talents: [
          { id: "r_deflection", name: "Desvío", icon: "ability_parry", row: 0, col: 1, max: 5, current: 0, desc: "Aumenta tu probabilidad de parar un 1/2/3/4/5%." },
          { id: "r_benediction", name: "Bendición", icon: "spell_frost_windwalkon", row: 0, col: 2, max: 5, current: 0, desc: "Reduce el coste de maná de todos los hechizos instantáneos un 2/4/6/8/10%." },
          { id: "r_imp_judg", name: "Sentencias Mej.", icon: "spell_holy_righteousfury", row: 1, col: 0, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tus hechizos de Sentencia 1/2 s." },
          { id: "r_heart_crus", name: "Corazón Cruzado", icon: "spell_holy_holysmite", row: 1, col: 1, max: 3, current: 0, desc: "Además del efecto normal, tus Sentencias también aumentan la probabilidad de golpe crítico de todos los ataques contra ese objetivo un 1/2/3%." },
          { id: "r_imp_boa", name: "Bend. Poderío Mej.", icon: "spell_holy_fistofjustice", row: 1, col: 2, max: 2, current: 0, desc: "Aumenta el bonus de poder de ataque de tu Bendición de poderío un 12/25%." },
          { id: "r_vindication", name: "Vindicación", icon: "spell_holy_vindication", row: 2, col: 0, max: 2, current: 0, desc: "Otorga a los ataques dañinos del paladín la probabilidad de reducir el poder de ataque del objetivo 23/46% (a nivel 80) durante 10 s." },
          { id: "r_conviction", name: "Convicción", icon: "spell_holy_retributionaura", row: 2, col: 1, max: 5, current: 0, desc: "Aumenta tu probabilidad de lograr un golpe crítico con todos los hechizos y ataques un 1/2/3/4/5%." },
          { id: "r_seal_comm", name: "Sello de Orden", icon: "ability_warrior_innerrage", row: 2, col: 2, max: 1, current: 0, desc: "Todos los ataques cuerpo a cuerpo infligen un 36% de daño de arma como daño Sagrado adicional y golpean hasta a 2 objetivos extra." },
          { id: "r_pursuit_just", name: "Búsqueda Justicia", icon: "spell_holy_persuitofjustice", row: 2, col: 3, max: 2, current: 0, desc: "Reduce la duración de todos los efectos de Desarmar un 25/50% y aumenta la velocidad de movimiento y de montura un 8/15%." },
          { id: "r_eye_for_eye", name: "Ojo por Ojo", icon: "spell_holy_eyeforaneye", row: 3, col: 0, max: 2, current: 0, desc: "Todos los golpes críticos contra ti infligen un 5/10% del daño recibido al atacante como daño Sagrado." },
          { id: "r_sanct_battle", name: "Santidad Batalla", icon: "spell_holy_holynova", row: 3, col: 2, max: 3, current: 0, desc: "Aumenta tu probabilidad de golpe crítico con hechizos y ataques cuerpo a cuerpo un 1/2/3% y aumenta el daño de Exorcismo y Golpe de cruzado un 5/10/15%." },
          { id: "r_crusade", name: "Cruzada", icon: "spell_holy_crusade", row: 3, col: 3, max: 3, current: 0, desc: "Aumenta todo el daño infligido un 1/2/3% y todo el daño infligido contra humanoides, demonios, no-muertos y elementales un 1/2/3% adicional." },
          { id: "r_two_hand", name: "Espec. 2 Manos", icon: "inv_hammer_04", row: 4, col: 0, max: 3, current: 0, desc: "Aumenta el daño que infliges con armas cuerpo a cuerpo de dos manos un 2/4/6%." },
          { id: "r_sanct_ret", name: "Reprensión Santif.", icon: "spell_holy_mindvision", row: 4, col: 2, max: 1, current: 0, desc: "Aumenta el daño infligido por Aura de reprensión un 50% y todo el daño causado por objetivos afectados por cualquiera de tus auras aumenta un 3%." },
          { id: "r_vengeance", name: "Venganza", icon: "ability_racial_avatar", row: 5, col: 1, max: 3, current: 0, reqId: "r_conviction", desc: "Otorga un 1/2/3% de bonus de daño físico y Sagrado durante 30 s tras lograr un golpe crítico (se acumula hasta 3 veces)." },
          { id: "r_div_purpose", name: "Propósito Divino", icon: "spell_holy_divinepurpose", row: 5, col: 2, max: 2, current: 0, desc: "Reduce tu probabilidad de ser alcanzado por hechizos y ataques a distancia un 2/4% y otorga a Mano de libertad un 50/100% de probabilidad de eliminar efectos de Aturdimiento." },
          { id: "r_art_of_war", name: "El Arte de la Guerra", icon: "ability_paladin_artofwar", row: 6, col: 0, max: 2, current: 0, desc: "Aumenta el daño crítico de Sentencias, Golpe de cruzado y Tormenta divina un 5/10% y tus golpes críticos cuerpo a cuerpo hacen que tu siguiente Destello de Luz o Exorcismo sea instantáneo." },
          { id: "r_repentance", name: "Arrepentimiento", icon: "spell_holy_prayerofhealing", row: 6, col: 1, max: 1, current: 0, desc: "Pone al objetivo enemigo en estado de meditación, incapacitándolo hasta 1 min (6 s en PvP). El daño despierta al objetivo." },
          { id: "r_judg_wise", name: "Sentencias Sabios", icon: "ability_paladin_judgementofthewise" , row: 6, col: 2, max: 3, current: 0, desc: "Tus Sentencias dañinas tienen un 33/66/100% de probabilidad de otorgar Reabastecimiento a hasta 10 miembros de banda y te otorgan al instante un 25% de tu maná base." },
          { id: "r_fanaticism", name: "Fanatismo", icon: "spell_holy_fanaticism", row: 7, col: 1, max: 3, current: 0, reqId: "r_repentance", desc: "Aumenta la probabilidad de golpe crítico de todas las Sentencias que puedan ser críticas un 6/12/18% y reduce la amenaza generada un 10/20/30%." },
          { id: "r_sanct_wrath", name: "Cólera Santificada", icon: "ability_paladin_sanctifiedwrath", row: 7, col: 2, max: 2, current: 0, desc: "Aumenta la probabilidad de crítico de Martillo de cólera un 25/50%, reduce el CD de Cólera vengativa 30/60 s y hace que el 25/50% de tu daño ignore efectos de reducción de daño." },
          { id: "r_swift_ret", name: "Reprensión Presta", icon: "ability_paladin_swiftretribution", row: 8, col: 0, max: 3, current: 0, desc: "Tus auras también aumentan la velocidad de lanzamiento, cuerpo a cuerpo y a distancia un 1/2/3%." },
          { id: "r_crus_strike", name: "Golpe de Cruzado", icon: "spell_holy_crusaderstrike", row: 8, col: 1, max: 1, current: 0, desc: "Un golpe instantáneo que inflige un 75% de daño con arma." },
          { id: "r_sheath_light", name: "Vaina de Luz", icon: "ability_paladin_sheathoflight", row: 8, col: 2, max: 3, current: 0, desc: "Aumenta tu poder con hechizos en una cantidad igual al 10/20/30% de tu poder de ataque y tus sanaciones críticas sanan un 20/40/60% adicional durante 12 s." },
          { id: "r_right_veng", name: "Venganza Honrada",icon: "ability_paladin_righteousvengeance", row: 9, col: 1, max: 3, current: 0, desc: "Cuando tus Sentencias, Golpe de cruzado o Tormenta divina logran un golpe crítico, infligen un 10/20/30% de daño Sagrado extra durante 8 s." },
          { id: "r_div_storm", name: "Tormenta Divina", icon: "ability_paladin_divinestorm", row: 10, col: 1, max: 1, current: 0, desc: "Un ataque con arma instantáneo que inflige un 110% de daño con arma a hasta 4 enemigos en un radio de 8 m y sana hasta a 3 miembros del grupo por el 25% del daño infligido." }
        ]
      }
    ]
  },
     hunter: {
    name: "Cazador",
    color: "#ABD473",
    trees: [
      {
        name: "Bestias",
        bgImage: "Hunterpets.jpg",
        points: 0,
        talents: [
          { id: "bm_imp_hawk", name: "Aspecto Halcón Mej.", icon: "spell_nature_ravenform", row: 0, col: 1, max: 5, current: 0, desc: "Mientras Aspecto del halcón está activo, todos los ataques a distancia normales tienen un 10% de probabilidad de aumentar la velocidad de ataque a distancia un 3/6/9/12/15% durante 12 s." },
          { id: "bm_endur_train", name: "Adiestr. en Aguante", icon: "spell_nature_reincarnation", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta la salud de tu mascota un 2/4/6/8/10% y tu salud total un 1/2/3/4/5%." },
          { id: "bm_focused_fire", name: "Fuego Enfocado", icon: "ability_hunter_silenthunter", row: 1, col: 0, max: 2, current: 0, desc: "Todo el daño que infliges aumenta un 1/2% mientras tu mascota está activa, y la probabilidad de golpe crítico de Matar de tu mascota aumenta un 10/20%." },
          { id: "bm_imp_aspect_monkey", name: "Aspecto Mono Mej.", icon: "ability_hunter_aspectofthemonkey", row: 1, col: 1, max: 3, current: 0, desc: "Aumenta el bonus de esquivar de tu Aspecto del mono un 2/4/6%." },
          { id: "bm_thick_hide", name: "Pellejo Grueso", icon: "inv_misc_pelt_bear_03", row: 1, col: 2, max: 3, current: 0, desc: "Aumenta el índice de armadura de tu mascota un 7/14/20% y tu contribución de armadura de objetos un 4/7/10%." },
          { id: "bm_imp_revive_pet", name: "Revivir Mascota Mej.", icon: "ability_hunter_beastsoothe", row: 1, col: 3, max: 2, current: 0, desc: "El tiempo de lanzamiento de tu hechizo Revivir mascota se reduce 3/6 s, el coste de maná se reduce un 20/40% y la mascota regresa con un 15/30% de salud adicional." },
          { id: "bm_pathfinding", name: "Encontrar Camino", icon: "ability_mount_jungletiger", row: 2, col: 0, max: 2, current: 0, desc: "Aumenta el bonus de velocidad de tus Aspectos de guepardo y manada un 4/8%, y aumenta tu velocidad montado un 5/10%." },
          { id: "bm_aspect_mast", name: "Maestría en Aspectos", icon: "ability_hunter_aspectmastery", row: 2, col: 1, max: 1, current: 0, desc: "Aspecto de la víbora: reduce la penalización de daño un 10%. Aspecto del mono: reduce el daño recibido un 5%. Aspecto del halcón: aumenta el bonus de poder de ataque un 30%." },
          { id: "bm_unleashed_fury", name: "Furia Desatada", icon: "ability_bullrush", row: 2, col: 2, max: 5, current: 0, desc: "Aumenta el daño infligido por tus mascotas un 3/6/9/12/15%." },
          { id: "bm_imp_mend_pet", name: "Aliviar Mascota Mej.", icon: "ability_hunter_mendpet", row: 3, col: 1, max: 2, current: 0, desc: "Reduce el coste de maná de tu hechizo Aliviar mascota un 10/20% y otorga a cada pulso un 25/50% de probabilidad de eliminar 1 efecto de Maldición, Enfermedad, Magia o Veneno." },
          { id: "bm_ferocity", name: "Ferocidad", icon: "inv_misc_monsterclaw_04", row: 3, col: 2, max: 5, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tus mascotas un 2/4/6/8/10%." },
          { id: "bm_spirit_bond", name: "Vínculo Espiritual", icon: "ability_druid_demoralizingroar", row: 4, col: 0, max: 2, current: 0, desc: "Mientras tu mascota está activa, tanto tú como tu mascota regeneráis un 1/2% de la salud total cada 10 s y aumenta la sanación recibida un 5/10%." },
          { id: "bm_intimidation", name: "Intimidación", icon: "ability_devour", row: 4, col: 1, max: 1, current: 0, desc: "Ordena a tu mascota intimidar al objetivo, provocando una gran cantidad de amenaza y aturdiéndolo durante 3 s." },
          { id: "bm_bestial_disc", name: "Disciplina Bestial", icon: "spell_nature_abolishmagic", row: 4, col: 3, max: 2, current: 0, desc: "Aumenta la regeneración de enfoque de tus mascotas un 50/100%." },
          { id: "bm_animal_handler", name: "Adiestrador", icon: "ability_hunter_animalhandler", row: 5, col: 0, max: 2, current: 0, desc: "Aumenta el poder de ataque de tu mascota un 5/10% y reduce el tiempo de reutilización de tu facultad Llamada de maestro 5/10 s." },
          { id: "bm_frenzy", name: "Frenesí", icon: "inv_misc_monsterclaw_03", row: 5, col: 2, max: 5, current: 0, reqId: "bm_ferocity", desc: "Otorga a tu mascota un 20/40/60/80/100% de probabilidad de ganar un 30% de velocidad de ataque durante 8 s tras lograr un golpe crítico." },
          { id: "bm_feroc_insp", name: "Inspiración Feroz", icon: "ability_hunter_ferociousinspiration", row: 6, col: 0, max: 3, current: 0, desc: "Todos los miembros del grupo y banda infligen un 1/2/3% más de daño mientras tu mascota está activa. Además aumenta el daño de Disparo firme y Disparo Arcano un 3/6/9%." },
          { id: "bm_bestial_wrath", name: "Cólera de las Bestias", icon: "ability_druid_ferociousbite", row: 6, col: 1, max: 1, current: 0, reqId: "bm_intimidation", desc: "Enfurece a tu mascota aumentando su daño un 50% durante 10 s y haciéndola inmune a efectos de pérdida de control." },
          { id: "bm_catlike_reflexes", name: "Reflejos Felinos", icon: "ability_hunter_catlikereflexes", row: 6, col: 2, max: 3, current: 0, desc: "Aumenta tu probabilidad de esquivar un 1/2/3% y la de tu mascota un 3/6/9%. Además reduce el tiempo de reutilización de Matar 10/20/30 s." },
          { id: "bm_invigoration", name: "Vigorización", icon: "ability_hunter_invigeration", row: 7, col: 0, max: 2, current: 0, reqId: "bm_feroc_insp", desc: "Cuando tu mascota logra un golpe crítico con una facultad especial, tienes un 50/100% de probabilidad de regenerar al instante un 1% de maná." },
          { id: "bm_serpents_swift", name: "Presteza de Serpiente", icon: "ability_hunter_serpentswiftness", row: 7, col: 2, max: 5, current: 0, desc: "Aumenta tu velocidad de ataque de combate a distancia un 4/8/12/16/20% y la velocidad de ataque cuerpo a cuerpo de tu mascota un 4/8/12/16/20%." },
          { id: "bm_longevity", name: "Longevidad", icon: "ability_hunter_longevity", row: 8, col: 0, max: 3, current: 0, desc: "Reduce el tiempo de reutilización de tu Cólera de las bestias, Intimidación y las facultades especiales de tu mascota un 10/20/30%." },
          { id: "bm_beast_within", name: "La Bestia Interior", icon: "ability_hunter_beastwithin", row: 8, col: 1, max: 1, current: 0, reqId: "bm_bestial_wrath", desc: "Aumenta todo el daño que infliges un 10% y reduce el coste de maná de todos los hechizos un 50% durante 10 s mientras tu mascota está bajo los efectos de Cólera de las bestias, además de hacerte inmune a efectos de pérdida de control." },
          { id: "bm_cobra_strikes", name: "Golpes de Cobra", icon: "ability_hunter_cobrastrikes", row: 8, col: 2, max: 3, current: 0, reqId: "bm_serpents_swift", desc: "Tienes un 20/40/60% de probabilidad cuando logras un golpe crítico con Disparo Arcano, Disparo firme o Matar de que los siguientes 2 ataques especiales de tu mascota sean golpes críticos." },
          { id: "bm_kindred_spirits", name: "Espíritus Afines", icon: "ability_hunter_separationanxiety", row: 9, col: 1, max: 5, current: 0, desc: "Aumenta el daño de tu mascota un 4/8/12/16/20% y la velocidad de movimiento tuya y de tu mascota un 2/4/6/8/10% mientras tu mascota está activa." },
          { id: "bm_beast_mastery", name: "Dominio de Bestias", icon: "ability_hunter_beastmastery", row: 10, col: 1, max: 1, current: 0, desc: "Dominas el arte del adiestramiento de bestias, ganando la capacidad de domesticar mascotas exóticas y aumentando el total de puntos de habilidad de tu mascota en 4." }
        ]
      },
      {
        name: "Puntería",
        bgImage: "Hunteraim.jpg",
        points: 0,
        talents: [
          { id: "mm_imp_conc", name: "Disparo Conmoción Mej.", icon: "spell_frost_stun", row: 0, col: 0, max: 2, current: 0, desc: "Aumenta la duración del efecto de aturdimiento de tu Disparo de conmoción 1/2 s." },
          { id: "mm_focused_aim", name: "Puntería Enfocada", icon: "ability_hunter_focusedaim", row: 0, col: 1, max: 3, current: 0, desc: "Reduce el retroceso sufrido al recibir ataques dañinos mientras lanzas Disparo firme un 23/46/70% y aumenta tu probabilidad de golpear un 1/2/3%." },
          { id: "mm_lethal_shots", name: "Disparos Letales", icon: "ability_searingarrow", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta tu probabilidad de golpe crítico con armas a distancia un 1/2/3/4/5%." },
          { id: "mm_careful_aim", name: "Puntería Cuidadosa", icon: "ability_hunter_zenarchery", row: 1, col: 0, max: 3, current: 0, desc: "Aumenta tu poder de ataque a distancia en una cantidad igual al 33/66/100% de tu intelecto total." },
          { id: "mm_imp_hunters_mark", name: "Marca Cazador Mej.", icon: "ability_hunter_snipershot", row: 1, col: 1, max: 3, current: 0, desc: "Aumenta el bonus de poder de ataque de tu facultad Marca del cazador un 10/20/30% y reduce el coste de maná un 33/66/100%." },
          { id: "mm_mortal_shots", name: "Disparos Mortales", icon: "ability_piercedamage", row: 1, col: 2, max: 5, current: 0, desc: "Aumenta el bonus de daño de golpe crítico de tus facultades a distancia un 6/12/18/24/30%." },
          { id: "mm_go_for_throat", name: "A la Yugular", icon: "ability_hunter_goforthethroat", row: 2, col: 0, max: 2, current: 0, desc: "Tus golpes críticos a distancia hacen que tu mascota genere 25/50 p. de enfoque." },
          { id: "mm_imp_arcane", name: "Disparo Arcano Mej.", icon: "ability_impalingbolt", row: 2, col: 1, max: 3, current: 0, desc: "Aumenta el daño infligido por tu Disparo Arcano un 5/10/15%." },
          { id: "mm_aimed_shot", name: "Disparo de Puntería", icon: "inv_spear_07", row: 2, col: 2, max: 1, current: 0, desc: "Un disparo de puntería que aumenta el daño a distancia 408 p. y reduce la sanación recibida por el objetivo un 50% durante 10 s." },
          { id: "mm_rapid_killing", name: "Matanza Rápida", icon: "ability_hunter_rapidkilling", row: 2, col: 3, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tu facultad Fuego rápido 1/2 min. Además, tras matar a un oponente que otorga experiencia u honor, tu siguiente Disparo de puntería, Disparo Arcano o Disparo de quimera inflige un 10/20% más de daño durante 20 s." },
          { id: "mm_imp_stings", name: "Picaduras Mejoradas", icon: "ability_hunter_quickshot", row: 3, col: 1, max: 3, current: 0, desc: "Aumenta el daño infligido por tus Picadura de serpiente y Picadura de dracoleón un 10/20/30% y el maná drenado por Picadura de víbora un 10/20/30%." },
          { id: "mm_efficiency", name: "Eficiencia", icon: "spell_frost_wizardmark", row: 3, col: 2, max: 5, current: 0, desc: "Reduce el coste de maná de tus Disparos y Picaduras un 3/6/9/12/15%." },
          { id: "mm_conc_barrage", name: "Tromba de Conmoción", icon: "spell_arcane_starfire", row: 4, col: 0, max: 2, current: 0, desc: "Tus ataques exitosos con Disparo de quimera y Multidisparo tienen un 50/100% de probabilidad de aturdir al objetivo durante 4 s." },
          { id: "mm_readiness", name: "Disposición", icon: "ability_hunter_readiness", row: 4, col: 1, max: 1, current: 0, desc: "Cuando se activa, esta facultad finaliza al instante el tiempo de reutilización de todas tus demás facultades de cazador excepto Bestia temible." },
          { id: "mm_barrage", name: "Tromba", icon: "ability_upgrademoonglaive", row: 4, col: 2, max: 3, current: 0, desc: "Aumenta el daño infligido por tus hechizos Multidisparo, Salva y Disparo de puntería un 4/8/12%." },
          { id: "mm_combat_exp", name: "Experiencia Combate", icon: "ability_hunter_combatexperience", row: 5, col: 0, max: 2, current: 0, desc: "Aumenta tu agilidad total un 2/4% y tu intelecto total un 3/6%." },
          { id: "mm_ranged_weap_spec", name: "Espec. Armas Distancia", icon: "inv_weapon_rifle_06", row: 5, col: 3, max: 3, current: 0, desc: "Aumenta el daño que infliges con armas a distancia un 1/3/5%." },
          { id: "mm_piercing_shots", name: "Disparos Perforadores", icon: "ability_hunter_piercingshots", row: 6, col: 0, max: 3, current: 0, desc: "Tus disparos críticos de Disparo de puntería, Disparo firme y Disparo de quimera hacen sangrar al objetivo un 10/20/30% del daño infligido durante 8 s." },
          { id: "mm_trueshot_aura", name: "Aura de Disparo Certero", icon: "ability_trueshot", row: 6, col: 1, max: 1, current: 0, reqId: "mm_readiness", desc: "Aumenta el poder de ataque de los miembros del grupo y banda en un radio de 100 m un 10%." },
          { id: "mm_imp_barrage", name: "Tromba Mejorada", icon: "ability_upgrademoonglaive", row: 6, col: 2, max: 3, current: 0, reqId: "mm_barrage", desc: "Aumenta la probabilidad de golpe crítico de tus facultades Multidisparo y Disparo de puntería un 4/8/12% y otorga un 33/66/100% de probabilidad de evitar interrupciones al canalizar Salva." },
          { id: "mm_master_marksman", name: "Maestro Tirador", icon: "ability_hunter_mastermarksman", row: 7, col: 1, max: 5, current: 0, desc: "Aumenta tu probabilidad de golpe crítico un 1/2/3/4/5% y reduce el coste de maná de Disparo firme, Disparo de puntería y Disparo de quimera un 5/10/15/20/25%." },
          { id: "mm_rapid_recup", name: "Recuperación Rápida", icon: "ability_hunter_rapidregeneration", row: 7, col: 2, max: 2, current: 0, desc: "Obtienes un 2/4% de tu maná cada 3 s mientras estás bajo los efectos de Fuego rápido y obtienes un 1/2% de tu maná cada 2 s durante 6 s cuando ganas Matanza rápida." },
          { id: "mm_wild_quiver", name: "Carcaj Salvaje", icon: "ability_hunter_wildquiver", row: 8, col: 0, max: 3, current: 0, desc: "Tienes un 4/8/12% de probabilidad de disparar un disparo adicional con tus ataques automáticos que inflige un 80% de daño de Naturaleza." },
          { id: "mm_silencing_shot", name: "Disparo Silenciador", icon: "ability_theblackarrow", row: 8, col: 1, max: 1, current: 0, reqId: "mm_master_marksman", desc: "Un disparo que inflige un 50% de daño con arma e interrumpe el lanzamiento de hechizos y silencia al objetivo durante 3 s." },
          { id: "mm_imp_steady", name: "Disparo Firme Mej.", icon: "ability_hunter_improvedsteadyshot", row: 8, col: 2, max: 3, current: 0, desc: "Tus golpes con Disparo firme tienen un 5/10/15% de probabilidad de aumentar el daño de tu siguiente Disparo de puntería, Disparo Arcano o Disparo de quimera un 15% y reducir su coste de maná un 20%." },
          { id: "mm_marked_death", name: "Marcado para Morir", icon: "ability_hunter_assassinate", row: 9, col: 1, max: 5, current: 0, desc: "Aumenta el daño infligido por tus disparos y las facultades especiales de tu mascota sobre objetivos marcados un 1/2/3/4/5% y aumenta el bonus de daño crítico de Disparo de puntería, Disparo firme, Disparo mortal y Disparo de quimera un 2/4/6/8/10%." },
          { id: "mm_chimera_shot", name: "Disparo de Quimera", icon: "ability_hunter_chimerashot2", row: 10, col: 1, max: 1, current: 0, desc: "Inflige un 125% de daño con arma, reinicia la duración de tu Picadura en el objetivo y activa un efecto adicional según la picadura activa." }
        ]
      },
      {
        name: "Supervivencia",
        bgImage: "Huntersurvival.jpg",
        points: 0,
        talents: [
          { id: "sv_imp_tracking", name: "Rastreo Mejorado", icon: "ability_hunter_improvedtracking", row: 0, col: 0, max: 5, current: 0, desc: "Mientras rastreas bestias, demonios, dragonantes, elementales, gigantes, humanoides y no-muertos, todo el daño infligido a esos tipos aumenta un 1/2/3/4/5%." },
          { id: "sv_hawk_eye", name: "Ojo de Halcón", icon: "ability_townwatch", row: 0, col: 1, max: 3, current: 0, desc: "Aumenta el alcance de tus armas a distancia 2/4/6 m." },
          { id: "sv_savage_strikes", name: "Golpes Salvajes", icon: "ability_racial_bloodrage", row: 0, col: 2, max: 2, current: 0, desc: "Aumenta la probabilidad de golpe crítico de Golpe de raptor, Mordedura de mangosta y Contraataque un 10/20%." },
          { id: "sv_surefooted", name: "Pies de Plomo", icon: "ability_kick", row: 1, col: 0, max: 3, current: 0, desc: "Reduce la duración de los efectos de reducción de movimiento un 10/20/30%." },
          { id: "sv_entrapment", name: "Atrapamiento", icon: "spell_nature_stranglevines", row: 1, col: 1, max: 3, current: 0, desc: "Cuando tu Trampa de escarcha o Trampa de culebras se activa, atrapas a todos los objetivos afectados impidiendo que se muevan durante 2/3/4 s." },
          { id: "sv_trap_mastery", name: "Maestría en Trampas", icon: "ability_ensnare", row: 1, col: 2, max: 3, current: 0, desc: "Aumenta la duración de Trampa de escarcha y Trampa congelante un 10/20/30%, el daño periódico de Trampa de inmolación, Trampa explosiva y Flecha negra un 10/20/30%, y el número de culebras invocadas un 2/4/6." },
          { id: "sv_survival_inst", name: "Instintos Supervivencia", icon: "ability_hunter_survivalinstincts", row: 1, col: 3, max: 2, current: 0, desc: "Reduce todo el daño recibido un 2/4% y aumenta la probabilidad de golpe crítico de Disparo Arcano, Disparo firme y Disparo explosivo un 2/4%." },
          { id: "sv_survivalist", name: "Superviviente", icon: "spell_shadow_twilight", row: 2, col: 0, max: 5, current: 0, desc: "Aumenta tu aguante un 2/4/6/8/10%." },
          { id: "sv_scatter_shot", name: "Disparo de Dispersión", icon: "ability_golemstormbolt", row: 2, col: 1, max: 1, current: 0, desc: "Un disparo a corto alcance que inflige un 50% de daño con arma y desorienta al objetivo durante 4 s." },
          { id: "sv_deflection", name: "Desvío", icon: "ability_parry", row: 2, col: 2, max: 3, current: 0, desc: "Aumenta tu probabilidad de parar un 1/2/3% y reduce la duración de todos los efectos de Desarmar usados contra ti un 16/25/50%." },
          { id: "sv_survival_tactics", name: "Tácticas Supervivencia", icon: "ability_rogue_feigndeath", row: 2, col: 3, max: 2, current: 0, desc: "Reduce la probabilidad de que te resistan Fingir muerte y todas las trampas un 2/4% y reduce el tiempo de reutilización de Separación 2/4 s." },
          { id: "sv_tnt", name: "TNT", icon: "inv_misc_bomb_05", row: 3, col: 1, max: 3, current: 0, desc: "Aumenta el daño infligido por tu Disparo explosivo, Trampa explosiva, Trampa de inmolación y Flecha negra un 2/4/6%." },
          { id: "sv_lock_and_load", name: "Bloquear y Cargar", icon: "ability_hunter_lockandload", row: 3, col: 3, max: 3, current: 0, desc: "Tienes un 33/66/100% de probabilidad cuando atrapas un objetivo con Trampa congelante, Flecha congelante o Trampa de escarcha y un 2/4/6% cada vez que tu Trampa de inmolación, Trampa explosiva o Flecha negra inflige daño periódico de hacer que tus siguientes 2 Disparo Arcano o Disparo explosivo no activen reutilización, no cuesten maná y no consuman munición." },
          { id: "sv_hunter_vs_wild", name: "Cazador vs. Naturaleza", icon: "ability_hunter_huntervswild", row: 4, col: 0, max: 3, current: 0, desc: "Aumenta el poder de ataque cuerpo a cuerpo y a distancia tuyo y de tu mascota en una cantidad igual al 10/20/30% de tu aguante total." },
          { id: "sv_killer_instinct", name: "Instinto Asesino", icon: "spell_holy_blessingofstamina", row: 4, col: 1, max: 3, current: 0, desc: "Aumenta tu probabilidad de golpe crítico con todos los ataques un 1/2/3%." },
          { id: "sv_counterattack", name: "Contraataque", icon: "ability_warrior_challange", row: 4, col: 2, max: 1, current: 0, reqId: "sv_deflection", desc: "Un golpe que está disponible tras parar el ataque de un oponente. Inflige daño e inmoviliza al oponente durante 5 s." },
          { id: "sv_lightning_reflexes", name: "Reflejos de Relámpago", icon: "spell_nature_invisibilty", row: 5, col: 0, max: 5, current: 0, desc: "Aumenta tu agilidad un 3/6/9/12/15%." },
          { id: "sv_resourcefulness", name: "Ingenio", icon: "ability_hunter_resourcefulness", row: 5, col: 2, max: 3, current: 0, desc: "Reduce el coste de maná de todas las trampas, facultades cuerpo a cuerpo y Flecha negra un 20/40/60% y reduce el tiempo de reutilización de todas las trampas y Flecha negra 2/4/6 s." },
          { id: "sv_expose_weakness", name: "Exponer Debilidad", icon: "ability_rogue_findweakness", row: 6, col: 0, max: 3, current: 0, reqId: "sv_lightning_reflexes", desc: "Tus golpes críticos a distancia tienen un 33/66/100% de probabilidad de otorgarte Exponer debilidad durante 7 s, aumentando tu poder de ataque en un 25% de tu agilidad." },
          { id: "sv_wyvern_sting", name: "Picadura de Dracoleón", icon: "inv_spear_02", row: 6, col: 1, max: 1, current: 0, reqId: "sv_killer_instinct", desc: "Un disparo punzante que duerme al objetivo durante 30 s. Cualquier daño cancelará el efecto. Cuando el objetivo despierta, la picadura inflige daño de Naturaleza durante 6 s." },
          { id: "sv_thrill_hunt", name: "Emoción de la Caza", icon: "ability_hunter_thrillofthehunt", row: 6, col: 2, max: 3, current: 0, desc: "Otorga un 33/66/100% de probabilidad de recuperar el 40% del coste de maná de cualquier disparo cuando logra un golpe crítico." },
          { id: "sv_master_tactician", name: "Maestro Táctico", icon: "ability_hunter_mastertactitian", row: 7, col: 0, max: 5, current: 0, desc: "Tus ataques a distancia exitosos tienen un 10% de probabilidad de aumentar tu probabilidad de golpe crítico con todos los ataques un 2/4/6/8/10% durante 8 s." },
          { id: "sv_noxious_stings", name: "Picaduras Nocivas", icon: "ability_hunter_potentvenom", row: 7, col: 1, max: 3, current: 0, reqId: "sv_wyvern_sting", desc: "Si disipan tu Picadura de dracoleón, el disipador también queda afectado por ella durante un 16/25/50% de la duración restante, y aumenta todo el daño que infliges a objetivos afectados por Picadura de serpiente un 1/2/3%." },
          { id: "sv_point_no_escape", name: "Sin Escapatoria", icon: "ability_hunter_pointofnoescape", row: 8, col: 0, max: 2, current: 0, desc: "Aumenta la probabilidad de golpe crítico de todos los ataques contra objetivos afectados por tus Trampa congelante, Flecha congelante, Trampa de escarcha y Flecha negra un 3/6%." },
          { id: "sv_black_arrow", name: "Flecha Negra", icon: "spell_shadow_painspike", row: 8, col: 1, max: 1, current: 0, desc: "Dispara una flecha negra al objetivo que aumenta todo el daño que le infliges un 6% e inflige daño de las Sombras durante 15 s." },
          { id: "sv_sniper_training", name: "Entrenamiento Francotirador", icon: "ability_hunter_longshots", row: 8, col: 3, max: 3, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tu Disparo mortal un 5/10/15%, y mientras permaneces quieto durante 6 s ganas Entrenamiento de francotirador aumentando el daño de Disparo firme, Disparo de puntería, Flecha negra y Disparo explosivo un 2/4/6% durante 15 s." },
          { id: "sv_hunting_party", name: "Grupo de Caza", icon: "ability_hunter_huntingparty", row: 9, col: 2, max: 3, current: 0, reqId: "sv_thrill_hunt", desc: "Aumenta tu agilidad total un 1/2/3% y tus golpes críticos con Disparo Arcano, Disparo explosivo y Disparo firme tienen un 33/66/100% de probabilidad de otorgar Reabastecimiento a hasta 10 miembros del grupo o banda." },
          { id: "sv_explosive_shot", name: "Disparo Explosivo", icon: "ability_hunter_explosiveshot", row: 10, col: 1, max: 1, current: 0, reqId: "sv_black_arrow", desc: "Disparas una carga explosiva al objetivo enemigo que inflige daño de Fuego al instante y cada segundo durante 2 s. Comparte tiempo de reutilización con Disparo Arcano." }
        ]
      }
    ]
  },
    rogue: {
    name: "Pícaro",
    color: "#FFF569",
    trees: [
      {
        name: "Asesinato",
        bgImage: "Assassinationrogue.jpg",
        points: 0,
        talents: [
          { id: "as_imp_evisc", name: "Eviscerar Mejorado", icon: "ability_rogue_eviscerate", row: 0, col: 0, max: 3, current: 0, desc: "Aumenta el daño infligido por tu facultad Eviscerar un 7/14/20%." },
          { id: "as_remorseless", name: "Ataques Despiadados", icon: "ability_fiegndead", row: 0, col: 1, max: 2, current: 0, desc: "Tras matar a un oponente que otorga experiencia u honor, te otorga un 20/40% de probabilidad adicional de golpe crítico en tu siguiente Golpe siniestro, Hemorragia, Puñalada, Mutilar, Emboscada o Golpe fantasmal durante 20 s." },
          { id: "as_malice", name: "Malicia", icon: "ability_racial_bloodrage", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta tu probabilidad de golpe crítico un 1/2/3/4/5%." },
          { id: "as_ruthlessness", name: "Crueldad", icon: "ability_druid_disembowel", row: 1, col: 0, max: 3, current: 0, desc: "Otorga a tus remates cuerpo a cuerpo un 20/40/60% de probabilidad de añadir un punto de combo a tu objetivo." },
          { id: "as_blood_spatter", name: "Salpicadura de Sangre", icon: "ability_rogue_bloodsplatter", row: 1, col: 1, max: 2, current: 0, desc: "Aumenta el daño infligido por tus facultades Garrote y Ruptura un 15/30%." },
          { id: "as_punct_wounds", name: "Heridas Punzantes", icon: "ability_backstab", row: 1, col: 3, max: 3, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tu facultad Puñalada un 10/20/30% y la de tu facultad Mutilar un 5/10/15%." },
          { id: "as_vigor", name: "Vigor", icon: "spell_nature_earthbindtotem", row: 2, col: 0, max: 1, current: 0, desc: "Aumenta tu energía máxima en 10 p." },
          { id: "as_imp_expose", name: "Exponer Armadura Mej.", icon: "ability_warrior_riposte", row: 2, col: 1, max: 2, current: 0, desc: "Reduce el coste de energía de tu facultad Exponer armadura en 5/10 p." },
          { id: "as_lethality", name: "Letalidad", icon: "ability_criticalstrike", row: 2, col: 2, max: 5, current: 0, reqId: "as_malice", desc: "Aumenta el bonus de daño de golpe crítico de todas tus facultades generadoras de puntos de combo que no requieren sigilo un 6/12/18/24/30%." },
          { id: "as_vile_poisons", name: "Venenos Inmundos", icon: "ability_rogue_feigndeath", row: 3, col: 1, max: 3, current: 0, desc: "Aumenta el daño infligido por tus venenos y tu facultad Envenenar un 7/14/20%, y otorga a tus venenos aplicados un 10/20/30% de resistencia adicional a efectos de disipación." },
          { id: "as_imp_poisons", name: "Venenos Mejorados", icon: "ability_poisons", row: 3, col: 2, max: 5, current: 0, desc: "Aumenta la probabilidad de aplicar Veneno mortal a tu objetivo un 4/8/12/16/20% y la frecuencia de aplicar Veneno instantáneo un 10/20/30/40/50%." },
          { id: "as_fleet_footed", name: "Pies Ligeros", icon: "ability_rogue_fleetfooted", row: 4, col: 0, max: 2, current: 0, desc: "Reduce la duración de todos los efectos de reducción de movimiento un 15/30% y aumenta tu velocidad de movimiento un 8/15%." },
          { id: "as_cold_blood", name: "Sangre Fría", icon: "spell_ice_lament", row: 4, col: 1, max: 1, current: 0, desc: "Cuando se activa, aumenta la probabilidad de golpe crítico de tu siguiente facultad ofensiva un 100%." },
          { id: "as_imp_kidney", name: "Golpe en Riñones Mej.", icon: "ability_rogue_kidneyshot", row: 4, col: 2, max: 3, current: 0, desc: "Mientras está afectado por tu Golpe en los riñones, el objetivo recibe un 3/6/9% de daño adicional de todas las fuentes." },
          { id: "as_quick_recov", name: "Recuperación Rápida", icon: "ability_rogue_quickrecovery", row: 4, col: 3, max: 2, current: 0, desc: "Todos los efectos de sanación recibidos aumentan un 10/20%. Además tus remates devuelven un 40/80% de su coste de energía cuando fallan." },
          { id: "as_seal_fate", name: "Sellar el Destino", icon: "spell_shadow_chilltouch", row: 5, col: 1, max: 5, current: 0, reqId: "as_cold_blood", desc: "Tus golpes críticos con facultades que añaden puntos de combo tienen un 20/40/60/80/100% de probabilidad de añadir un punto de combo adicional." },
          { id: "as_murder", name: "Asesinato", icon: "spell_shadow_deathscream", row: 5, col: 2, max: 2, current: 0, desc: "Aumenta todo el daño infligido un 2/4%." },
          { id: "as_deadly_brew", name: "Brebaje Mortal", icon: "ability_rogue_deadlybrew", row: 6, col: 0, max: 2, current: 0, desc: "Cuando aplicas Veneno instantáneo, hiriente o de aturdimiento a un objetivo, tienes un 50/100% de probabilidad de aplicar también Veneno entorpecedor." },
          { id: "as_overkill", name: "Exterminar", icon: "ability_hunter_rapidkilling", row: 6, col: 1, max: 1, current: 0, desc: "Mientras estás en sigilo y durante 20 s después de salir del sigilo, regeneras un 30% de energía adicional." },
          { id: "as_deadened_nerves", name: "Nervios Insensibles", icon: "ability_rogue_deadenednerves", row: 6, col: 2, max: 3, current: 0, desc: "Reduce todo el daño recibido un 2/4/6%." },
          { id: "as_focused_attacks", name: "Ataques Enfocados", icon: "ability_rogue_focusedattacks", row: 7, col: 0, max: 3, current: 0, desc: "Tus golpes críticos cuerpo a cuerpo tienen un 33/66/100% de probabilidad de otorgarte 2 p. de energía." },
          { id: "as_find_weakness", name: "Encontrar Debilidad", icon: "ability_rogue_findweakness", row: 7, col: 2, max: 3, current: 0, desc: "El daño de tus facultades ofensivas aumenta un 2/4/6%." },
          { id: "as_master_poisoner", name: "Maestro Envenenador", icon: "ability_creature_poison_06", row: 8, col: 0, max: 3, current: 0, desc: "Aumenta la probabilidad de golpe crítico de todos los ataques realizados contra cualquier objetivo al que hayas envenenado un 1/2/3%, reduce la duración de todos los efectos de veneno aplicados sobre ti un 17/34/50% y otorga a Envenenar un 33/66/100% de probabilidad de no consumir dosis de Veneno mortal." },
          { id: "as_mutilate", name: "Mutilar", icon: "ability_rogue_shadowstrikes", row: 8, col: 1, max: 1, current: 0, reqId: "as_overkill", desc: "Ataca al instante con ambas armas infligiendo un 100% de daño con arma más 181 p. adicionales con cada arma. El daño aumenta un 20% contra objetivos envenenados. Otorga 2 p. de combo." },
          { id: "as_turn_tables", name: "Cambiar las Tornas", icon: "ability_rogue_turnthetables", row: 8, col: 2, max: 3, current: 0, desc: "Siempre que cualquier miembro de tu grupo o banda bloquee, esquive o pare un ataque, tienes un 100% de probabilidad de ganar un 2/4/6% de probabilidad de golpe crítico durante 8 s." },
          { id: "as_cut_chase", name: "Acortar", icon: "ability_rogue_cuttothechase", row: 9, col: 1, max: 5, current: 0, desc: "Tus facultades Eviscerar y Envenenar tienen un 20/40/60/80/100% de probabilidad de reiniciar la duración de tu Hacer picadillo a su máximo de 5 puntos de combo." },
          { id: "as_hunger_blood", name: "Ansia de Sangre", icon: "ability_rogue_hungerforblood", row: 10, col: 1, max: 1, current: 0, desc: "Enfurece al pícaro aumentando todo el daño infligido un 5% durante 1 min. Solo se puede usar si hay un efecto de sangrado activo en el objetivo." }
        ]
      },
      {
        name: "Combate",
        bgImage: "Combatrogue.jpg",
        points: 0,
        talents: [
          { id: "cb_imp_gouge", name: "Gubia Mejorada", icon: "ability_gouge", row: 0, col: 0, max: 3, current: 0, desc: "Aumenta la duración de tu facultad Gubia 0.5/1/1.5 s." },
          { id: "cb_imp_sinister", name: "Golpe Siniestro Mej.", icon: "spell_shadow_ritualofsacrifice", row: 0, col: 1, max: 2, current: 0, desc: "Reduce el coste de energía de tu facultad Golpe siniestro en 3/5 p." },
          { id: "cb_dual_wield", name: "Espec. Doble Emp.", icon: "ability_dualwield", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta el daño infligido por tu arma de mano izquierda un 10/20/30/40/50%." },
          { id: "cb_imp_snd", name: "Hacer Picadillo Mej.", icon: "ability_rogue_slicedice", row: 1, col: 0, max: 2, current: 0, desc: "Aumenta la duración de tu facultad Hacer picadillo un 25/50%." },
          { id: "cb_deflection", name: "Desvío", icon: "ability_parry", row: 1, col: 1, max: 3, current: 0, desc: "Aumenta tu probabilidad de parar un 2/4/6%." },
          { id: "cb_precision", name: "Precisión", icon: "ability_marksmanship", row: 1, col: 3, max: 5, current: 0, desc: "Aumenta tu probabilidad de golpear con ataques de arma y de veneno un 1/2/3/4/5%." },
          { id: "cb_endurance", name: "Aguante", icon: "spell_shadow_shadowward", row: 2, col: 0, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tus facultades Esprintar y Evasión 30/60 s." },
          { id: "cb_riposte", name: "Riposte", icon: "ability_warrior_challange", row: 2, col: 1, max: 1, current: 0, reqId: "cb_deflection", desc: "Un golpe que está disponible tras parar el ataque de un oponente. Inflige un 150% de daño con arma y ralentiza la velocidad de ataque cuerpo a cuerpo del objetivo un 20% durante 30 s. Otorga 1 p. de combo." },
          { id: "cb_close_quarters", name: "Combate Cercano", icon: "inv_weapon_shortblade_05", row: 2, col: 2, max: 5, current: 0, desc: "Aumenta tu probabilidad de golpe crítico con dagas y armas de puño un 1/2/3/4/5%." },
          { id: "cb_imp_kick", name: "Patada Mejorada", icon: "ability_kick", row: 3, col: 0, max: 2, current: 0, desc: "Otorga a tu facultad Patada un 50/100% de probabilidad de silenciar al objetivo durante 2 s." },
          { id: "cb_imp_sprint", name: "Esprintar Mejorado", icon: "ability_rogue_sprint", row: 3, col: 1, max: 2, current: 0, desc: "Otorga un 50/100% de probabilidad de eliminar todos los efectos de reducción de movimiento al activar tu facultad Esprintar." },
          { id: "cb_lightning_refl", name: "Reflejos de Relámpago", icon: "spell_nature_invisibilty", row: 3, col: 2, max: 3, current: 0, desc: "Aumenta tu probabilidad de esquivar un 2/4/6% y tu celeridad cuerpo a cuerpo un 4/7/10%." },
          { id: "cb_aggression", name: "Agresión", icon: "ability_racial_avatar", row: 3, col: 3, max: 5, current: 0, desc: "Aumenta el daño de tus facultades Golpe siniestro, Puñalada y Eviscerar un 3/6/9/12/15%." },
          { id: "cb_mace_spec", name: "Espec. en Mazas", icon: "inv_mace_01", row: 4, col: 0, max: 5, current: 0, desc: "Tus ataques con mazas ignoran hasta un 3/6/9/12/15% de la armadura de tu oponente." },
          { id: "cb_blade_flurry", name: "Aluvión de Acero", icon: "ability_warrior_punishingblow", row: 4, col: 1, max: 1, current: 0, desc: "Aumenta tu velocidad de ataque un 20%. Además, los ataques golpean a un enemigo cercano adicional. Dura 15 s." },
          { id: "cb_hack_slash", name: "Tajar y Rebanar", icon: "inv_sword_27", row: 4, col: 2, max: 5, current: 0, desc: "Otorga un 1/2/3/4/5% de probabilidad de conseguir un ataque extra sobre el mismo objetivo tras golpear con tu espada o hacha." },
          { id: "cb_weapon_exp", name: "Pericia con Armas", icon: "spell_holy_blessingofstrength", row: 5, col: 1, max: 2, current: 0, reqId: "cb_blade_flurry", desc: "Aumenta tu pericia en 5/10 p." },
          { id: "cb_blade_twisting", name: "Filo Giratorio", icon: "ability_rogue_bladetwisting", row: 5, col: 2, max: 2, current: 0, desc: "Aumenta el daño infligido por Golpe siniestro y Puñalada un 5/10% y tus ataques dañinos cuerpo a cuerpo tienen un 10% de probabilidad de aturdir al objetivo durante 4/8 s." },
          { id: "cb_vitality", name: "Vitalidad", icon: "ability_warrior_revenge", row: 6, col: 0, max: 3, current: 0, desc: "Aumenta tu índice de regeneración de energía un 8/16/25% y tu poder de ataque total un 2/4/6%." },
          { id: "cb_adrenaline_rush", name: "Subidón de Adrenalina", icon: "spell_shadow_shadowworddominate", row: 6, col: 1, max: 1, current: 0, desc: "Aumenta tu índice de regeneración de energía un 100% durante 15 s." },
          { id: "cb_nerves_steel", name: "Nervios de Acero", icon: "ability_rogue_nervesofsteel", row: 6, col: 2, max: 2, current: 0, desc: "Reduce el daño recibido mientras estás aturdido o asustado un 15/30%." },
          { id: "cb_throwing_spec", name: "Espec. Lanzamiento", icon: "ability_rogue_throwingspecialization", row: 7, col: 0, max: 2, current: 0, desc: "Aumenta el alcance de Lanzar y Lanzamiento mortal 2/4 m y otorga a tu Lanzamiento mortal un 50/100% de probabilidad de interrumpir al objetivo durante 3 s." },
          { id: "cb_combat_potency", name: "Potencia de Combate", icon: "inv_weapon_shortblade_38", row: 7, col: 2, max: 5, current: 0, desc: "Otorga a tus ataques cuerpo a cuerpo exitosos con la mano izquierda un 20% de probabilidad de generar 3/6/9/12/15 p. de energía." },
          { id: "cb_unfair_adv", name: "Ventaja Injusta", icon: "ability_rogue_unfairadvantage", row: 8, col: 0, max: 2, current: 0, desc: "Siempre que esquivas un ataque ganas una Ventaja injusta, devolviendo un golpe por el 50/100% del daño de tu arma de mano derecha. No puede ocurrir más de una vez cada segundo." },
          { id: "cb_surprise_attacks", name: "Ataques por Sorpresa", icon: "ability_rogue_surpriseattack", row: 8, col: 1, max: 1, current: 0, reqId: "cb_adrenaline_rush", desc: "Tus remates ya no pueden ser esquivados, y el daño infligido por tus Golpe siniestro, Puñalada, Puyazo y Hemorragia aumenta un 10%." },
          { id: "cb_savage_combat", name: "Combate Salvaje", icon: "ability_creature_disease_03", row: 8, col: 2, max: 2, current: 0, desc: "Aumenta tu poder de ataque total un 2/4% y todos los enemigos envenenados por ti reciben un 2/4% más de daño físico." },
          { id: "cb_prey_weak", name: "Presa Débil", icon: "ability_rogue_preyontheweak", row: 9, col: 1, max: 5, current: 0, desc: "El daño de tus golpes críticos aumenta un 4/8/12/16/20% cuando el objetivo tiene un porcentaje de salud inferior al tuyo." },
          { id: "cb_killing_spree", name: "Asesinato Múltiple", icon: "ability_rogue_murderspree", row: 10, col: 1, max: 1, current: 0, desc: "Te mueves entre las sombras de enemigo en enemigo en un radio de 10 m, atacando a un enemigo cada 0.5 s con ambas armas hasta realizar 5 ataques. Aumenta todo el daño infligido un 20% mientras dura." }
        ]
      },
      {
        name: "Sutileza",
        bgImage: "Subtletyrogue.jpg",
        points: 0,
        talents: [
          { id: "sb_relent_strikes", name: "Golpes Despiadados", icon: "ability_warrior_decisivestrike", row: 0, col: 0, max: 5, current: 0, desc: "Tus remates tienen un 4/8/12/16/20% de probabilidad por punto de combo de restaurar 25 p. de energía." },
          { id: "sb_master_decep", name: "Maestro del Engaño", icon: "spell_shadow_charm", row: 0, col: 1, max: 3, current: 0, desc: "Reduce la probabilidad de que los enemigos te detecten mientras estás en sigilo." },
          { id: "sb_opportunity", name: "Oportunidad", icon: "ability_warrior_warcry", row: 0, col: 2, max: 2, current: 0, desc: "Aumenta el daño infligido con tus facultades Puñalada, Mutilar, Garrote y Emboscada un 10/20%." },
          { id: "sb_sleight_hand", name: "Prestidigitación", icon: "ability_rogue_feint", row: 1, col: 0, max: 2, current: 0, desc: "Reduce la probabilidad de que te alcancen con ataques cuerpo a cuerpo y a distancia un 1/2% y aumenta la reducción de daño de tu facultad Amago un 10/20%." },
          { id: "sb_dirty_tricks", name: "Juego Sucio", icon: "ability_sap", row: 1, col: 1, max: 2, current: 0, desc: "Aumenta el alcance de tus facultades Ceguera y Porrazo 2/5 m y reduce el coste de energía de Ceguera y Porrazo un 25/50%." },
          { id: "sb_camouflage", name: "Camuflaje", icon: "ability_stealth", row: 1, col: 2, max: 3, current: 0, desc: "Aumenta tu velocidad mientras estás en sigilo un 5/10/15% y reduce el tiempo de reutilización de tu facultad Sigilo 2/4/6 s." },
          { id: "sb_elusiveness", name: "Elusión", icon: "spell_magic_lesserinvisibilty", row: 2, col: 0, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tus facultades Esfumarse y Ceguera 30/60 s y el de Capa de las Sombras 15/30 s." },
          { id: "sb_ghostly_strike", name: "Golpe Fantasmal", icon: "spell_shadow_curse", row: 2, col: 1, max: 1, current: 0, desc: "Un ataque que inflige un 125% de daño con arma (180% con daga) y aumenta tu probabilidad de esquivar un 15% durante 7 s. Otorga 1 p. de combo." },
          { id: "sb_serrated_blades", name: "Espadas Dentadas", icon: "inv_sword_17", row: 2, col: 2, max: 3, current: 0, desc: "Hace que tus ataques ignoren hasta un 3/6/9% de la armadura de tu objetivo y aumenta el daño infligido por tu facultad Ruptura un 10/20/30%." },
          { id: "sb_setup", name: "Preparación", icon: "spell_nature_mirrorimage", row: 3, col: 0, max: 3, current: 0, desc: "Otorga un 33/66/100% de probabilidad de añadir un punto de combo a tu objetivo tras esquivar su ataque o resistir completamente uno de sus hechizos." },
          { id: "sb_initiative", name: "Iniciativa", icon: "spell_shadow_fumble", row: 3, col: 1, max: 3, current: 0, desc: "Te otorga un 33/66/100% de probabilidad de añadir un punto de combo adicional a tu objetivo cuando usas Emboscada, Garrote o Golpe bajo." },
          { id: "sb_imp_ambush", name: "Emboscada Mejorada", icon: "ability_rogue_ambush", row: 3, col: 2, max: 2, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tu facultad Emboscada un 25/50%." },
          { id: "sb_heightened_senses", name: "Sentidos Agudizados", icon: "ability_ambush", row: 4, col: 0, max: 2, current: 0, desc: "Aumenta tu detección de sigilo y reduce la probabilidad de que te alcancen con hechizos y ataques a distancia un 2/4%." },
          { id: "sb_preparation", name: "Preparación", icon: "spell_shadow_antishadow", row: 4, col: 1, max: 1, current: 0, desc: "Cuando se activa, esta facultad finaliza al instante el tiempo de reutilización de tus facultades Evasión, Esprintar, Esfumarse, Sangre fría y Paso de las Sombras." },
          { id: "sb_dirty_deeds", name: "Fechorías", icon: "spell_shadow_summonsuccubus", row: 4, col: 2, max: 2, current: 0, desc: "Reduce el coste de energía de tus facultades Golpe bajo y Garrote en 10/20 p. Además tus facultades especiales infligen un 10/20% más de daño contra objetivos con menos del 35% de salud." },
          { id: "sb_hemorrhage", name: "Hemorragia", icon: "spell_shadow_lifedrain", row: 4, col: 3, max: 1, current: 0, reqId: "sb_serrated_blades", desc: "Un golpe instantáneo que inflige un 110% de daño con arma (160% con daga) y hace que el objetivo sangre, aumentando cualquier daño físico recibido en 75 p. Dura 10 cargas o 15 s. Otorga 1 p. de combo." },
          { id: "sb_master_subtlety", name: "Maestro de Sutileza", icon: "ability_rogue_masterofsubtlety", row: 5, col: 0, max: 3, current: 0, desc: "Los ataques realizados mientras estás en sigilo y durante 6 s después de salir del sigilo infligen un 4/7/10% de daño adicional." },
          { id: "sb_deadliness", name: "Mortalidad", icon: "inv_weapon_crossbow_11", row: 5, col: 2, max: 5, current: 0, desc: "Aumenta tu poder de ataque un 2/4/6/8/10%." },
          { id: "sb_enveloping_shadows", name: "Sombras Envolventes", icon: "ability_rogue_envelopingshadows", row: 6, col: 0, max: 3, current: 0, desc: "Reduce el daño recibido por ataques de área de efecto un 10/20/30%." },
          { id: "sb_premeditation", name: "Premeditación", icon: "spell_shadow_possession", row: 6, col: 1, max: 1, current: 0, reqId: "sb_preparation", desc: "Cuando se usa, esta facultad añade 2 puntos de combo a tu objetivo. Debes añadir a esos puntos de combo o consumirlos en 20 s o se perderán." },
          { id: "sb_cheat_death", name: "Burlar a la Muerte", icon: "ability_rogue_cheatdeath", row: 6, col: 2, max: 3, current: 0, desc: "Tienes un 33/66/100% de probabilidad de que un ataque que de otro modo te mataría reduzca tu salud al 10%. Además todo el daño recibido se reduce hasta un 90% durante 3 s. Este efecto no puede ocurrir más de una vez por minuto." },
          { id: "sb_sinister_calling", name: "Llamada Siniestra", icon: "ability_rogue_sinistercalling", row: 7, col: 1, max: 5, current: 0, reqId: "sb_premeditation", desc: "Aumenta tu agilidad total un 3/6/9/12/15% y aumenta el bonus de daño porcentual de Puñalada y Hemorragia un 2/4/6/8/10%." },
          { id: "sb_waylay", name: "Acechar", icon: "ability_rogue_waylay", row: 7, col: 2, max: 2, current: 0, desc: "Tus golpes críticos con Emboscada y Puñalada tienen un 50/100% de probabilidad de reducir la velocidad de ataque cuerpo a cuerpo y a distancia del objetivo un 20% y su velocidad de movimiento un 50% durante 8 s." },
          { id: "sb_honor_thieves", name: "Honor entre Ladrones", icon: "ability_rogue_honoramongstthieves", row: 8, col: 0, max: 3, current: 0, desc: "Cuando cualquier jugador de tu grupo logra un golpe crítico con un hechizo o facultad de daño o sanación, tienes un 33/66/100% de probabilidad de ganar un punto de combo en tu objetivo actual. No puede ocurrir más de una vez por segundo." },
          { id: "sb_shadowstep", name: "Paso de las Sombras", icon: "ability_rogue_shadowstep", row: 8, col: 1, max: 1, current: 0, desc: "Intentas caminar entre las sombras y reaparecer detrás de tu enemigo, aumentando tu velocidad de movimiento un 70% durante 3 s. El daño de tu siguiente facultad aumenta un 20% y la amenaza generada se reduce un 50%. Dura 10 s." },
          { id: "sb_filthy_tricks", name: "Trucos Sucios", icon: "ability_rogue_wrongfullyaccused", row: 8, col: 2, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tus facultades Secretos del oficio y Distracción 5/10 s y el de Preparación 1.5/3 min, y reduce el coste de energía de Secretos del oficio en 5/10 p." },
          { id: "sb_slaughter_shadows", name: "Matanza desde Sombras", icon: "ability_rogue_slaughterfromtheshadows", row: 9, col: 1, max: 5, current: 0, desc: "Reduce el coste de energía de tus facultades Puñalada y Emboscada en 4/8/12/16/20 p. y el de Hemorragia en 1/2/3/4/5 p., y aumenta todo el daño infligido un 1/2/3/4/5%." },
          { id: "sb_shadow_dance", name: "Danza de las Sombras", icon: "ability_rogue_shadowdance", row: 10, col: 1, max: 1, current: 0, desc: "Entras en la Danza de las Sombras durante 6 s, lo que te permite usar Porrazo, Garrote, Emboscada, Golpe bajo, Premeditación, Robar y Desarmar trampa independientemente de si estás en sigilo." }
        ]
      }
    ]
  },
     priest: {
    name: "Sacerdote",
    color: "#FFFFFF",
    trees: [
      {
        name: "Disciplina",
        bgImage: "Sacerdic.jpg",
        points: 0,
        talents: [
          { id: "ds_unbreak_will", name: "Voluntad Inquebrant.", icon: "spell_magic_magearmor", row: 0, col: 1, max: 5, current: 0, desc: "Reduce la duración de los efectos de Aturdimiento, Miedo y Silencio usados contra ti un 6/12/18/24/30%." },
          { id: "ds_twin_disc", name: "Disciplinas Gemelas", icon: "spell_holy_sealofvengeance", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta el daño y la sanación de tus hechizos instantáneos un 1/2/3/4/5%." },
          { id: "ds_silent_resolve", name: "Resolución Silenciosa", icon: "spell_nature_manaregentotem", row: 1, col: 0, max: 3, current: 0, desc: "Reduce la amenaza generada por tus hechizos Sagrados y de Disciplina un 7/14/20% y reduce la probabilidad de que tus hechizos sean disipados un 10/20/30%." },
          { id: "ds_imp_inner_fire", name: "Fuego Interno Mej.", icon: "spell_holy_innerfire", row: 1, col: 1, max: 3, current: 0, desc: "Aumenta el efecto de tu hechizo Fuego interno un 15/30/45% y el número total de cargas en 4/8/12." },
          { id: "ds_imp_pwf", name: "Palabra Ent. Mej.", icon: "spell_holy_wordfortitude", row: 1, col: 2, max: 2, current: 0, desc: "Aumenta el efecto de tus hechizos Palabra de poder: entereza y Rezo de entereza un 15/30% y aumenta tu aguante total un 2/4%." },
          { id: "ds_martyrdom", name: "Martirio", icon: "spell_nature_tranquility", row: 1, col: 3, max: 2, current: 0, desc: "Te otorga un 50/100% de probabilidad de ganar el efecto Lanzamiento enfocado durante 6 s tras ser víctima de un golpe crítico cuerpo a cuerpo o a distancia, reduciendo el retroceso al lanzar hechizos." },
          { id: "ds_meditation", name: "Meditación", icon: "spell_nature_sleep", row: 2, col: 0, max: 3, current: 0, desc: "Permite que un 17/33/50% de tu regeneración de maná continúe mientras lanzas hechizos." },
          { id: "ds_inner_focus", name: "Enfoque Interno", icon: "spell_frost_windwalkon", row: 2, col: 1, max: 1, current: 0, desc: "Cuando se activa, reduce el coste de maná de tu siguiente hechizo un 100% y aumenta su probabilidad de efecto crítico un 25% si es capaz de lograr un crítico." },
          { id: "ds_imp_pws", name: "Palabra Escudo Mej.", icon: "spell_holy_powerwordshield", row: 2, col: 2, max: 3, current: 0, desc: "Aumenta el daño absorbido por tu Palabra de poder: escudo un 5/10/15%." },
          { id: "ds_absolution", name: "Absolución", icon: "spell_holy_absolution", row: 3, col: 0, max: 3, current: 0, desc: "Reduce el coste de maná de tus hechizos Disipar magia, Curar enfermedad, Suprimir enfermedad y Disipación en masa un 5/10/15%." },
          { id: "ds_mental_agility", name: "Agilidad Mental", icon: "ability_hibernation", row: 3, col: 1, max: 3, current: 0, desc: "Reduce el coste de maná de tus hechizos instantáneos un 4/7/10%." },
          { id: "ds_imp_mana_burn", name: "Quemadura Maná Mej.", icon: "spell_shadow_manaburn", row: 3, col: 3, max: 2, current: 0, desc: "Reduce el tiempo de lanzamiento de tu hechizo Quemadura de maná 0.5/1 s." },
          { id: "ds_refl_shield", name: "Escudo Reflectante", icon: "spell_holy_powerwordshield", row: 4, col: 0, max: 2, current: 0, reqId: "ds_imp_pws", desc: "Hace que el 22/45% del daño que absorbes con Palabra de poder: escudo se refleje de vuelta al atacante. Este daño no genera amenaza." },
          { id: "ds_mental_strength", name: "Fuerza Mental", icon: "spell_nature_enchantarmor", row: 4, col: 1, max: 5, current: 0, desc: "Aumenta tu intelecto total un 3/6/9/12/15%." },
          { id: "ds_soul_warding", name: "Amparo del Alma", icon: "spell_holy_pureofheart", row: 4, col: 2, max: 1, current: 0, reqId: "ds_imp_pws", desc: "Reduce el tiempo de reutilización de tu facultad Palabra de poder: escudo 4 s y reduce su coste de maná un 15%." },
          { id: "ds_focused_power", name: "Poder Enfocado", icon: "spell_shadow_focusedpower", row: 5, col: 0, max: 2, current: 0, desc: "Aumenta el daño y la sanación infligidos por tus hechizos un 2/4%. Además reduce el tiempo de lanzamiento de tu Disipación en masa 0.5/1 s." },
          { id: "ds_enlightenment", name: "Iluminación", icon: "spell_arcane_mindmastery", row: 5, col: 2, max: 3, current: 0, desc: "Aumenta tu espíritu total un 2/4/6% y aumenta tu celeridad con hechizos un 2/4/6%." },
          { id: "ds_focused_will", name: "Voluntad Enfocada", icon: "spell_arcane_focusedpower", row: 6, col: 0, max: 3, current: 0, desc: "Tras recibir un golpe crítico ganas Voluntad enfocada, lo que reduce todo el daño recibido un 2/3/4% y aumenta los efectos de sanación sobre ti un 3/4/5% durante 8 s. Se acumula hasta 3 veces." },
          { id: "ds_power_infusion", name: "Infusión de Poder", icon: "spell_holy_powerinfusion", row: 6, col: 1, max: 1, current: 0, reqId: "ds_mental_strength", desc: "Infude poder al objetivo, aumentando su velocidad de lanzamiento de hechizos un 20% y reduciendo el coste de maná de todos los hechizos un 20% durante 15 s." },
          { id: "ds_imp_flash_heal", name: "Sanación Relámpago Mej.", icon: "spell_holy_chastise", row: 6, col: 2, max: 3, current: 0, desc: "Reduce el coste de maná de tu Sanación relámpago un 5/10/15% y aumenta su probabilidad de efecto crítico un 4/7/10% en objetivos con menos del 50% de salud." },
          { id: "ds_renewed_hope", name: "Esperanza Renovada", icon: "spell_holy_holyprotection", row: 7, col: 0, max: 2, current: 0, desc: "Aumenta la probabilidad de efecto crítico de tus hechizos Sanación relámpago, Sanación superior y Penitencia un 2/4% en objetivos afectados por Alma debilitada o Gracia, y tienes un 50/100% de probabilidad de reducir todo el daño recibido por el grupo un 3% durante 20 s tras lanzar Palabra de poder: escudo." },
          { id: "ds_rapture", name: "Éxtasis", icon: "spell_holy_rapture", row: 7, col: 1, max: 3, current: 0, desc: "Cuando tu Palabra de poder: escudo se absorbe por completo o se disipa, obtienes al instante el 1.5/2/2.5% de tu maná total, y tienes un 33/66/100% de probabilidad de energizar al objetivo con maná, ira, energía o poder rúnico." },
          { id: "ds_aspiration", name: "Aspiración", icon: "spell_holy_aspiration", row: 7, col: 2, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tus hechizos Enfoque interno, Infusión de poder, Supresión de dolor y Penitencia un 10/20%." },
          { id: "ds_divine_aegis", name: "Égida Divina", icon: "spell_holy_devineaegis", row: 8, col: 0, max: 3, current: 0, desc: "Las sanaciones críticas crean un escudo protector en el objetivo que absorbe un 10/20/30% de la cantidad sanada durante 12 s." },
          { id: "ds_pain_suppression", name: "Supresión de Dolor", icon: "spell_holy_painsupression", row: 8, col: 1, max: 1, current: 0, desc: "Reduce al instante la amenaza de un objetivo amistoso un 5%, reduce todo el daño recibido un 40% y aumenta la resistencia a mecánicas de disipación un 65% durante 8 s." },
          { id: "ds_grace", name: "Gracia", icon: "spell_holy_hopeandgrace", row: 8, col: 2, max: 2, current: 0, desc: "Tus hechizos Sanación relámpago, Sanación superior y Penitencia tienen un 50/100% de probabilidad de bendecir al objetivo con Gracia, aumentando toda la sanación recibida de ti un 3% durante 15 s. Se acumula hasta 3 veces." },
          { id: "ds_borrowed_time", name: "Tiempo Prestado", icon: "spell_holy_borrowedtime", row: 9, col: 1, max: 5, current: 0, desc: "Otorga un 5/10/15/20/25% de celeridad con hechizos para tu siguiente hechizo tras lanzar Palabra de poder: escudo, y aumenta la cantidad absorbida por tu Palabra de poder: escudo en un 8/16/24/32/40% de tu poder con hechizos." },
          { id: "ds_penance", name: "Penitencia", icon: "spell_holy_penance", row: 10, col: 1, max: 1, current: 0, desc: "Lanza una salva de luz Sagrada al objetivo, infligiendo daño Sagrado a un enemigo o sanando a un aliado al instante y cada 1 s durante 2 s." }
        ]
      },
      {
        name: "Sagrado",
        bgImage: "Sacerholy.jpg",
        points: 0,                                            
        talents: [
          { id: "hl_healing_focus", name: "Foco de Sanación", icon: "spell_holy_healingfocus", row: 0, col: 0, max: 2, current: 0, desc: "Reduce el retroceso sufrido al recibir ataques dañinos mientras lanzas cualquier hechizo de sanación un 35/70%." },
          { id: "hl_imp_renew", name: "Renovar Mejorado", icon: "spell_holy_renew", row: 0, col: 1, max: 3, current: 0, desc: "Aumenta la cantidad sanada por tu hechizo Renovar un 5/10/15%." },
          { id: "hl_holy_spec", name: "Especialización Sagrada", icon: "spell_holy_sealofsalvation", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta la probabilidad de efecto crítico de tus hechizos Sagrados un 1/2/3/4/5%." },
          { id: "hl_spell_warding", name: "Amparo con Hechizos", icon: "spell_holy_spellwarding", row: 1, col: 1, max: 5, current: 0, desc: "Reduce todo el daño mágico recibido un 2/4/6/8/10%." },
          { id: "hl_divine_fury", name: "Furia Divina", icon: "spell_holy_sealofwrath", row: 1, col: 2, max: 5, current: 0, desc: "Reduce el tiempo de lanzamiento de tus hechizos Punición, Fuego Sagrado, Sanar y Sanación superior 0.1/0.2/0.3/0.4/0.5 s." },
          { id: "hl_desperate_prayer", name: "Rezo Desesperado", icon: "spell_holy_restoration", row: 2, col: 0, max: 1, current: 0, desc: "Sana al instante al taumaturgo una gran cantidad de salud." },
          { id: "hl_blessed_recov", name: "Recuperación Bendita", icon: "spell_holy_blessedrecovery", row: 2, col: 1, max: 3, current: 0, desc: "Tras ser golpeado por un golpe crítico cuerpo a cuerpo o a distancia, te sana un 5/10/15% del daño recibido durante 6 s." },
          { id: "hl_inspiration", name: "Inspiración", icon: "spell_holy_layonhands", row: 2, col: 3, max: 3, current: 0, desc: "Reduce el daño físico recibido por tu objetivo un 3/7/10% durante 15 s tras recibir un efecto crítico de tus hechizos Sanación relámpago, Sanar, Sanación superior, Sanación conjunta, Penitencia, Rezo de sanación o Círculo de sanación." },
          { id: "hl_holy_reach", name: "Alcance Sagrado", icon: "spell_holy_purify", row: 3, col: 0, max: 2, current: 0, desc: "Aumenta el alcance de tus hechizos Punición y Fuego Sagrado y el radio de Rezo de sanación, Nova Sagrada, Himno divino y Círculo de sanación un 10/20%." },
          { id: "hl_imp_healing", name: "Sanación Mejorada", icon: "spell_holy_heal02", row: 3, col: 1, max: 3, current: 0, desc: "Reduce el coste de maná de tus hechizos Sanación inferior, Sanar, Sanación superior, Himno divino y Penitencia un 5/10/15%." },
          { id: "hl_searing_light", name: "Luz Abrasadora", icon: "spell_holy_searinglightpriest", row: 3, col: 2, max: 2, current: 0, reqId: "hl_divine_fury", desc: "Aumenta el daño de tus hechizos Punición, Fuego Sagrado, Nova Sagrada y Penitencia un 5/10%." },
          { id: "hl_healing_prayers", name: "Rezos de Sanación", icon: "spell_holy_prayerofhealing02", row: 4, col: 0, max: 2, current: 0, desc: "Reduce el coste de maná de tus hechizos Rezo de sanación y Rezo de alivio un 10/20%." },
          { id: "hl_spirit_redemp", name: "Espíritu Redentor", icon: "inv_enchant_essenceeternallarge", row: 4, col: 1, max: 1, current: 0, desc: "Aumenta tu espíritu total un 5% y al morir te conviertes en un Espíritu redentor durante 15 s que puede lanzar cualquier sanación sin coste alguno." },
          { id: "hl_spiritual_guid", name: "Guía Espiritual", icon: "spell_holy_spiritualguidence", row: 4, col: 2, max: 5, current: 0, desc: "Aumenta el poder con hechizos en una cantidad igual al 5/10/15/20/25% de tu espíritu total." },
          { id: "hl_surge_light", name: "Oleada de Luz", icon: "spell_holy_surgeoflight", row: 5, col: 0, max: 2, current: 0, desc: "Tus golpes críticos con hechizos tienen un 25/50% de probabilidad de hacer que tu siguiente Punición o Sanación relámpago sea instantáneo y no cueste maná, pero no puede ser crítico. Dura 10 s." },
          { id: "hl_spiritual_heal", name: "Sanación Espiritual", icon: "spell_nature_moonglow", row: 5, col: 2, max: 5, current: 0, desc: "Aumenta la cantidad sanada por tus hechizos de sanación un 2/4/6/8/10%." },
          { id: "hl_holy_conc", name: "Concentración Sagrada", icon: "spell_holy_fanaticism", row: 6, col: 0, max: 3, current: 0, desc: "Tu regeneración de maná por espíritu aumenta un 16/32/50% durante 8 s después de lograr una sanación crítica con Sanación relámpago, Sanación superior o Sanación relámpago potenciada." },
          { id: "hl_lightwell", name: "Pozo de Luz", icon: "spell_holy_summonlightwell", row: 6, col: 1, max: 1, current: 0, reqId: "hl_spirit_redemp", desc: "Crea un Pozo de Luz sagrado. Los miembros de tu grupo o banda pueden hacer clic en el Pozo de Luz para restaurar salud durante 6 s." },
          { id: "hl_blessed_resil", name: "Temple Bendito", icon: "spell_holy_blessedresilience", row: 6, col: 2, max: 3, current: 0, desc: "Aumenta la efectividad de tus hechizos de sanación un 1/2/3% y los golpes críticos realizados contra ti tienen un 20/40/60% de probabilidad de evitar que vuelvas a recibir un golpe crítico durante 6 s." },
          { id: "hl_body_and_soul", name: "Cuerpo y Alma", icon: "spell_holy_symbolofhope", row: 7, col: 0, max: 2, current: 0, desc: "Cuando lanzas Palabra de poder: escudo, aumentas la velocidad de movimiento del objetivo un 30/60% durante 4 s, y tienes un 50/100% de probabilidad de eliminar efectos de veneno sobre ti al lanzar Suprimir enfermedad sobre ti mismo." },
          { id: "hl_emp_healing", name: "Sanación Potenciada", icon: "spell_holy_greaterheal", row: 7, col: 1, max: 5, current: 0, desc: "Tu hechizo Sanación superior gana un 8/16/24/32/40% adicional y tus Sanación relámpago y Sanación conjunta ganan un 4/8/12/16/20% adicional de tus efectos de sanación extra." },
          { id: "hl_serendipity", name: "Serendipia", icon: "spell_holy_serendipity", row: 7, col: 2, max: 3, current: 0, desc: "Cuando sanas con Sanación conjunta o Sanación relámpago, el tiempo de lanzamiento de tu siguiente Sanación superior o Rezo de sanación se reduce un 4/8/12%. Se acumula hasta 3 veces. Dura 20 s." },
          { id: "hl_emp_renew", name: "Renovar Potenciado", icon: "ability_paladin_infusionoflight", row: 8, col: 0, max: 3, current: 0, desc: "Tu hechizo Renovar gana un 5/10/15% adicional de tus efectos de sanación extra y sana al instante al objetivo un 5/10/15% del efecto periódico total." },
          { id: "hl_circle_healing", name: "Círculo de Sanación", icon: "spell_holy_circleofrenewal", row: 8, col: 1, max: 1, current: 0, desc: "Sana a hasta 5 miembros del grupo o banda amistosos en un radio de 15 m alrededor del objetivo." },
          { id: "hl_test_of_faith", name: "Prueba de Fe", icon: "spell_holy_testoffaith", row: 8, col: 2, max: 3, current: 0, desc: "Aumenta la sanación un 4/8/12% en objetivos amistosos con o por debajo del 50% de salud." },
          { id: "hl_divine_prov", name: "Divina Providencia", icon: "spell_holy_divineprovidence", row: 9, col: 1, max: 5, current: 0, desc: "Aumenta la cantidad sanada por Círculo de sanación, Sanación conjunta, Nova Sagrada, Rezo de sanación, Himno divino y Rezo de alivio un 2/4/6/8/10% y reduce el tiempo de reutilización de tu Rezo de alivio un 6/12/18/24/30%." },
          { id: "hl_guardian_spirit", name: "Espíritu Guardián", icon: "spell_holy_guardianspirit", row: 10, col: 1, max: 1, current: 0, desc: "Invoca a un espíritu guardián que vela por el objetivo amistoso, aumentando la sanación recibida un 40% e impidiendo que muera sacrificándose para restaurarle el 50% de su salud máxima. Dura 10 s." }
        ]
      },
      {
        name: "Sombras",
        bgImage: "Sacershadow.jpg",
        points: 0,
        talents: [
          { id: "sh_spirit_tap", name: "Transfusión de Espíritu", icon: "spell_shadow_requiem", row: 0, col: 0, max: 3, current: 0, desc: "Te otorga un 33/66/100% de probabilidad de ganar un 100% de bonus de espíritu tras matar a un objetivo que otorga experiencia u honor. Durante este tiempo, tu maná se regenerará a un ritmo del 83% mientras lanzas hechizos. Dura 15 s." },
          { id: "sh_imp_spirit_tap", name: "Transfusión Espíritu Mej.", icon: "spell_shadow_requiem", row: 0, col: 1, max: 2, current: 0, reqId: "sh_spirit_tap", desc: "Tus golpes críticos con Explosión mental y Palabra de las Sombras: muerte tienen un 50/100% de probabilidad de aumentar tu espíritu total un 5/10% y permitir que un 17/33% de tu regeneración de maná continúe mientras lanzas hechizos durante 8 s." },
          { id: "sh_darkness", name: "Oscuridad", icon: "spell_shadow_twilight", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta el daño de tus hechizos de las Sombras un 2/4/6/8/10%." },
          { id: "sh_shadow_affinity", name: "Afinidad de las Sombras", icon: "spell_shadow_shadowward", row: 1, col: 0, max: 3, current: 0, desc: "Reduce la amenaza generada por tus hechizos de las Sombras un 8/16/25% y recibes un 5/10/15% de tu maná base cuando tu Palabra de las Sombras: dolor o Toque vampírico son disipados." },
          { id: "sh_imp_swp", name: "Palabra Sombras: Dolor Mej.", icon: "spell_shadow_shadowwordpain", row: 1, col: 1, max: 2, current: 0, desc: "Aumenta el daño de tu hechizo Palabra de las Sombras: dolor un 3/6%." },
          { id: "sh_shadow_focus", name: "Enfoque de las Sombras", icon: "spell_shadow_burningspirit", row: 1, col: 2, max: 3, current: 0, desc: "Aumenta tu probabilidad de golpear con tus hechizos de las Sombras un 1/2/3% y reduce el coste de maná de tus hechizos de las Sombras un 2/4/6%." },
          { id: "sh_imp_psychic_scream", name: "Alarido Psíquico Mej.", icon: "spell_shadow_psychicscream", row: 2, col: 0, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tu hechizo Alarido psíquico 2/4 s." },
          { id: "sh_imp_mind_blast", name: "Explosión Mental Mej.", icon: "spell_shadow_unholyfrenzy", row: 2, col: 1, max: 5, current: 0, desc: "Reduce el tiempo de reutilización de tu hechizo Explosión mental 0.5/1/1.5/2/2.5 s, y mientras estás en Forma de las Sombras tu Explosión mental también tiene un 20/40/60/80/100% de probabilidad de reducir toda la sanación recibida por el objetivo un 20% durante 10 s." },
          { id: "sh_mind_flay", name: "Tortura Mental", icon: "spell_shadow_siphonmana", row: 2, col: 2, max: 1, current: 0, desc: "Asalta la mente del objetivo con energía de las Sombras, infligiendo daño de las Sombras durante 3 s y ralentizando su velocidad de movimiento un 50%." },
          { id: "sh_veiled_shadows", name: "Sombras Veladas", icon: "spell_magic_lesserinvisibilty", row: 3, col: 1, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tu facultad Desvanecerse 3/6 s y reduce el tiempo de reutilización de tu facultad Maligno de las Sombras 1/2 min." },
          { id: "sh_shadow_reach", name: "Alcance de las Sombras", icon: "spell_shadow_chilltouch", row: 3, col: 2, max: 2, current: 0, desc: "Aumenta el alcance de tus hechizos ofensivos de las Sombras un 10/20%." },
          { id: "sh_shadow_weaving", name: "Tejido de las Sombras", icon: "spell_shadow_blackplague", row: 3, col: 3, max: 3, current: 0, desc: "Tus hechizos de daño de las Sombras tienen un 33/66/100% de probabilidad de aumentar el daño de las Sombras que infliges un 2% durante 15 s. Se acumula hasta 5 veces." },
          { id: "sh_silence", name: "Silencio", icon: "spell_shadow_impphaseshift", row: 4, col: 0, max: 1, current: 0, reqId: "sh_imp_psychic_scream", desc: "Silencia al objetivo, impidiéndole lanzar hechizos durante 5 s." },
          { id: "sh_vamp_embrace", name: "Abrazo Vampírico", icon: "spell_shadow_unsummonbuilding", row: 4, col: 1, max: 1, current: 0, desc: "Te llena con el abrazo de la energía de las Sombras, haciendo que te sanes un 15% y los miembros de tu grupo un 3% de cualquier daño de hechizos de las Sombras de un solo objetivo que inflijas." },
          { id: "sh_imp_vamp_embrace", name: "Abrazo Vampírico Mej.", icon: "spell_shadow_unsummonbuilding", row: 4, col: 2, max: 2, current: 0, reqId: "sh_vamp_embrace", desc: "Aumenta el porcentaje sanado por Abrazo vampírico un 33/67% adicional." },
          { id: "sh_focused_mind", name: "Mente Enfocada", icon: "spell_nature_focusedmind", row: 4, col: 3, max: 3, current: 0, desc: "Reduce el coste de maná de tus hechizos Explosión mental, Control mental, Tortura mental y Abrasamiento mental un 5/10/15%." },
          { id: "sh_mind_melt", name: "Fusión Mental", icon: "spell_shadow_skull", row: 5, col: 0, max: 2, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tus hechizos Explosión mental, Tortura mental y Abrasamiento mental un 2/4%, y aumenta la probabilidad de golpe crítico periódico de tus hechizos Toque vampírico, Peste devoradora y Palabra de las Sombras: dolor un 3/6%." },
          { id: "sh_imp_dev_plague", name: "Peste Devoradora Mej.", icon: "spell_shadow_devouringplague", row: 5, col: 2, max: 3, current: 0, desc: "Aumenta el daño periódico infligido por tu Peste devoradora un 5/10/15%, y cuando lanzas Peste devoradora infliges al instante daño igual al 10/20/30% de su efecto periódico total." },
          { id: "sh_shadowform", name: "Forma de las Sombras", icon: "spell_shadow_shadowform", row: 6, col: 1, max: 1, current: 0, reqId: "sh_vamp_embrace", desc: "Adoptas una Forma de las Sombras, aumentando el daño de las Sombras que infliges un 15%, reduciendo todo el daño que recibes un 15% y permitiendo que tus hechizos periódicos de las Sombras logren golpes críticos. Además otorga un 5% de celeridad con hechizos a los miembros del grupo o banda." },
          { id: "sh_shadow_power", name: "Poder de las Sombras", icon: "spell_shadow_shadowpower", row: 6, col: 2, max: 5, current: 0, desc: "Aumenta el bonus de daño de golpe crítico de tus hechizos Explosión mental, Tortura mental y Palabra de las Sombras: muerte un 20/40/60/80/100%." },
          { id: "sh_imp_shadowform", name: "Forma Sombras Mej.", icon: "spell_shadow_summonvoidwalker", row: 7, col: 0, max: 2, current: 0, reqId: "sh_shadowform", desc: "Tu facultad Desvanecerse ahora tiene un 50/100% de probabilidad de eliminar todos los efectos de reducción de movimiento cuando se usa mientras estás en Forma de las Sombras, y reduce el retroceso sufrido al lanzar hechizos de las Sombras un 35/70%." },
          { id: "sh_misery", name: "Infortunio", icon: "spell_shadow_misery", row: 7, col: 2, max: 3, current: 0, desc: "Tus hechizos Palabra de las Sombras: dolor, Tortura mental y Toque vampírico también aumentan la probabilidad de golpear con hechizos del objetivo un 1/2/3% durante 24 s, y aumentan el beneficio de tus hechizos Explosión mental, Tortura mental y Abrasamiento mental de tu poder con hechizos un 5/10/15%." },
          { id: "sh_psychic_horror", name: "Horror Psíquico", icon: "spell_shadow_psychichorrors", row: 8, col: 0, max: 1, current: 0, desc: "Aterrorizas al objetivo, haciendo que tiemble de horror durante 3 s y suelte sus armas de mano derecha y a distancia durante 10 s." },
          { id: "sh_vamp_touch", name: "Toque Vampírico", icon: "spell_holy_stoicism", row: 8, col: 1, max: 1, current: 0, reqId: "sh_shadowform", desc: "Inflige daño de las Sombras durante 15 s al objetivo y hace que hasta 10 miembros del grupo o banda ganen un 1% de su maná máximo cada 5 s cuando infliges daño con Explosión mental." },
          { id: "sh_pain_suffering", name: "Dolor y Sufrimiento", icon: "spell_shadow_painandsuffering", row: 8, col: 2, max: 3, current: 0, desc: "Tu Tortura mental tiene un 33/66/100% de probabilidad de reiniciar la duración de tu Palabra de las Sombras: dolor en el objetivo, y reduce el daño que recibes de tu propia Palabra de las Sombras: muerte un 10/20/30%." },
          { id: "sh_twisted_faith", name: "Fe Retorcida", icon: "spell_shadow_mindtwisting", row: 9, col: 2, max: 5, current: 0, desc: "Aumenta tu poder con hechizos en una cantidad igual al 4/8/12/16/20% de tu espíritu total, y tu daño infligido con Tortura mental y Explosión mental aumenta un 2/4/6/8/10% si tu objetivo está afectado por tu Palabra de las Sombras: dolor." },
          { id: "sh_dispersion", name: "Dispersión", icon: "spell_shadow_dispersion", row: 10, col: 1, max: 1, current: 0, reqId: "sh_vamp_touch", desc: "Te dispersas en energía de las Sombras pura, reduciendo todo el daño recibido un 90%. No puedes atacar ni lanzar hechizos, pero regeneras un 6% de maná cada 1 s durante 6 s. Se puede lanzar mientras estás aturdido, asustado o silenciado y limpia todas las ralentizaciones e inmovilizaciones." }
        ]
      }
    ]
  },
    dk: {
    name: "Caballero de la Muerte",
    color: "#C41F3B",
    trees: [
      {
        name: "Sangre",
        bgImage: "DKBlood.jpg",
        points: 0,
        talents: [
          { id: "dk_butchery", name: "Carnicería", icon: "inv_axe_68", row: 0, col: 0, max: 2, current: 0, desc: "Siempre que matas a un enemigo que otorga experiencia u honor, generas hasta 10/20 p. de poder rúnico. Además generas 1/2 p. de poder rúnico cada 5 s mientras estás en combate." },
          { id: "dk_subversion", name: "Subversión", icon: "spell_deathknight_subversion", row: 0, col: 1, max: 3, current: 0, desc: "Aumenta la probabilidad de golpe crítico de Golpe sangriento, Golpe en el corazón, Asolar y Golpe de la Plaga un 3/6/9% y reduce la amenaza generada mientras estás en Presencia de sangre o Profana un 8/16/25%." },
          { id: "dk_blade_barrier", name: "Barrera de Filos", icon: "ability_upgrademoonglaive", row: 0, col: 2, max: 5, current: 0, desc: "Siempre que tus runas de sangre estén en tiempo de reutilización, ganas el efecto Barrera de filos, reduciendo todo el daño recibido un 1/2/3/4/5% durante 10 s." },
          { id: "dk_bladed_armor", name: "Armadura Filosa", icon: "inv_shoulder_36", row: 1, col: 0, max: 5, current: 0, desc: "Aumenta tu poder de ataque en 1/2/3/4/5 p. por cada 180 p. de valor de armadura que tengas." },
          { id: "dk_scent_blood", name: "Olor a Sangre", icon: "ability_rogue_bloodyeye", row: 1, col: 1, max: 3, current: 0, desc: "Tienes un 15% de probabilidad tras esquivar, parar o recibir daño directo de ganar el efecto Olor a sangre, haciendo que tus siguientes 1/2/3 golpes cuerpo a cuerpo generen 10 p. de poder rúnico." },
          { id: "dk_2h_spec", name: "Espec. Armas 2M", icon: "inv_sword_68", row: 1, col: 2, max: 2, current: 0, desc: "Aumenta el daño que infliges con armas cuerpo a cuerpo de dos manos un 2/4%." },
          { id: "dk_rune_tap", name: "Transfusión de Runa", icon: "spell_deathknight_runetap", row: 2, col: 0, max: 1, current: 0, desc: "Convierte 1 runa de sangre en un 10% de tu salud máxima." },
          { id: "dk_dark_conv", name: "Convicción Oscura", icon: "spell_deathknight_darkconviction", row: 2, col: 1, max: 5, current: 0, desc: "Aumenta tu probabilidad de golpe crítico con armas, hechizos y facultades un 1/2/3/4/5%." },
          { id: "dk_death_rune_mast", name: "Maestría Runas Muerte", icon: "inv_sword_62", row: 2, col: 2, max: 3, current: 0, desc: "Siempre que golpeas con Golpe letal o Asolar, hay un 33/66/100% de probabilidad de que las runas de Escarcha y Profanas se conviertan en runas de la muerte cuando se activen." },
          { id: "dk_imp_rune_tap", name: "Transfusión Runa Mej.", icon: "spell_deathknight_runetap", row: 3, col: 0, max: 3, current: 0, reqId: "dk_rune_tap", desc: "Aumenta la salud otorgada por Transfusión de runa un 33/66/100% y reduce su tiempo de reutilización 10/20/30 s." },
          { id: "dk_spell_defl", name: "Desvío de Hechizos", icon: "spell_deathknight_spelldeflection", row: 3, col: 2, max: 3, current: 0, desc: "Tienes una probabilidad igual a tu probabilidad de parar de recibir un 15/30/45% menos de daño de un hechizo de daño directo." },
          { id: "dk_vendetta", name: "Vendetta", icon: "spell_deathknight_vendetta", row: 3, col: 3, max: 3, current: 0, desc: "Te sana hasta un 2/4/6% de tu salud máxima siempre que matas a un objetivo que otorga experiencia u honor." },
          { id: "dk_bloody_strikes", name: "Golpes Sangrientos", icon: "spell_deathknight_deathstrike", row: 4, col: 0, max: 3, current: 0, desc: "Aumenta el daño de Golpe sangriento un 5/10/15% y de Golpe en el corazón un 15/30/45%, y aumenta el daño de Hervor de sangre un 10/20/30%." },
          { id: "dk_vet_third_war", name: "Veterano Tercera Guerra", icon: "spell_misc_warsongfocus", row: 4, col: 2, max: 3, current: 0, desc: "Aumenta tu fuerza total un 2/4/6%, tu aguante un 1/2/3% y tu pericia en 2/4/6 p." },
          { id: "dk_mark_blood", name: "Marca de Sangre", icon: "ability_hunter_rapidkilling", row: 4, col: 3, max: 1, current: 0, desc: "Coloca una Marca de sangre en un enemigo. Siempre que el enemigo marcado inflija daño a un objetivo, ese objetivo se sana un 4% de su salud máxima. Dura 20 s o hasta 20 golpes." },
          { id: "dk_bloody_vengeance", name: "Venganza Sangrienta", icon: "ability_backstab", row: 5, col: 1, max: 3, current: 0, reqId: "dk_dark_conv", desc: "Te otorga un 1/2/3% de bonus de daño físico durante 30 s tras lograr un golpe crítico con un ataque con arma, hechizo o facultad. Este efecto se acumula hasta 3 veces." },
          { id: "dk_abom_might", name: "Poderío Abominación", icon: "ability_warrior_intensifyrage", row: 5, col: 2, max: 2, current: 0, desc: "Aumenta el poder de ataque de los miembros del grupo y banda en un radio de 100 m un 5/10%. También aumenta tu fuerza total un 1/2%." },
          { id: "dk_bloodworms", name: "Gusanos de Sangre", icon: "spell_shadow_soulleech", row: 6, col: 0, max: 3, current: 0, desc: "Tus golpes con arma tienen un 3/6/9% de probabilidad de hacer que broten de 2 a 4 gusanos de sangre del objetivo que atacan a tus enemigos y te sanan con el daño que infligen durante 20 s." },
          { id: "dk_hysteria", name: "Histeria", icon: "spell_deathknight_bladedarmor", row: 6, col: 1, max: 1, current: 0, desc: "Induce a una unidad amistosa a un frenesí asesino durante 30 s. La criatura enfurecida inflige un 20% más de daño físico, pero pierde un 1% de su salud máxima cada segundo." },
          { id: "dk_imp_death_strike", name: "Golpe Letal Mejorado", icon: "spell_deathknight_butcher2", row: 6, col: 2, max: 2, current: 0, desc: "Aumenta el daño de tu Golpe letal un 15/30%, aumenta su probabilidad de golpe crítico un 3/6% y aumenta la sanación otorgada por Golpe letal un 25/50%." },
          { id: "dk_sudden_doom", name: "Fatalidad Súbita", icon: "spell_shadow_painspike", row: 7, col: 0, max: 3, current: 0, desc: "Tus Golpe sangriento y Golpe en el corazón tienen un 5/10/15% de probabilidad de lanzar una Espiral de la muerte gratuita al objetivo." },
          { id: "dk_vamp_blood", name: "Sangre Vampírica", icon: "spell_shadow_lifedrain", row: 7, col: 1, max: 1, current: 0, desc: "Otorga temporalmente al caballero de la Muerte un 15% de salud máxima y aumenta la salud generada a partir de hechizos y efectos un 35% durante 10 s." },
          { id: "dk_will_necropolis", name: "Voluntad de la Necrópolis", icon: "ability_creature_cursed_02", row: 7, col: 2, max: 3, current: 0, desc: "El daño que te llevaría por debajo del 35% de salud o recibido mientras estás por debajo del 35% de salud se reduce un 5/10/15%." },
          { id: "dk_heart_strike", name: "Golpe en el Corazón", icon: "inv_weapon_shortblade_40", row: 8, col: 0, max: 1, current: 0, desc: "Golpea al instante al objetivo y hasta a un aliado cercano más, infligiendo un 50% de daño con arma más 368 p. en el objetivo principal y un 25% menos en el secundario. Cada enfermedad aumenta el daño un 10%." },
          { id: "dk_might_mograine", name: "Poderío de Mograine", icon: "spell_deathknight_classicon", row: 8, col: 1, max: 3, current: 0, desc: "Aumenta el bonus de daño de golpe crítico de tus facultades Hervor de sangre, Golpe sangriento, Golpe letal y Golpe en el corazón un 15/30/45%." },
          { id: "dk_blood_gorged", name: "Atracón de Sangre", icon: "spell_nature_reincarnation", row: 9, col: 1, max: 5, current: 0, desc: "Cuando estás por encima del 75% de salud, infliges un 2/4/6/8/10% más de daño. Además tu pericia aumenta en 1/2/3/4/5 p. en todo momento." },
          { id: "dk_drw", name: "Arma de Runa Danzante", icon: "inv_sword_07", row: 10, col: 1, max: 1, current: 0, desc: "Invoca una segunda arma rúnica que lucha por sí misma durante 12 s, realizando los mismos ataques que el caballero de la Muerte pero por un 50% de daño." }
        ]
      },
      {
        name: "Escarcha",
        bgImage: "DKFrost.jpg",
        points: 0,
        talents: [
          { id: "fr_imp_icy_touch", name: "Toque Helado Mej.", icon: "spell_deathknight_icetouch", row: 0, col: 0, max: 3, current: 0, desc: "Tu Toque helado inflige un 5/10/15% más de daño y tu Fiebre de Escarcha reduce la velocidad de ataque cuerpo a cuerpo y a distancia un 2/4/6% adicional." },
          { id: "fr_runic_power_mast", name: "Maestría Poder Rúnico", icon: "spell_arcane_arcane01", row: 0, col: 1, max: 2, current: 0, desc: "Aumenta tu poder rúnico máximo en 15/30 p." },
          { id: "fr_toughness", name: "Consistencia", icon: "spell_holy_devotion", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta tu valor de armadura de los objetos un 2/4/6/8/10% y reduce la duración de todos los efectos de reducción de movimiento un 6/12/18/24/30%." },
          { id: "fr_icy_reach", name: "Alcance Helado", icon: "spell_frost_manarecharge", row: 1, col: 1, max: 2, current: 0, desc: "Aumenta el alcance de tu Toque helado, Cadenas de hielo y Explosión aullante 5/10 m." },
          { id: "fr_black_ice", name: "Hielo Negro", icon: "spell_shadow_darkritual", row: 1, col: 2, max: 5, current: 0, desc: "Aumenta el daño de Escarcha y de las Sombras que infliges un 2/4/6/8/10%." },
          { id: "fr_nerves_cold_steel", name: "Nervios Acero Helado", icon: "ability_dualwield", row: 1, col: 3, max: 3, current: 0, desc: "Aumenta tu probabilidad de golpear con armas cuerpo a cuerpo de una mano un 1/2/3% y aumenta el daño infligido por tu arma de mano izquierda un 8/16/25%." },
          { id: "fr_icy_talons", name: "Garras Heladas", icon: "spell_deathknight_icytalons", row: 2, col: 0, max: 5, current: 0, reqId: "fr_imp_icy_touch", desc: "Leches la caloría de las víctimas de tu Fiebre de Escarcha, de modo que cuando su velocidad de ataque cuerpo a cuerpo se reduce, la tuya aumenta un 4/8/12/16/20% durante los siguientes 20 s." },
          { id: "fr_lichborne", name: "Exánime Nato", icon: "spell_shadow_raisedead", row: 2, col: 1, max: 1, current: 0, desc: "Recurres a energía profana para volverte no-muerto durante 10 s. Mientras eres no-muerto, eres inmune a Embelesamiento, Miedo y Sueño." },
          { id: "fr_annihilation", name: "Aniquilación", icon: "inv_weapon_hand_18", row: 2, col: 2, max: 3, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tus facultades cuerpo a cuerpo un 1/2/3%. Además, hay un 33/66/100% de probabilidad de que tu Asolar inflija su daño sin consumir enfermedades." },
          { id: "fr_killing_machine", name: "Máquina de Matar", icon: "inv_sword_122", row: 3, col: 1, max: 5, current: 0, desc: "Tus ataques cuerpo a cuerpo tienen probabilidad de hacer que tu siguiente Toque helado, Explosión aullante o Golpe de Escarcha sea un golpe crítico." },
          { id: "fr_chill_grave", name: "Frío de la Tumba", icon: "spell_frost_frostshock", row: 3, col: 2, max: 2, current: 0, desc: "Tus Cadenas de hielo, Explosión aullante, Toque helado y Asolar generan 2.5/5 p. de poder rúnico adicional." },
          { id: "fr_endless_winter", name: "Invierno Interminable", icon: "spell_shadow_twilight", row: 3, col: 3, max: 2, current: 0, desc: "Tu Cadenas de hielo tiene un 50/100% de probabilidad de infligir Fiebre de Escarcha y el coste de poder rúnico de Helada mental se reduce a 10/0 p." },
          { id: "fr_frigid_dreadplate", name: "Placas Aterradoras Gélidas", icon: "inv_chest_mail_04", row: 4, col: 1, max: 3, current: 0, desc: "Reduce la probabilidad de que los ataques cuerpo a cuerpo te alcancen un 1/2/3%." },
          { id: "fr_glacier_rot", name: "Podredumbre Glaciar", icon: "spell_nature_removedisease", row: 4, col: 2, max: 3, current: 0, desc: "Los enemigos enfermos reciben un 7/13/20% más de daño de tu Toque helado, Explosión aullante y Golpe de Escarcha." },
          { id: "fr_deathchill", name: "Escalofrío de la Muerte", icon: "spell_shadow_soulleech_2", row: 4, col: 3, max: 1, current: 0, desc: "Cuando se activa, hace que tu siguiente Toque helado, Explosión aullante, Golpe de Escarcha o Asolar sea un golpe crítico si se usa en los próximos 30 s." },
          { id: "fr_imp_icy_talons", name: "Garras Heladas Mej.", icon: "spell_deathknight_icytalons", row: 5, col: 0, max: 1, current: 0, reqId: "fr_icy_talons", desc: "Aumenta la celeridad cuerpo a cuerpo de todos los miembros del grupo y banda en un radio de 100 m un 20% durante 20 s y aumenta tu propia celeridad un 5% en todo momento." },
          { id: "fr_merciless_combat", name: "Combate Despiadado", icon: "inv_sword_112", row: 5, col: 1, max: 2, current: 0, desc: "Tus Toque helado, Explosión aullante, Asolar y Golpe de Escarcha infligen un 6/12% de daño adicional cuando golpean a objetivos con menos del 35% de salud." },
          { id: "fr_rime", name: "Helada Blanca", icon: "spell_frost_freezingbreath", row: 5, col: 2, max: 3, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tu Toque helado y Asolar un 5/10/15%, y Asolar tiene un 5/10/15% de probabilidad de reiniciar el tiempo de reutilización de Explosión aullante y hacer que la siguiente Explosión aullante no consuma runas." },
          { id: "fr_chilblains", name: "Sabañones", icon: "spell_frost_wisp", row: 6, col: 0, max: 3, current: 0, desc: "Las víctimas de tu Fiebre de Escarcha quedan heladas, reduciendo su velocidad de movimiento un 15/30/50% durante 10 s." },
          { id: "fr_hungering_cold", name: "Frío Hambriento", icon: "inv_staff_15", row: 6, col: 1, max: 1, current: 0, desc: "Purga la tierra alrededor del caballero de la Muerte de todo calor. Los enemigos en un radio de 10 m quedan atrapados en hielo, impidiéndoles realizar ninguna acción durante 10 s e infectándolos con Fiebre de Escarcha. Los enemigos se descongelan si reciben daño distinto al de enfermedades." },
          { id: "fr_imp_frost_pres", name: "Presencia Escarcha Mej.", icon: "spell_deathknight_frostpresence", row: 6, col: 2, max: 2, current: 0, desc: "Mientras estás en Presencia de sangre o Presencia profana, conservas un 4/8% de reducción de daño de Presencia de Escarcha, y el daño recibido se reduce un 1/2% adicional mientras estás en Presencia de Escarcha." },
          { id: "fr_threat_thassarian", name: "Amenaza de Thassarian", icon: "ability_dualwieldspecialization", row: 7, col: 0, max: 3, current: 0, desc: "Cuando empuñas dos armas, tus Golpe letal, Asolar, Golpe de peste, Golpe sangriento, Golpe de Escarcha y Golpe de runa tienen un 30/60/100% de probabilidad de infligir daño también con tu arma de mano izquierda." },
          { id: "fr_blood_north", name: "Sangre del Norte", icon: "inv_weapon_shortblade_79", row: 7, col: 1, max: 3, current: 0, desc: "Aumenta el daño de Golpe sangriento y Golpe de Escarcha un 3/6/10%. Además, siempre que golpeas con Golpe sangriento o Pestilencia hay un 30/60/100% de probabilidad de que la runa de sangre se convierta en una runa de la muerte cuando se active." },
          { id: "fr_unbreakable_armor", name: "Armadura Inquebrant.", icon: "inv_armor_helm_plate_naxxramas_raidwarrior_c_01", row: 8, col: 0, max: 1, current: 0, desc: "Refuerza tu armadura con hielo grueso, aumentando tu armadura un 25% y tu fuerza un 20% durante 20 s." },
          { id: "fr_acclimation", name: "Aclimatación", icon: "spell_fire_elementaldevastation", row: 8, col: 1, max: 3, current: 0, desc: "Cuando recibes daño de un hechizo, tienes un 10/20/30% de probabilidad de aumentar tu resistencia a ese tipo de magia en 50 p. durante 18 s. Se acumula hasta 3 veces." },
          { id: "fr_frost_strike", name: "Golpe de Escarcha", icon: "spell_deathknight_empowerruneblade2", row: 8, col: 2, max: 1, current: 0, desc: "Golpea al instante al enemigo, infligiendo un 55% de daño con arma más 137 p. como daño de Escarcha." },
          { id: "fr_guile_gorefiend", name: "Astucia de Sanguino", icon: "inv-sword_53", row: 9, col: 1, max: 3, current: 0, desc: "Aumenta el bonus de daño de golpe crítico de tus facultades Golpe sangriento, Golpe de Escarcha, Explosión aullante y Asolar un 15/30/45%, y aumenta la duración de tu Entereza ligada al hielo 2/4/6 s." },
          { id: "fr_tundra_stalker", name: "Acechador de la Tundra", icon: "spell_nature_tranquility", row: 9, col: 2, max: 5, current: 0, desc: "Tus hechizos y facultades infligen un 3/6/9/12/15% más de daño a objetivos infectados con Fiebre de Escarcha. También aumenta tu pericia en 1/2/3/4/5 p." },
          { id: "fr_howling_blast", name: "Explosión Aullante", icon: "spell_frost_arcticwinds", row: 10, col: 1, max: 1, current: 0, desc: "Azota al objetivo con un viento gélido que inflige daño de Escarcha a todos los enemigos en un radio de 10 m alrededor del objetivo." }
        ]
      },
      {
        name: "Profano",
        bgImage: "DKUnholy.jpg",
        points: 0,
        talents: [
          { id: "uh_vicious_strikes", name: "Golpes Sañosos", icon: "spell_deathknight_butcher", row: 0, col: 0, max: 2, current: 0, desc: "Aumenta la probabilidad de golpe crítico de Golpe de peste y Golpe de la Plaga un 3/6% y aumenta su bonus de daño de golpe crítico un 15/30%." },
          { id: "uh_virulence", name: "Virulencia", icon: "spell_shadow_burningspirit", row: 0, col: 1, max: 3, current: 0, desc: "Aumenta tu probabilidad de golpear con hechizos un 1/2/3% y reduce la probabilidad de que tus enfermedades sean disipadas un 10/20/30%." },
          { id: "uh_anticipation", name: "Anticipación", icon: "spell_nature_mirrorimage", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta tu probabilidad de esquivar un 1/2/3/4/5%." },
          { id: "uh_epidemic", name: "Epidemia", icon: "spell_shadow_shadowwordpain", row: 1, col: 0, max: 2, current: 0, desc: "Aumenta la duración de Peste de sangre y Fiebre de Escarcha 3/6 s." },
          { id: "uh_morbidity", name: "Morbosidad", icon: "spell_shadow_deathanddecay", row: 1, col: 1, max: 3, current: 0, desc: "Aumenta el daño y la sanación de Espiral de la muerte un 5/10/15% y reduce el tiempo de reutilización de Muerte y descomposición 5/10/15 s." },
          { id: "uh_unholy_command", name: "Orden Profana", icon: "spell_deathknight_strangulate", row: 1, col: 2, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tu facultad Atracción letal 5/10 s." },
          { id: "uh_ravenous_dead", name: "Muertos Voraces", icon: "spell_deathknight_gnaw_ghoul", row: 1, col: 3, max: 3, current: 0, desc: "Aumenta tu fuerza total un 1/2/3% y la contribución que tu necrófago recibe de tu fuerza y aguante un 20/40/60%." },
          { id: "uh_outbreak", name: "Brote", icon: "spell_shadow_plaguecloud", row: 2, col: 0, max: 3, current: 0, desc: "Aumenta el daño de Golpe de peste un 10/20/30% y el de Golpe de la Plaga un 7/13/20%." },
          { id: "uh_necrosis", name: "Necrosis", icon: "inv_weapon_shortblade_60", row: 2, col: 1, max: 5, current: 0, desc: "Tus ataques automáticos infligen un 4/8/12/16/20% de daño de las Sombras adicional." },
          { id: "uh_corpse_explosion", name: "Explosión de Cadáver", icon: "ability_creature_disease_02", row: 2, col: 2, max: 1, current: 0, desc: "Hace que un cadáver explote, infligiendo daño de las Sombras a todos los enemigos en un radio de 10 m. Usará un cadáver cercano si el objetivo no es un cadáver. No funciona con cadáveres mecánicos o elementales." },
          { id: "uh_on_pale_horse", name: "Sobre Caballo Pálido", icon: "spell_deathknight_summondeathcharger", row: 3, col: 1, max: 2, current: 0, desc: "Te vuelves tan imparable como la propia muerte. La duración de todos los efectos de Aturdimiento y Miedo usados contra ti se reduce un 10/20% y tu velocidad montado aumenta un 10/20%." },
          { id: "uh_blood_caked_blade", name: "Hoja Cubierta de Sangre", icon: "ability_criticalstrike", row: 3, col: 2, max: 3, current: 0, desc: "Tus ataques automáticos tienen un 10/20/30% de probabilidad de provocar un Golpe cubierto de sangre que inflige un 25% de daño con arma más un 12.5% por cada una de tus enfermedades en el objetivo." },
          { id: "uh_night_dead", name: "Noche de los Muertos", icon: "spell_deathknight_armyofthedead", row: 3, col: 3, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de Levantar muerto 45/90 s y el de Ejército de muertos 2/4 min. Además, el daño que recibe tu necrófago por ataques de área de efecto se reduce un 45/90%." },
          { id: "uh_unholy_blight", name: "Añublo Profano", icon: "spell_shadow_contagion", row: 4, col: 0, max: 1, current: 0, desc: "Hace que las víctimas de tu Espiral de la muerte queden rodeadas por un enjambre profano de insectos que inflige un 10% del daño de la Espiral de la muerte durante 10 s y evita que las enfermedades en la víctima sean disipadas." },
          { id: "uh_impurity", name: "Impureza", icon: "spell_shadow_shadowandflame", row: 4, col: 1, max: 5, current: 0, desc: "El beneficio de poder de ataque de tus hechizos aumenta un 4/8/12/16/20%." },
          { id: "uh_dirge", name: "Endechas", icon: "spell_shadow_shadesofdarkness", row: 4, col: 2, max: 2, current: 0, desc: "Tus Golpe letal, Golpe de peste y Golpe de la Plaga generan 2.5/5 p. de poder rúnico adicional." },
          { id: "uh_desecration", name: "Profanación", icon: "spell_shadow_shadowfiend", row: 5, col: 0, max: 2, current: 0, desc: "Tus Golpe de peste y Golpe de la Plaga tienen un 50/100% de probabilidad de crear tierra profanada bajo el objetivo, ralentizando a los enemigos en el área un 25/50% durante 20 s." },
          { id: "uh_magic_suppression", name: "Supresión Mágica", icon: "spell_shadow_antimagicshell", row: 5, col: 1, max: 3, current: 0, desc: "Recibes un 2/4/6% menos de daño de toda magia. Además, tu Caparazón antimagia absorbe un 8/16/25% más de daño de hechizos." },
          { id: "uh_reaping", name: "Cosecha", icon: "spell_shadow_shadetruesight", row: 5, col: 2, max: 3, current: 0, desc: "Siempre que golpeas con Golpe sangriento o Hervor de sangre, hay un 33/66/100% de probabilidad de que la runa de sangre se convierta en una runa de la muerte cuando se active." },
          { id: "uh_master_ghouls", name: "Maestro de Necrófagos", icon: "spell_shadow_animatedead", row: 5, col: 3, max: 1, current: 0, reqId: "uh_night_dead", desc: "Reduce el tiempo de reutilización de Levantar muerto 60 s, y el necrófago invocado por tu hechizo Levantar muerto se considera una mascota bajo tu control." },
          { id: "uh_desolation", name: "Desolación", icon: "spell_shadow_unholyfrenzy", row: 6, col: 0, max: 5, current: 0, desc: "Tus Golpes sangrientos hacen que inflijas un 1/2/3/4/5% más de daño con todos los ataques durante 20 s." },
          { id: "uh_anti_magic_zone", name: "Zona Antimagia", icon: "spell_deathknight_antimagiczone", row: 6, col: 1, max: 1, current: 0, reqId: "uh_magic_suppression", desc: "Coloca una gran zona antimagia fija que reduce el daño de hechizos recibido por los miembros del grupo o banda dentro de ella un 75%. Dura 10 s o hasta absorber una cantidad determinada de daño." },
          { id: "uh_imp_unholy_pres", name: "Presencia Profana Mej.", icon: "spell_deathknight_unholypresence", row: 6, col: 2, max: 2, current: 0, desc: "Mientras estás en Presencia de sangre o Presencia de Escarcha, conservas un 8/15% de velocidad de movimiento de Presencia profana, y tus runas terminan su tiempo de reutilización un 5/10% más rápido mientras estás en Presencia profana." },
          { id: "uh_ghoul_frenzy", name: "Frenesí de Necrófago", icon: "ability_ghoulfrenzy", row: 7, col: 0, max: 1, current: 0, desc: "Otorga a tu mascota un 25% de celeridad durante 30 s y la sana un 60% de su salud durante 6 s." },
          { id: "uh_crypt_fever", name: "Fiebre de la Cripta", icon: "spell_nature_nullifydisease", row: 7, col: 2, max: 3, current: 0, desc: "Tus enfermedades también infligen Fiebre de la cripta, lo que aumenta el daño recibido por enfermedades en el objetivo un 10/20/30%." },
          { id: "uh_bone_shield", name: "Escudo Óseo", icon: "inv_chest_leather_13", row: 8, col: 0, max: 1, current: 0, desc: "El caballero de la Muerte queda rodeado por 3 huesos giratorios. Mientras quede al menos 1 hueso, recibes un 20% menos de daño de todas las fuentes e infliges un 2% más de daño con todos los ataques. Cada ataque dañino consume 1 hueso. Dura 5 min." },
          { id: "uh_wandering_plague", name: "Peste Errante", icon: "spell_shadow_callofbone", row: 8, col: 1, max: 3, current: 0, desc: "Cuando tus enfermedades infligen daño a un enemigo, hay una probabilidad igual a tu probabilidad de golpe crítico cuerpo a cuerpo de que inflijan un 33/66/100% de daño adicional al objetivo y a todos los enemigos en un radio de 8 m." },
          { id: "uh_ebon_plaguebringer", name: "Portador Peste Ébano", icon: "ability_creature_cursed_03", row: 8, col: 2, max: 3, current: 0, reqId: "uh_crypt_fever", desc: "Tu Fiebre de la cripta se convierte en Peste de ébano, lo que aumenta el daño mágico recibido por el objetivo un 4/9/13% además de aumentar el daño recibido por enfermedades. También aumenta tu probabilidad de golpe crítico con armas y hechizos un 1/2/3%." },
          { id: "uh_scourge_strike", name: "Golpe de la Plaga", icon: "spell_deathknight_scourgestrike", row: 9, col: 1, max: 1, current: 0, desc: "Un golpe profano que inflige un 70% de daño con arma como daño físico más 238 p. Además, por cada una de tus enfermedades en el objetivo, infliges un 12% adicional del daño físico infligido como daño de las Sombras." },
          { id: "uh_rage_rivendare", name: "Ira de Ocaso", icon: "inv_weapon_halberd14", row: 9, col: 2, max: 5, current: 0, desc: "Tus hechizos y facultades infligen un 2/4/6/8/10% más de daño a objetivos infectados con Peste de sangre. También aumenta tu pericia en 1/2/3/4/5 p." },
          { id: "uh_summon_gargoyle", name: "Invocar Gárgola", icon: "ability_hunter_pet_bat", row: 10, col: 1, max: 1, current: 0, desc: "Una gárgola vuela hacia la zona y bombardea al objetivo con daño de Naturaleza modificado por el poder de ataque del caballero de la Muerte. Persiste durante 30 s." }
        ]
      }
    ]
  },
     shaman: {
    name: "Chamán",
    color: "#0070DE",
    trees: [
      {
        name: "Elemental",
        bgImage: "Chamanele.jpg",
        points: 0,
        talents: [
          { id: "el_convection", name: "Convección", icon: "spell_nature_wispsplode", row: 0, col: 1, max: 5, current: 0, desc: "Reduce el coste de maná de tus hechizos de Choque, Descarga de relámpagos, Cadena de relámpagos, Tormenta de truenos y Ráfaga de lava un 2/4/6/8/10%." },
          { id: "el_concussion", name: "Conmoción", icon: "spell_fire_fireball", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta el daño infligido por tus hechizos Descarga de relámpagos, Cadena de relámpagos, Tormenta de truenos, Ráfaga de lava y de Choque un 1/2/3/4/5%." },
          { id: "el_call_flame", name: "Llamada de las Llamas", icon: "spell_fire_immolation", row: 1, col: 0, max: 3, current: 0, desc: "Aumenta el daño infligido por tus tótems de Fuego y Nova de Fuego un 5/10/15%, y aumenta el daño infligido por tu hechizo Ráfaga de lava un 2/4/6%." },
          { id: "el_elem_warding", name: "Amparo Elemental", icon: "spell_nature_spiritarmor", row: 1, col: 1, max: 3, current: 0, desc: "Reduce todo el daño recibido un 2/4/6%." },
          { id: "el_elem_devast", name: "Devastación Elemental", icon: "spell_fire_elementaldevastation", row: 1, col: 2, max: 3, current: 0, desc: "Tus golpes críticos con hechizos ofensivos aumentan tu probabilidad de conseguir un golpe crítico con ataques cuerpo a cuerpo un 3/6/9% durante 10 s." },
          { id: "el_reverberation", name: "Reverberación", icon: "spell_frost_frostward", row: 2, col: 0, max: 5, current: 0, desc: "Reduce el tiempo de reutilización de tus hechizos de Choque 0.2/0.4/0.6/0.8/1 s." },
          { id: "el_elem_focus", name: "Enfoque Elemental", icon: "spell_shadow_manaburn", row: 2, col: 1, max: 1, current: 0, desc: "Tras lograr un golpe crítico con un hechizo de daño de Fuego, Escarcha o Naturaleza, entras en estado de Lanzamiento libre, reduciendo el coste de maná de tus siguientes 2 hechizos de daño o sanación un 40%." },
          { id: "el_elem_fury", name: "Furia Elemental", icon: "spell_fire_volcano", row: 2, col: 2, max: 5, current: 0, desc: "Aumenta el bonus de daño de golpe crítico de tus tótems abrasadores, de magma y de tus hechizos de Fuego, Escarcha y Naturaleza un 20/40/60/80/100%." },
          { id: "el_imp_fire_nova", name: "Nova de Fuego Mej.", icon: "spell_fire_sealoffire", row: 3, col: 0, max: 2, current: 0, desc: "Aumenta el daño infligido por tu Nova de Fuego un 10/20% y reduce su tiempo de reutilización 2/4 s." },
          { id: "el_eye_storm", name: "Ojo de la Tormenta", icon: "spell_shadow_soulleech_2", row: 3, col: 3, max: 3, current: 0, desc: "Reduce el retroceso sufrido al recibir ataques dañinos mientras lanzas Descarga de relámpagos, Cadena de relámpagos, Ráfaga de lava y Maleficio un 23/46/70%." },
          { id: "el_elem_reach", name: "Alcance Elemental", icon: "spell_nature_stormreach", row: 4, col: 0, max: 2, current: 0, desc: "Aumenta el alcance de tus hechizos Descarga de relámpagos, Cadena de relámpagos, Choque de llamas y Ráfaga de lava 3/6 m, y aumenta el radio de tu Tormenta de truenos un 10/20%." },
          { id: "el_call_thunder", name: "Llamada del Trueno", icon: "spell_nature_callstorm", row: 4, col: 1, max: 1, current: 0, reqId: "el_elem_focus", desc: "Aumenta la probabilidad de golpe crítico de tus hechizos Descarga de relámpagos, Cadena de relámpagos y Tormenta de truenos un 5% adicional." },
          { id: "el_unrelent_storm", name: "Tormenta Implacable", icon: "spell_nature_unrelentingstorm", row: 4, col: 3, max: 3, current: 0, desc: "Regenera maná igual al 4/8/12% de tu intelecto cada 5 s, incluso mientras lanzas hechizos." },
          { id: "el_elem_precision", name: "Precisión Elemental", icon: "spell_nature_elementalprecision_1", row: 5, col: 0, max: 3, current: 0, desc: "Aumenta tu probabilidad de golpear con hechizos de Fuego, Escarcha y Naturaleza un 1/2/3% y reduce la amenaza generada por estos hechizos un 10/20/30%." },
          { id: "el_lightning_mast", name: "Maestría en Relámpagos", icon: "spell_lightning_lightningbolt01", row: 5, col: 2, max: 5, current: 0, reqId: "el_elem_fury", desc: "Reduce el tiempo de lanzamiento de tus hechizos Descarga de relámpagos, Cadena de relámpagos y Ráfaga de lava 0.1/0.2/0.3/0.4/0.5 s." },
          { id: "el_elem_mastery", name: "Maestría Elemental", icon: "spell_nature_wispheal", row: 6, col: 1, max: 1, current: 0, reqId: "el_call_thunder", desc: "Cuando se activa, tu siguiente hechizo Descarga de relámpagos, Cadena de relámpagos o Ráfaga de lava se vuelve instantáneo. Además, el chamán gana un 15% de celeridad con hechizos durante 15 s." },
          { id: "el_storm_earth_fire", name: "Tormenta, Tierra y Fuego", icon: "spell_shaman_stormearthfire", row: 6, col: 2, max: 3, current: 0, desc: "Reduce el tiempo de reutilización de tu Cadena de relámpagos 0.75/1.5/2.5 s, tu Tótem Nexo terrestre tiene un 33/66/100% de probabilidad de enraizar objetivos durante 5 s, y aumenta el daño periódico de tu Choque de llamas un 20/40/60%." },
          { id: "el_booming_echoes", name: "Ecos Retumbantes", icon: "spell_fire_blueflamering", row: 7, col: 0, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tus hechizos Choque de llamas y Choque de Escarcha 1/2 s adicionales, y aumenta el daño directo infligido por ellos un 10/20%." },
          { id: "el_elem_oath", name: "Juramento Elemental", icon: "spell_shaman_elementaloath", row: 7, col: 1, max: 2, current: 0, reqId: "el_elem_mastery", desc: "Mientras Lanzamiento libre de Enfoque elemental está activo, infliges un 5/10% más de daño con hechizos. Además, los miembros del grupo y banda en un radio de 100 m reciben un 3/5% de probabilidad de golpe crítico con hechizos." },
          { id: "el_lightning_over", name: "Sobrecarga de Relámpagos", icon: "spell_nature_lightningoverload", row: 7, col: 2, max: 3, current: 0, desc: "Otorga a tus hechizos Descarga de relámpagos y Cadena de relámpagos un 11/22/33% de probabilidad de lanzar un segundo hechizo similar sobre el mismo objetivo sin coste adicional que inflige la mitad de daño y no genera amenaza." },
          { id: "el_astral_shift", name: "Cambio Astral", icon: "spell_shaman_astralshift", row: 8, col: 0, max: 3, current: 0, desc: "Cuando te aturden, asustan o silencian, cambias al plano Astral, reduciendo todo el daño recibido un 10/20/30% durante la duración del efecto." },
          { id: "el_totem_wrath", name: "Tótem de Cólera", icon: "spell_fire_totemofwrath", row: 8, col: 1, max: 1, current: 0, desc: "Invoca un Tótem de cólera a los pies del taumaturgo que aumenta el poder con hechizos de todos los miembros del grupo y banda en 280 p. y aumenta la probabilidad de golpe crítico de todos los ataques contra enemigos en un radio de 40 m un 3%." },
          { id: "el_lava_flows", name: "Flujos de Lava", icon: "spell_shaman_lavaflow", row: 8, col: 2, max: 3, current: 0, desc: "Aumenta el bonus de daño de golpe crítico de tu hechizo Ráfaga de lava un 6/12/24% adicional, y cuando tu Choque de llamas es disipado tu velocidad de lanzamiento de hechizos aumenta un 10/20/30% durante 6 s." },
          { id: "el_shamanism", name: "Chamanismo", icon: "spell_unused2", row: 9, col: 1, max: 5, current: 0, desc: "Tus hechizos Descarga de relámpagos y Cadena de relámpagos ganan un 4/8/12/16/20% adicional y tu Ráfaga de lava gana un 5/10/15/20/25% adicional de tus efectos de daño extra." },
          { id: "el_thunderstorm", name: "Tormenta de Truenos", icon: "spell_nature_callstorm", row: 10, col: 1, max: 1, current: 0, desc: "Invocas un relámpago que te energiza y daña a los enemigos cercanos en un radio de 10 m, restaurándote un 8% de maná, infligiendo daño de Naturaleza y repeliendo a los enemigos 20 m." }
        ]
      },
      {
        name: "Mejora",
        bgImage: "Chamanenhan.jpg",
        points: 0,
        talents: [
          { id: "en_enhancing_totems", name: "Tótems Mejorados", icon: "spell_nature_earthbindtotem", row: 0, col: 0, max: 3, current: 0, desc: "Aumenta el efecto de tus Tótems de Fuerza de la tierra y Viento furioso un 5/10/15%." },
          { id: "en_earths_grasp", name: "Garra de la Tierra", icon: "spell_nature_stoneclawtotem", row: 0, col: 1, max: 2, current: 0, desc: "Aumenta la salud de tu Tótem Garra de piedra un 25/50% y el radio de tu Tótem Nexo terrestre un 10/20%, y reduce el tiempo de reutilización de ambos tótems 15/30 s." },
          { id: "en_ancestral_know", name: "Conocimiento Ancestral", icon: "spell_shadow_grimward", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta tu intelecto un 2/4/6/8/10%." },
          { id: "en_guardian_totems", name: "Tótems Guardianes", icon: "spell_nature_stoneskintotem", row: 1, col: 0, max: 2, current: 0, desc: "Aumenta la cantidad de armadura aumentada por tu Tótem Piel de piedra un 10/20% y reduce el tiempo de reutilización de tu Tótem Derribador 1/2 s." },
          { id: "en_thundering_strikes", name: "Golpes Atronadores", icon: "ability_thunderbolt", row: 1, col: 1, max: 5, current: 0, desc: "Aumenta tu probabilidad de conseguir un golpe crítico con todos los hechizos y ataques un 1/2/3/4/5%." },
          { id: "en_imp_ghost_wolf", name: "Lobo Fantasmal Mej.", icon: "spell_nature_spiritwolf", row: 1, col: 2, max: 2, current: 0, desc: "Reduce el tiempo de lanzamiento de tu hechizo Lobo fantasmal 1/2 s." },
          { id: "en_imp_shields", name: "Escudos Mejorados", icon: "spell_nature_lightningshield", row: 1, col: 3, max: 3, current: 0, desc: "Aumenta el daño infligido por los orbes de tu Escudo de relámpagos un 5/10/15%, aumenta el maná ganado por los orbes de tu Escudo de agua un 5/10/15% y aumenta la sanación realizada por los orbes de tu Escudo de tierra un 5/10/15%." },
          { id: "en_elem_weapons", name: "Armas Elementales", icon: "spell_fire_flametounge", row: 2, col: 0, max: 3, current: 0, desc: "Aumenta el daño infligido por tu Viento furioso un 13/27/40%, aumenta el daño con hechizos de tu Lengua de fuego un 10/20/30% y aumenta la sanación de tu Arma Vida terrestre un 10/20/30%." },
          { id: "en_shamanistic_focus", name: "Enfoque Chamanístico", icon: "spell_nature_elementalabsorption", row: 2, col: 2, max: 1, current: 0, desc: "Reduce el coste de maná de tus hechizos de Choque un 45%." },
          { id: "en_anticipation", name: "Anticipación", icon: "spell_nature_mirrorimage", row: 2, col: 3, max: 3, current: 0, desc: "Aumenta tu probabilidad de esquivar un 1/2/3% adicional y reduce la duración de todos los efectos de Desarmar usados contra ti un 16/25/50%." },
          { id: "en_flurry", name: "Aluvión", icon: "ability_ghoulfrenzy", row: 3, col: 1, max: 5, current: 0, reqId: "en_thundering_strikes", desc: "Aumenta tu velocidad de ataque cuerpo a cuerpo un 6/12/18/24/30% para tus siguientes 3 golpes tras lograr un golpe crítico." },
          { id: "en_toughness", name: "Consistencia", icon: "spell_holy_devotion", row: 3, col: 2, max: 5, current: 0, desc: "Aumenta tu valor de armadura de los objetos un 2/4/6/8/10% y reduce la duración de los efectos de ralentización de movimiento sobre ti un 6/12/18/24/30%." },
          { id: "en_imp_wf_totem", name: "Tótem Viento Furioso Mej.", icon: "spell_nature_windfury", row: 4, col: 0, max: 2, current: 0, desc: "Aumenta la celeridad cuerpo a cuerpo otorgada por tu Tótem Viento furioso un 2/4%." },
          { id: "en_spirit_weapons", name: "Armas Espirituales", icon: "ability_parry", row: 4, col: 1, max: 1, current: 0, desc: "Otorga probabilidad de parar ataques cuerpo a cuerpo enemigos y reduce toda la amenaza generada un 30%." },
          { id: "en_mental_dexterity", name: "Destreza Mental", icon: "spell_nature_bloodlust", row: 4, col: 2, max: 3, current: 0, desc: "Aumenta tu poder de ataque en una cantidad igual al 33/66/100% de tu intelecto." },
          { id: "en_unleashed_rage", name: "Ira Desatada", icon: "spell_nature_unleashedrage", row: 5, col: 0, max: 3, current: 0, desc: "Aumenta tu pericia en 3/6/9 p. y aumenta el poder de ataque de todos los miembros del grupo y banda en un radio de 100 m un 4/7/10%." },
          { id: "en_weapon_mastery", name: "Maestría en Armas", icon: "ability_hunter_swiftstrike", row: 5, col: 2, max: 3, current: 0, desc: "Aumenta el daño que infliges con todas las armas un 4/7/10%." },
          { id: "en_frozen_power", name: "Poder Congelado", icon: "spell_fire_bluecano", row: 5, col: 3, max: 2, current: 0, desc: "Aumenta el daño infligido por tus hechizos Descarga de relámpagos, Cadena de relámpagos, Latigazo de lava y de Choque un 5/10% en objetivos afectados por tu efecto Arma Estigma de Escarcha, y tu Choque de Escarcha tiene un 50/100% de probabilidad de congelar al objetivo en hielo durante 5 s si está a 15 m o más." },
          { id: "en_dual_wield_spec", name: "Espec. Doble Emp.", icon: "ability_dualwieldspecialization", row: 6, col: 0, max: 3, current: 0, reqId: "en_dual_wield", desc: "Aumenta tu probabilidad de golpear mientras empuñas dos armas un 2/4/6% adicional." },
          { id: "en_dual_wield", name: "Doble Empuñadura", icon: "ability_dualwield", row: 6, col: 1, max: 1, current: 0, reqId: "en_spirit_weapons", desc: "Permite equipar armas de una mano en tu mano izquierda." },
          { id: "en_stormstrike", name: "Golpe de Tormenta", icon: "ability_shaman_stormstrike", row: 6, col: 2, max: 1, current: 0, desc: "Ataca al instante con ambas armas. Además, las siguientes 4 fuentes de daño de Naturaleza infligidas al objetivo aumentan un 20%. Dura 12 s." },
          { id: "en_static_shock", name: "Choque Estático", icon: "spell_shaman_staticshock", row: 7, col: 0, max: 3, current: 0, desc: "Tienes un 2/4/6% de probabilidad al golpear con ataques y facultades cuerpo a cuerpo de golpear al objetivo con una carga de Escudo de relámpagos sin consumirla, y aumenta las cargas de Escudo de relámpagos en 2/4/6." },
          { id: "en_lava_lash", name: "Latigazo de Lava", icon: "ability_shaman_lavalash", row: 7, col: 1, max: 1, current: 0, reqId: "en_dual_wield", desc: "Cargas tu arma de mano izquierda con lava, infligiendo al instante un 100% de daño de arma de mano izquierda. El daño aumenta un 25% si tu arma de mano izquierda está encantada con Lengua de fuego." },
          { id: "en_imp_stormstrike", name: "Golpe Tormenta Mej.", icon: "spell_shaman_improvedstormstrike", row: 7, col: 2, max: 2, current: 0, reqId: "en_stormstrike", desc: "Cuando golpeas con Golpe de tormenta, tienes un 50/100% de probabilidad de ganar al instante un 20% de tu maná base." },
          { id: "en_mental_quickness", name: "Presteza Mental", icon: "spell_nature_mentalquickness", row: 8, col: 0, max: 3, current: 0, desc: "Reduce el coste de maná de tus hechizos instantáneos de chamán un 2/4/6% y aumenta tu poder con hechizos en una cantidad igual al 10/20/30% de tu poder de ataque." },
          { id: "en_shamanistic_rage", name: "Ira del Chamán", icon: "spell_nature_shamanrage", row: 8, col: 1, max: 1, current: 0, desc: "Reduce todo el daño recibido un 30% y otorga a tus ataques cuerpo a cuerpo exitosos una probabilidad de regenerar maná igual al 15% de tu poder de ataque. Dura 15 s." },
          { id: "en_earthen_power", name: "Poder Terráneo", icon: "spell_nature_earthelemental_totem", row: 8, col: 2, max: 2, current: 0, desc: "Tu Tótem Nexo terrestre tiene un 50/100% de probabilidad de eliminar también todos los efectos de ralentización de ti y tus aliados cercanos cuando se lanza y cada pulso, y tus Choque de tierra reducen la velocidad de ataque un 10/20% adicional." },
          { id: "en_maelstrom_weapon", name: "Arma Vorágine", icon: "spell_shaman_maelstromweapon", row: 9, col: 1, max: 5, current: 0, desc: "Cuando infliges daño con un arma cuerpo a cuerpo, tienes probabilidad de reducir el tiempo de lanzamiento de tu siguiente Descarga de relámpagos, Cadena de relámpagos, Ola de sanación inferior, Ola de sanación, Sanación en cadena o Maleficio un 20%. Se acumula hasta 5 veces. Dura 30 s." },
          { id: "en_feral_spirit", name: "Espíritu Feral", icon: "spell_shaman_feralspirit", row: 10, col: 1, max: 1, current: 0, desc: "Invoca dos lobos espíritus bajo el mando del chamán durante 45 s." }
        ]
      },
      {
        name: "Restauración",
        bgImage: "Chamanresto.jpg",
        points: 0,
        talents: [
          { id: "rs_imp_healing_wave", name: "Ola Sanación Mej.", icon: "spell_nature_magicimmunity", row: 0, col: 1, max: 5, current: 0, desc: "Reduce el tiempo de lanzamiento de tu hechizo Ola de sanación 0.1/0.2/0.3/0.4/0.5 s." },
          { id: "rs_totemic_focus", name: "Enfoque Totémico", icon: "spell_nature_moonglow", row: 0, col: 2, max: 5, current: 0, desc: "Reduce el coste de maná de tus tótems un 5/10/15/20/25%." },
          { id: "rs_imp_reincarn", name: "Reencarnación Mej.", icon: "spell_nature_reincarnation", row: 1, col: 0, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tu hechizo Reencarnación 7/15 min y aumenta la cantidad de salud y maná con la que reencarnas un 10/20% adicional." },
          { id: "rs_healing_grace", name: "Gracia de Sanación", icon: "spell_nature_healingtouch", row: 1, col: 1, max: 3, current: 0, desc: "Reduce la amenaza generada por tus hechizos de sanación un 5/10/15% y reduce la probabilidad de que tus hechizos sean disipados un 10/20/30%." },
          { id: "rs_tidal_focus", name: "Enfoque de Mareas", icon: "spell_frost_manarecharge", row: 1, col: 2, max: 5, current: 0, desc: "Reduce el coste de maná de tus hechizos de sanación un 1/2/3/4/5%." },
          { id: "rs_imp_water_shield", name: "Escudo Agua Mej.", icon: "ability_shaman_watershield", row: 2, col: 0, max: 3, current: 0, desc: "Tienes un 33/66/100% de probabilidad de ganar al instante maná como si hubieras consumido un orbe de Escudo de agua al lograr un efecto crítico con Ola de sanación o Mareas vivas, y un 20/40/60% de probabilidad con Ola de sanación inferior o Sanación en cadena." },
          { id: "rs_healing_focus", name: "Foco de Sanación", icon: "spell_nature_healingwavelesser", row: 2, col: 1, max: 3, current: 0, desc: "Reduce el retroceso sufrido al recibir ataques dañinos mientras lanzas cualquier hechizo de sanación de chamán un 23/46/70%." },
          { id: "rs_tidal_force", name: "Fuerza de Mareas", icon: "spell_frost_frostbolt", row: 2, col: 2, max: 1, current: 0, desc: "Aumenta la probabilidad de efecto crítico de tus Ola de sanación, Ola de sanación inferior y Sanación en cadena un 60%. Cada sanación crítica reduce la probabilidad un 20%. Dura 20 s." },
          { id: "rs_ancestral_healing", name: "Sanación Ancestral", icon: "spell_nature_undyingstrength", row: 2, col: 3, max: 3, current: 0, desc: "Reduce el daño físico recibido por tu objetivo un 3/7/10% durante 15 s tras recibir un efecto crítico de uno de tus hechizos de sanación." },
          { id: "rs_restor_totems", name: "Tótems Restauración", icon: "spell_nature_manaregentotem", row: 3, col: 1, max: 3, current: 0, desc: "Aumenta el efecto de tu Tótem Fuente de maná un 15/30/45% y aumenta la cantidad sanada por tu Tótem Corriente de sanación un 15/30/45%." },
          { id: "rs_tidal_mastery", name: "Maestría de Mareas", icon: "spell_nature_tranquility", row: 3, col: 2, max: 5, current: 0, desc: "Aumenta la probabilidad de efecto crítico de tus hechizos de sanación y relámpagos un 1/2/3/4/5%." },
          { id: "rs_healing_way", name: "Camino de Sanación", icon: "spell_nature_healingway", row: 4, col: 0, max: 3, current: 0, desc: "Aumenta la cantidad sanada por tu hechizo Ola de sanación un 8/16/25%." },
          { id: "rs_natures_swiftness", name: "Presteza de la Naturaleza", icon: "spell_nature_ravenform", row: 4, col: 2, max: 1, current: 0, desc: "Cuando se activa, tu siguiente hechizo de Naturaleza con un tiempo de lanzamiento base inferior a 10 s se convierte en un hechizo instantáneo." },
          { id: "rs_focused_mind", name: "Mente Enfocada", icon: "spell_nature_focusedmind", row: 4, col: 3, max: 3, current: 0, desc: "Reduce la duración de cualquier efecto de Silencio o Interrupción usado contra el chamán un 10/20/30%." },
          { id: "rs_purification", name: "Purificación", icon: "spell_frost_wizardmark", row: 5, col: 2, max: 5, current: 0, desc: "Aumenta la efectividad de tus hechizos de sanación un 2/4/6/8/10%." },
          { id: "rs_natures_guardian", name: "Guardián de la Naturaleza", icon: "spell_nature_natureguardian", row: 6, col: 0, max: 5, current: 0, desc: "Siempre que un ataque dañino te deje por debajo del 30% de salud, tu salud máxima aumenta un 3/6/9/12/15% durante 10 s y tu nivel de amenaza hacia el atacante se reduce. Reutilización de 30 s." },
          { id: "rs_mana_tide", name: "Tótem Marea de Maná", icon: "spell_frost_summonwaterelemental", row: 6, col: 1, max: 1, current: 0, reqId: "rs_restor_totems", desc: "Invoca un Tótem Marea de maná a los pies del taumaturgo durante 12 s que restaura un 6% del maná total cada 3 s a los miembros del grupo en un radio de 30 m." },
          { id: "rs_cleanse_spirit", name: "Limpiar Espíritu", icon: "ability_shaman_cleansespirit", row: 6, col: 2, max: 1, current: 0, reqId: "rs_purification", desc: "Limpia el espíritu de un objetivo amistoso, eliminando 1 efecto de Veneno, 1 efecto de Enfermedad y 1 efecto de Maldición." },
          { id: "rs_blessing_eternals", name: "Bendición Eternos", icon: "spell_shaman_blessingofeternals", row: 7, col: 0, max: 2, current: 0, desc: "Aumenta la probabilidad de efecto crítico de tus hechizos un 2/4% y aumenta la probabilidad de aplicar el efecto de sanación en el tiempo Vida terrestre en un objetivo un 40/80% si tiene el 35% de salud o menos." },
          { id: "rs_imp_chain_heal", name: "Sanación en Cadena Mej.", icon: "spell_nature_healingwavegreater", row: 7, col: 1, max: 2, current: 0, desc: "Aumenta la cantidad sanada por tu hechizo Sanación en cadena un 10/20%." },
          { id: "rs_natures_blessing", name: "Bendición Naturaleza", icon: "spell_nature_natureblessing", row: 7, col: 2, max: 3, current: 0, desc: "Aumenta tu sanación en una cantidad igual al 5/10/15% de tu intelecto." },
          { id: "rs_ancestral_awakening", name: "Despertar Ancestral", icon: "spell_shaman_ancestralawakening", row: 8, col: 0, max: 3, current: 0, desc: "Cuando logras una sanación crítica con Ola de sanación, Ola de sanación inferior o Mareas vivas, invocas un espíritu ancestral para que ayude a sanar al miembro del grupo o banda con el porcentaje de salud más bajo en un radio de 40 m un 10/20/30% de la cantidad sanada." },
          { id: "rs_earth_shield", name: "Escudo de Tierra", icon: "spell_nature_skinofearth", row: 8, col: 1, max: 1, current: 0, desc: "Protege al objetivo con un escudo de tierra, lo que reduce el retroceso sufrido al recibir daño mientras lanza hechizos un 30% y provoca que los ataques sanen al objetivo protegido. Este efecto solo puede ocurrir una vez cada pocos segundos. 6 cargas. Dura 10 min." },
          { id: "rs_imp_earth_shield", name: "Escudo Tierra Mej.", icon: "spell_nature_skinofearth", row: 8, col: 2, max: 2, current: 0, reqId: "rs_earth_shield", desc: "Aumenta las cargas de tu Escudo de tierra en 1/2 y aumenta la sanación realizada por Escudo de tierra un 5/10%." },
          { id: "rs_tidal_waves", name: "Mareas Vivas (Pasiva)", icon: "spell_shaman_tidalwaves", row: 9, col: 1, max: 5, current: 0, desc: "Cuando lanzas Sanación en cadena o Mareas vivas, reduces el tiempo de lanzamiento de tu siguiente Ola de sanación un 6/12/18/24/30% o aumentas la probabilidad de efecto crítico de tu siguiente Ola de sanación inferior un 5/10/15/20/25%. Además tus Ola de sanación ganan un 4/8/12/16/20% adicional y tus Ola de sanación inferior ganan un 2/4/6/8/10% adicional de tus efectos de sanación extra." },
          { id: "rs_riptide", name: "Mareas Vivas", icon: "spell_nature_riptide", row: 10, col: 1, max: 1, current: 0, desc: "Sana a un objetivo amistoso al instante y por una cantidad adicional durante 15 s. Tu siguiente Sanación en cadena lanzada sobre ese objetivo principal en los próximos 15 s consumirá el efecto de sanación en el tiempo y aumentará la cantidad sanada por Sanación en cadena un 25%." }
        ]
      }
    ]
  },
    mage: {
    name: "Mago",
    color: "#69CCF0",
    trees: [
      {
        name: "Arcano",
        bgImage: "Magearcane.jpg",
        points: 0,
        talents: [
          { id: "ar_arcane_subtlety", name: "Sutileza Arcana", icon: "spell_holy_dispelmagic", row: 0, col: 0, max: 2, current: 0, desc: "Reduce la probabilidad de que tus hechizos sean disipados un 15/30% y reduce la amenaza generada por tus hechizos Arcanos un 20/40%." },
          { id: "ar_arcane_focus", name: "Enfoque Arcano", icon: "spell_holy_devotion", row: 0, col: 1, max: 3, current: 0, desc: "Aumenta tu probabilidad de golpear y reduce el coste de maná de tus hechizos Arcanos un 1/2/3%." },
          { id: "ar_arcane_stability", name: "Estabilidad Arcana", icon: "spell_nature_starfall", row: 0, col: 2, max: 5, current: 0, desc: "Reduce el retroceso sufrido al recibir ataques dañinos mientras lanzas Misiles Arcanos y Explosión Arcana un 20/40/60/80/100%." },
          { id: "ar_arcane_fortitude", name: "Entereza Arcana", icon: "spell_arcane_arcaneresilience", row: 1, col: 0, max: 3, current: 0, desc: "Aumenta tu armadura en una cantidad igual al 50/100/150% de tu intelecto." },
          { id: "ar_magic_absorption", name: "Absorción de Magia", icon: "spell_nature_astralrecalgroup", row: 1, col: 1, max: 2, current: 0, desc: "Aumenta todas las resistencias en 0.5/1 p. por nivel y hace que todos los hechizos que resistas por completo restauren un 1/2% de tu maná total. 1 s de reutilización." },
          { id: "ar_arcane_conc", name: "Concentración Arcana", icon: "spell_shadow_manaburn", row: 1, col: 2, max: 5, current: 0, desc: "Te otorga un 2/4/6/8/10% de probabilidad de entrar en estado de Lanzamiento libre tras golpear a un objetivo con un hechizo de daño, reduciendo el coste de maná de tu siguiente hechizo de daño un 100%." },
          { id: "ar_magic_attunement", name: "Armonización Mágica", icon: "spell_nature_abolishmagic", row: 2, col: 0, max: 2, current: 0, desc: "Aumenta el alcance de tus hechizos Arcanos 3/6 m y el efecto de tus hechizos Amplificar magia y Atenuar magia un 25/50%." },
          { id: "ar_spell_impact", name: "Impacto de Hechizos", icon: "spell_nature_wispsplode", row: 2, col: 1, max: 3, current: 0, desc: "Aumenta el daño de tus hechizos Explosión Arcana, Deflagración Arcana, Fogonazo, Descarga de Escarcha, Cono de frío, Lanza de hielo y Explosión de Fuego un 2/4/6%." },
          { id: "ar_student_mind", name: "Estudiante de la Mente", icon: "ability_mage_studentofthemind", row: 2, col: 2, max: 3, current: 0, desc: "Aumenta tu espíritu total un 4/7/10%." },
          { id: "ar_focus_magic", name: "Enfocar Magia", icon: "spell_arcane_studentofmagic", row: 2, col: 3, max: 1, current: 0, desc: "Aumenta la probabilidad de golpe crítico con hechizos del objetivo un 3%. Cuando el objetivo logra un crítico, la probabilidad de golpe crítico con hechizos del taumaturgo aumenta un 3% durante 10 s. No se puede lanzar sobre uno mismo." },
          { id: "ar_arcane_shielding", name: "Escudo Arcano", icon: "spell_shadow_detectlesserinvisibility", row: 3, col: 0, max: 2, current: 0, desc: "Disminuye el maná perdido por punto de daño recibido cuando Escudo de maná está activo un 17/33% y aumenta las resistencias otorgadas por Armadura de mago un 25/50%." },
          { id: "ar_imp_counterspell", name: "Contrahechizo Mej.", icon: "spell_frost_iceshock", row: 3, col: 1, max: 2, current: 0, desc: "Tu Contrahechizo también silencia al objetivo durante 2/4 s." },
          { id: "ar_arcane_meditation", name: "Meditación Arcana", icon: "spell_shadow_siphonmana", row: 3, col: 2, max: 3, current: 0, desc: "Permite que un 17/33/50% de tu regeneración de maná continúe mientras lanzas hechizos." },
          { id: "ar_torment_weak", name: "Tormento de los Débiles", icon: "ability_mage_tormentoftheweak", row: 3, col: 3, max: 3, current: 0, desc: "Tus hechizos Descarga de Escarcha, Bola de Fuego, Descarga de Pirofrío, Misiles Arcanos, Deflagración Arcana y Tromba Arcana infligen un 4/8/12% más de daño a objetivos ralentizados." },
          { id: "ar_imp_blink", name: "Traslación Mejorada", icon: "spell_arcane_blink", row: 4, col: 0, max: 2, current: 0, desc: "Reduce el coste de maná de Traslación un 25/50% y durante 4 s después de lanzar Traslación la probabilidad de que te alcancen todos los ataques y hechizos se reduce un 15/30%." },
          { id: "ar_presence_mind", name: "Presencia Mental", icon: "spell_nature_enchantarmor", row: 4, col: 1, max: 1, current: 0, desc: "Cuando se activa, tu siguiente hechizo de mago con un tiempo de lanzamiento inferior a 10 s se convierte en un hechizo instantáneo." },
          { id: "ar_arcane_mind", name: "Mente Arcana", icon: "spell_shadow_charm", row: 4, col: 3, max: 5, current: 0, desc: "Aumenta tu intelecto total un 3/6/9/12/15%." },
          { id: "ar_prismatic_cloak", name: "Capa Prismática", icon: "spell_arcane_prismaticcloak", row: 5, col: 0, max: 3, current: 0, desc: "Reduce todo el daño recibido un 2/4/6% y reduce el tiempo de desvanecimiento de tu hechizo Invisibilidad 1/2/3 s." },
          { id: "ar_arcane_instability", name: "Inestabilidad Arcana", icon: "spell_shadow_teleport", row: 5, col: 1, max: 3, current: 0, reqId: "ar_presence_mind", desc: "Aumenta el daño y la probabilidad de golpe crítico de tus hechizos un 1/2/3%." },
          { id: "ar_arcane_potency", name: "Potencia Arcana", icon: "spell_arcane_arcanepotency", row: 5, col: 2, max: 2, current: 0, reqId: "ar_presence_mind", desc: "Aumenta la probabilidad de golpe crítico de tus siguientes dos hechizos de daño un 15/30% tras ganar Lanzamiento libre o Presencia mental." },
          { id: "ar_arcane_empow", name: "Empoderamiento Arcano", icon: "spell_nature_starfall", row: 6, col: 0, max: 3, current: 0, desc: "Aumenta el daño de tus Misiles Arcanos en una cantidad igual al 15/30/45% de tu poder con hechizos y el daño de tu Deflagración Arcana en un 3/6/9% de tu poder con hechizos. Además, cuando logras un golpe crítico con un hechizo Arcano, aumentas el daño infligido por todos los miembros del grupo o banda en un radio de 100 m un 1/2/3% durante 10 s." },
          { id: "ar_arcane_power", name: "Poder Arcano", icon: "spell_nature_lightning", row: 6, col: 1, max: 1, current: 0, reqId: "ar_arcane_instability", desc: "Cuando se activa, tus hechizos infligen un 20% más de daño pero cuestan un 20% más de maná. Dura 15 s." },
          { id: "ar_incanters_absorb", name: "Absorción Encantador", icon: "ability_mage_incantersabsorbtion", row: 6, col: 2, max: 3, current: 0, desc: "Cuando absorbes daño con Escudo de maná, Resguardo contra Escarcha, Resguardo contra el Fuego o Barrera de hielo, tu poder con hechizos aumenta en un 5/10/15% del daño absorbido durante 10 s." },
          { id: "ar_arcane_flows", name: "Flujos Arcanos", icon: "ability_mage_potentspirit", row: 7, col: 1, max: 2, current: 0, reqId: "ar_arcane_power", desc: "Reduce el tiempo de reutilización de tus hechizos Presencia mental, Poder Arcano e Invisibilidad un 15/30% y reduce el tiempo de reutilización de Evocación 1/2 min." },
          { id: "ar_mind_mastery", name: "Maestría Mental", icon: "spell_arcane_mindmastery", row: 7, col: 2, max: 5, current: 0, desc: "Aumenta el poder con hechizos en una cantidad igual al 3/6/9/12/15% de tu intelecto total." },
          { id: "ar_slow", name: "Ralentizar", icon: "spell_nature_slow", row: 8, col: 0, max: 1, current: 0, desc: "Reduce la velocidad de movimiento del objetivo un 60%, aumenta el tiempo entre ataques cuerpo a cuerpo un 60% y aumenta el tiempo de lanzamiento un 30%. Dura 15 s. Solo puede afectar a un objetivo a la vez." },
          { id: "ar_missile_barrage", name: "Tromba de Misiles", icon: "ability_mage_missilebarrage", row: 8, col: 1, max: 5, current: 0, desc: "Otorga a tus hechizos Deflagración Arcana un 8/16/24/32/40% de probabilidad, y a tus Bola de Fuego, Descarga de Pirofrío, Descarga de Escarcha y Tromba Arcana un 4/8/12/16/20% de probabilidad de reducir la duración canalizada de tu siguiente Misiles Arcanos a 2.5 s, hacer que los misiles se disparen cada 0.5 s y que no cueste maná." },
          { id: "ar_netherwind_pres", name: "Presencia Viento Abisal", icon: "ability_mage_netherwindpresence", row: 9, col: 1, max: 3, current: 0, desc: "Aumenta tu celeridad con hechizos un 2/4/6%." },
          { id: "ar_spell_power", name: "Poder con Hechizos", icon: "spell_arcane_arcanetorrent", row: 9, col: 2, max: 2, current: 0, desc: "Aumenta el bonus de daño de golpe crítico de todos los hechizos un 25/50%." },
          { id: "ar_arcane_barrage", name: "Tromba Arcana", icon: "ability_mage_arcanebarrage", row: 10, col: 1, max: 1, current: 0, desc: "Lanza varios misiles al objetivo enemigo, infligiendo daño Arcano." }
        ]
      },
      {
        name: "Fuego",
        bgImage: "Magefire.jpg",
        points: 0,
        talents: [
          { id: "fr_imp_fire_blast", name: "Explosión Fuego Mej.", icon: "spell_fire_fireball", row: 0, col: 0, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tu hechizo Explosión de Fuego 1/2 s." },
          { id: "fr_incineration", name: "Incineración", icon: "spell_fire_flameshock", row: 0, col: 1, max: 3, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tus hechizos Explosión de Fuego, Agostar, Deflagración Arcana y Cono de frío un 2/4/6%." },
          { id: "fr_imp_fireball", name: "Bola de Fuego Mej.", icon: "spell_fire_flamebolt", row: 0, col: 2, max: 5, current: 0, desc: "Reduce el tiempo de lanzamiento de tu hechizo Bola de Fuego 0.1/0.2/0.3/0.4/0.5 s." },
          { id: "fr_ignite", name: "Ignición", icon: "spell_fire_incinerate", row: 1, col: 0, max: 5, current: 0, desc: "Tus golpes críticos con hechizos de daño de Fuego hacen que el objetivo arda por un 8/16/24/32/40% adicional del daño de tu hechizo durante 4 s." },
          { id: "fr_burning_determ", name: "Determinación Ardiente", icon: "spell_fire_totemofwrath", row: 1, col: 1, max: 2, current: 0, desc: "Cuando eres interrumpido o silenciado, tienes un 50/100% de probabilidad de volverte inmune a las mecánicas de interrupción y silencio durante 20 s." },
          { id: "fr_world_flames", name: "Mundo en Llamas", icon: "ability_mage_worldinflames", row: 1, col: 2, max: 3, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tus hechizos Fogonazo, Piroexplosión, Ola explosiva, Aliento de dragón, Bomba viva, Ventisca y Explosión Arcana un 2/4/6%." },
          { id: "fr_flame_throwing", name: "Lanzallamas", icon: "spell_fire_flare", row: 2, col: 0, max: 2, current: 0, desc: "Aumenta el alcance de todos tus hechizos de Fuego excepto Aliento de dragón 3/6 m." },
          { id: "fr_impact", name: "Impacto", icon: "spell_fire_meteorstorm", row: 2, col: 1, max: 3, current: 0, desc: "Otorga a tus hechizos de daño un 4/7/10% de probabilidad de hacer que tu siguiente Explosión de Fuego aturda al objetivo durante 2 s." },
          { id: "fr_pyroblast", name: "Piroexplosión", icon: "spell_fire_fireball02", row: 2, col: 2, max: 1, current: 0, desc: "Lanza una inmensa roca ígnea que inflige daño de Fuego y daño de Fuego adicional durante 12 s." },
          { id: "fr_burning_soul", name: "Alma Ardiente", icon: "spell_fire_fire", row: 2, col: 3, max: 2, current: 0, desc: "Reduce el retroceso sufrido al recibir ataques dañinos mientras lanzas hechizos de Fuego un 35/70% y reduce la amenaza generada por tus hechizos de Fuego un 10/20%." },
          { id: "fr_imp_scorch", name: "Agostar Mejorado", icon: "spell_fire_soulburn", row: 3, col: 0, max: 3, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tus hechizos Agostar, Bola de Fuego y Descarga de Pirofrío un 1/2/3% adicional y otorga a tu Agostar dañino un 33/66/100% de probabilidad de aumentar la probabilidad de golpe crítico con hechizos contra el objetivo un 5% durante 30 s." },
          { id: "fr_molten_shields", name: "Escudos de Arrabio", icon: "spell_fire_firearmor", row: 3, col: 1, max: 2, current: 0, desc: "Hace que tus Resguardo contra el Fuego y Resguardo contra Escarcha tengan un 15/30% de probabilidad de reflejar el hechizo mientras están activos. Además, tu Armadura de arrabio tiene un 50/100% de probabilidad de afectar también a ataques a distancia y hechizos." },
          { id: "fr_master_elements", name: "Maestro de Elementos", icon: "spell_fire_masterofelements", row: 3, col: 3, max: 3, current: 0, desc: "Tus golpes críticos con hechizos te devuelven el 10/20/30% de su coste base de maná." },
          { id: "fr_playing_fire", name: "Jugando con Fuego", icon: "spell_fire_playingwithfire", row: 4, col: 0, max: 3, current: 0, desc: "Aumenta todo el daño con hechizos causado un 1/2/3% y todo el daño con hechizos recibido un 1/2/3%." },
          { id: "fr_critical_mass", name: "Masa Crítica", icon: "spell_nature_wispheal", row: 4, col: 1, max: 3, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tus hechizos de Fuego un 2/4/6%." },
          { id: "fr_blast_wave", name: "Ola Explosiva", icon: "spell_holy_excorcism_02", row: 4, col: 2, max: 1, current: 0, reqId: "fr_pyroblast", desc: "Una ola de llamas irradia desde el taumaturgo, infligiendo daño de Fuego a todos los enemigos atrapados en ella, repeliéndolos y aturdiéndolos durante 6 s." },
          { id: "fr_blazing_speed", name: "Velocidad Llameante", icon: "spell_fire_burningspeed", row: 5, col: 0, max: 2, current: 0, desc: "Te otorga un 5/10% de probabilidad cuando eres golpeado por un ataque cuerpo a cuerpo o a distancia de aumentar tu velocidad de movimiento un 50% y disipar todos los efectos de reducción de movimiento. Dura 8 s." },
          { id: "fr_fire_power", name: "Poder de Fuego", icon: "spell_fire_immolation", row: 5, col: 2, max: 5, current: 0, desc: "Aumenta el daño de tus hechizos de Fuego un 2/4/6/8/10%." },
          { id: "fr_pyromaniac", name: "Pirómano", icon: "spell_fire_burnout", row: 6, col: 0, max: 3, current: 0, desc: "Aumenta la probabilidad de golpe crítico y reduce el coste de maná de todos los hechizos de Fuego un 1/2/3% adicional." },
          { id: "fr_combustion", name: "Combustión", icon: "spell_fire_sealoffire", row: 6, col: 1, max: 1, current: 0, reqId: "fr_critical_mass", desc: "Cuando se activa, este hechizo aumenta tu daño de golpe crítico con hechizos de Fuego un 50%, y cada vez que golpeas con un hechizo de daño de Fuego tu probabilidad de crítico aumenta un 10%. Este efecto dura hasta que hayas causado 3 golpes críticos no periódicos con hechizos de Fuego." },
          { id: "fr_molten_fury", name: "Furia de Arrabio", icon: "spell_fire_moltenblood", row: 6, col: 2, max: 2, current: 0, desc: "Aumenta el daño de todos los hechizos contra objetivos con menos del 35% de salud un 6/12%." },
          { id: "fr_fiery_payback", name: "Venganza Ígnea", icon: "ability_mage_fierypayback", row: 7, col: 0, max: 2, current: 0, desc: "Cuando estás por debajo del 35% de salud, todo el daño recibido se reduce un 10/20% y el tiempo de lanzamiento de tu Piroexplosión se reduce 1.75/3.5 s pero tiene un tiempo de reutilización de 2.5 s." },
          { id: "fr_emp_fire", name: "Fuego Potenciado", icon: "spell_fire_flamebolt", row: 7, col: 2, max: 3, current: 0, desc: "Aumenta el daño de tus hechizos Bola de Fuego, Descarga de Pirofrío y Piroexplosión en una cantidad igual al 5/10/15% de tu poder con hechizos. Además, cada vez que tu Ignición inflige daño tienes un 33/67/100% de probabilidad de recuperar un 2% de tu maná base." },
          { id: "fr_firestarter", name: "Prendedor", icon: "ability_mage_firestarter", row: 8, col: 0, max: 2, current: 0, reqId: "fr_dragons_breath", desc: "Tus hechizos Ola explosiva y Aliento de dragón tienen un 50/100% de probabilidad de hacer que tu siguiente Fogonazo sea instantáneo y no cueste maná. Dura 10 s." },
          { id: "fr_dragons_breath", name: "Aliento de Dragón", icon: "inv_misc_head_dragon_01", row: 8, col: 1, max: 1, current: 0, reqId: "fr_combustion", desc: "Los objetivos en un cono frente al taumaturgo reciben daño de Fuego y quedan desorientados durante 5 s. Cualquier ataque directo dañino revivirá a los objetivos." },
          { id: "fr_hot_streak", name: "Buena Racha", icon: "ability_mage_hotstreak", row: 8, col: 2, max: 3, current: 0, desc: "Cada vez que logras 2 golpes críticos seguidos con Bola de Fuego, Descarga de Pirofrío, Agostar, Bomba viva o Explosión de Fuego, tienes un 33/66/100% de probabilidad de que el siguiente hechizo Piroexplosión lanzado en 10 s sea instantáneo." },
          { id: "fr_burnout", name: "Consunción", icon: "ability_mage_burnout", row: 9, col: 1, max: 5, current: 0, desc: "Aumenta tu bonus de daño de golpe crítico con todos los hechizos un 10/20/30/40/50%, pero tus golpes críticos no periódicos con hechizos cuestan un 1/2/3/4/5% adicional de su coste base de maná." },
          { id: "fr_living_bomb", name: "Bomba Viva", icon: "ability_mage_livingbomb", row: 10, col: 1, max: 1, current: 0, desc: "El objetivo se convierte en una Bomba viva, recibiendo daño de Fuego durante 12 s. Tras 12 s o cuando el hechizo se disipa, el objetivo explota infligiendo daño de Fuego a todos los enemigos en un radio de 10 m." }
        ]
      },
      {
        name: "Escarcha",
        bgImage: "Magefrost.jpg",
        points: 0,
        talents: [
          { id: "fs_frostbite", name: "Mordedura de Escarcha", icon: "spell_frost_frostarmor", row: 0, col: 0, max: 3, current: 0, desc: "Otorga a tus efectos de frío un 5/10/15% de probabilidad de congelar al objetivo durante 5 s." },
          { id: "fs_imp_frostbolt", name: "Descarga Escarcha Mej.", icon: "spell_frost_frostbolt02", row: 0, col: 1, max: 5, current: 0, desc: "Reduce el tiempo de lanzamiento de tu hechizo Descarga de Escarcha 0.1/0.2/0.3/0.4/0.5 s." },
          { id: "fs_ice_floes", name: "Témpanos de Hielo", icon: "spell_frost_icefloes", row: 0, col: 2, max: 3, current: 0, desc: "Reduce el tiempo de reutilización de tus hechizos Cono de frío, Ola de frío, Bloque de hielo y Venas heladas un 7/14/20%." },
          { id: "fs_ice_shards", name: "Fragmentos de Hielo", icon: "spell_frost_iceshard", row: 1, col: 0, max: 3, current: 0, desc: "Aumenta el bonus de daño de golpe crítico de tus hechizos de Escarcha un 33/66/100%." },
          { id: "fs_frost_warding", name: "Amparo de Escarcha", icon: "spell_frost_frostward", row: 1, col: 1, max: 2, current: 0, desc: "Aumenta la armadura y resistencias otorgadas por tus hechizos Armadura de Escarcha y Armadura de hielo un 25/50%. Además otorga a tu Resguardo contra Escarcha y Resguardo contra el Fuego un 15/30% de probabilidad de anular el daño y restaurar maná igual al daño absorbido." },
          { id: "fs_precision", name: "Precisión", icon: "spell_ice_magicdamage", row: 1, col: 2, max: 3, current: 0, desc: "Reduce el coste de maná y aumenta tu probabilidad de golpear con hechizos un 1/2/3%." },
          { id: "fs_permafrost", name: "Permahielo", icon: "spell_frost_wisp", row: 1, col: 3, max: 3, current: 0, desc: "Aumenta la duración de tus efectos de frío 1/2/3 s, reduce la velocidad del objetivo un 4/7/10% adicional y reduce la sanación recibida por el objetivo un 7/13/20%." },
          { id: "fs_piercing_ice", name: "Hielo Perforador", icon: "spell_frost_frostbolt", row: 2, col: 0, max: 3, current: 0, desc: "Aumenta el daño infligido por tus hechizos de Escarcha un 2/4/6%." },
          { id: "fs_icy_veins", name: "Venas Heladas", icon: "spell_frost_coldhearted", row: 2, col: 1, max: 1, current: 0, desc: "Acelera tu lanzamiento de hechizos, aumentando la velocidad de lanzamiento un 20% y reduciendo el retroceso sufrido al recibir ataques dañinos mientras lanzas un 100%. Dura 20 s." },
          { id: "fs_imp_blizzard", name: "Ventisca Mejorada", icon: "spell_frost_icestorm", row: 2, col: 2, max: 3, current: 0, desc: "Añade un efecto de frío a tu hechizo Ventisca. Este efecto reduce la velocidad de movimiento del objetivo un 20/40/50%. Dura 1.50 s." },
          { id: "fs_arctic_reach", name: "Alcance Ártico", icon: "spell_shadow_darkritual", row: 3, col: 0, max: 2, current: 0, desc: "Aumenta el alcance de tus hechizos Descarga de Escarcha, Lanza de hielo, Descarga de Pirofrío y Ventisca y el radio de tus hechizos Nova de Escarcha y Cono de frío un 10/20%." },
          { id: "fs_frost_channeling", name: "Canalización Escarcha", icon: "spell_frost_stun", row: 3, col: 1, max: 3, current: 0, desc: "Reduce el coste de maná de todos tus hechizos un 4/7/10% y reduce la amenaza generada por tus hechizos de Escarcha un 4/7/10%." },
          { id: "fs_shatter", name: "Trizar", icon: "spell_frost_frostshock", row: 3, col: 2, max: 3, current: 0, desc: "Aumenta la probabilidad de golpe crítico de todos tus hechizos contra objetivos congelados un 17/34/50%." },
          { id: "fs_cold_snap", name: "Mordedura de Frío", icon: "spell_frost_wizardmark", row: 4, col: 1, max: 1, current: 0, desc: "Cuando se activa, este hechizo finaliza al instante el tiempo de reutilización de todos los hechizos de Escarcha que hayas lanzado recientemente." },
          { id: "fs_imp_cone_cold", name: "Cono de Frío Mej.", icon: "spell_frost_glacier", row: 4, col: 2, max: 3, current: 0, desc: "Aumenta el daño infligido por tu hechizo Cono de frío un 15/25/35%." },
          { id: "fs_frozen_core", name: "Núcleo Congelado", icon: "spell_frost_frozencore", row: 4, col: 3, max: 3, current: 0, desc: "Reduce el daño que recibes de todos los hechizos un 2/4/6%." },
          { id: "fs_cold_as_ice", name: "Frío como el Hielo", icon: "ability_mage_coldasice", row: 5, col: 0, max: 2, current: 0, reqId: "fs_cold_snap", desc: "Reduce el tiempo de reutilización de tus hechizos Mordedura de frío, Barrera de hielo e Invocar elemental de agua un 10/20%." },
          { id: "fs_winters_chill", name: "Escalofrío Invernal", icon: "spell_frost_chillingblast", row: 5, col: 2, max: 3, current: 0, desc: "Aumenta tu probabilidad de golpe crítico con Descarga de Escarcha un 1/2/3% adicional y otorga a tus hechizos de daño de Escarcha un 33/66/100% de probabilidad de aplicar el efecto Escalofrío invernal, aumentando la probabilidad de golpe crítico con hechizos contra el objetivo un 1% durante 15 s. Se acumula hasta 5 veces." },
          { id: "fs_shattered_barrier", name: "Barrera Destrozada", icon: "ability_mage_shatteredbarrier", row: 6, col: 0, max: 2, current: 0, reqId: "fs_ice_barrier", desc: "Otorga a tu hechizo Barrera de hielo un 50/100% de probabilidad de congelar a todos los enemigos en un radio de 10 m durante 8 s cuando se destruye." },
          { id: "fs_ice_barrier", name: "Barrera de Hielo", icon: "spell_ice_lament", row: 6, col: 1, max: 1, current: 0, reqId: "fs_cold_snap", desc: "Te escuda al instante, absorbiendo daño físico y mágico durante 1 min. Mientras el escudo aguante, los hechizos no se interrumpirán." },
          { id: "fs_arctic_winds", name: "Vientos Árticos", icon: "spell_frost_arcticwinds", row: 6, col: 2, max: 5, current: 0, desc: "Aumenta todo el daño de Escarcha que infliges un 1/2/3/4/5% y reduce la probabilidad de que te alcancen los ataques cuerpo a cuerpo y a distancia un 1/2/3/4/5%." },
          { id: "fs_emp_frostbolt", name: "Descarga Escarcha Pot.", icon: "spell_frost_frostbolt02", row: 7, col: 1, max: 2, current: 0, desc: "Aumenta el daño de tu hechizo Descarga de Escarcha en una cantidad igual al 5/10% de tu poder con hechizos y reduce su tiempo de lanzamiento 0.1/0.2 s." },
          { id: "fs_fingers_frost", name: "Dedos de Escarcha", icon: "ability_mage_wintersgrasp", row: 7, col: 2, max: 2, current: 0, desc: "Otorga a tus efectos de frío un 7/15% de probabilidad de otorgarte el efecto Dedos de Escarcha, haciendo que tus siguientes 2 hechizos traten al objetivo como si estuviera congelado. Dura 15 s." },
          { id: "fs_brain_freeze", name: "Congelación Cerebral", icon: "ability_mage_brainfreeze", row: 8, col: 0, max: 3, current: 0, desc: "Tus hechizos de daño de Escarcha con efecto de frío tienen un 5/10/15% de probabilidad de hacer que tu siguiente hechizo Bola de Fuego o Descarga de Pirofrío sea instantáneo y no cueste maná." },
          { id: "fs_water_elemental", name: "Invocar Elemental Agua", icon: "spell_frost_summonwaterelemental_2", row: 8, col: 1, max: 1, current: 0, desc: "Invoca un elemental de agua para que luche por el taumaturgo durante 45 s." },
          { id: "fs_enduring_winter", name: "Invierno Duradero", icon: "spell_frost_summonwaterelemental_2", row: 8, col: 2, max: 3, current: 0, reqId: "fs_water_elemental", desc: "Aumenta la duración de tu Invocar elemental de agua 5/10/15 s y tu Descarga de Escarcha tiene un 33/66/100% de probabilidad de otorgar Reabastecimiento a hasta 10 miembros del grupo o banda." },
          { id: "fs_chilled_bone", name: "Calado hasta los Huesos", icon: "ability_mage_chilledtothebone", row: 9, col: 1, max: 5, current: 0, desc: "Aumenta el daño infligido por tus hechizos Descarga de Escarcha, Descarga de Pirofrío y Lanza de hielo un 1/2/3/4/5% y aumenta el efecto de reducción de movimiento de todos tus efectos de frío un 2/4/6/8/10% adicional." },
          { id: "fs_deep_freeze", name: "Congelación Profunda", icon: "ability_mage_deepfreeze", row: 10, col: 1, max: 1, current: 0, desc: "Aturde al objetivo durante 5 s. Solo se puede usar contra objetivos congelados. Inflige una gran cantidad de daño a objetivos permanentemente inmunes a los aturdimientos." }
        ]
      }
    ]
  },
     warlock: {
    name: "Brujo",
    color: "#9482C9",
    trees: [
      {
        name: "Aflicción",
        bgImage: "Warlockaffli.jpg",
        points: 0,
        talents: [
          { id: "af_imp_curse_agony", name: "Maldición Agonía Mej.", icon: "spell_shadow_curseofsargeras", row: 0, col: 0, max: 2, current: 0, desc: "Aumenta el daño infligido por tu Maldición de agonía un 5/10%." },
          { id: "af_suppression", name: "Supresión", icon: "spell_shadow_unsummonbuilding", row: 0, col: 1, max: 3, current: 0, desc: "Aumenta tu probabilidad de golpear con hechizos un 1/2/3% y reduce el coste de maná de tus hechizos de Aflicción un 2/4/6%." },
          { id: "af_imp_corruption", name: "Corrupción Mejorada", icon: "spell_shadow_abominationexplosion", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta el daño infligido por tu Corrupción un 2/4/6/8/10% y aumenta la probabilidad de golpe crítico de tu Semilla de corrupción un 1/2/3/4/5%." },
          { id: "af_imp_curse_weak", name: "Maldición Debil. Mej.", icon: "spell_shadow_curseofmannoroth", row: 1, col: 0, max: 2, current: 0, desc: "Aumenta la cantidad de poder de ataque reducido por tu Maldición de debilidad un 10/20%." },
          { id: "af_imp_drain_soul", name: "Drenar Alma Mej.", icon: "spell_shadow_haunting", row: 1, col: 1, max: 2, current: 0, desc: "Te devuelve un 7/15% de tu maná máximo si el objetivo muere mientras drenas su alma. Además, tus hechizos de Aflicción generan un 10/20% menos de amenaza." },
          { id: "af_imp_life_tap", name: "Transfusión Vida Mej.", icon: "spell_shadow_burningspirit", row: 1, col: 2, max: 2, current: 0, desc: "Aumenta la cantidad de maná otorgado por tu hechizo Transfusión de vida un 10/20%." },
          { id: "af_soul_siphon", name: "Succión de Alma", icon: "spell_shadow_lifedrain02", row: 1, col: 3, max: 2, current: 0, desc: "Aumenta la cantidad drenada por tus hechizos Drenar vida y Drenar alma un 3/6% adicional por cada uno de tus efectos de Aflicción en el objetivo, hasta un máximo de un 9/18% adicional." },
          { id: "af_imp_fear", name: "Miedo Mejorado", icon: "spell_shadow_possession", row: 2, col: 0, max: 2, current: 0, desc: "Hace que tu hechizo Miedo inflija una Pesadilla sobre el objetivo cuando el efecto de Miedo termina, reduciendo su velocidad de movimiento un 15/30% durante 5 s." },
          { id: "af_fel_conc", name: "Concentración Vil", icon: "spell_shadow_fingerofdeath", row: 2, col: 1, max: 3, current: 0, desc: "Reduce el retroceso sufrido al recibir ataques dañinos mientras lanzas Drenar vida, Drenar maná, Drenar alma, Aflicción inestable y Poseer un 23/46/70%." },
          { id: "af_amplify_curse", name: "Amplificar Maldición", icon: "spell_shadow_contagion", row: 2, col: 2, max: 1, current: 0, desc: "Reduce el tiempo de reutilización global de tus maldiciones 0.5 s." },
          { id: "af_grim_reach", name: "Alcance Macabro", icon: "spell_shadow_callofbone", row: 3, col: 0, max: 2, current: 0, desc: "Aumenta el alcance de tus hechizos de Aflicción un 10/20%." },
          { id: "af_nightfall", name: "Ocaso", icon: "spell_shadow_twilight", row: 3, col: 1, max: 2, current: 0, desc: "Otorga a tus hechizos Corrupción y Drenar vida un 2/4% de probabilidad de hacerte entrar en estado de Trance de las Sombras, reduciendo el tiempo de lanzamiento de tu siguiente Descarga de las Sombras un 100%." },
          { id: "af_emp_corruption", name: "Corrupción Potenciada", icon: "spell_shadow_abominationexplosion", row: 3, col: 3, max: 3, current: 0, desc: "Aumenta el daño de tu hechizo Corrupción en una cantidad igual al 12/24/36% de tu poder con hechizos." },
          { id: "af_shadow_embrace", name: "Abrazo de las Sombras", icon: "spell_shadow_shadowembrace", row: 4, col: 0, max: 5, current: 0, desc: "Tus hechizos Descarga de las Sombras y Poseer aplican el efecto Abrazo de las Sombras, aumentando todo el daño periódico de las Sombras infligido al objetivo por ti un 1/2/3/4/5% y reduciendo toda la sanación periódica recibida por el objetivo un 2/4/6/8/10%. Dura 12 s. Se acumula hasta 2 veces." },
          { id: "af_siphon_life", name: "Succionar Vida", icon: "spell_shadow_requiem", row: 4, col: 1, max: 1, current: 0, desc: "Cuando tu Corrupción inflige daño, te sana al instante por un 40% del daño infligido. Además, aumenta el daño infligido por tus hechizos Corrupción, Semilla de corrupción y Aflicción inestable un 5%." },
          { id: "af_curse_exhaustion", name: "Maldición Agotamiento", icon: "spell_shadow_grimward", row: 4, col: 2, max: 1, current: 0, reqId: "af_amplify_curse", desc: "Reduce la velocidad de movimiento del objetivo un 30% durante 12 s. Solo puede haber una Maldición por brujo activa en cada objetivo." },
          { id: "af_imp_felhunter", name: "Manáfago Mejorado", icon: "spell_shadow_summonfelhunter", row: 5, col: 0, max: 2, current: 0, desc: "Tu manáfago recupera un 4/8% de su maná máximo cada vez que golpea con su facultad Mordedura de las Sombras y aumenta el efecto de su Inteligencia vil un 5/10%." },
          { id: "af_shadow_mastery", name: "Maestría en Sombras", icon: "spell_shadow_shadetruesight", row: 5, col: 1, max: 5, current: 0, reqId: "af_siphon_life", desc: "Aumenta el daño infligido o la vida drenada por tus hechizos de las Sombras un 3/6/9/12/15%." },
          { id: "af_eradication", name: "Erradicación", icon: "ability_warlock_eradication", row: 6, col: 0, max: 3, current: 0, desc: "Cuando infliges daño con Corrupción, tienes un 6% de probabilidad de aumentar tu velocidad de lanzamiento de hechizos un 6/12/20% durante 10 s." },
          { id: "af_contagion", name: "Contagio", icon: "spell_shadow_painfulafflictions", row: 6, col: 1, max: 5, current: 0, desc: "Aumenta el daño de Maldición de agonía, Corrupción y Semilla de corrupción un 1/2/3/4/5% y reduce la probabilidad de que tus hechizos de Aflicción y hechizos periódicos sean disipados un 6/12/18/24/30% adicional." },
          { id: "af_dark_pact", name: "Pacto Oscuro", icon: "spell_shadow_darkritual", row: 6, col: 2, max: 1, current: 0, desc: "Drena 1200 p. de maná de tu mascota invocada y te devuelve el 100%." },
          { id: "af_imp_howl_terror", name: "Aullido Terror Mej.", icon: "spell_shadow_deathscream", row: 7, col: 0, max: 2, current: 0, desc: "Reduce el tiempo de lanzamiento de tu hechizo Aullido de terror 0.8/1.5 s." },
          { id: "af_malediction", name: "Maledicción", icon: "spell_shadow_curseofachimonde", row: 7, col: 2, max: 3, current: 0, desc: "Aumenta tu daño con hechizos un 1/2/3% y aumenta la probabilidad de golpe crítico de tus hechizos Corrupción y Aflicción inestable un 3/6/9%." },
          { id: "af_deaths_embrace", name: "Abrazo de la Muerte", icon: "spell_shadow_deathsembrace", row: 8, col: 0, max: 3, current: 0, desc: "Aumenta la cantidad drenada por tu Drenar vida un 10/20/30% mientras estás en o por debajo del 20% de salud, y aumenta el daño infligido por tus hechizos de las Sombras un 4/8/12% cuando tu objetivo está en o por debajo del 35% de salud." },
          { id: "af_unstable_affl", name: "Aflicción Inestable", icon: "spell_shadow_unstableaffliction_3", row: 8, col: 1, max: 1, current: 0, reqId: "af_contagion", desc: "La energía de las Sombras destruye lentamente al objetivo, infligiendo daño durante 15 s. Además, si alguien disipa Aflicción inestable recibirá daño al instante y quedará silenciado durante 5 s." },
          { id: "af_pandemic", name: "Pandemia", icon: "spell_shadow_unstableaffliction_2", row: 8, col: 2, max: 1, current: 0, reqId: "af_unstable_affl", desc: "Otorga el daño periódico de tus hechizos Corrupción y Aflicción inestable la capacidad de lograr golpes críticos por un 100% de daño adicional, y aumenta el bonus de daño de golpe crítico de tu hechizo Poseer un 100%." },
          { id: "af_everlasting_affl", name: "Aflicción Eterna", icon: "ability_warlock_everlastingaffliction", row: 9, col: 1, max: 5, current: 0, desc: "Tus hechizos Corrupción y Aflicción inestable ganan un 1/2/3/4/5% adicional de tus efectos de daño extra, y tus hechizos Drenar vida, Drenar alma, Descarga de las Sombras y Poseer tienen un 20/40/60/80/100% de probabilidad de reiniciar la duración de tu Corrupción en el objetivo." },
          { id: "af_haunt", name: "Poseer", icon: "ability_warlock_haunt", row: 10, col: 1, max: 1, current: 0, desc: "Envías un alma fantasmal al objetivo, infligiendo daño de las Sombras y aumentando todo el daño infligido por tus efectos de daño en el tiempo de las Sombras sobre el objetivo un 20% durante 12 s. Cuando Poseer termina o se disipa, el alma regresa a ti, sanándote un 100% del daño que infligió." }
        ]
      },
      {
        name: "Demonología",
        bgImage: "Warlockdemon.jpg",
        points: 0,
        talents: [
          { id: "dm_imp_healthstone", name: "Piedra Salud Mej.", icon: "inv_stone_04", row: 0, col: 0, max: 2, current: 0, desc: "Aumenta la cantidad de salud restaurada por tu Piedra de salud un 10/20%." },
          { id: "dm_imp_imp", name: "Diablillo Mejorado", icon: "spell_shadow_summonimp", row: 0, col: 1, max: 3, current: 0, desc: "Aumenta el efecto de las facultades Descarga de Fuego, Escudo de Fuego y Pacto de sangre de tu diablillo un 10/20/30%." },
          { id: "dm_demonic_embrace", name: "Abrazo Demoníaco", icon: "spell_shadow_metamorphosis", row: 0, col: 2, max: 3, current: 0, desc: "Aumenta tu aguante total un 4/7/10%." },
          { id: "dm_fel_synergy", name: "Sinergia Vil", icon: "spell_shadow_felmending", row: 1, col: 0, max: 2, current: 0, desc: "Tienes un 50/100% de probabilidad de sanar a tu mascota un 15% del daño que inflijas con hechizos." },
          { id: "dm_imp_health_funnel", name: "Cauce de Salud Mej.", icon: "spell_shadow_lifedrain", row: 1, col: 1, max: 2, current: 0, desc: "Aumenta la cantidad de salud transferida por tu hechizo Cauce de salud un 10/20% y reduce el coste de salud un 10/20%. Además, tu demonio invocado recibe un 15/30% menos de daño mientras está bajo los efectos de Cauce de salud." },
          { id: "dm_demonic_brutality", name: "Brutalidad Demoníaca", icon: "spell_shadow_summonvoidwalker", row: 1, col: 2, max: 3, current: 0, desc: "Aumenta la efectividad de Tormento, Consumir sombras, Sacrificio y Sufrimiento de tu abisario un 10/20/30%, y aumenta el bonus de poder de ataque de tu guardia vil por Frenesí demoníaco un 1/2/3%." },
          { id: "dm_fel_vitality", name: "Vitalidad Vil", icon: "spell_holy_magicalsentry", row: 2, col: 0, max: 3, current: 0, desc: "Aumenta el aguante y el intelecto de tu diablillo, abisario, súcubo, manáfago y guardia vil un 5/10/15% y aumenta tu salud y maná máximos un 1/2/3%." },
          { id: "dm_imp_sayaad", name: "Súcubo Mejorada", icon: "spell_shadow_summonsuccubus", row: 2, col: 1, max: 3, current: 0, desc: "Reduce el tiempo de lanzamiento de Seducción de tu súcubo un 22/44/66% y aumenta la duración de Seducción y Beso calmante un 10/20/30%." },
          { id: "dm_soul_link", name: "Enlace de Alma", icon: "spell_shadow_gathershadows", row: 2, col: 2, max: 1, current: 0, desc: "Cuando está activo, el 20% de todo el daño recibido por el taumaturgo es recibido en su lugar por su demonio. Además, tanto el demonio como su maestro infligen un 5% más de daño mientras Enlace de alma está activo." },
          { id: "dm_fel_domination", name: "Dominación Vil", icon: "spell_nature_removecurse", row: 2, col: 3, max: 1, current: 0, desc: "Tu siguiente hechizo Invocar diablillo, abisario, súcubo, manáfago o guardia vil tiene su tiempo de lanzamiento reducido 5.5 s y su coste de maná reducido un 50%." },
          { id: "dm_demonic_aegis", name: "Égida Demoníaca", icon: "spell_shadow_ragingscream", row: 3, col: 0, max: 3, current: 0, desc: "Aumenta la efectividad de tus hechizos Armadura demoníaca y Armadura vil un 10/20/30%." },
          { id: "dm_unholy_power", name: "Poder Profano", icon: "spell_shadow_shadowworddominate", row: 3, col: 2, max: 5, current: 0, reqId: "dm_soul_link", desc: "Aumenta el daño infligido por tu abisario, súcubo, manáfago y guardia vil un 4/8/12/16/20% y el daño de la Descarga de Fuego de tu diablillo un 4/8/12/16/20%." },
          { id: "dm_master_summoner", name: "Maestro Invocador", icon: "spell_shadow_impphaseshift", row: 3, col: 3, max: 2, current: 0, reqId: "dm_fel_domination", desc: "Reduce el tiempo de lanzamiento de tu Invocar diablillo, abisario, súcubo, manáfago y guardia vil 2/4 s y reduce el coste de maná un 20/40%." },
          { id: "dm_mana_feed", name: "Alimentar Maná", icon: "spell_shadow_manafeed", row: 4, col: 0, max: 1, current: 0, reqId: "dm_unholy_power", desc: "Cuando ganas maná por Drenar maná o Transfusión de vida, tu mascota invocada gana un 100% del maná que obtienes." },
          { id: "dm_master_conjuror", name: "Maestro Conjurador", icon: "inv_ammo_firetar", row: 4, col: 2, max: 2, current: 0, desc: "Aumenta las estadísticas de combate otorgadas por tus Piedra de fuego y Piedra de hechizos un 150/300%." },
          { id: "dm_master_demonol", name: "Maestro Demonólogo", icon: "spell_shadow_shadowpact", row: 5, col: 1, max: 5, current: 0, reqId: "dm_unholy_power", desc: "Otorga tanto al brujo como al demonio invocado un efecto mientras ese demonio está activo: Diablillo (1-5% daño y crítico de Fuego), Abisario (2-10% reducción daño físico), Súcubo (1-5% daño y crítico de Sombras), Manáfago (2-10% resistencia mágica), Guardia vil (1-5% todo el daño y 1-5% reducción daño recibido)." },
          { id: "dm_molten_core", name: "Núcleo de Arrabio", icon: "ability_warlock_moltencore", row: 5, col: 2, max: 3, current: 0, desc: "Aumenta la duración de tu Inmolar 3/6/9 s, y tienes un 4/8/12% de probabilidad de ganar el efecto Núcleo de arrabio cuando tu Corrupción inflige daño, potenciando tus siguientes 3 Incinerar o Fuego de alma durante 15 s." },
          { id: "dm_demonic_resil", name: "Temple Demoníaco", icon: "spell_shadow_demonicfortitude", row: 6, col: 0, max: 3, current: 0, desc: "Reduce la probabilidad de que te alcancen golpes críticos con ataques cuerpo a cuerpo y hechizos un 1/2/3% y reduce todo el daño que recibe tu demonio invocado un 5/10/15%." },
          { id: "dm_demonic_empow", name: "Empoderamiento Demon.", icon: "ability_warlock_demonicempowerment", row: 6, col: 1, max: 1, current: 0, reqId: "dm_master_demonol", desc: "Otorga poder temporal al demonio invocado del brujo según el tipo de mascota (celeridad, salud, eliminación de control, crítico o inmunidad a control)." },
          { id: "dm_demonic_know", name: "Conocimiento Demon.", icon: "spell_shadow_improvedvampiricembrace", row: 6, col: 2, max: 3, current: 0, desc: "Aumenta tu daño con hechizos en una cantidad igual al 4/8/12% del aguante más el intelecto total de tu demonio activo." },
          { id: "dm_demonic_tactics", name: "Tácticas Demoníacas", icon: "spell_shadow_demonictactics", row: 7, col: 1, max: 5, current: 0, desc: "Aumenta la probabilidad de golpe crítico cuerpo a cuerpo y con hechizos tuya y de tu demonio invocado un 2/4/6/8/10%." },
          { id: "dm_decimation", name: "Exterminación", icon: "spell_fire_fireball02", row: 7, col: 2, max: 2, current: 0, desc: "Cuando lanzas Descarga de las Sombras, Incinerar o Fuego de alma a un objetivo con o por debajo del 35% de salud, el tiempo de lanzamiento de tu hechizo Fuego de alma se reduce un 20/40% durante 10 s y no cuesta fragmentos de alma." },
          { id: "dm_imp_demonic_tact", name: "Tácticas Demon. Mej.", icon: "ability_warlock_improveddemonictactics", row: 8, col: 0, max: 3, current: 0, reqId: "dm_demonic_tactics", desc: "Aumenta la probabilidad de golpe crítico de tu demonio invocado igual al 10/20/30% de tu probabilidad de golpe crítico." },
          { id: "dm_summon_felguard", name: "Invocar Guardia Vil", icon: "spell_shadow_summonfelguard", row: 8, col: 1, max: 1, current: 0, desc: "Invoca un guardia vil bajo el mando del brujo." },
          { id: "dm_nemesis", name: "Némesis", icon: "spell_shadow_demonicempathy", row: 8, col: 2, max: 3, current: 0, desc: "Reduce el tiempo de reutilización de tus facultades Dominación vil, Empoderamiento demoníaco y Metamorfosis un 10/20/30%." },
          { id: "dm_demonic_pact", name: "Pacto Demoníaco", icon: "spell_shadow_demonictactics", row: 9, col: 1, max: 5, current: 0, desc: "Aumenta tu daño con hechizos un 2/4/6/8/10%, y los golpes críticos de tu mascota aplican el efecto Pacto demoníaco a los miembros de tu grupo o banda, aumentando el poder con hechizos un 2/4/6/8/10% de tu daño con hechizos durante 45 s." },
          { id: "dm_metamorphosis", name: "Metamorfosis", icon: "spell_shadow_demonform", row: 10, col: 1, max: 1, current: 0, desc: "Te transformas en un demonio durante 30 s, aumentando tu armadura un 600%, tu daño un 20%, reduciendo la probabilidad de recibir golpes críticos cuerpo a cuerpo un 6% y la duración de efectos de aturdimiento y frenado un 50%, además de otorgarte facultades demoníacas únicas." }
        ]
      },
      {
        name: "Destrucción",
        bgImage: "Warlockdestro.jpg",
        points: 0,
        talents: [
          { id: "ds_imp_shadow_bolt", name: "Descarga Sombras Mej.", icon: "spell_shadow_shadowbolt", row: 0, col: 1, max: 5, current: 0, desc: "Aumenta el daño infligido por tu hechizo Descarga de las Sombras un 2/4/6/8/10%, y tu Descarga de las Sombras tiene un 20/40/60/80/100% de probabilidad de hacer que el objetivo sea vulnerable al daño con hechizos, aumentando la probabilidad de golpe crítico con hechizos contra ese objetivo un 5% durante 30 s." },
          { id: "ds_bane", name: "Aterrar", icon: "spell_shadow_deathpact", row: 0, col: 2, max: 5, current: 0, desc: "Reduce el tiempo de lanzamiento de tus hechizos Descarga de las Sombras, Caos e Inmolar 0.1/0.2/0.3/0.4/0.5 s y el tiempo de lanzamiento de tu hechizo Fuego de alma 0.4/0.8/1.2/1.6/2 s." },
          { id: "ds_aftermath", name: "Secuelas", icon: "spell_fire_fire", row: 1, col: 0, max: 2, current: 0, desc: "Aumenta el daño periódico de tu Inmolar un 3/6% y otorga a tu Conflagrar un 50/100% de probabilidad de aturdir al objetivo durante 5 s." },
          { id: "ds_molten_skin", name: "Piel de Arrabio", icon: "ability_mage_moltenarmor", row: 1, col: 1, max: 3, current: 0, desc: "Reduce todo el daño recibido un 2/4/6%." },
          { id: "ds_cataclysm", name: "Cataclismo", icon: "spell_fire_windsofwoe", row: 1, col: 2, max: 3, current: 0, desc: "Reduce el coste de maná de tus hechizos de Destrucción un 4/7/10%." },
          { id: "ds_demonic_power", name: "Poder Demoníaco", icon: "spell_fire_firebolt", row: 2, col: 0, max: 2, current: 0, desc: "Reduce el tiempo de lanzamiento del hechizo Descarga de Fuego de tu diablillo 0.25/0.5 s y reduce el tiempo de reutilización de Latigazo de dolor de tu súcubo 3/6 s." },
          { id: "ds_shadowburn", name: "Quemadura de las Sombras", icon: "spell_shadow_scourgebuild", row: 2, col: 1, max: 1, current: 0, desc: "Golpea al instante al objetivo con daño de las Sombras. Si el objetivo muere en los 5 s siguientes a recibir daño de Quemadura de las Sombras y otorga experiencia u honor, el taumaturgo gana un fragmento de alma." },
          { id: "ds_ruin", name: "Ruina", icon: "spell_shadow_shadowwordpain", row: 2, col: 2, max: 5, current: 0, desc: "Aumenta el bonus de daño de golpe crítico de tus hechizos de Destrucción y la Descarga de Fuego de tu diablillo un 20/40/60/80/100%." },
          { id: "ds_intensity", name: "Intensidad", icon: "spell_fire_lavaspawn", row: 3, col: 0, max: 2, current: 0, desc: "Reduce el retroceso sufrido al recibir ataques dañinos mientras lanzas o canalizas cualquier hechizo de Destrucción un 35/70%." },
          { id: "ds_destr_reach", name: "Alcance de Destrucción", icon: "spell_shadow_corpseexplode", row: 3, col: 1, max: 2, current: 0, desc: "Aumenta el alcance de tus hechizos de Destrucción un 10/20% y reduce la amenaza generada por tus hechizos de Destrucción un 10/20%." },
          { id: "ds_imp_searing_pain", name: "Dolor Abrasador Mej.", icon: "spell_fire_soulburn", row: 3, col: 3, max: 3, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tu hechizo Dolor abrasador un 4/7/10%." },
          { id: "ds_backlash", name: "Contragolpe", icon: "spell_fire_playingwithfire", row: 4, col: 0, max: 3, current: 0, desc: "Aumenta tu probabilidad de golpe crítico con hechizos un 1/2/3% adicional y te otorga un 8/16/25% de probabilidad cuando te golpean con un ataque físico de reducir el tiempo de lanzamiento de tu siguiente Descarga de las Sombras o Incinerar un 100%. Dura 8 s." },
          { id: "ds_imp_immolate", name: "Inmolar Mejorado", icon: "spell_fire_immolation", row: 4, col: 1, max: 3, current: 0, desc: "Aumenta el daño infligido por tu hechizo Inmolar un 10/20/30%." },
          { id: "ds_devastation", name: "Devastación", icon: "spell_fire_flameshock", row: 4, col: 2, max: 1, current: 0, reqId: "ds_ruin", desc: "Aumenta la probabilidad de golpe crítico de tus hechizos de Destrucción un 5%." },
          { id: "ds_nether_protect", name: "Protección Abisal", icon: "spell_shadow_netherprotection", row: 5, col: 0, max: 3, current: 0, desc: "Después de ser golpeado por un hechizo tienes un 10/20/30% de probabilidad de ganar Protección abisal, reduciendo todo el daño de esa escuela de magia un 30% durante 8 s." },
          { id: "ds_emberstorm", name: "Tormenta de Brasas", icon: "spell_fire_selfdestruct", row: 5, col: 2, max: 5, current: 0, desc: "Aumenta el daño infligido por tus hechizos de Fuego un 3/6/9/12/15% y reduce el tiempo de lanzamiento de tu hechizo Incinerar 0.05/0.1/0.15/0.2/0.25 s." },
          { id: "ds_conflagrate", name: "Conflagrar", icon: "spell_fire_fireball", row: 6, col: 1, max: 1, current: 0, reqId: "ds_imp_immolate", desc: "Consume un efecto de Inmolar o Llama de las Sombras en el objetivo enemigo para infligir al instante daño igual al 60% de tu Inmolar o Llama de las Sombras, e inflige un 40% adicional durante 6 s." },
          { id: "ds_soul_leech", name: "Succión de Alma", icon: "spell_shadow_soulleech_3", row: 6, col: 2, max: 3, current: 0, desc: "Otorga a tus hechizos Descarga de las Sombras, Llama de las Sombras, Fuego de alma, Quemadura de las Sombras, Incinerar, Descarga de caos y Conflagrar un 10/20/30% de probabilidad de devolverte salud igual al 20% del daño infligido." },
          { id: "ds_pyroclasm", name: "Piroclasma", icon: "spell_fire_volcano", row: 6, col: 3, max: 3, current: 0, desc: "Cuando logras un golpe crítico con Dolor abrasador o Conflagrar, tu daño de Fuego y de las Sombras aumenta un 2/4/6% durante 10 s." },
          { id: "ds_shadow_and_flame", name: "Sombras y Llamas", icon: "spell_shadow_shadowandflame", row: 7, col: 1, max: 5, current: 0, desc: "Tus hechizos Descarga de las Sombras, Llama de las Sombras, Descarga de caos e Incinerar ganan un 4/8/12/16/20% adicional de tus efectos de daño extra." },
          { id: "ds_imp_soul_leech", name: "Succión de Alma Mej.", icon: "ability_warlock_improvedsoulleech", row: 7, col: 2, max: 2, current: 0, reqId: "ds_soul_leech", desc: "Tu efecto Succión de alma también restaura maná igual al 1/2% de tu maná máximo a ti y a tu demonio invocado, y tiene un 50/100% de probabilidad de otorgar Reabastecimiento a hasta 10 miembros del grupo o banda." },
          { id: "ds_backdraft", name: "Explosión de Humo", icon: "ability_warlock_backdraft", row: 8, col: 0, max: 3, current: 0, reqId: "ds_conflagrate", desc: "Cuando lanzas Conflagrar, el tiempo de lanzamiento y el tiempo de reutilización global de tus siguientes tres hechizos de Destrucción se reducen un 10/20/30%. Dura 15 s." },
          { id: "ds_shadowfury", name: "Furia de las Sombras", icon: "spell_shadow_shadowfury", row: 8, col: 1, max: 1, current: 0, desc: "Desata la Furia de las Sombras, infligiendo daño de las Sombras y aturdiendo a todos los enemigos en un radio de 8 m durante 3 s." },
          { id: "ds_emp_imp", name: "Diablillo Potenciado", icon: "ability_warlock_empoweredimp", row: 8, col: 2, max: 3, current: 0, desc: "Aumenta el daño infligido por tu diablillo un 10/20/30%, y todos los golpes críticos de tu diablillo tienen un 33/66/100% de probabilidad de aumentar tu probabilidad de golpe crítico con hechizos para tu siguiente hechizo un 100%. Dura 8 s." },
          { id: "ds_fire_and_brimstone", name: "Fuego y Azufre", icon: "ability_warlock_fireandbrimstone", row: 9, col: 1, max: 5, current: 0, desc: "Aumenta el daño infligido por tus hechizos Incinerar y Descarga de caos a objetivos afectados por tu Inmolar un 2/4/6/8/10% y aumenta la probabilidad de golpe crítico de tu facultad Conflagrar un 5/10/15/20/25%." },
          { id: "ds_chaos_bolt", name: "Descarga de Caos", icon: "ability_warlock_chaosbolt", row: 10, col: 1, max: 1, current: 0, desc: "Envía una descarga de fuego caótico al enemigo, infligiendo daño de Fuego. Descarga de caos no puede ser resistida y atraviesa todos los efectos de absorción." }
        ]
      }
    ]
  },
    druid: {
    name: "Druida",
    color: "#FF7D0A",
    trees: [
      {
        name: "Equilibrio",
        bgImage: "Dudubalance.jpg",
        points: 0,
        talents: [
          { id: "bl_starlight_wrath", name: "Cólera Estelar", icon: "spell_nature_abolishmagic", row: 0, col: 1, max: 5, current: 0, desc: "Reduce el tiempo de lanzamiento de tus hechizos Cólera y Fuego estelar 0.1/0.2/0.3/0.4/0.5 s." },
          { id: "bl_genesis", name: "Génesis", icon: "spell_arcane_arcane03", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta el daño y la sanación realizados por tus efectos de daño en el tiempo y sanación en el tiempo un 1/2/3/4/5%." },
          { id: "bl_moonglow", name: "Resplandor Lunar", icon: "spell_nature_sentinal", row: 1, col: 0, max: 3, current: 0, desc: "Reduce el coste de maná de tus hechizos Fuego lunar, Fuego estelar, Cólera, Toque de sanación, Nutrir, Recrecimiento y Tranquilidad un 3/6/9%." },
          { id: "bl_natures_majesty", name: "Majestad Naturaleza", icon: "inv_staff_01", row: 1, col: 1, max: 2, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tus hechizos Cólera, Fuego estelar, Fuego lunar, Nutrir y Toque de sanación un 2/4%." },
          { id: "bl_imp_moonfire", name: "Fuego Lunar Mej.", icon: "spell_nature_starfall", row: 1, col: 3, max: 2, current: 0, desc: "Aumenta el daño y la probabilidad de golpe crítico de tu hechizo Fuego lunar un 5/10%." },
          { id: "bl_brambles", name: "Zarzales", icon: "spell_nature_thorns", row: 2, col: 0, max: 3, current: 0, desc: "El daño de tus Espinas y Raíces enredadoras aumenta un 25/50/75%, y el daño infligido por tus antárboles aumenta un 5/10/15%. Además, los ataques de tus antárboles y los ataques contra ti mientras tienes Espinas tienen un 5/10/15% de probabilidad de aturdir al objetivo durante 3 s." },
          { id: "bl_natures_grace", name: "Gracia de la Naturaleza", icon: "spell_nature_naturesblessing", row: 2, col: 1, max: 3, current: 0, reqId: "bl_natures_majesty", desc: "Todos los golpes críticos no periódicos con hechizos tienen un 33/66/100% de probabilidad de otorgarte una bendición de la naturaleza, aumentando tu velocidad de lanzamiento de hechizos un 20% durante 3 s." },
          { id: "bl_natures_splendor", name: "Esplendor Naturaleza", icon: "spell_nature_natureguardian", row: 2, col: 2, max: 1, current: 0, reqId: "bl_natures_majesty", desc: "Aumenta la duración de tus hechizos Fuego lunar y Rejuvenecimiento 3 s, de Recrecimiento 6 s, y de Enjambre de insectos y Flor de vida 2 s." },
          { id: "bl_natures_reach", name: "Alcance Naturaleza", icon: "spell_nature_naturetouchgrow", row: 2, col: 3, max: 2, current: 0, desc: "Aumenta el alcance de tus hechizos de Equilibrio y de tu facultad Fuego feérico (feral) un 10/20% y reduce la amenaza generada por tus hechizos de Equilibrio un 15/30%." },
          { id: "bl_vengeance", name: "Venganza", icon: "spell_nature_purge", row: 3, col: 1, max: 5, current: 0, desc: "Aumenta el bonus de daño de golpe crítico de tus hechizos Fuego estelar, Lluvia de estrellas, Fuego lunar y Cólera un 20/40/60/80/100%." },
          { id: "bl_celestial_focus", name: "Enfoque Celestial", icon: "spell_arcane_starfire", row: 3, col: 2, max: 3, current: 0, desc: "Reduce el retroceso sufrido al recibir ataques dañinos mientras lanzas Fuego estelar, Hibernar y Ciclón un 23/46/70% y aumenta tu celeridad total con hechizos un 1/2/3%." },
          { id: "bl_lunar_guidance", name: "Guía Lunar", icon: "ability_druid_lunarguidance", row: 4, col: 0, max: 3, current: 0, desc: "Aumenta tu poder con hechizos en un 4/8/12% de tu intelecto total." },
          { id: "bl_insect_swarm", name: "Enjambre de Insectos", icon: "spell_nature_insectswarm", row: 4, col: 1, max: 1, current: 0, desc: "El objetivo enemigo es atacado por un enjambre de insectos que reduce su probabilidad de golpear con ataques cuerpo a cuerpo y a distancia un 3% e inflige daño de Naturaleza durante 12 s." },
          { id: "bl_imp_insect_swarm", name: "Enjambre Insectos Mej.", icon: "spell_nature_insectswarm", row: 4, col: 2, max: 3, current: 0, reqId: "bl_insect_swarm", desc: "Aumenta el daño infligido por tu hechizo Cólera a objetivos afectados por tu Enjambre de insectos un 1/2/3%, y aumenta la probabilidad de golpe crítico de tu hechizo Fuego estelar un 1/2/3% en objetivos afectados por tu Fuego lunar." },
          { id: "bl_dreamstate", name: "Estado Onírico", icon: "ability_druid_dreamstate", row: 5, col: 0, max: 3, current: 0, desc: "Regenera maná igual al 4/7/10% de tu intelecto cada 5 s, incluso mientras lanzas hechizos." },
          { id: "bl_moonfury", name: "Furia Lunar", icon: "spell_nature_moonglow", row: 5, col: 1, max: 3, current: 0, desc: "Aumenta el daño infligido por tus hechizos Fuego estelar, Fuego lunar y Cólera un 3/6/10%." },
          { id: "bl_balance_power", name: "Equilibrio de Poder", icon: "ability_druid_balanceofpower", row: 5, col: 2, max: 2, current: 0, desc: "Aumenta tu probabilidad de golpear con todos los hechizos un 2/4% y reduce todo el daño mágico recibido un 3/6%." },
          { id: "bl_moonkin_form", name: "Forma de Lechúcico", icon: "spell_nature_forceofnature", row: 6, col: 1, max: 1, current: 0, desc: "Adopta la Forma de lechúcico, aumentando el daño Arcano y de Naturaleza un 10%, aumentando la contribución de armadura de objetos un 370% y otorgando un 5% de probabilidad de golpe crítico con hechizos a los miembros del grupo y banda en un radio de 100 m." },
          { id: "bl_imp_moonkin", name: "Forma Lechúcico Mej.", icon: "ability_druid_improvedmoonkinform", row: 6, col: 2, max: 3, current: 0, reqId: "bl_moonkin_form", desc: "Tu Aura de lechúcico también hace que los objetivos afectados ganen un 1/2/3% de celeridad y ganas poder con hechizos igual al 10/20/30% de tu espíritu." },
          { id: "bl_imp_faerie_fire", name: "Fuego Feérico Mej.", icon: "spell_nature_faeriefire", row: 6, col: 3, max: 3, current: 0, desc: "Tu hechizo Fuego feérico también aumenta la probabilidad de que el objetivo sea golpeado por ataques con hechizos un 1/2/3%, y aumenta la probabilidad de golpe crítico de tus hechizos de daño un 1/2/3% en objetivos afectados por Fuego feérico." },
          { id: "bl_owlkin_frenzy", name: "Frenesí de Lechúcico", icon: "ability_druid_owlkinfrenzy", row: 7, col: 0, max: 3, current: 0, reqId: "bl_moonkin_form", desc: "Los ataques realizados contra ti mientras estás en Forma de lechúcico tienen un 5/10/15% de probabilidad de enfurecerte, aumentando todo el daño que infliges un 10%, haciéndote inmune a interrupciones al lanzar hechizos y restaurando un 2% de maná base cada 2 s. Dura 10 s." },
          { id: "bl_wrath_cenarius", name: "Cólera de Cenarius", icon: "ability_druid_twilightswrath", row: 7, col: 2, max: 5, current: 0, desc: "Tu hechizo Fuego estelar gana un 4/8/12/16/20% adicional y tu Cólera gana un 2/4/6/8/10% adicional de tus efectos de daño extra." },
          { id: "bl_eclipse", name: "Eclipse", icon: "ability_druid_eclipse", row: 8, col: 0, max: 3, current: 0, desc: "Cuando logras un golpe crítico con Fuego estelar, tienes un 33/66/100% de probabilidad de aumentar el daño infligido por Cólera un 40%. Cuando logras un golpe crítico con Cólera, tienes un 20/40/60% de probabilidad de aumentar tu probabilidad de crítico con Fuego estelar un 40%. Cada efecto dura 15 s y tiene 30 s de reutilización." },
          { id: "bl_typhoon", name: "Tifón", icon: "ability_druid_typhoon", row: 8, col: 1, max: 1, current: 0, reqId: "bl_moonkin_form", desc: "Invocas un violento Tifón que inflige daño de Naturaleza a los objetivos frente al taumaturgo en un radio de 30 m, repeliéndolos y aturdiéndolos durante 6 s." },
          { id: "bl_force_nature", name: "Fuerza de la Naturaleza", icon: "ability_druid_forceofnature", row: 8, col: 2, max: 1, current: 0, desc: "Invoca 3 antárboles para que luchen por el taumaturgo durante 30 s." },
          { id: "bl_gale_winds", name: "Vientos Alisios", icon: "ability_druid_galewinds", row: 8, col: 3, max: 2, current: 0, desc: "Aumenta el daño infligido por tus hechizos Huracán y Tifón un 15/30% y aumenta el alcance de tu hechizo Ciclón 2/4 m." },
          { id: "bl_earth_moon", name: "Tierra y Luna", icon: "ability_druid_earthandsky", row: 9, col: 1, max: 3, current: 0, desc: "Tus hechizos Cólera y Fuego estelar tienen un 100% de probabilidad de aplicar el efecto Tierra y Luna, aumentando el daño mágico recibido por el objetivo un 4/9/13% durante 12 s. También aumenta tu daño con hechizos un 2/4/6%." },
          { id: "bl_starfall", name: "Lluvia de Estrellas", icon: "ability_druid_starfall", row: 10, col: 1, max: 1, current: 0, desc: "Invocas una lluvia de estrellas que caen del cielo sobre todos los objetivos en un radio de 30 m del taumaturgo, infligiendo daño Arcano a cada uno y a todos los enemigos cercanos en un radio de 5 m. Dura 10 s." }
        ]
      },
      {
        name: "Combate Feral",
        bgImage: "Duduferal.jpg",
        points: 0,
        talents: [
          { id: "fl_ferocity", name: "Ferocidad", icon: "ability_hunter_pet_hyena", row: 0, col: 1, max: 5, current: 0, desc: "Reduce el coste de tus facultades Flagelo, Zarpa, Arañazo y Destrozar en 1/2/3/4/5 p. de ira o energía." },
          { id: "fl_feral_aggression", name: "Agresión Feral", icon: "ability_druid_demoralizingroar", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta la reducción de poder de ataque de tu Rugido desmoralizador un 8/16/24/32/40% y aumenta el daño infligido por tu Mordedura feroz un 3/6/9/12/15%." },
          { id: "fl_feral_instinct", name: "Instinto Feral", icon: "ability_ambush", row: 1, col: 0, max: 3, current: 0, desc: "Aumenta el daño infligido por tu facultad Flagelo (felino) un 10/20/30% y reduce la probabilidad de que los enemigos te detecten mientras estás en Acechar." },
          { id: "fl_savage_fury", name: "Furia Salvaje", icon: "ability_druid_ravage", row: 1, col: 1, max: 2, current: 0, desc: "Aumenta el daño infligido por tus facultades Zarpa, Arañazo, Destrozar (felino), Destrozar (oso) y Magullar un 10/20%." },
          { id: "fl_thick_hide", name: "Pellejo Grueso", icon: "inv_misc_pelt_bear_03", row: 1, col: 2, max: 3, current: 0, desc: "Aumenta tu contribución de armadura de objetos de tela y cuero un 4/7/10%." },
          { id: "fl_feral_swiftness", name: "Presteza Feral", icon: "spell_nature_spiritwolf", row: 2, col: 0, max: 2, current: 0, desc: "Aumenta tu velocidad de movimiento un 15/30% en Forma felina y aumenta tu probabilidad de esquivar mientras estás en Forma felina, Forma de oso y Forma de oso temible un 2/4%." },
          { id: "fl_survival_instincts", name: "Instintos Supervivencia", icon: "ability_druid_tigersroar", row: 2, col: 1, max: 1, current: 0, desc: "Cuando se activa, esta facultad te otorga temporalmente un 30% de tu salud máxima durante 20 s mientras estás en Forma de oso, Forma felina o Forma de oso temible. Al expirar el efecto, la salud se pierde." },
          { id: "fl_sharpened_claws", name: "Garras Afiladas", icon: "inv_misc_monsterclaw_04", row: 2, col: 2, max: 3, current: 0, desc: "Aumenta tu probabilidad de golpe crítico mientras estás en Forma de oso, Forma de oso temible o Forma felina un 2/4/6%." },
          { id: "fl_shredding_attacks", name: "Ataques Trituradores", icon: "spell_shadow_vampiricaura", row: 3, col: 0, max: 2, current: 0, desc: "Reduce el coste de energía de tu facultad Triturar en 9/18 p. y el coste de ira de tu facultad Lacerar en 1/2 p." },
          { id: "fl_predatory_strikes", name: "Golpes Depredadores", icon: "ability_hunter_pet_cat", row: 3, col: 1, max: 3, current: 0, desc: "Aumenta tu poder de ataque cuerpo a cuerpo en Forma felina, Forma de oso, Forma de oso temible y Forma de lechúcico en un 50/100/150% de tu nivel y un 7/13/20% de cualquier poder de ataque en tu arma equipada." },
          { id: "fl_primal_fury", name: "Furia Primigenia", icon: "ability_racial_cannibalize", row: 3, col: 2, max: 2, current: 0, reqId: "fl_sharpened_claws", desc: "Te otorga un 50/100% de probabilidad de ganar 5 p. de ira adicional cada vez que logras un golpe crítico en Forma de oso o Forma de oso temible, y tus golpes críticos con facultades que añaden puntos de combo en Forma felina tienen un 50/100% de probabilidad de añadir un punto de combo adicional." },
          { id: "fl_primal_precision", name: "Precisión Primigenia", icon: "ability_druid_primalprecision", row: 3, col: 3, max: 2, current: 0, reqId: "fl_sharpened_claws", desc: "Aumenta tu pericia en 5/10 p. y te devuelve un 40/80% del coste de energía de un remate si falla." },
          { id: "fl_brutal_impact", name: "Impacto Brutal", icon: "ability_druid_bash", row: 4, col: 0, max: 2, current: 0, desc: "Aumenta la duración de aturdimiento de tus facultades Azote y Abalanzarse 0.5/1 s y reduce el tiempo de reutilización de Azote 15/30 s." },
          { id: "fl_feral_charge", name: "Carga Feral", icon: "ability_hunter_pet_bear", row: 4, col: 2, max: 1, current: 0, desc: "Te enseña Carga feral (oso) y Carga feral (felino)." },
          { id: "fl_nurturing_instinct", name: "Instinto de Crianza", icon: "ability_druid_healinginstincts", row: 4, col: 3, max: 2, current: 0, desc: "Aumenta tus hechizos de sanación en una cantidad igual al 35/70% de tu agilidad y aumenta la sanación realizada sobre ti mientras estás en Forma felina un 10/20%." },
          { id: "fl_natural_reaction", name: "Reacción Natural", icon: "ability_bullrush", row: 5, col: 0, max: 3, current: 0, desc: "Aumenta tu probabilidad de esquivar mientras estás en Forma de oso o Forma de oso temible un 2/4/6% y regeneras 1/2/3 p. de ira cada vez que esquivas mientras estás en Forma de oso o Forma de oso temible." },
          { id: "fl_heart_wild", name: "Corazón de lo Salvaje", icon: "spell_holy_blessingofagility", row: 5, col: 1, max: 5, current: 0, reqId: "fl_predatory_strikes", desc: "Aumenta tu intelecto un 4/8/12/16/20%. Además, mientras estás en Forma de oso o Forma de oso temible tu aguante aumenta un 2/4/6/8/10% y mientras estás en Forma felina tu poder de ataque aumenta un 2/4/6/8/10%." },
          { id: "fl_survival_fittest", name: "Supervivencia del Más Fuerte", icon: "ability_druid_enrage", row: 5, col: 2, max: 3, current: 0, desc: "Aumenta todos los atributos un 2/4/6%, reduce la probabilidad de que te alcancen golpes críticos cuerpo a cuerpo un 2/4/6% y aumenta tu contribución de armadura de objetos de tela y cuero en Forma de oso y Forma de oso temible un 11/22/33%." },
          { id: "fl_leader_pack", name: "Líder de la Manada", icon: "spell_nature_unyeildingstamina", row: 6, col: 1, max: 1, current: 0, desc: "Mientras estás en Forma felina, Forma de oso o Forma de oso temible, el Líder de la manada aumenta la probabilidad de golpe crítico cuerpo a cuerpo y a distancia de todos los miembros del grupo y banda en un radio de 100 m un 5%." },
          { id: "fl_imp_leader_pack", name: "Líder Manada Mej.", icon: "spell_nature_unyeildingstamina", row: 6, col: 2, max: 2, current: 0, reqId: "fl_leader_pack", desc: "Tu efecto Líder de la manada también hace que los objetivos afectados se sanen un 2/4% de su salud total cuando logran un golpe crítico cuerpo a cuerpo o a distancia (6 s de reutilización) y te otorga un 4/8% de tu maná máximo." },
          { id: "fl_primal_tenacity", name: "Tenacidad Primigenia", icon: "ability_druid_primaltenacity", row: 6, col: 3, max: 3, current: 0, desc: "Reduce la duración de los efectos de Miedo un 10/20/30% y reduce todo el daño recibido mientras estás aturdido un 10/20/30%." },
          { id: "fl_protector_pack", name: "Protector de la Manada", icon: "ability_druid_challangingroar", row: 7, col: 0, max: 3, current: 0, reqId: "fl_leader_pack", desc: "Aumenta tu poder de ataque un 2/4/6% y reduce el daño que recibes un 4/8/12% mientras estás en Forma de oso o Forma de oso temible." },
          { id: "fl_predatory_instincts", name: "Instintos Depredadores", icon: "ability_druid_predatoryinstincts", row: 7, col: 2, max: 3, current: 0, desc: "Mientras estás en Forma felina aumenta tu daño de golpes críticos cuerpo a cuerpo un 3/7/10% y reduce el daño recibido por ataques de área de efecto un 10/20/30%." },
          { id: "fl_infected_wounds", name: "Heridas Infectadas", icon: "ability_druid_infectedwound", row: 7, col: 3, max: 3, current: 0, desc: "Tus facultades Triturar, Magullar y Destrozar provocan una Herida infectada en el objetivo, reduciendo su velocidad de movimiento un 16/34/50% y su velocidad de ataque un 6/14/20% durante 12 s." },
          { id: "fl_king_jungle", name: "Rey de la Selva", icon: "ability_druid_kingofthejungle", row: 8, col: 0, max: 3, current: 0, desc: "Mientras estás enfurecido en Forma de oso o Forma de oso temible, tu daño aumenta un 5/10/15%, y tu facultad Furia del tigre también te otorga al instante 20/40/60 p. de energía. Además, el coste de maná de Forma de oso, Forma felina y Forma de oso temible se reduce un 20/40/60%." },
          { id: "fl_mangle", name: "Destrozar", icon: "ability_druid_mangle2", row: 8, col: 1, max: 1, current: 0, reqId: "fl_leader_pack", desc: "Destroza al objetivo infligiendo daño y haciendo que el objetivo reciba un 30% más de daño de efectos de sangrado y Triturar durante 1 min. Se puede usar en Forma felina o Forma de oso temible." },
          { id: "fl_imp_mangle", name: "Destrozar Mejorado", icon: "ability_druid_mangle2", row: 8, col: 2, max: 3, current: 0, reqId: "fl_mangle", desc: "Reduce el tiempo de reutilización de tu facultad Destrozar (oso) 0.5/1/1.5 s y reduce el coste de energía de tu facultad Destrozar (felino) en 2/4/6 p." },
          { id: "fl_rend_and_tear", name: "Desgarrar y Destrozar", icon: "ability_druid_primalagression", row: 9, col: 1, max: 5, current: 0, desc: "Aumenta el daño infligido por tus facultades Magullar y Triturar sobre objetivos sangrantes un 4/8/12/16/20%, y aumenta la probabilidad de golpe crítico de tu facultad Mordedura feroz sobre objetivos sangrantes un 5/10/15/20/25%." },
          { id: "fl_primal_gore", name: "Cornada Primigenia", icon: "ability_druid_rake", row: 9, col: 2, max: 1, current: 0, reqId: "fl_rend_and_tear", desc: "Otorga al daño periódico de tus facultades Lacerar y Destripar la capacidad de lograr golpes críticos." },
          { id: "fl_berserk", name: "Rabia", icon: "ability_druid_berserk", row: 10, col: 1, max: 1, current: 0, desc: "Cuando se activa, esta facultad hace que tu facultad Destrozar (oso) golpee a hasta 3 objetivos y no tenga tiempo de reutilización, y reduce el coste de energía de todas tus facultades en Forma felina un 50%. Dura 15 s. También elimina y te hace inmune al Miedo durante su duración." }
        ]
      },
      {
        name: "Restauración",
        bgImage: "Duduresto.jpg",
        points: 0,
        talents: [
          { id: "rs_imp_mark_wild", name: "Marca Salvaje Mej.", icon: "spell_nature_regeneration", row: 0, col: 0, max: 2, current: 0, desc: "Aumenta los efectos de tus hechizos Marca de lo Salvaje y Don de lo Salvaje un 20/40% y aumenta todos tus atributos un 1/2%." },
          { id: "rs_natures_focus", name: "Foco de la Naturaleza", icon: "spell_nature_healingwavegreater", row: 0, col: 1, max: 3, current: 0, desc: "Reduce el retroceso sufrido al recibir ataques dañinos mientras lanzas Toque de sanación, Cólera, Raíces enredadoras, Ciclón, Nutrir, Recrecimiento y Tranquilidad un 23/46/70%." },
          { id: "rs_furor", name: "Furor", icon: "spell_holy_blessingofstamina", row: 0, col: 2, max: 5, current: 0, desc: "Te otorga un 20/40/60/80/100% de probabilidad de ganar 10 p. de ira cuando cambias a Forma de oso o Forma de oso temible, conservas hasta 20/40/60/80/100 p. de energía cuando cambias a Forma felina y aumenta tu intelecto total mientras estás en Forma de lechúcico un 2/4/6/8/10%." },
          { id: "rs_naturalist", name: "Naturalista", icon: "spell_nature_healingtouch", row: 1, col: 0, max: 5, current: 0, desc: "Reduce el tiempo de lanzamiento de tu hechizo Toque de sanación 0.1/0.2/0.3/0.4/0.5 s y aumenta el daño físico que infliges en todas las formas un 2/4/6/8/10%." },
          { id: "rs_subtlety", name: "Sutileza", icon: "ability_eyeoftheowl", row: 1, col: 1, max: 3, current: 0, desc: "Reduce la amenaza generada por tus hechizos de Restauración un 10/20/30% y reduce la probabilidad de que tus hechizos sean disipados un 10/20/30%." },
          { id: "rs_natural_shapeshifter", name: "Cambiapieles Natural", icon: "spell_nature_wispsplode", row: 1, col: 2, max: 3, current: 0, desc: "Reduce el coste de maná de todos los cambios de forma un 10/20/30%." },
          { id: "rs_intensity", name: "Intensidad", icon: "spell_frost_windwalkon", row: 2, col: 0, max: 3, current: 0, desc: "Permite que un 17/33/50% de tu regeneración de maná continúe mientras lanzas hechizos y hace que tu facultad Enfurecer genere al instante 4/7/10 p. de ira." },
          { id: "rs_omen_clarity", name: "Augurio de Claridad", icon: "spell_nature_crystalball", row: 2, col: 1, max: 1, current: 0, desc: "Cada uno de los ataques cuerpo a cuerpo, hechizos de daño y hechizos de sanación del druida tiene probabilidad de hacer que el taumaturgo entre en estado de Lanzamiento libre, reduciendo el coste de maná, ira o energía de tu siguiente facultad ofensiva o de sanación un 100%." },
          { id: "rs_master_shapeshifter", name: "Maestro Cambiapieles", icon: "ability_druid_mastershapeshifter", row: 2, col: 2, max: 2, current: 0, reqId: "rs_natural_shapeshifter", desc: "Otorga un efecto que dura mientras el druida está dentro de la forma respectiva: Oso (2/4% daño físico), Felino (2/4% crítico), Lechúcico (2/4% daño mágico), Árbol de vida (2/4% sanación)." },
          { id: "rs_tranquil_spirit", name: "Espíritu Tranquilo", icon: "spell_holy_elunesgrace", row: 3, col: 1, max: 5, current: 0, desc: "Reduce el coste de maná de tus hechizos Toque de sanación, Nutrir y Tranquilidad un 2/4/6/8/10%." },
          { id: "rs_imp_rejuv", name: "Rejuvenecimiento Mej.", icon: "spell_nature_rejuvenation", row: 3, col: 2, max: 3, current: 0, desc: "Aumenta el efecto de tu hechizo Rejuvenecimiento un 5/10/15%." },
          { id: "rs_natures_swiftness", name: "Presteza de la Naturaleza", icon: "spell_nature_ravenform", row: 4, col: 0, max: 1, current: 0, reqId: "rs_intensity", desc: "Cuando se activa, tu siguiente hechizo de Naturaleza con un tiempo de lanzamiento base inferior a 10 s se convierte en un hechizo instantáneo." },
          { id: "rs_gift_nature", name: "Don de la Naturaleza", icon: "spell_nature_protectionformnature", row: 4, col: 1, max: 5, current: 0, desc: "Aumenta el efecto de todos los hechizos de sanación un 2/4/6/8/10%." },
          { id: "rs_imp_tranquility", name: "Tranquilidad Mejorada", icon: "spell_nature_tranquility", row: 4, col: 3, max: 2, current: 0, desc: "Reduce la amenaza generada por Tranquilidad un 50/100% y reduce su tiempo de reutilización un 30/60%." },
          { id: "rs_emp_touch", name: "Toque Potenciado", icon: "ability_druid_empoweredtouch", row: 5, col: 0, max: 2, current: 0, desc: "Tu hechizo Toque de sanación gana un 20/40% adicional y tu hechizo Nutrir gana un 10/20% adicional de tus efectos de sanación extra." },
          { id: "rs_natures_bounty", name: "Generosidad Naturaleza", icon: "spell_nature_resistnature", row: 5, col: 2, max: 5, current: 0, reqId: "rs_imp_rejuv", desc: "Aumenta la probabilidad de efecto crítico de tus hechizos Recrecimiento y Nutrir un 5/10/15/20/25%." },
          { id: "rs_living_spirit", name: "Espíritu Viviente", icon: "spell_nature_giftofthewaterspirit", row: 6, col: 0, max: 3, current: 0, desc: "Aumenta tu espíritu total un 5/10/15%." },
          { id: "rs_swiftmend", name: "Alivio Presto", icon: "inv_relics_idolofrejuvenation", row: 6, col: 1, max: 1, current: 0, reqId: "rs_gift_nature", desc: "Consume un efecto de Rejuvenecimiento o Recrecimiento en un objetivo amistoso para sanarlo al instante por una cantidad igual a 12 s de Rejuvenecimiento o 18 s de Recrecimiento." },
          { id: "rs_natural_perfection", name: "Perfección Natural", icon: "ability_druid_naturalperfection", row: 6, col: 2, max: 3, current: 0, desc: "Tu probabilidad de efecto crítico con todos los hechizos aumenta un 1/2/3%, y los golpes críticos recibidos te otorgan el efecto Perfección natural, reduciendo todo el daño recibido un 2/3/4%. Se acumula hasta 3 veces. Dura 8 s." },
          { id: "rs_emp_rejuv", name: "Rejuvenecimiento Pot.", icon: "ability_druid_empoweredrejuvination", row: 7, col: 1, max: 5, current: 0, desc: "La bonificación de tus efectos de sanación aplicada a tus efectos de sanación en el tiempo aumenta un 4/8/12/16/20%." },
          { id: "rs_living_seed", name: "Semilla Viviente", icon: "ability_druid_giftoftheearthmother", row: 7, col: 2, max: 3, current: 0, desc: "Cuando logras una sanación crítica con tus hechizos Alivio presto, Recrecimiento, Nutrir o Toque de sanación, plantas una Semilla viviente en el objetivo por un 10/20/30% de la cantidad sanada. La Semilla viviente florecerá la próxima vez que el objetivo sea atacado. Dura 15 s." },
          { id: "rs_revitalize", name: "Revitalizar", icon: "ability_druid_replenish", row: 8, col: 0, max: 3, current: 0, desc: "Tus efectos periódicos de Rejuvenecimiento y Crecimiento salvaje tienen un 5/10/15% de probabilidad de restaurar 8 p. de energía, 4 p. de ira, un 1% de maná o 16 p. de poder rúnico por pulso." },
          { id: "rs_tree_of_life", name: "Árbol de Vida", icon: "ability_druid_treeoflife", row: 8, col: 1, max: 1, current: 0, reqId: "rs_emp_rejuv", desc: "Reduce el coste de maná de tus hechizos de sanación en el tiempo un 20% y te transforma en un Árbol de vida, aumentando la sanación recibida por todos los miembros del grupo y banda en un radio de 100 m un 6%, aumentando tu armadura un 200% y aumentando tu sanación en un 15% de tu espíritu." },
          { id: "rs_imp_tree_of_life", name: "Árbol de Vida Mej.", icon: "ability_druid_improvedtreeoflife", row: 8, col: 2, max: 3, current: 0, reqId: "rs_tree_of_life", desc: "Aumenta tu armadura mientras estás en Forma de árbol de vida un 67/133/200%, y aumenta tu poder con hechizos en un 5/10/15% de tu espíritu mientras estás en Forma de árbol de vida." },
          { id: "rs_imp_barkskin", name: "Piel de Corteza Mej.", icon: "spell_nature_stoneclawtotem", row: 9, col: 0, max: 2, current: 0, desc: "Otorga un 80/160% de armadura adicional mientras estás en Forma de viaje o sin forma, reduce el daño recibido mientras estás en Forma de oso temible un 1/2% y reduce el tiempo de reutilización de tu Piel de corteza 3/6 s y le otorga un 35/70% de resistencia adicional a efectos de disipación." },
          { id: "rs_gift_earthmother", name: "Don de la Madre Tierra", icon: "ability_druid_manatree", row: 9, col: 2, max: 5, current: 0, desc: "Aumenta tu celeridad total con hechizos un 2/4/6/8/10% y reduce el tiempo de reutilización base de tu hechizo Flor de vida un 2/4/6/8/10%." },
          { id: "rs_wild_growth", name: "Crecimiento Salvaje", icon: "ability_druid_flourish", row: 10, col: 1, max: 1, current: 0, reqId: "rs_tree_of_life", desc: "Sana a hasta 5 miembros del grupo o banda amistosos en un radio de 15 m alrededor del objetivo durante 7 s. La cantidad sanada se aplica rápidamente al principio y disminuye lentamente a medida que Crecimiento salvaje alcanza su duración completa." }
        ]
      }
    ]
  }
  };
let selectedGlyphs = {
  major: ["", "", ""],
  minor: ["", "", ""]
};

const CLASS_GLYPHS = {
  paladin: {
    major: [
      { id: "g_p_judg", name: "Glifo de Sentencia", desc: "Tus Sentencias infligen un 10% más de daño." },
      { id: "g_p_div_storm", name: "Glifo de Tormenta Divina", desc: "Tu Tormenta divina sana a ti y a tus aliados un 15% adicional." },
      { id: "g_p_consec", name: "Glifo de Consagración", desc: "Aumenta la duración y el tiempo de reutilización de Consagración 2 s." },
      { id: "g_p_exorcism", name: "Glifo de Exorcismo", desc: "Aumenta el daño infligido por Exorcismo un 20%." },
      { id: "g_p_seal_veng", name: "Glifo de Sello de Venganza", desc: "Tus Sellos de Venganza o Corrupción otorgan 10 p. de pericia mientras están activos." },
      { id: "g_p_holy_light", name: "Glifo de Luz Sagrada", desc: "Tu Luz Sagrada sana a hasta 5 objetivos amistosos en un radio de 8 m por un 10% de la cantidad sanada." },
      { id: "g_p_beacon", name: "Glifo de Señal de la Luz", desc: "Aumenta la duración de Señal de la Luz 30 s." },
      { id: "g_p_holy_shock", name: "Glifo de Choque Sagrado", desc: "Reduce el tiempo de reutilización de Choque Sagrado 1 s." },
      { id: "g_p_div_plea", name: "Glifo de Súplica Divina", desc: "Mientras Súplica divina está activa, recibes un 3% menos de daño de todas las fuentes." },
      { id: "g_p_right_def", name: "Glifo de Defensa Honrada", desc: "Aumenta un 8% la probabilidad de que Defensa honrada y Mano de expiación funcionen con éxito." },
      { id: "g_p_hammer_right", name: "Glifo de Martillo del Honrado", desc: "Tu Martillo del honrado golpea a 1 objetivo adicional." },
      { id: "g_p_aveng_shield", name: "Glifo de Escudo de Vengador", desc: "Tu Escudo de vengador golpea 2 objetivos menos pero inflige un 100% más de daño." }
    ],
    minor: [
      { id: "gm_p_sense", name: "Glifo de Captar No-muertos", desc: "El daño contra no-muertos aumenta un 1% mientras tu facultad Captar no-muertos está activa." },
      { id: "gm_p_lay", name: "Glifo de Imposición de Manos", desc: "Reduce el tiempo de reutilización de tu hechizo Imposición de manos 5 min." },
      { id: "gm_p_bow", name: "Glifo de Bendición de Sabiduría", desc: "Aumenta la duración de tu Bendición de sabiduría 20 min cuando se lanza sobre ti mismo." },
      { id: "gm_p_bom", name: "Glifo de Bendición de Poderío", desc: "Aumenta la duración de tu Bendición de poderío 20 min cuando se lanza sobre ti mismo." },
      { id: "gm_p_kings", name: "Glifo de Bendición de Reyes", desc: "Reduce el coste de maná de tus hechizos Bendición de reyes y Bendición de reyes superior un 50%." }
    ]
  },
  warrior: {
    major: [
      { id: "g_w_mortal", name: "Glifo de Golpe Mortal", desc: "Aumenta el daño de tu facultad Golpe mortal un 10%." },
      { id: "g_w_rend", name: "Glifo de Desgarrar", desc: "Aumenta la duración de tu facultad Desgarrar 6 s." },
      { id: "g_w_bladestorm", name: "Glifo de Filotormenta", desc: "Reduce el tiempo de reutilización de Filotormenta 15 s." },
      { id: "g_w_whirlwind", name: "Glifo de Torbellino", desc: "Reduce el tiempo de reutilización de Torbellino 2 s." },
      { id: "g_w_heroic", name: "Glifo de Golpe Heroico", desc: "Ganas 10 p. de ira cuando asestas un golpe crítico con Golpe heroico." },
      { id: "g_w_exec", name: "Glifo de Ejecutar", desc: "Tu facultad Ejecutar inflige daño como si tuvieras 10 p. de ira adicionales." },
      { id: "g_w_shield_wall", name: "Glifo de Muro de Escudo", desc: "Reduce el tiempo de reutilización de Muro de escudo 2 min, pero reduce daño un 40% en lugar de 60%." },
      { id: "g_w_blocking", name: "Glifo de Bloquear", desc: "Aumenta tu valor de bloqueo un 10% durante 10 s tras usar Embate con escudo." },
      { id: "g_w_last_stand", name: "Glifo de Última Carga", desc: "Reduce el tiempo de reutilización de tu facultad Última carga 1 min." }
    ],
    minor: [
      { id: "gm_w_battle", name: "Glifo de Batalla", desc: "Aumenta la duración y el área de efecto de tu Grito de batalla 2 min y un 50%." },
      { id: "gm_w_bloodrage", name: "Glifo de Ira Sangrienta", desc: "Reduce el coste de salud de tu facultad Ira sangrienta un 100%." },
      { id: "gm_w_charge", name: "Glifo de Cargar", desc: "Aumenta el alcance de tu facultad Cargar 5 m." },
      { id: "gm_w_command", name: "Glifo de Orden", desc: "Aumenta la duración y el área de efecto de tu Grito de orden 2 min y un 50%." }
    ]
  },
  
    hunter: {
    major: [
      { id: "g_h_steady", name: "Glifo de Disparo Firme", desc: "Aumenta el daño infligido por Disparo Firme un 10% cuando tu objetivo está afectado por Picadura de serpiente." },
      { id: "g_h_serpent", name: "Glifo de Picadura de Serpiente", desc: "Aumenta la duración de tu Picadura de serpiente 6 s." },
      { id: "g_h_kill_shot", name: "Glifo de Disparo Mortal", desc: "Reduce el tiempo de reutilización de Disparo mortal 6 s." },
      { id: "g_h_aimed", name: "Glifo de Disparo de Puntería", desc: "Reduce el tiempo de reutilización de Disparo de puntería 2 s." },
      { id: "g_h_chimera", name: "Glifo de Disparo de Quimera", desc: "Reduce el tiempo de reutilización de Disparo de quimera 1 s." },
      { id: "g_h_explosive", name: "Glifo de Disparo Explosivo", desc: "Aumenta la probabilidad de golpe crítico de Disparo explosivo un 4%." },
      { id: "g_h_bestial", name: "Glifo de Cólera de las Bestias", desc: "Reduce el tiempo de reutilización de Cólera de las bestias 20 s." },
      { id: "g_h_hawk", name: "Glifo del Halcón", desc: "Aumenta el bonus de velocidad de ataque de Aspecto del halcón mejorado un 6% adicional." },
      { id: "g_h_trap_exp", name: "Glifo de Trampa Explosiva", desc: "El daño periódico de tu Trampa explosiva ahora puede asestar golpes críticos." }
    ],
    minor: [
      { id: "gm_h_feign", name: "Glifo de Fingir Muerte", desc: "Reduce el tiempo de reutilización de Fingir muerte 5 s." },
      { id: "gm_h_mend", name: "Glifo de Aliviar Mascota", desc: "Tu hechizo Aliviar mascota aumenta ligeramente la felicidad de tu mascota." },
      { id: "gm_h_revive", name: "Glifo de Revivir Mascota", desc: "Reduce el retraso sufrido al recibir daño mientras lanzas Revivir mascota un 100%." },
      { id: "gm_h_pack", name: "Glifo de Manada", desc: "Aumenta el alcance de tu Aspecto de la manada 15 m." }
    ]
  },

  rogue: {
    major: [
      { id: "g_r_sinister", name: "Glifo de Golpe Siniestro", desc: "Tus golpes críticos con Golpe siniestro tienen un 50% de probabilidad de añadir un punto de combo extra." },
      { id: "g_r_killing", name: "Glifo de Asesinato Múltiple", desc: "Reduce el tiempo de reutilización de Asesinato múltiple 45 s." },
      { id: "g_r_rupture", name: "Glifo de Ruptura", desc: "Aumenta la duración de Ruptura 4 s." },
      { id: "g_r_mutilate", name: "Glifo de Mutilar", desc: "Reduce el coste de energía de Mutilar 5 p." },
      { id: "g_r_hunger", name: "Glifo de Ansia de Sangre", desc: "Aumenta el bonus de daño de Ansia de sangre un 3% adicional." },
      { id: "g_r_tricks", name: "Glifo de Secretos del Oficio", desc: "El bonus de daño y la transferencia de amenaza de Secretos del oficio duran 4 s adicionales." },
      { id: "g_r_evisc", name: "Glifo de Eviscerar", desc: "Aumenta la probabilidad de golpe crítico de Eviscerar un 10%." },
      { id: "g_r_dance", name: "Glifo de Danza de las Sombras", desc: "Aumenta la duración de Danza de las Sombras 2 s." },
      { id: "g_r_cloak", name: "Glifo de Capa de las Sombras", desc: "Mientras Capa de las Sombras está activa, recibes un 40% menos de daño físico." }
    ],
    minor: [
      { id: "gm_r_vanish", name: "Glifo de Esfumarse", desc: "Aumenta tu velocidad de movimiento un 30% mientras el efecto de Esfumarse está activo." },
      { id: "gm_r_safe", name: "Glifo de Caída Segura", desc: "Aumenta la distancia desde la que puedes caer sin sufrir daño." },
      { id: "gm_r_speed", name: "Glifo de Velocidad Borrosa", desc: "Te permite caminar sobre el agua mientras Sprint está activo." },
      { id: "gm_r_distract", name: "Glifo de Distracción", desc: "Aumenta el alcance de tu facultad Distracción 5 m." }
    ]
  },

  priest: {
    major: [
      { id: "g_pr_penance", name: "Glifo de Penitencia", desc: "Reduce el tiempo de reutilización de Penitencia 2 s." },
      { id: "g_pr_pws", name: "Glifo de Palabra de Poder: Escudo", desc: "Tu Palabra de poder: escudo también sana al objetivo por un 20% de la cantidad absorbida." },
      { id: "g_pr_flash", name: "Glifo de Sanación Relámpago", desc: "Reduce el coste de maná de Sanación relámpago un 10%." },
      { id: "g_pr_coh", name: "Glifo de Círculo de Sanación", desc: "Tu Círculo de sanación sana a 1 objetivo adicional." },
      { id: "g_pr_guard", name: "Glifo de Espíritu Guardián", desc: "Si Espíritu guardián expira sin haber salvado al objetivo de la muerte, su tiempo de reutilización se reduce a 1 min." },
      { id: "g_pr_renew", name: "Glifo de Renovar", desc: "Reduce la duración de Renovar 3 s, pero aumenta la cantidad sanada en cada pulso un 25%." },
      { id: "g_pr_shadow", name: "Glifo de las Sombras", desc: "Mientras estás en Forma de las Sombras, tus golpes críticos con hechizos aumentan tu poder con hechizos en un 30% de tu espíritu durante 10 s." },
      { id: "g_pr_mind_flay", name: "Glifo de Tortura Mental", desc: "Aumenta el daño infligido por Tortura mental un 10% cuando el objetivo está afectado por Palabra de las Sombras: dolor." },
      { id: "g_pr_dispersion", name: "Glifo de Dispersión", desc: "Reduce el tiempo de reutilización de Dispersión 45 s." }
    ],
    minor: [
      { id: "gm_pr_fort", name: "Glifo de Entereza", desc: "Reduce el coste de maná de Palabra de poder: entereza y Rezo de entereza un 50%." },
      { id: "gm_pr_fiend", name: "Glifo de Maligno de las Sombras", desc: "Recibes un 5% de tu maná máximo si tu Maligno de las Sombras muere por recibir daño." },
      { id: "gm_pr_levitate", name: "Glifo de Levitar", desc: "Tu hechizo Levitar ya no requiere componente." },
      { id: "gm_pr_fade", name: "Glifo de Desvanecerse", desc: "Reduce el coste de maná de tu hechizo Desvanecerse un 30%." }
    ]
  },

  dk: {
    major: [
      { id: "g_dk_ghoul", name: "Glifo del Necrófago", desc: "Tu necrófago recibe un 40% adicional de tu fuerza y un 40% adicional de tu aguante." },
      { id: "g_dk_dark_death", name: "Glifo de Muerte Oscura", desc: "Aumenta el daño o la sanación realizados por Espiral de la muerte un 15%." },
      { id: "g_dk_icy_touch", name: "Glifo de Toque Helado", desc: "Tu Fiebre de Escarcha inflige un 20% de daño adicional." },
      { id: "g_dk_frost_str", name: "Glifo de Golpe de Escarcha", desc: "Reduce el coste de poder rúnico de Golpe de Escarcha 8 p." },
      { id: "g_dk_oblit", name: "Glifo de Asolar", desc: "Aumenta el daño de tu facultad Asolar un 25%." },
      { id: "g_dk_disease", name: "Glifo de Enfermedad", desc: "Tu facultad Pestilencia ahora reinicia las duraciones de tus enfermedades y sus efectos secundarios en tu objetivo principal." },
      { id: "g_dk_vamp_blood", name: "Glifo de Sangre Vampírica", desc: "Aumenta la duración de tu Sangre vampírica 5 s." },
      { id: "g_dk_rune_tap", name: "Glifo de Transfusión de Runa", desc: "Tu Transfusión de runa también sana a los miembros de tu grupo por un 10% de su salud máxima." },
      { id: "g_dk_dancing", name: "Glifo de Arma de Runa Danzante", desc: "Aumenta la duración de Arma de runa danzante 5 s." }
    ],
    minor: [
      { id: "gm_dk_pest", name: "Glifo de Pestilencia", desc: "Aumenta el radio de tu efecto Pestilencia 5 m." },
      { id: "gm_dk_horn", name: "Glifo de Cuerno de Invierno", desc: "Aumenta la duración de tu facultad Cuerno de invierno 1 min." },
      { id: "gm_dk_raise", name: "Glifo de Levantar Muerto", desc: "Tu hechizo Levantar muerto ya no requiere componente." },
      { id: "gm_dk_blood_tap", name: "Glifo de Transfusión de Sangre", desc: "Tu Transfusión de sangre ya no te inflige daño." }
    ]
  },

  shaman: {
    major: [
      { id: "g_s_flame_shock", name: "Glifo de Choque de Llamas", desc: "Aumenta el bonus de daño de golpe crítico de tu Choque de llamas un 60%." },
      { id: "g_s_lava", name: "Glifo de Lava", desc: "Tu hechizo Ráfaga de lava gana un 10% adicional de tus efectos de bonus de poder con hechizos." },
      { id: "g_s_lightning", name: "Glifo de Descarga de Relámpagos", desc: "Aumenta el daño infligido por Descarga de relámpagos un 4%." },
      { id: "g_s_totem_wrath", name: "Glifo de Tótem de Cólera", desc: "Cuando lanzas Tótem de cólera, ganas un 30% del poder con hechizos del tótem durante 5 min." },
      { id: "g_s_stormstrike", name: "Glifo de Golpe de Tormenta", desc: "Aumenta el bonus de daño de Naturaleza de tu facultad Golpe de tormenta un 8% adicional." },
      { id: "g_s_feral_spirit", name: "Glifo de Espíritu Feral", desc: "Tus lobos espirituales ganan un 30% adicional de tu poder de ataque." },
      { id: "g_s_flametongue", name: "Glifo de Arma Lengua de Fuego", desc: "Aumenta la probabilidad de golpe crítico con hechizos un 2% mientras Arma Lengua de fuego está activa." },
      { id: "g_s_chain_heal", name: "Glifo de Sanación en Cadena", desc: "Tu Sanación en cadena sana a 1 objetivo adicional." },
      { id: "g_s_earth_shield", name: "Glifo de Escudo de Tierra", desc: "Aumenta la cantidad sanada por tu Escudo de tierra un 20%." }
    ],
    minor: [
      { id: "gm_s_water_walk", name: "Glifo de Caminar sobre el Agua", desc: "Tu hechizo Caminar sobre el agua ya no requiere componente." },
      { id: "gm_s_water_shield", name: "Glifo de Escudo de Agua", desc: "Aumenta el número de cargas de tu Escudo de agua en 1." },
      { id: "gm_s_ghost_wolf", name: "Glifo de Lobo Fantasmal", desc: "Regeneras un 1% adicional de tu salud máxima cada 5 s mientras estás en forma de Lobo fantasmal." },
      { id: "gm_s_astral", name: "Glifo de Regreso Astral", desc: "Reduce el tiempo de reutilización de tu hechizo Regreso astral 7.5 min." }
    ]
  },
  mage: {
    major: [
      { id: "g_m_arc_blast", name: "Glifo de Deflagración Arcana", desc: "Aumenta el bonus de daño del beneficio de Deflagración Arcana un 3%." },
      { id: "g_m_arc_missiles", name: "Glifo de Misiles Arcanos", desc: "Aumenta el bonus de daño de golpe crítico de Misiles Arcanos un 25%." },
      { id: "g_m_fireball", name: "Glifo de Bola de Fuego", desc: "Reduce el tiempo de lanzamiento de Bola de Fuego 0.15 s, pero elimina su daño en el tiempo." },
      { id: "g_m_living_bomb", name: "Glifo de Bomba Viva", desc: "El daño periódico de tu Bomba viva ahora puede asestar golpes críticos." },
      { id: "g_m_molten_armor", name: "Glifo de Armadura de Arrabio", desc: "Tu Armadura de arrabio otorga un 20% adicional de tu espíritu como índice de golpe crítico." },
      { id: "g_m_frostfire", name: "Glifo de Descarga de Pirofrío", desc: "Aumenta el daño inicial de Descarga de Pirofrío un 2% y su probabilidad de golpe crítico un 2%." },
      { id: "g_m_frostbolt", name: "Glifo de Descarga de Escarcha", desc: "Aumenta el daño infligido por Descarga de Escarcha un 5%, pero elimina su efecto de ralentización." },
      { id: "g_m_eternal_water", name: "Glifo de Agua Eterna", desc: "Tu Invocar elemental de agua ahora dura indefinidamente, pero ya no puede lanzar Congelar." },
      { id: "g_m_ice_lance", name: "Glifo de Lanza de Hielo", desc: "Tu Lanza de hielo inflige el cuádruple de daño en lugar del triple contra objetivos congelados de nivel superior al tuyo." }
    ],
    minor: [
      { id: "gm_m_slow_fall", name: "Glifo de Caída Lenta", desc: "Tu hechizo Caída lenta ya no requiere componente." },
      { id: "gm_m_arc_intellect", name: "Glifo de Intelecto Arcano", desc: "Reduce el coste de maná de Intelecto Arcano y Luminosidad Arcana un 50%." },
      { id: "gm_m_frost_ward", name: "Glifo de Resguardo Escarcha", desc: "Otorga un 5% adicional de probabilidad de reflejar hechizos de Escarcha mientras Resguardo contra la Escarcha está activo." },
      { id: "gm_m_fire_ward", name: "Glifo de Resguardo Fuego", desc: "Otorga un 5% adicional de probabilidad de reflejar hechizos de Fuego mientras Resguardo contra el Fuego está activo." }
    ]
  },

  warlock: {
    major: [
      { id: "g_wl_quick_decay", name: "Glifo de Descomposición Rápida", desc: "Tu celeridad reduce ahora el tiempo entre pulsos periódicos de tu hechizo Corrupción." },
      { id: "g_wl_haunt", name: "Glifo de Poseer", desc: "El bonus de daño de tu hechizo Poseer aumenta un 3% adicional." },
      { id: "g_wl_life_tap", name: "Glifo de Transfusión de Vida", desc: "Cuando usas Transfusión de vida o Pacto oscuro, ganas un 20% de tu espíritu como poder con hechizos durante 40 s." },
      { id: "g_wl_felguard", name: "Glifo de Guardia Vil", desc: "Aumenta el poder de ataque total de tu guardia vil un 20%." },
      { id: "g_wl_metamorph", name: "Glifo de Metamorfosis", desc: "Aumenta la duración de tu Metamorfosis 6 s." },
      { id: "g_wl_conflagrate", name: "Glifo de Conflagrar", desc: "Tu hechizo Conflagrar ya no consume tus efectos de Inmolar o Llama de las Sombras en el objetivo." },
      { id: "g_wl_incinerate", name: "Glifo de Incinerar", desc: "Aumenta el daño infligido por Incinerar un 5%." },
      { id: "g_wl_chaos_bolt", name: "Glifo de Descarga de Caos", desc: "Reduce el tiempo de reutilización de Descarga de caos 2 s." },
      { id: "g_wl_immolate", name: "Glifo de Inmolar", desc: "Aumenta el daño periódico de tu Inmolar un 10%." }
    ],
    minor: [
      { id: "gm_wl_drain_soul", name: "Glifo de Drenar Alma", desc: "Tu facultad Drenar alma tiene probabilidad de crear un fragmento de alma adicional." },
      { id: "gm_wl_unending", name: "Glifo de Aliento Inagotable", desc: "Aumenta la velocidad de nado de los objetivos afectados por Aliento inagotable un 20%." },
      { id: "gm_wl_kilrogg", name: "Glifo de Ojo de Kilrogg", desc: "Aumenta la velocidad de movimiento de tu Ojo de Kilrogg un 50% y le permite volar donde esté permitido." },
      { id: "gm_wl_enslave", name: "Glifo de Esclavizar Demonio", desc: "Reduce el tiempo de lanzamiento de tu hechizo Esclavizar demonio un 50%." }
    ]
  },

  druid: {
    major: [
      { id: "g_d_starfire", name: "Glifo de Fuego Estelar", desc: "Tu Fuego estelar aumenta la duración de tu Fuego lunar en el objetivo 3 s, hasta un máximo de 9 s." },
      { id: "g_d_moonfire", name: "Glifo de Fuego Lunar", desc: "Aumenta el daño periódico de Fuego lunar un 75%, pero reduce el daño inicial un 90%." },
      { id: "g_d_starfall", name: "Glifo de Lluvia de Estrellas", desc: "Reduce el tiempo de reutilización de Lluvia de estrellas 30 s." },
      { id: "g_d_shred", name: "Glifo de Triturar", desc: "Cada vez que usas Triturar, la duración de tu Destripar en el objetivo aumenta 2 s, hasta un máximo de 6 s." },
      { id: "g_d_rip", name: "Glifo de Destripar", desc: "Aumenta la duración de tu facultad Destripar 4 s." },
      { id: "g_d_savage_roar", name: "Glifo de Rugido Salvaje", desc: "Tu facultad Rugido salvaje otorga un 3% adicional de daño infligido." },
      { id: "g_d_maul", name: "Glifo de Magullar", desc: "Tu facultad Magullar ahora golpea a 1 objetivo adicional." },
      { id: "g_d_wild_growth", name: "Glifo de Crecimiento Salvaje", desc: "Crecimiento salvaje puede afectar a 1 objetivo adicional." },
      { id: "g_d_swiftmend", name: "Glifo de Alivio Presto", desc: "Tu facultad Alivio presto ya no consume un efecto de Rejuvenecimiento o Recrecimiento en el objetivo." }
    ],
    minor: [
      { id: "gm_d_wild", name: "Glifo de lo Salvaje", desc: "Reduce el coste de maná de tus hechizos Marca de lo Salvaje y Don de lo Salvaje un 50%." },
      { id: "gm_d_unburdened", name: "Glifo de Renacer Desahogado", desc: "Tu hechizo Renacer ya no requiere componente." },
      { id: "gm_d_dash", name: "Glifo de Carrerilla", desc: "Reduce el tiempo de reutilización de tu facultad Carrerilla un 20%." },
      { id: "gm_d_aquatic", name: "Glifo de Forma Acuática", desc: "Aumenta tu velocidad de nado un 50% mientras estás en Forma acuática." }
    ]
  }

};

function renderClassSelector() {
  const selector = document.getElementById("class-selector");
  if (!selector) return;
  selector.innerHTML = "";

  Object.keys(CLASSES).forEach(function(key) {
    const cls = CLASSES[key];
    const btn = document.createElement("button");
    btn.className = "class-btn" + (key === currentClassKey ? " active" : "");
    btn.textContent = cls.name;
    btn.style.borderColor = cls.color;
    if (key === currentClassKey) {
      btn.style.color = cls.color;
    }

    btn.onclick = function() {
      if (currentClassKey !== key) {
        currentClassKey = key;
        resetTalents();
        renderClassSelector();
        renderSavedBuilds();
        render();
      }
    };
    selector.appendChild(btn);
  });
}

const modeBtn = document.getElementById("mode-btn");
if (modeBtn) {
  modeBtn.onclick = function() {
    isRemoveMode = !isRemoveMode;
    modeBtn.textContent = isRemoveMode ? "- Restar" : "+ Sumar";
    modeBtn.className = isRemoveMode ? "mode-remove" : "mode-add";
  };
}

function render() {
  const container = document.getElementById("trees-container");
  if (!container) return;
  container.innerHTML = "";

  const currentClass = CLASSES[currentClassKey];
  document.getElementById("points-left").textContent = MAX_POINTS - pointsSpentTotal;
  document.getElementById("req-level").textContent = pointsSpentTotal === 0 ? 10 : pointsSpentTotal + 9;

  currentClass.trees.forEach(function(tree) {
                   const treeDiv = document.createElement("div");
    treeDiv.className = "talent-tree";
    if (tree.bgImage) {
      treeDiv.style.backgroundColor = "#16161a";
      treeDiv.style.backgroundImage = "linear-gradient(rgba(15, 15, 20, 0.50), rgba(15, 15, 20, 0.68)), url('" + tree.bgImage + "')";
      treeDiv.style.backgroundSize = "cover";
      treeDiv.style.backgroundPosition = "center top";
      treeDiv.style.backgroundRepeat = "no-repeat";
      treeDiv.style.borderColor = currentClass.color;
    }
    treeDiv.innerHTML = '<h3 style="color: ' + currentClass.color + '">' + tree.name + ' (' + tree.points + ')</h3>';

    const grid = document.createElement("div");
    grid.className = "tree-grid";
    grid.style.position = "relative";

    let maxRow = 3;
    tree.talents.forEach(function(t) {
      if (t.row > maxRow) maxRow = t.row;
    });
    for (let r = 0; r <= maxRow; r++) {
      for (let c = 0; c < 4; c++) {
        const talent = tree.talents.find(function(t) { return t.row === r && t.col === c; });
        const cell = document.createElement("div");

        if (talent) {
          cell.className = "talent-node";
          cell.setAttribute("data-id", talent.id);
          cell.style.zIndex = "2";
          const canUnlock = tree.points >= talent.row * 5 && checkDependency(tree, talent);

          if (talent.current === talent.max) cell.classList.add("maxed");
          else if (canUnlock && pointsSpentTotal < MAX_POINTS) cell.classList.add("available");

          cell.innerHTML = '<span>' + talent.name + '</span><span class="talent-points">' + talent.current + '/' + talent.max + '</span>';

          cell.onclick = function() {
            if (isRemoveMode) removePoint(tree, talent);
            else addPoint(tree, talent);
            showTooltip(tree, talent);
          };
                    if (talent.current === talent.max) cell.classList.add("maxed");
          else if (talent.current > 0) cell.classList.add("has-points");
          else if (canUnlock && pointsSpentTotal < MAX_POINTS) cell.classList.add("available");

                       if (talent.icon) {
            const host = "https://wow" + ".zamimg.com";
            const iconBase = host + "/images/wow/icons/large/";
            cell.classList.add("has-icon");
            cell.style.backgroundImage = "url('" + iconBase + talent.icon + ".jpg')";
          }
        }
        grid.appendChild(cell);
      }
    }

    treeDiv.appendChild(grid);
    container.appendChild(treeDiv);
    drawArrows(grid, tree);
  });
}

function drawArrows(grid, tree) {
  const oldArrows = grid.querySelectorAll(".css-arrow");
  oldArrows.forEach(function(el) { el.remove(); });

  let maxRow = 3;
  tree.talents.forEach(function(t) {
    if (t.row > maxRow) maxRow = t.row;
  });
  const totalRows = maxRow + 1;
  const colWidth = 25;
  const rowHeight = 100 / totalRows;

  tree.talents.forEach(function(talent) {
    if (!talent.reqId) return;
    const parent = tree.talents.find(function(t) { return t.id === talent.reqId; });
    if (!parent) return;

    const isUnlocked = checkDependency(tree, talent);
    const color = talent.current > 0 ? "#ffd700" : (isUnlocked ? "#4caf50" : "#666666");

    const x1 = (parent.col + 0.5) * colWidth;
    const y1 = (parent.row + 0.5) * rowHeight;
    const x2 = (talent.col + 0.5) * colWidth;
    const y2 = (talent.row + 0.5) * rowHeight;

    if (parent.row === talent.row) {
      const dir = talent.col > parent.col ? 1 : -1;
      const hLine = document.createElement("div");
      hLine.className = "css-arrow";
      hLine.style.position = "absolute";
      hLine.style.left = (Math.min(x1, x2) + 8) + "%";
      hLine.style.top = "calc(" + y1 + "% - 2px)";
      hLine.style.width = (Math.abs(x2 - x1) - 16) + "%";
      hLine.style.height = "4px";
      hLine.style.backgroundColor = color;
      hLine.style.zIndex = "1";
      hLine.style.pointerEvents = "none";
      grid.appendChild(hLine);

      const tip = document.createElement("div");
      tip.className = "css-arrow";
      tip.style.position = "absolute";
      tip.style.top = "calc(" + y2 + "% - 6px)";
      tip.style.width = "0";
      tip.style.height = "0";
      tip.style.borderTop = "6px solid transparent";
      tip.style.borderBottom = "6px solid transparent";
      tip.style.zIndex = "3";
      tip.style.pointerEvents = "none";
      if (dir === 1) {
        tip.style.left = "calc(" + (x2 - 8) + "% - 8px)";
        tip.style.borderLeft = "8px solid " + color;
      } else {
        tip.style.left = (x2 + 8) + "%";
        tip.style.borderRight = "8px solid " + color;
      }
      grid.appendChild(tip);
      return;
    }

    if (parent.col !== talent.col) {
      const hLine = document.createElement("div");
      hLine.className = "css-arrow";
      hLine.style.position = "absolute";
      hLine.style.left = Math.min(x1, x2) + "%";
      hLine.style.top = "calc(" + y1 + "% - 2px)";
      hLine.style.width = Math.abs(x2 - x1) + "%";
      hLine.style.height = "4px";
      hLine.style.backgroundColor = color;
      hLine.style.zIndex = "1";
      hLine.style.pointerEvents = "none";
      grid.appendChild(hLine);
    }

    const startY = parent.col !== talent.col ? y1 : (y1 + rowHeight * 0.35);
    const endY = y2 - rowHeight * 0.38;
    const vLine = document.createElement("div");
    vLine.className = "css-arrow";
    vLine.style.position = "absolute";
    vLine.style.left = "calc(" + x2 + "% - 2px)";
    vLine.style.top = startY + "%";
    vLine.style.width = "4px";
    vLine.style.height = Math.max(0, endY - startY) + "%";
    vLine.style.backgroundColor = color;
    vLine.style.zIndex = "1";
    vLine.style.pointerEvents = "none";
    grid.appendChild(vLine);

    const tip = document.createElement("div");
    tip.className = "css-arrow";
    tip.style.position = "absolute";
    tip.style.left = "calc(" + x2 + "% - 6px)";
    tip.style.top = "calc(" + endY + "% - 6px)";
    tip.style.width = "0";
    tip.style.height = "0";
    tip.style.borderLeft = "6px solid transparent";
    tip.style.borderRight = "6px solid transparent";
    tip.style.borderTop = "8px solid " + color;
    tip.style.zIndex = "3";
    tip.style.pointerEvents = "none";
    grid.appendChild(tip);
  });
}

function checkDependency(tree, talent) {
  if (!talent.reqId) return true;
  const reqTalent = tree.talents.find(function(t) { return t.id === talent.reqId; });
  return reqTalent && reqTalent.current === reqTalent.max;
}

function addPoint(tree, talent) {
  if (pointsSpentTotal >= MAX_POINTS) return;
  if (talent.current >= talent.max) return;
  if (tree.points < talent.row * 5) return;
  if (!checkDependency(tree, talent)) return;

  talent.current++;
  tree.points++;
  pointsSpentTotal++;
  render();
}

function removePoint(tree, talent) {
  if (talent.current <= 0) return;

  talent.current--;
  tree.points--;
  pointsSpentTotal--;

  if (!isTreeValid(tree)) {
    talent.current++;
    tree.points++;
    pointsSpentTotal++;
    return;
  }
  render();
}

function isTreeValid(tree) {
  let accumulated = 0;
  for (let r = 0; r <= 10; r++) {
    const rowTalents = tree.talents.filter(function(t) { return t.row === r; });
    const rowPoints = rowTalents.reduce(function(sum, t) { return sum + t.current; }, 0);
    if (rowPoints > 0 && accumulated < r * 5) return false;
    for (const t of rowTalents) {
      if (t.current > 0 && !checkDependency(tree, t)) return false;
    }
    accumulated += rowPoints;
  }
  return true;
}

function resetTalents() {
  pointsSpentTotal = 0;
  Object.values(CLASSES).forEach(function(cls) {
    cls.trees.forEach(function(tree) {
      tree.points = 0;
      tree.talents.forEach(function(t) { t.current = 0; });
    });
  });
  selectedGlyphs = { major: ["", "", ""], minor: ["", "", ""] };
  renderGlyphs();
  const panel = document.getElementById("tooltip-panel");
  if (panel) panel.classList.add("tooltip-hidden");
}

function showTooltip(tree, talent) {
  const panel = document.getElementById("tooltip-panel");
  if (!panel) return;
  document.getElementById("tt-name").textContent = talent.name;
  document.getElementById("tt-rank").textContent = "Rango " + talent.current + "/" + talent.max;

  const reqDiv = document.getElementById("tt-req");
  const missingPoints = (talent.row * 5) - tree.points;
  let reqMessages = new Array();

  if (missingPoints > 0) {
    reqMessages.push("Requiere " + (talent.row * 5) + " puntos en " + tree.name);
  }
  if (talent.reqId && !checkDependency(tree, talent)) {
    const reqTalent = tree.talents.find(function(t) { return t.id === talent.reqId; });
    if (reqTalent) {
      reqMessages.push("Requiere " + reqTalent.max + " puntos en " + reqTalent.name);
    }
  }

  reqDiv.textContent = reqMessages.join(" • ");
  document.getElementById("tt-desc").textContent = talent.desc || "Sin descripción disponible.";
  panel.classList.remove("tooltip-hidden");
}
function renderGlyphs() {
  const majorContainer = document.getElementById("major-glyphs");
  const minorContainer = document.getElementById("minor-glyphs");
  if (!majorContainer || !minorContainer) return;

  majorContainer.innerHTML = "";
  minorContainer.innerHTML = "";

  const classGlyphData = CLASS_GLYPHS[currentClassKey] || { major: new Array(), minor: new Array() };

  ["major", "minor"].forEach(function(type) {
    const targetDiv = type === "major" ? majorContainer : minorContainer;
    const list = classGlyphData[type];

    for (let i = 0; i < 3; i++) {
      const select = document.createElement("select");
      select.className = "glyph-select";

      const defaultOpt = document.createElement("option");
      defaultOpt.value = "";
      defaultOpt.textContent = "-- Ranura " + (i + 1) + " vacía --";
      select.appendChild(defaultOpt);

      list.forEach(function(g) {
        const opt = document.createElement("option");
        opt.value = g.id;
        opt.textContent = g.name;
        if (selectedGlyphs[type][i] === g.id) opt.selected = true;
        select.appendChild(opt);
      });

      select.onchange = function() {
        if (this.value !== "" && selectedGlyphs[type].includes(this.value)) {
          alert("Ya tienes equipado ese glifo en otra ranura.");
          this.value = selectedGlyphs[type][i];
          return;
        }
        selectedGlyphs[type][i] = this.value;
      };

      targetDiv.appendChild(select);
    }
  });
}

const STORAGE_KEY = "wotlk_saved_builds_v1";

function getSavedBuilds() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function saveCurrentBuild() {
  const hasGlyphs = selectedGlyphs.major.some(Boolean) || selectedGlyphs.minor.some(Boolean);
  if (pointsSpentTotal === 0 && !hasGlyphs) {
    alert("Asigna al menos 1 punto de talento o glifo antes de guardar.");
    return;
  }

  const currentClass = CLASSES[currentClassKey];
  const dist = currentClass.trees.map(function(t) { return t.points; }).join("/");
  const buildName = prompt("Nombre para este set de " + currentClass.name + " (" + dist + "):");

  if (!buildName || buildName.trim() === "") return;

  const pointsMap = {};
  currentClass.trees.forEach(function(tree) {
    tree.talents.forEach(function(t) {
      if (t.current > 0) {
        pointsMap[t.id] = t.current;
      }
    });
  });

  const allBuilds = getSavedBuilds();
  if (!allBuilds[currentClassKey]) {
    allBuilds[currentClassKey] = new Array();
  }

  allBuilds[currentClassKey].push({
    name: buildName.trim(),
    dist: dist,
    points: pointsMap,
    glyphs: JSON.parse(JSON.stringify(selectedGlyphs))
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(allBuilds));
  renderSavedBuilds();
}

function loadBuild(build) {
  resetTalents();
  const currentClass = CLASSES[currentClassKey];

  currentClass.trees.forEach(function(tree) {
    tree.talents.forEach(function(t) {
      if (build.points[t.id]) {
        t.current = build.points[t.id];
        tree.points += t.current;
        pointsSpentTotal += t.current;
      }
    });
  });

  selectedGlyphs = build.glyphs ? JSON.parse(JSON.stringify(build.glyphs)) : { major: ["", "", ""], minor: ["", "", ""] };
  renderGlyphs();
  render();
}

function deleteBuild(index) {
  const allBuilds = getSavedBuilds();
  if (!allBuilds[currentClassKey]) return;

  if (confirm("¿Eliminar este set guardado?")) {
    allBuilds[currentClassKey].splice(index, 1);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(allBuilds));
    renderSavedBuilds();
  }
}

function renderSavedBuilds() {
  const bar = document.getElementById("saved-builds-bar");
  if (!bar) return;
  bar.innerHTML = "";

  const allBuilds = getSavedBuilds();
  const classBuilds = allBuilds[currentClassKey] || new Array();

  classBuilds.forEach(function(build, index) {
    const chip = document.createElement("div");
    chip.className = "build-chip";

    const loadSpan = document.createElement("span");
    loadSpan.className = "build-load";
    loadSpan.textContent = build.name + " (" + build.dist + ")";
    loadSpan.onclick = function() {
      loadBuild(build);
    };

    const delSpan = document.createElement("span");
    delSpan.className = "build-del";
    delSpan.textContent = "✕";
    delSpan.onclick = function() {
      deleteBuild(index);
    };

    chip.appendChild(loadSpan);
    chip.appendChild(delSpan);
    bar.appendChild(chip);
  });
}

function formatRankDescription(talent) {
  if (!talent.desc) return "";
  if (talent.max === 1) return talent.desc;

  return talent.desc.replace(/(\d+(?:\.\d+)?(?:\/\d+(?:\.\d+)?)+)/g, function(match) {
    const parts = match.split("/");
    const index = Math.min(talent.current - 1, parts.length - 1);
    return parts[index] !== undefined ? parts[index] : match;
  });
}

function showBuildSummary() {
  const modal = document.getElementById("summary-modal");
  const title = document.getElementById("sum-title");
  const body = document.getElementById("sum-body");
  if (!modal || !body) return;

  const currentClass = CLASSES[currentClassKey];
  const dist = currentClass.trees.map(function(t) { return t.points; }).join(" / ");
  title.textContent = currentClass.name + " (" + dist + ")";
  body.innerHTML = "";

  const classGlyphData = CLASS_GLYPHS[currentClassKey] || { major: new Array(), minor: new Array() };
  const equippedGlyphs = new Array();

  selectedGlyphs.major.forEach(function(id) {
    const found = classGlyphData.major.find(function(g) { return g.id === id; });
    if (found) equippedGlyphs.push({ type: "Sublime", name: found.name, desc: found.desc });
  });
  selectedGlyphs.minor.forEach(function(id) {
    const found = classGlyphData.minor.find(function(g) { return g.id === id; });
    if (found) equippedGlyphs.push({ type: "Menor", name: found.name, desc: found.desc });
  });

  if (pointsSpentTotal === 0 && equippedGlyphs.length === 0) {
    body.innerHTML = "<p>Aún no has asignado ningún punto de talento ni glifo.</p>";
    modal.classList.remove("modal-hidden");
    return;
  }

  const activeAbilities = new Array();
  const treeBonuses = new Array();

  currentClass.trees.forEach(function(tree) {
    const activeInTree = new Array();
    tree.talents.forEach(function(t) {
      if (t.current > 0) {
        const cleanDesc = formatRankDescription(t);
        if (t.max === 1) {
          activeAbilities.push({ name: t.name, desc: cleanDesc });
        } else {
          activeInTree.push({ name: t.name, rank: t.current + "/" + t.max, desc: cleanDesc });
        }
      }
    });
    if (activeInTree.length > 0) {
      treeBonuses.push({ treeName: tree.name, points: tree.points, items: activeInTree });
    }
  });

  if (activeAbilities.length > 0) {
    const h4 = document.createElement("h4");
    h4.className = "sum-section-title";
    h4.textContent = "Facultades y Talentos Clave (" + activeAbilities.length + ")";
    body.appendChild(h4);

    activeAbilities.forEach(function(ab) {
      const div = document.createElement("div");
      div.className = "sum-item";
      div.innerHTML = "<strong>• " + ab.name + ":</strong> " + ab.desc;
      body.appendChild(div);
    });
  }

  treeBonuses.forEach(function(group) {
    const h4 = document.createElement("h4");
    h4.className = "sum-section-title";
    h4.textContent = "Rama " + group.treeName + " (" + group.points + " pts)";
    body.appendChild(h4);

    group.items.forEach(function(item) {
      const div = document.createElement("div");
      div.className = "sum-item";
      div.innerHTML = "<strong>• " + item.name + " (" + item.rank + "):</strong> " + item.desc;
      body.appendChild(div);
    });
  });

  if (equippedGlyphs.length > 0) {
    const h4 = document.createElement("h4");
    h4.className = "sum-section-title";
    h4.textContent = "Glifos Equipados (" + equippedGlyphs.length + ")";
    body.appendChild(h4);

    equippedGlyphs.forEach(function(g) {
      const div = document.createElement("div");
      div.className = "sum-item";
      div.innerHTML = "<strong>• [" + g.type + "] " + g.name + ":</strong> " + g.desc;
      body.appendChild(div);
    });
  }

  modal.classList.remove("modal-hidden");
}

const closeBtn = document.getElementById("tt-close");
if (closeBtn) closeBtn.onclick = function() { document.getElementById("tooltip-panel").classList.add("tooltip-hidden"); };

const resetBtn = document.getElementById("reset-btn");
if (resetBtn) resetBtn.onclick = function() { resetTalents(); render(); };

const saveBtn = document.getElementById("save-btn");
if (saveBtn) saveBtn.onclick = saveCurrentBuild;

const summaryBtn = document.getElementById("summary-btn");
if (summaryBtn) summaryBtn.onclick = showBuildSummary;

const sumCloseBtn = document.getElementById("sum-close");
if (sumCloseBtn) sumCloseBtn.onclick = function() { document.getElementById("summary-modal").classList.add("modal-hidden"); };

let lastWidth = window.innerWidth;
window.addEventListener("resize", function() {
  if (window.innerWidth !== lastWidth) {
    lastWidth = window.innerWidth;
    document.querySelectorAll(".tree-grid").forEach(function(grid, idx) {
      drawArrows(grid, CLASSES[currentClassKey].trees[idx]);
    });
  }
});

renderClassSelector();
renderSavedBuilds();
renderGlyphs();
render();



