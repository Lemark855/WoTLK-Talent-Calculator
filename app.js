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
        points: 0,
        talents: [
          { id: "w_imp_hs", name: "Golpe Heroico Mej.", row: 0, col: 0, max: 3, current: 0, desc: "Reduce el coste de ira de tu facultad Golpe heroico 1/2/3 p." },
          { id: "w_deflect", name: "Desvío", row: 0, col: 1, max: 5, current: 0, desc: "Aumenta tu probabilidad de parar un 1/2/3/4/5%." },
          { id: "w_imp_rend", name: "Desgarrar Mej.", row: 0, col: 2, max: 2, current: 0, desc: "Aumenta el daño de sangrado infligido por tu facultad Desgarrar un 10/20%." },
          { id: "w_imp_charge", name: "Cargar Mej.", row: 1, col: 0, max: 2, current: 0, desc: "Aumenta la cantidad de ira generada por tu facultad Cargar 5/10 p." },
          { id: "w_iron_will", name: "Voluntad Hierro", row: 1, col: 1, max: 3, current: 0, desc: "Reduce la duración de todos los efectos de Aturdimiento y Embelesamiento usados contra ti un 7/14/20%." },
          { id: "w_tact_mast", name: "Maestría Táctica", row: 1, col: 2, max: 3, current: 0, desc: "Conservas hasta 5/10/15 p. de ira extra al cambiar de actitud y aumenta la amenaza generada por Sed de sangre y Golpe mortal en Actitud defensiva." },
          { id: "w_imp_op", name: "Abrumar Mej.", row: 2, col: 0, max: 2, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tu facultad Abrumar un 25/50%." },
          { id: "w_anger_mgmt", name: "Control de Ira", row: 2, col: 1, max: 1, current: 0, desc: "Genera 1 p. de ira cada 3 s." },
          { id: "w_impale", name: "Empalar", row: 2, col: 2, max: 2, current: 0, desc: "Aumenta el bonus de daño de golpe crítico de tus facultades un 10/20%." },
          { id: "w_deep_wounds", name: "Heridas Profundas", row: 2, col: 3, max: 3, current: 0, reqId: "w_impale", desc: "Tus golpes críticos hacen sangrar al objetivo por un 16/32/48% del daño medio de tu arma cuerpo a cuerpo durante 6 s." },
          { id: "w_two_hand", name: "Espec. 2 Manos", row: 3, col: 1, max: 3, current: 0, desc: "Aumenta el daño que infliges con armas cuerpo a cuerpo de dos manos un 2/4/6%." },
          { id: "w_taste_blood", name: "Gusto por Sangre", row: 3, col: 2, max: 3, current: 0, desc: "Cada vez que tu facultad Desgarrar inflige daño, tienes un 33/66/100% de probabilidad de activar el uso de Abrumar durante 9 s." },
          { id: "w_poleaxe", name: "Espec. Hachas/Asta", row: 4, col: 0, max: 5, current: 0, desc: "Aumenta tu probabilidad de golpe crítico y el daño crítico con hachas y armas de asta un 1/2/3/4/5%." },
          { id: "w_sweep_strikes", name: "Golpes Barridos", row: 4, col: 1, max: 1, current: 0, desc: "Tus próximos 5 ataques cuerpo a cuerpo golpean a un enemigo cercano adicional." },
          { id: "w_mace_spec", name: "Espec. Mazas", row: 4, col: 2, max: 5, current: 0, desc: "Tus ataques con mazas ignoran hasta un 3/6/9/12/15% de la armadura de tu oponente." },
          { id: "w_sword_spec", name: "Espec. Espadas", row: 4, col: 3, max: 5, current: 0, desc: "Otorga un 2/4/6/8/10% de probabilidad de conseguir un ataque extra sobre el mismo objetivo tras golpear con una espada." },
          { id: "w_weap_mast", name: "Maestría Armas", row: 5, col: 0, max: 2, current: 0, desc: "Reduce la duración de los efectos de Desarmar usados contra ti un 25/50% y reduce la probabilidad de que tus ataques sean esquivados un 1/2%." },
          { id: "w_imp_ham", name: "Seccionar Mej.", row: 5, col: 2, max: 3, current: 0, desc: "Otorga a tu facultad Seccionar un 5/10/15% de probabilidad de inmovilizar al objetivo durante 5 s." },
          { id: "w_trauma", name: "Trauma", row: 5, col: 3, max: 2, current: 0, desc: "Tus golpes críticos cuerpo a cuerpo aumentan la efectividad de los efectos de sangrado en el objetivo un 15/30% durante 1 min." },
          { id: "w_second_wind", name: "Segundo Aliento", row: 6, col: 0, max: 2, current: 0, desc: "Cuando te ves afectado por un efecto de Aturdimiento o Inmovilización, generas 10/20 p. de ira y un 5/10% de tu salud total durante 10 s." },
          { id: "w_mortal_strike", name: "Golpe Mortal", row: 6, col: 1, max: 1, current: 0, reqId: "w_sweep_strikes", desc: "Un golpe brutal que inflige daño con arma más 380 p. (rango 8) y reduce la sanación recibida por el objetivo un 50% durante 10 s." },
          { id: "w_str_arms", name: "Fuerza de Armas", row: 6, col: 2, max: 2, current: 0, desc: "Aumenta tu fuerza y aguante totales un 2/4% y tu pericia en 2/4." },
          { id: "w_imp_slam", name: "Embate Mej.", row: 6, col: 3, max: 2, current: 0, desc: "Reduce el tiempo de lanzamiento de tu facultad Embate 0.5/1 s." },
          { id: "w_juggernaut", name: "Fuerza Irresistible", row: 7, col: 0, max: 1, current: 0, desc: "Permite usar Cargar en combate (aumenta CD 5 s). Tras Cargar o Interceptar, tu siguiente Embate o Golpe mortal tiene un 25% más de crítico." },
          { id: "w_imp_ms", name: "Golpe Mortal Mej.", row: 7, col: 1, max: 3, current: 0, reqId: "w_mortal_strike", desc: "Aumenta el daño infligido por tu facultad Golpe mortal un 3/6/10% y reduce su tiempo de reutilización 0.3/0.7/1 s." },
          { id: "w_unrel_assault", name: "Asalto Implacable", row: 7, col: 2, max: 2, current: 0, desc: "Reduce el CD de Abrumar y Revancha 2/4 s y aumenta su daño un 10/20%. Si golpeas con Abrumar a un objetivo lanzando hechizos, reduce su daño mágico y sanación un 25/50% durante 6 s." },
          { id: "w_sudden_death", name: "Muerte Súbita", row: 8, col: 0, max: 3, current: 0, desc: "Tus golpes cuerpo a cuerpo tienen un 3/6/9% de probabilidad de permitir usar Ejecutar sin importar la salud del objetivo y conservando 3/7/10 p. de ira." },
          { id: "w_endless_rage", name: "Ira Interminable", row: 8, col: 1, max: 1, current: 0, desc: "Generas un 25% más de ira por el daño infligido." },
          { id: "w_blood_frenzy", name: "Frenesí Sangriento", row: 8, col: 2, max: 2, current: 0, desc: "Aumenta tu velocidad de ataque un 5/10% y tus facultades Desgarrar y Heridas profundas aumentan todo el daño físico recibido por el objetivo un 2/4%." },
          { id: "w_wreck_crew", name: "Equipo Demolición", row: 9, col: 1, max: 5, current: 0, desc: "Tus golpes críticos cuerpo a cuerpo te enfurecen, aumentando todo el daño infligido un 2/4/6/8/10% durante 12 s." },
          { id: "w_bladestorm", name: "Filotormenta", row: 10, col: 1, max: 1, current: 0, desc: "Golpeas al instante a hasta 4 objetivos cercanos con Torbellino y realizas un Torbellino cada 1 s durante 6 s siendo inmune a pérdida de control (excepto Desarmar)." }
        ]
      },
      {
        name: "Furia",
        points: 0,
        talents: [
          { id: "w_arm_teeth", name: "Armado Dientes", row: 0, col: 0, max: 3, current: 0, desc: "Aumenta tu poder de ataque en 1/2/3 por cada 108 p. de tu valor de armadura." },
          { id: "w_boom_voice", name: "Voz Retumbante", row: 0, col: 1, max: 2, current: 0, desc: "Aumenta el alcance y la duración de tu Grito de batalla y Grito de orden un 25/50%." },
          { id: "w_cruelty", name: "Crueldad", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta tu probabilidad de lograr un golpe crítico con armas cuerpo a cuerpo un 1/2/3/4/5%." },
          { id: "w_imp_demo", name: "Grito Desmoral. Mej.", row: 1, col: 1, max: 5, current: 0, desc: "Aumenta la reducción de poder de ataque cuerpo a cuerpo de tu Grito desmoralizador un 8/16/24/32/40%." },
          { id: "w_unbridled", name: "Cólera Desenfrenada", row: 1, col: 2, max: 5, current: 0, desc: "Otorga una probabilidad de generar 1 p. de ira adicional cuando infliges daño cuerpo a cuerpo con un arma." },
          { id: "w_imp_cleave", name: "Rajar Mej.", row: 2, col: 0, max: 3, current: 0, desc: "Aumenta el daño extra infligido por tu facultad Rajar un 40/80/120%." },
          { id: "w_pierc_howl", name: "Aullido Perforador", row: 2, col: 1, max: 1, current: 0, desc: "Provoca que todos los enemigos en un radio de 10 m queden atontados, reduciendo su velocidad de movimiento un 50% durante 6 s." },
          { id: "w_blood_craze", name: "Locura Sangrienta", row: 2, col: 2, max: 3, current: 0, desc: "Regenera un 2/4/6% de tu salud total durante 6 s tras recibir un golpe crítico." },
          { id: "w_comm_pres", name: "Presencia Orden", row: 2, col: 3, max: 5, current: 0, desc: "Aumenta el bonus de poder de ataque de tu Grito de batalla y el bonus de salud de tu Grito de orden un 5/10/15/20/25%." },
          { id: "w_dual_wield", name: "Espec. 2 Armas", row: 3, col: 0, max: 5, current: 0, desc: "Aumenta el daño infligido por tu arma secundaria un 5/10/15/20/25%." },
          { id: "w_imp_exec", name: "Ejecutar Mej.", row: 3, col: 1, max: 2, current: 0, desc: "Reduce el coste de ira de tu facultad Ejecutar 2/5 p." },
          { id: "w_enrage", name: "Enfurecer", row: 3, col: 2, max: 5, current: 0, desc: "Te otorga un 3/6/9/12/15% de probabilidad de recibir un 2/4/6/8/10% de bonus de daño físico durante 12 s tras recibir daño." },
          { id: "w_precision", name: "Precisión", row: 4, col: 0, max: 3, current: 0, desc: "Aumenta tu probabilidad de golpear con armas cuerpo a cuerpo un 1/2/3%." },
          { id: "w_death_wish", name: "Deseo de Muerte", row: 4, col: 1, max: 1, current: 0, desc: "Cuando se activa, te enfurece aumentando el daño físico un 20% y haciéndote inmune a Miedo, pero aumenta el daño recibido un 5% durante 30 s." },
          { id: "w_imp_intercept", name: "Interceptar Mej.", row: 4, col: 2, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tu facultad Interceptar 5/10 s." },
          { id: "w_imp_berserk", name: "Ira Rabiosa Mej.", row: 5, col: 0, max: 2, current: 0, desc: "Tu facultad Ira rabiosa genera 10/20 p. de ira al usarla." },
          { id: "w_flurry", name: "Aluvión", row: 5, col: 2, max: 5, current: 0, desc: "Aumenta tu velocidad de ataque un 5/10/15/20/25% para tus próximos 3 golpes tras lograr un golpe crítico cuerpo a cuerpo." },
          { id: "w_intensify_rage", name: "Intensificar Ira", row: 6, col: 0, max: 3, current: 0, desc: "Reduce el tiempo de reutilización de Ira sangrienta, Ira rabiosa, Temeridad y Deseo de muerte un 11/22/33%." },
          { id: "w_bloodthirst", name: "Sed de Sangre", row: 6, col: 1, max: 1, current: 0, reqId: "w_death_wish", desc: "Ataca al instante al objetivo infligiendo daño basado en tu poder de ataque y haciendo que tus próximos 3 ataques te sanen un 1% de salud máxima." },
          { id: "w_imp_whirl", name: "Torbellino Mej.", row: 6, col: 3, max: 2, current: 0, desc: "Aumenta el daño de tu facultad Torbellino un 10/20%." },
          { id: "w_furious_attacks", name: "Ataques Furiosos", row: 7, col: 0, max: 2, current: 0, desc: "Tus ataques automáticos cuerpo a cuerpo tienen probabilidad de reducir toda la sanación recibida por el objetivo un 25% durante 10 s (se acumula 2 veces)." },
          { id: "w_imp_berserk_st", name: "Act. Rabiosa Mej.", row: 7, col: 3, max: 5, current: 0, desc: "Aumenta tu fuerza un 4/8/12/16/20% y reduce la amenaza generada un 2/4/6/8/10% mientras estás en Actitud rabiosa." },
          { id: "w_heroic_fury", name: "Furia Heroica", row: 8, col: 0, max: 1, current: 0, desc: "Elimina todos los efectos de inmovilización y reinicia el tiempo de reutilización de tu facultad Interceptar." },
          { id: "w_rampage", name: "Desenfreno", row: 8, col: 1, max: 1, current: 0, reqId: "w_bloodthirst", desc: "Aumenta un 5% la probabilidad de golpe crítico cuerpo a cuerpo y a distancia de todos los miembros del grupo y banda en un radio de 100 m." },
          { id: "w_bloodsurge", name: "Oleada de Sangre", row: 8, col: 2, max: 3, current: 0, reqId: "w_bloodthirst", desc: "Tus golpes con Golpe heroico, Sed de sangre y Torbellino tienen un 7/13/20% de probabilidad de hacer que tu siguiente Embate sea instantáneo y gratuito." },
          { id: "w_unending_fury", name: "Furia Interminable", row: 9, col: 1, max: 5, current: 0, desc: "Aumenta el daño infligido por tus facultades Embate, Torbellino y Sed de sangre un 2/4/6/8/10%." },
          { id: "w_titans_grip", name: "Empuñadura Titán", row: 10, col: 1, max: 1, current: 0, desc: "Te permite equipar hachas, mazas y espadas de dos manos en una sola mano." }
        ]
      },
      {
        name: "Protección",
        points: 0,
        talents: [
          { id: "w_imp_bloodrage", name: "Ira Sangrienta Mej.", row: 0, col: 0, max: 2, current: 0, desc: "Aumenta la ira instantánea y la generada por tu facultad Ira sangrienta un 25/50%." },
          { id: "w_shield_spec", name: "Espec. Escudos", row: 0, col: 1, max: 5, current: 0, desc: "Aumenta tu probabilidad de bloquear ataques con escudo un 1/2/3/4/5% y tienes un 20/40/60/80/100% de probabilidad de ganar 5 p. de ira al bloquear, esquivar o parar." },
          { id: "w_imp_thunder", name: "Atronar Mej.", row: 0, col: 2, max: 3, current: 0, desc: "Reduce el coste de ira de Atronar 1/2/4 p., aumenta su daño un 10/20/30% y aumenta el efecto de ralentización de ataque un 4/7/10% adicional." },
          { id: "w_incite", name: "Incitar", row: 1, col: 1, max: 3, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tus facultades Golpe heroico, Atronar y Rajar un 5/10/15%." },
          { id: "w_anticipation", name: "Anticipación", row: 1, col: 2, max: 5, current: 0, desc: "Aumenta tu probabilidad de esquivar un 1/2/3/4/5%." },
          { id: "w_last_stand", name: "Última Carga", row: 2, col: 0, max: 1, current: 0, desc: "Cuando se activa, esta facultad te otorga temporalmente un 30% de tu salud máxima durante 20 s." },
          { id: "w_imp_revenge", name: "Revancha Mej.", row: 2, col: 1, max: 2, current: 0, desc: "Aumenta el daño de tu facultad Revancha un 30/60% y hace que golpee a un objetivo adicional por un 50/100% del daño." },
          { id: "w_shield_mast", name: "Maestría Escudos", row: 2, col: 2, max: 2, current: 0, desc: "Aumenta tu valor de bloqueo un 15/30% y reduce el tiempo de reutilización de Bloquear con escudo 10/20 s." },
          { id: "w_toughness", name: "Consistencia", row: 2, col: 3, max: 5, current: 0, desc: "Aumenta el valor de armadura de los objetos un 2/4/6/8/10% y reduce la duración de efectos de reducción de movimiento un 6/12/18/24/30%." },
          { id: "w_imp_spell_ref", name: "Reflejo Hechizos Mej.", row: 3, col: 0, max: 2, current: 0, desc: "Reduce la probabilidad de ser alcanzado por hechizos un 2/4% y refleja el primer hechizo lanzado contra los 2/4 miembros más cercanos del grupo." },
          { id: "w_imp_disarm", name: "Desarmar Mej.", row: 3, col: 1, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tu facultad Desarmar 10/20 s y hace que el objetivo desarmado reciba un 5/10% más de daño." },
          { id: "w_puncture", name: "Punzón", row: 3, col: 2, max: 3, current: 0, desc: "Reduce el coste de ira de tus facultades Hender armadura y Devastar 1/2/3 p." },
          { id: "w_imp_disc", name: "Disciplinas Mej.", row: 4, col: 0, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tus facultades Muro de escudo, Represalias y Temeridad 30/60 s." },
          { id: "w_conc_blow", name: "Golpe de Conmoción", row: 4, col: 1, max: 1, current: 0, desc: "Aturde al oponente durante 5 s e inflige daño basado en tu poder de ataque." },
          { id: "w_gag_order", name: "Orden Mordaza", row: 4, col: 2, max: 2, current: 0, desc: "Otorga a Zurrar y Lanzamiento heroico un 50/100% de probabilidad de silenciar al objetivo 3 s y aumenta el daño de Embate con escudo un 5/10%." },
          { id: "w_one_hand_prot", name: "Espec. 1 Mano", row: 5, col: 2, max: 5, current: 0, desc: "Aumenta el daño físico que infliges cuando llevas equipada un arma cuerpo a cuerpo de una mano un 2/4/6/8/10%." },
          { id: "w_imp_def_st", name: "Act. Defensiva Mej.", row: 6, col: 0, max: 2, current: 0, desc: "Mientras estás en Actitud defensiva, todo el daño con hechizos recibido se reduce un 3/6% y bloquear, parar o esquivar te enfurece un 5/10% de daño extra." },
          { id: "w_vigilance", name: "Vigilancia", row: 6, col: 1, max: 1, current: 0, reqId: "w_conc_blow", desc: "Centra tu mirada protectora en un objetivo del grupo, reduciendo su daño recibido un 3%, transfiriéndote el 10% de su amenaza y reiniciando Provocar cuando le golpean." },
          { id: "w_focused_rage", name: "Ira Enfocada", row: 6, col: 2, max: 3, current: 0, desc: "Reduce el coste de ira de todas las facultades ofensivas 1/2/3 p." },
          { id: "w_vitality", name: "Vitalidad", row: 7, col: 1, max: 3, current: 0, desc: "Aumenta tu aguante total un 2/4/6%, tu fuerza total un 2/4/6% y tu pericia en 2/4/6." },
          { id: "w_safeguard", name: "Salvaguardia", row: 7, col: 2, max: 2, current: 0, desc: "Reduce el daño recibido por el objetivo de tu facultad Intervenir un 15/30% durante 6 s." },
          { id: "w_warbringer", name: "Belisario", row: 8, col: 0, max: 1, current: 0, desc: "Tus facultades Cargar, Interceptar e Intervenir ahora se pueden usar en combate y en cualquier actitud, además de eliminar efectos de reducción de movimiento." },
          { id: "w_devastate", name: "Devastar", row: 8, col: 1, max: 1, current: 0, desc: "Hiende la armadura del objetivo causando el efecto Hender armadura y además inflige un 120% de daño con arma más daño extra por cada aplicación de Hender armadura." },
          { id: "w_crit_block", name: "Bloqueo Crítico", row: 8, col: 2, max: 3, current: 0, desc: "Tus bloqueos exitosos tienen un 20/40/60% de probabilidad de bloquear el doble de la cantidad normal y aumenta el crítico de Embate con escudo un 5/10/15%." },
          { id: "w_sword_board", name: "Espada y Escudo", row: 9, col: 1, max: 3, current: 0, reqId: "w_devastate", desc: "Aumenta el crítico de Devastar un 5/10/15% y cuando Devastar o Revancha infligen daño, tienes un 10/20/30% de probabilidad de reiniciar el CD de Embate con escudo y hacerlo gratis." },
          { id: "w_damage_shield", name: "Escudo de Daño", row: 9, col: 2, max: 2, current: 0, desc: "Siempre que recibes daño cuerpo a cuerpo o bloqueas un ataque, infliges daño igual al 10/20% de tu valor de bloqueo." },
          { id: "w_shockwave", name: "Ola de Choque", row: 10, col: 1, max: 1, current: 0, desc: "Envía una onda de fuerza en un cono frontal de 10 m, infligiendo daño basado en tu poder de ataque y aturdiendo a todos los enemigos durante 4 s." }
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
        points: 0,
        talents: [
          { id: "h_spir_focus", name: "Foco Espiritual", row: 0, col: 1, max: 5, current: 0, desc: "Otorga un 14/28/42/56/70% de probabilidad de evitar la pérdida de tiempo de lanzamiento al recibir daño mientras lanzas Destello de Luz o Luz Sagrada." },
          { id: "h_seals_pure", name: "Sellos Puros", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta el daño infligido por tus Sellos de Rectitud, Venganza y Corrupción y sus efectos de Sentencia un 3/6/9/12/15%." },
          { id: "h_heal_light", name: "Luz Sanadora", row: 1, col: 0, max: 3, current: 0, desc: "Aumenta la sanación realizada por tus hechizos Luz Sagrada, Destello de Luz y Choque Sagrado un 4/8/12%." },
          { id: "h_div_int", name: "Intelecto Divino", row: 1, col: 1, max: 5, current: 0, desc: "Aumenta tu intelecto total un 2/4/6/8/10%." },
          { id: "h_unyield", name: "Fe Inquebrant.", row: 1, col: 2, max: 2, current: 0, desc: "Reduce la duración de todos los efectos de Miedo y Desorientar usados contra ti un 15/30%." },
          { id: "h_aura_mast", name: "Maestría Auras", row: 2, col: 0, max: 1, current: 0, desc: "Hace que tu Aura de concentración otorgue inmunidad a Silencio e Interrupción, y duplica el efecto de todas las demás auras durante 6 s." },
          { id: "h_illum", name: "Iluminación", row: 2, col: 1, max: 5, current: 0, desc: "Tras lograr un golpe crítico con Destello de Luz, Luz Sagrada o Choque Sagrado, tienes un 20/40/60/80/100% de probabilidad de ganar maná igual al 30% del coste base del hechizo." },
          { id: "h_imp_loh", name: "Impos. Manos Mej.", row: 2, col: 2, max: 2, current: 0, desc: "Otorga al objetivo de tu Imposición de manos un 10/20% de armadura extra durante 15 s y reduce el tiempo de reutilización del hechizo 2/4 min." },
          { id: "h_imp_conc", name: "Aura Conc. Mej.", row: 3, col: 0, max: 3, current: 0, desc: "Aumenta el efecto de tu Aura de concentración un 5/10/15% y reduce la duración de Silencio e Interrupción un 10/20/30%." },
          { id: "h_imp_bow", name: "Bend. Sabiduría Mej.", row: 3, col: 2, max: 2, current: 0, desc: "Aumenta el efecto de tu Bendición de sabiduría un 10/20%." },
          { id: "h_blessed_hands", name: "Manos Benditas", row: 3, col: 3, max: 2, current: 0, desc: "Reduce el coste de maná de Mano de libertad, Mano de salvación y Mano de sacrificio un 15/30% y aumenta su efectividad." },
          { id: "h_pure_heart", name: "Corazón Puro", row: 4, col: 0, max: 2, current: 0, desc: "Reduce la duración de los efectos de Maldición, Enfermedad y Veneno aplicados sobre ti un 15/30%." },
          { id: "h_div_favor", name: "Favor Divino", row: 4, col: 1, max: 1, current: 0, reqId: "h_illum", desc: "Cuando se activa, otorga a tu siguiente Destello de Luz, Luz Sagrada o Choque Sagrado un 100% de probabilidad de golpe crítico." },
          { id: "h_sanc_light", name: "Luz Santificada", row: 4, col: 2, max: 3, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tus hechizos Luz Sagrada y Choque Sagrado un 2/4/6%." },
          { id: "h_purif_power", name: "Poder Purificador", row: 5, col: 0, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tus hechizos Purificar y Limpiar un 15/30% y aumenta el daño crítico de Exorcismo y Cólera Sagrada un 10/20%." },
          { id: "h_holy_power", name: "Poder Sagrado", row: 5, col: 2, max: 5, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tus hechizos Sagrados un 1/2/3/4/5%." },
          { id: "h_lights_grace", name: "Gracia de la Luz", row: 6, col: 0, max: 3, current: 0, desc: "Otorga a tu Luz Sagrada un 33/66/100% de probabilidad de reducir el tiempo de lanzamiento de tu siguiente Luz Sagrada 0.5 s durante 15 s." },
          { id: "h_holy_shock", name: "Choque Sagrado", row: 6, col: 1, max: 1, current: 0, reqId: "h_div_favor", desc: "Golpea instantáneamente al objetivo con energía Sagrada, infligiendo daño Sagrado a un enemigo o sanando a un aliado." },
          { id: "h_blessed_life", name: "Vida Bendita", row: 6, col: 2, max: 3, current: 0, desc: "Todos los ataques contra ti tienen un 4/7/10% de probabilidad de infligir la mitad de daño." },
          { id: "h_sacred_cleans", name: "Limpieza Sagrada", row: 7, col: 0, max: 3, current: 0, desc: "Tu hechizo Limpiar tiene un 10/20/30% de probabilidad de aumentar la resistencia del objetivo a Enfermedades, Magia y Veneno un 30% durante 10 s." },
          { id: "h_holy_guid", name: "Guía Sagrada", row: 7, col: 2, max: 5, current: 0, desc: "Aumenta tu poder con hechizos en una cantidad igual al 4/8/12/16/20% de tu intelecto total." },
          { id: "h_div_illum", name: "Iluminación Divina", row: 8, col: 0, max: 1, current: 0, desc: "Reduce el coste de maná de todos los hechizos un 50% durante 15 s." },
          { id: "h_judg_pure", name: "Sentencia Pura", row: 8, col: 2, max: 5, current: 0, desc: "Tus Sentencias aumentan tu celeridad de lanzamiento y cuerpo a cuerpo un 3/6/9/12/15% durante 1 min." },
          { id: "h_inf_light", name: "Infusión de Luz", row: 9, col: 1, max: 2, current: 0, reqId: "h_holy_shock", desc: "Tus golpes críticos con Choque Sagrado reducen el tiempo de lanzamiento de tu siguiente Destello de Luz 0.75/1.5 s o aumentan el crítico de Luz Sagrada un 10/20%." },
          { id: "h_enlight_judg", name: "Sentencias Ilum.", row: 9, col: 2, max: 2, current: 0, desc: "Aumenta el alcance de tus Sentencias 15/30 m y aumenta tu índice de golpe un 2/4%." },
          { id: "h_beacon", name: "Señal de la Luz", row: 10, col: 1, max: 1, current: 0, desc: "El objetivo se convierte en una Señal de la Luz para todos los miembros en un radio de 60 m. Cualquier sanación que lances sobre ellos también sanará un 100% a la Señal durante 1 min." }
        ]
      },
      {
        name: "Protección",
        points: 0,
        talents: [
          { id: "p_divinity", name: "Divinidad", row: 0, col: 1, max: 5, current: 0, desc: "Aumenta toda la sanación realizada por ti y toda la sanación recibida un 1/2/3/4/5%." },
          { id: "p_div_str", name: "Fuerza Divina", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta tu fuerza total un 3/6/9/12/15%." },
          { id: "p_stoicism", name: "Estoicismo", row: 1, col: 0, max: 3, current: 0, desc: "Reduce la duración de todos los efectos de Aturdimiento un 10/20/30% y reduce la probabilidad de que tus hechizos sean disipados un 10/20/30%." },
          { id: "p_guard_favor", name: "Favor Guardián", row: 1, col: 1, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tu Mano de protección 60/120 s y aumenta la duración de Mano de libertad 2/4 s." },
          { id: "p_antic", name: "Anticipación", row: 1, col: 2, max: 5, current: 0, desc: "Aumenta tu probabilidad de esquivar un 1/2/3/4/5%." },
          { id: "p_div_sac", name: "Sacrificio Divino", row: 2, col: 0, max: 1, current: 0, desc: "Transfiere un 30% de todo el daño recibido por los miembros del grupo al paladín durante 10 s (se cancela al bajar del 20% de salud)." },
          { id: "p_imp_rf", name: "Furia Recta Mej.", row: 2, col: 1, max: 3, current: 0, desc: "Mientras Furia recta está activa, todo el daño recibido se reduce un 2/4/6%." },
          { id: "p_toughness", name: "Consistencia", row: 2, col: 2, max: 5, current: 0, desc: "Aumenta el valor de armadura de los objetos un 2/4/6/8/10% y reduce la duración de los efectos de reducción de movimiento un 6/12/18/24/30%." },
          { id: "p_div_guard", name: "Guardián Divino", row: 3, col: 0, max: 2, current: 0, reqId: "p_div_sac", desc: "Cuando Sacrificio divino está activo, el daño recibido por el grupo y banda se reduce un 10/20% adicional durante 6 s." },
          { id: "p_imp_hoj", name: "Martillo Just. Mej.", row: 3, col: 1, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tu hechizo Martillo de justicia 10/20 s." },
          { id: "p_imp_devo", name: "Aura Devoción Mej.", row: 3, col: 2, max: 3, current: 0, desc: "Aumenta el bonus de armadura de tu Aura de devoción un 17/34/50% y aumenta la sanación recibida por los afectados un 2/4/6%." },
          { id: "p_bless_sanc", name: "Bend. Salvaguardia", row: 4, col: 1, max: 1, current: 0, desc: "Otorga una bendición que reduce todo el daño recibido un 3%, aumenta fuerza y aguante un 10%, y restaura 2% de maná al bloquear, parar o esquivar." },
          { id: "p_reckoning", name: "Expiación", row: 4, col: 2, max: 5, current: 0, desc: "Otorga un 2/4/6/8/10% de probabilidad tras recibir daño de que tus próximos 4 golpes con arma generen un ataque extra." },
          { id: "p_sacred_duty", name: "Deber Sagrado", row: 5, col: 0, max: 2, current: 0, desc: "Aumenta tu aguante total un 2/4% y reduce el tiempo de reutilización de Escudo divino y Protección divina 30/60 s." },
          { id: "p_one_hand", name: "Espec. 1 Mano", row: 5, col: 2, max: 3, current: 0, desc: "Aumenta todo el daño que infliges un 4/7/10% cuando llevas equipada un arma cuerpo a cuerpo de una mano." },
          { id: "p_spir_attun", name: "Armonía Espiritual", row: 6, col: 0, max: 2, current: 0, desc: "Facultad pasiva que otorga al paladín maná igual al 5/10% de la cantidad sanada cuando otros aliados le sanan." },
          { id: "p_holy_shield", name: "Escudo Sagrado", row: 6, col: 1, max: 1, current: 0, reqId: "p_bless_sanc", desc: "Aumenta la probabilidad de bloquear un 30% durante 10 s e inflige daño Sagrado por cada bloqueo (8 cargas)." },
          { id: "p_ardent_def", name: "Defensor Ardiente", row: 6, col: 2, max: 3, current: 0, desc: "El daño que te deje por debajo del 35% de salud se reduce un 7/13/20%. Además, un ataque que te mataría te sana hasta un 10/20/30% (2 min CD)." },
          { id: "p_redoubt", name: "Baluarte", row: 7, col: 0, max: 3, current: 0, desc: "Aumenta tu valor de bloqueo un 10/20/30% y los ataques dañinos contra ti tienen un 10% de probabilidad de aumentar tu bloqueo un 10/20/30%." },
          { id: "p_comb_exp", name: "Pericia Combate", row: 7, col: 2, max: 3, current: 0, desc: "Aumenta tu pericia en 2/4/6, el aguante total un 2/4/6% y la probabilidad de golpe crítico un 2/4/6%." },
          { id: "p_touched_light", name: "Tocado por la Luz", row: 8, col: 0, max: 3, current: 0, desc: "Aumenta tu poder con hechizos en una cantidad igual al 20/40/60% de tu fuerza y aumenta la sanación crítica un 10/20/30%." },
          { id: "p_aveng_shield", name: "Escudo Vengador", row: 8, col: 1, max: 1, current: 0, reqId: "p_holy_shield", desc: "Lanza un escudo sagrado al enemigo que inflige daño Sagrado, lo atonta y salta hasta a 2 enemigos cercanos." },
          { id: "p_guarded_light", name: "Guía de la Luz", row: 8, col: 2, max: 2, current: 0, desc: "Reduce el daño con hechizos recibido un 3/6% y otorga un 50/100% de probabilidad de reiniciar la duración de Súplica divina al golpear." },
          { id: "p_shield_temp", name: "Escudo Templario", row: 9, col: 1, max: 3, current: 0, reqId: "p_aveng_shield", desc: "Reduce todo el daño recibido un 1/2/3% y otorga a Escudo de vengador un 33/66/100% de probabilidad de silenciar a los objetivos 3 s." },
          { id: "p_judg_just", name: "Sentencias Justos", row: 9, col: 2, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de Martillo del honrado 1/2 s y tus Sentencias reducen la velocidad de ataque cuerpo a cuerpo del objetivo un 10/20%." },
          { id: "p_hammer_right", name: "Martillo Honrado", row: 10, col: 1, max: 1, current: 0, desc: "Golpea al objetivo actual y hasta a 2 objetivos cercanos más, infligiendo 4 veces el daño por segundo de tu arma principal como daño Sagrado." }
        ]
      },
      {
        name: "Reprensión",
        points: 0,
        talents: [
          { id: "r_deflection", name: "Desvío", row: 0, col: 1, max: 5, current: 0, desc: "Aumenta tu probabilidad de parar un 1/2/3/4/5%." },
          { id: "r_benediction", name: "Bendición", row: 0, col: 2, max: 5, current: 0, desc: "Reduce el coste de maná de todos los hechizos instantáneos un 2/4/6/8/10%." },
          { id: "r_imp_judg", name: "Sentencias Mej.", row: 1, col: 0, max: 2, current: 0, desc: "Reduce el tiempo de reutilización de tus hechizos de Sentencia 1/2 s." },
          { id: "r_heart_crus", name: "Corazón Cruzado", row: 1, col: 1, max: 3, current: 0, desc: "Además del efecto normal, tus Sentencias también aumentan la probabilidad de golpe crítico de todos los ataques contra ese objetivo un 1/2/3%." },
          { id: "r_imp_boa", name: "Bend. Poderío Mej.", row: 1, col: 2, max: 2, current: 0, desc: "Aumenta el bonus de poder de ataque de tu Bendición de poderío un 12/25%." },
          { id: "r_vindication", name: "Vindicación", row: 2, col: 0, max: 2, current: 0, desc: "Otorga a los ataques dañinos del paladín la probabilidad de reducir el poder de ataque del objetivo 23/46% (a nivel 80) durante 10 s." },
          { id: "r_conviction", name: "Convicción", row: 2, col: 1, max: 5, current: 0, desc: "Aumenta tu probabilidad de lograr un golpe crítico con todos los hechizos y ataques un 1/2/3/4/5%." },
          { id: "r_seal_comm", name: "Sello de Orden", row: 2, col: 2, max: 1, current: 0, desc: "Todos los ataques cuerpo a cuerpo infligen un 36% de daño de arma como daño Sagrado adicional y golpean hasta a 2 objetivos extra." },
          { id: "r_pursuit_just", name: "Búsqueda Justicia", row: 2, col: 3, max: 2, current: 0, desc: "Reduce la duración de todos los efectos de Desarmar un 25/50% y aumenta la velocidad de movimiento y de montura un 8/15%." },
          { id: "r_eye_for_eye", name: "Ojo por Ojo", row: 3, col: 0, max: 2, current: 0, desc: "Todos los golpes críticos contra ti infligen un 5/10% del daño recibido al atacante como daño Sagrado." },
          { id: "r_sanct_battle", name: "Santidad Batalla", row: 3, col: 2, max: 3, current: 0, desc: "Aumenta tu probabilidad de golpe crítico con hechizos y ataques cuerpo a cuerpo un 1/2/3% y aumenta el daño de Exorcismo y Golpe de cruzado un 5/10/15%." },
          { id: "r_crusade", name: "Cruzada", row: 3, col: 3, max: 3, current: 0, desc: "Aumenta todo el daño infligido un 1/2/3% y todo el daño infligido contra humanoides, demonios, no-muertos y elementales un 1/2/3% adicional." },
          { id: "r_two_hand", name: "Espec. 2 Manos", row: 4, col: 0, max: 3, current: 0, desc: "Aumenta el daño que infliges con armas cuerpo a cuerpo de dos manos un 2/4/6%." },
          { id: "r_sanct_ret", name: "Reprensión Santif.", row: 4, col: 2, max: 1, current: 0, desc: "Aumenta el daño infligido por Aura de reprensión un 50% y todo el daño causado por objetivos afectados por cualquiera de tus auras aumenta un 3%." },
          { id: "r_vengeance", name: "Venganza", row: 5, col: 1, max: 3, current: 0, reqId: "r_conviction", desc: "Otorga un 1/2/3% de bonus de daño físico y Sagrado durante 30 s tras lograr un golpe crítico (se acumula hasta 3 veces)." },
          { id: "r_div_purpose", name: "Propósito Divino", row: 5, col: 2, max: 2, current: 0, desc: "Reduce tu probabilidad de ser alcanzado por hechizos y ataques a distancia un 2/4% y otorga a Mano de libertad un 50/100% de probabilidad de eliminar efectos de Aturdimiento." },
          { id: "r_art_of_war", name: "El Arte de la Guerra", row: 6, col: 0, max: 2, current: 0, desc: "Aumenta el daño crítico de Sentencias, Golpe de cruzado y Tormenta divina un 5/10% y tus golpes críticos cuerpo a cuerpo hacen que tu siguiente Destello de Luz o Exorcismo sea instantáneo." },
          { id: "r_repentance", name: "Arrepentimiento", row: 6, col: 1, max: 1, current: 0, desc: "Pone al objetivo enemigo en estado de meditación, incapacitándolo hasta 1 min (6 s en PvP). El daño despierta al objetivo." },
          { id: "r_judg_wise", name: "Sentencias Sabios", row: 6, col: 2, max: 3, current: 0, desc: "Tus Sentencias dañinas tienen un 33/66/100% de probabilidad de otorgar Reabastecimiento a hasta 10 miembros de banda y te otorgan al instante un 25% de tu maná base." },
          { id: "r_fanaticism", name: "Fanatismo", row: 7, col: 1, max: 3, current: 0, reqId: "r_repentance", desc: "Aumenta la probabilidad de golpe crítico de todas las Sentencias que puedan ser críticas un 6/12/18% y reduce la amenaza generada un 10/20/30%." },
          { id: "r_sanct_wrath", name: "Cólera Santificada", row: 7, col: 2, max: 2, current: 0, desc: "Aumenta la probabilidad de crítico de Martillo de cólera un 25/50%, reduce el CD de Cólera vengativa 30/60 s y hace que el 25/50% de tu daño ignore efectos de reducción de daño." },
          { id: "r_swift_ret", name: "Reprensión Presta", row: 8, col: 0, max: 3, current: 0, desc: "Tus auras también aumentan la velocidad de lanzamiento, cuerpo a cuerpo y a distancia un 1/2/3%." },
          { id: "r_crus_strike", name: "Golpe de Cruzado", row: 8, col: 1, max: 1, current: 0, desc: "Un golpe instantáneo que inflige un 75% de daño con arma." },
          { id: "r_sheath_light", name: "Vaina de Luz", row: 8, col: 2, max: 3, current: 0, desc: "Aumenta tu poder con hechizos en una cantidad igual al 10/20/30% de tu poder de ataque y tus sanaciones críticas sanan un 20/40/60% adicional durante 12 s." },
          { id: "r_right_veng", name: "Venganza Honrada", row: 9, col: 1, max: 3, current: 0, desc: "Cuando tus Sentencias, Golpe de cruzado o Tormenta divina logran un golpe crítico, infligen un 10/20/30% de daño Sagrado extra durante 8 s." },
          { id: "r_div_storm", name: "Tormenta Divina", row: 10, col: 1, max: 1, current: 0, desc: "Un ataque con arma instantáneo que inflige un 110% de daño con arma a hasta 4 enemigos en un radio de 8 m y sana hasta a 3 miembros del grupo por el 25% del daño infligido." }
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
        points: 0,
        talents: [
          { id: "h_imp_hawk", name: "Aspecto Halcón Mej.", row: 0, col: 1, max: 5, current: 0, desc: "Mientras Aspecto del halcón está activo, tus ataques a distancia normales tienen un 10% de probabilidad de aumentar la velocidad de ataque un 3/6/9/12/15% durante 12 s." },
          { id: "h_end_train", name: "Entren. Robustez", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta la salud de tu mascota un 2/4/6/8/10% y tu salud total un 1/2/3/4/5%." },
          { id: "h_focused_fire", name: "Fuego Enfocado", row: 1, col: 0, max: 2, current: 0, desc: "Todo el daño que infliges aumenta un 1/2% mientras tu mascota está activa, y la probabilidad de golpe crítico de Matar aumenta un 10/20%." },
          { id: "h_imp_aspect_monkey", name: "Aspecto Mono Mej.", row: 1, col: 1, max: 3, current: 0, desc: "Aumenta el bonus de esquivar de tu Aspecto del mono y Aspecto del dracohalcón un 2/4/6%." },
          { id: "h_thick_hide", name: "Pellejo Grueso", row: 1, col: 2, max: 3, current: 0, desc: "Aumenta el índice de armadura de tus mascotas un 7/14/20% y tu armadura obtenida de objetos un 4/7/10%." },
          { id: "h_imp_revive_pet", name: "Revivir Mascota Mej.", row: 1, col: 3, max: 2, current: 0, desc: "Reduce el tiempo de lanzamiento de Revivir mascota 3/6 s, el coste de maná un 20/40% y aumenta la salud con la que revive un 15/30%." },
          { id: "h_pathfinding", name: "Desbravar", row: 2, col: 0, max: 2, current: 0, desc: "Aumenta el bonus de velocidad de tus Aspectos de guepardo y manada un 4/8% y aumenta tu velocidad montado un 5/10%." },
          { id: "h_aspect_mastery", name: "Maestría Aspectos", row: 2, col: 1, max: 1, current: 0, desc: "Mejora tus aspectos: Víbora reduce menos daño, Mono reduce daño recibido un 5%, Halcón aumenta poder de ataque un 30% y Manada no atonta." },
          { id: "h_unleashed_fury", name: "Furia Desatada", row: 2, col: 2, max: 5, current: 0, desc: "Aumenta el daño infligido por tus mascotas un 3/6/9/12/15%." },
          { id: "h_imp_mend_pet", name: "Aliviar Mascota Mej.", row: 3, col: 1, max: 2, current: 0, desc: "Reduce el coste de maná de Aliviar mascota un 10/20% y le otorga un 25/50% de probabilidad de eliminar 1 maldición, enfermedad, magia o veneno en cada pulso." },
          { id: "h_ferocity", name: "Ferocidad", row: 3, col: 2, max: 5, current: 0, desc: "Aumenta la probabilidad de golpe crítico de tus mascotas un 2/4/6/8/10%." },
          { id: "h_spirit_bond", name: "Vínculo Espíritu", row: 4, col: 0, max: 2, current: 0, desc: "Mientras tu mascota está activa, ambos regeneráis un 1/2% de salud total cada 10 s y aumenta toda la sanación recibida por ambos un 5/10%." },
          { id: "h_intimidation", name: "Intimidación", row: 4, col: 1, max: 1, current: 0, desc: "Ordena a tu mascota intimidar al objetivo, causando gran amenaza y aturdiéndolo durante 3 s." },
          { id: "h_bestial_disc", name: "Disciplina Bestial", row: 4, col: 3, max: 2, current: 0, desc: "Aumenta la regeneración de enfoque de tus mascotas un 50/100%." },
          { id: "h_animal_handler", name: "Adiestrador", row: 5, col: 0, max: 2, current: 0, desc: "Aumenta el poder de ataque de tu mascota un 5/10% y la duración de Llamada de maestro 3/6 s." },
          { id: "h_frenzy", name: "Frenesí", row: 5, col: 2, max: 5, current: 0, reqId: "h_ferocity", desc: "Otorga a tu mascota un 20/40/60/80/100% de probabilidad de ganar un 30% de velocidad de ataque durante 8 s tras asestar un golpe crítico." },
          { id: "h_ferocious_insp", name: "Inspiración Feroz", row: 6, col: 0, max: 3, current: 0, desc: "Todos los miembros del grupo y banda infligen un 1/2/3% más de daño durante 10 s tras un crítico de tu mascota. También aumenta el daño de Disparo Arcano y Firme un 3/6/9%." },
          { id: "h_bestial_wrath", name: "Cólera de las Bestias", row: 6, col: 1, max: 1, current: 0, reqId: "h_intimidation", desc: "Enfurece a tu mascota aumentando su daño un 50% durante 10 s. Mientras está enfurecida es inmune a efectos de pérdida de control." },
          { id: "h_catlike_reflex", name: "Reflejos Felinos", row: 6, col: 2, max: 3, current: 0, desc: "Aumenta tu probabilidad de esquivar un 1/2/3% y la de tu mascota un 3/6/9%. Reduce el tiempo de reutilización de Matar 10/20/30 s." },
          { id: "h_invigoration", name: "Vigorización", row: 7, col: 0, max: 2, current: 0, desc: "Cuando tu mascota asesta un golpe crítico con una facultad especial, tienes un 50/100% de probabilidad de regenerar al instante un 1% de maná." },
          { id: "h_serpents_swift", name: "Presteza Serpiente", row: 7, col: 2, max: 5, current: 0, desc: "Aumenta tu velocidad de ataque de combate a distancia un 4/8/12/16/20% y la velocidad de ataque cuerpo a cuerpo de tu mascota un 4/8/12/16/20%." },
          { id: "h_longevity", name: "Longevidad", row: 8, col: 0, max: 3, current: 0, desc: "Reduce el tiempo de reutilización de Cólera de las bestias, Intimidación y las facultades especiales de tu mascota un 10/20/30%." },
          { id: "h_beast_within", name: "La Bestia Interior", row: 8, col: 1, max: 1, current: 0, reqId: "h_bestial_wrath", desc: "Aumenta todo el daño que infliges un 10% y reduce el coste de maná de todos los hechizos un 50%. Cuando usas Cólera de las bestias, tú también te vuelves imparable 10 s." },
          { id: "h_cobra_strikes", name: "Golpes de Cobra", row: 8, col: 2, max: 3, current: 0, desc: "Tus golpes críticos con Disparo Arcano, Disparo Firme o Matar tienen un 20/40/60% de probabilidad de hacer que los próximos 2 ataques especiales de tu mascota sean críticos." },
          { id: "h_kindred_spirits", name: "Espíritus Afines", row: 9, col: 1, max: 5, current: 0, desc: "Aumenta el daño de tu mascota un 4/8/12/16/20% y aumenta tu velocidad de movimiento y la de tu mascota un 2/4/6/8/10% mientras está activa." },
          { id: "h_beast_mastery", name: "Maestría Bestias", row: 10, col: 1, max: 1, current: 0, desc: "Dominas el arte del entrenamiento de bestias, obteniendo la capacidad de domesticar mascotas exóticas y aumentando los puntos de talento de tu mascota en 4." }
        ]
      },
      {
        name: "Puntería",
        points: 0,
        talents: [
          { id: "h_imp_conc", name: "Disparo Conmoc. Mej.", row: 0, col: 0, max: 2, current: 0, desc: "Aumenta la duración del efecto de atontamiento de tu Disparo de conmoción 1/2 s." },
          { id: "h_focused_aim", name: "Puntería Focaliz.", row: 0, col: 1, max: 3, current: 0, desc: "Reduce el retraso sufrido al recibir daño mientras lanzas Disparo Firme un 23/46/70% y aumenta tu probabilidad de golpear un 1/2/3%." },
          { id: "h_lethal_shots", name: "Disparos Letales", row: 0, col: 2, max: 5, current: 0, desc: "Aumenta tu probabilidad de golpe crítico con armas a distancia un 1/2/3/4/5%." },
          { id: "h_careful_aim", name: "Puntería Cuidadosa", row: 1, col: 0, max: 3, current: 0, desc: "Aumenta tu poder de ataque a distancia en una cantidad igual al 33/66/100% de tu intelecto total." },
          { id: "h_imp_hm", name: "Marca Cazador Mej.", row: 1, col: 1, max: 3, current: 0, desc: "Aumenta el bonus de poder de ataque de tu Marca del cazador un 10/20/30% y reduce su coste de maná un 33/66/100%." },
          { id: "h_mortal_shots", name: "Disparos Mortales", row: 1, col: 2, max: 5, current: 0, desc: "Aumenta el bonus de daño de golpe crítico de tus facultades a distancia un 6/12/18/24/30%." },
          { id: "h_go_for_throat", name: "A la Yugular", row: 2, col: 0, max: 2, current: 0, desc: "Tus golpes críticos a distancia hacen que tu mascota genere 25/50 p. de enfoque." },
          { id: "h_imp_arcane", name: "Disparo Arcano Mej.", row: 2, col: 1, max: 3, current: 0, desc: "Aumenta el daño infligido por tu Disparo Arcano un 5/10/15%." },
          { id: "h_aimed_shot", name: "Disparo de Puntería", row: 2, col: 2, max: 1, current: 0, reqId: "h_mortal_shots", desc: "Un disparo certero instantáneo que aumenta el daño a distancia y reduce la sanación recibida por el objetivo un 50% durante 10 s." },
          { id: "h_rapid_killing", name: "Matanza Rápida", row: 2, col: 3, max: 2, current: 0, desc: "Reduce el CD de Fuego rápido 1/2 min. Tras matar a un objetivo que dé experiencia u honor, tu siguiente Disparo de puntería, Arcano o Quimera inflige un 10/20% más de daño." },
          { id: "h_imp_stings", name: "Picaduras Mej.", row: 3, col: 1, max: 3, current: 0, desc: "Aumenta el daño de Picadura de serpiente y Picadura de dracoleón un 10/20/30%, el maná drenado por Víbora un 10/20/30% y reduce la probabilidad de disipación un 10/20/30%." },
          { id: "h_efficiency", name: "Eficiencia", row: 3, col: 2, max: 5, current: 0, desc: "Reduce el coste de maná de tus disparos y picaduras un 3/6/9/12/15%." },
          { id: "h_conc_barrage", name: "Tromba Conmocionante", row: 4, col: 0, max: 2, current: 0, desc: "Tus ataques con Disparo de quimera y Multidisparo tienen un 50/100% de probabilidad de atontar al objetivo durante 4 s." },
          { id: "h_readiness", name: "Disposición", row: 4, col: 1, max: 1, current: 0, desc: "Cuando se activa, esta facultad termina inmediatamente el tiempo de reutilización de tus otras facultades de cazador." },
          { id: "h_barrage", name: "Tromba", row: 4, col: 2, max: 3, current: 0, desc: "Aumenta el daño infligido por tus facultades Multidisparo, Disparo de puntería y Salva un 4/8/12%." },
          { id: "h_combat_exp", name: "Experiencia Combate", row: 5, col: 0, max: 2, current: 0, desc: "Aumenta tu agilidad total un 2/4% y tu intelecto total un 3/6%." },
          { id: "h_ranged_spec", name: "Espec. Armas Distancia", row: 5, col: 3, max: 3, current: 0, desc: "Aumenta el daño que infliges con armas a distancia un 1/3/5%." },
          { id: "h_piercing_shots", name: "Disparos Perforantes", row: 6, col: 0, max: 3, current: 0, desc: "Tus golpes críticos con Disparo de puntería, Disparo Firme y Disparo de quimera hacen sangrar al objetivo por un 10/20/30% del daño infligido durante 8 s." },
          { id: "h_trueshot_aura", name: "Aura de Disparo Certero", row: 6, col: 1, max: 1, current: 0, reqId: "h_readiness", desc: "Aumenta un 10% el poder de ataque de los miembros del grupo y banda en un radio de 100 m." },
          { id: "h_imp_barrage", name: "Tromba Mej.", row: 6, col: 2, max: 3, current: 0, reqId: "h_barrage", desc: "Aumenta la probabilidad de golpe crítico de Multidisparo y Disparo de puntería un 4/8/12% y evita interrupciones por daño al canalizar Salva un 33/66/100%." },
          { id: "h_master_marksman", name: "Maestro Tirador", row: 7, col: 1, max: 5, current: 0, desc: "Aumenta tu probabilidad de golpe crítico un 1/2/3/4/5% y reduce el coste de maná de Disparo Firme, Disparo de puntería y Disparo de quimera un 5/10/15/20/25%." },
          { id: "h_rapid_recup", name: "Recuperación Rápida", row: 7, col: 2, max: 2, current: 0, desc: "Ganas un 2/4% de tu maná cada 3 s mientras estás bajo Fuego rápido, y obtienes un 1/2% de maná cada 2 s durante 6 s al activar Matanza rápida." },
          { id: "h_wild_quiver", name: "Carcaj Salvaje", row: 8, col: 0, max: 3, current: 0, desc: "Tienes un 4/8/12% de probabilidad de disparar una flecha adicional con tus disparos automáticos que inflige un 80% de daño de Naturaleza." },
          { id: "h_silencing_shot", name: "Disparo Silenciador", row: 8, col: 1, max: 1, current: 0, reqId: "h_master_marksman", desc: "Un disparo que inflige un 50% de daño con arma e interrumpe el lanzamiento de hechizos y silencia al objetivo durante 3 s." },
          { id: "h_imp_steady", name: "Disparo Firme Mej.", row: 8, col: 2, max: 3, current: 0, desc: "Tus golpes con Disparo Firme tienen un 5/10/15% de probabilidad de aumentar el daño de tu siguiente Disparo de puntería, Arcano o Quimera un 15% y reducir su coste un 20%." },
          { id: "h_marked_death", name: "Marcado para Morir", row: 9, col: 1, max: 5, current: 0, desc: "Aumenta el daño infligido por tus disparos y facultades especiales de mascota sobre objetivos marcados un 1/2/3/4/5% y aumenta el daño crítico de Disparo de puntería, Firme, Quimera y Matar un 2/4/6/8/10%." },
          { id: "h_chimera_shot", name: "Disparo de Quimera", row: 10, col: 1, max: 1, current: 0, desc: "Inflige un 125% de daño con arma, reinicia la duración de tu Picadura en el objetivo y activa un efecto extra según la picadura activa (Serpiente inflige daño extra)." }
        ]
      },
      {
        name: "Supervivencia",
        points: 0,
        talents: [
          { id: "h_imp_tracking", name: "Rastreo Mej.", row: 0, col: 0, max: 5, current: 0, desc: "Mientras rastreas bestias, demonios, dragonantes, elementales, gigantes, humanoides o no-muertos, todo el daño infligido a esos tipos aumenta un 1/2/3/4/5%." },
          { id: "h_hawk_eye", name: "Ojo de Halcón", row: 0, col: 1, max: 3, current: 0, desc: "Aumenta el alcance de tus armas a distancia 2/4/6 m." },
          { id: "h_savage_strikes", name: "Golpes Salvajes", row: 0, col: 2, max: 2, current: 0, desc: "Aumenta la probabilidad de golpe crítico de Golpe de raptor, Mordedura de mangosta y Contraataque un 10/20%." },
          { id: "h_surefooted", name: "Pies de Plomo", row: 1, col: 0, max: 3, current: 0, desc: "Reduce la duración de los efectos de reducción de movimiento usados contra ti un 10/20/30%." },
          { id: "h_entrapment", name: "Atrapamiento", row: 1, col: 1, max: 3, current: 0, desc: "Cuando tu Trampa de escarcha o Trampa de culebras se activa, atrapa a todos los objetivos afectados impidiendo que se muevan durante 2/3/4 s." },
          { id: "h_trap_mastery", name: "Maestría Trampas", row: 1, col: 2, max: 3, current: 0, desc: "Aumenta la duración de Trampa congelante y de escarcha un 10/20/30%, el daño periódico de Inmolación y Explosiva un 10/20/30% e invoca 2/4/6 culebras extra." },
          { id: "h_survival_inst", name: "Instintos Superv.", row: 1, col: 3, max: 2, current: 0, desc: "Reduce todo el daño recibido un 2/4% y aumenta la probabilidad de golpe crítico de Disparo Arcano, Disparo Firme y Disparo explosivo un 2/4%." },
          { id: "h_survivalist", name: "Superviviente", row: 2, col: 0, max: 5, current: 0, desc: "Aumenta tu aguante total un 2/4/6/8/10%." },
          { id: "h_scatter_shot", name: "Disparo Dispersión", row: 2, col: 1, max: 1, current: 0, desc: "Un disparo de corto alcance que inflige un 50% de daño con arma y desorienta al objetivo durante 4 s. Cualquier daño cancelará el efecto." },
          { id: "h_deflection_h", name: "Desvío", row: 2, col: 2, max: 3, current: 0, desc: "Aumenta tu probabilidad de parar un 1/2/3% y reduce la duración de todos los efectos de Desarmar usados contra ti un 16/25/50%." },
          { id: "h_survival_tact", name: "Tácticas Superv.", row: 2, col: 3, max: 2, current: 0, desc: "Reduce la probabilidad de que te resistan Fingir muerte y todas las trampas un 2/4% y reduce el tiempo de reutilización de Separación 2/4 s." },
          { id: "h_tnt", name: "TNT", row: 3, col: 1, max: 3, current: 0, desc: "Aumenta el daño infligido por Disparo explosivo, Trampa explosiva, Trampa de inmolación y Flecha negra un 2/4/6%." },
          { id: "h_lock_and_load", name: "Bloquear y Cargar", row: 3, col: 3, max: 3, current: 0, desc: "Tienes un 33/66/100% de probabilidad cuando atrapas un objetivo con Trampa congelante o de escarcha, y un 2/4/6% con Flecha negra o Trampa explosiva, de hacer que tus próximos 2 Disparo Arcano o Explosivo no activen CD ni gasten maná." },
          { id: "h_hunter_vs_wild", name: "Cazador vs Naturaleza", row: 4, col: 0, max: 3, current: 0, desc: "Aumenta tu poder de ataque y el de tu mascota en una cantidad igual al 10/20/30% de tu aguante total." },
          { id: "h_killer_instinct", name: "Instinto Asesino", row: 4, col: 1, max: 3, current: 0, desc: "Aumenta tu probabilidad de golpe crítico con todos los ataques un 1/2/3%." },
          { id: "h_counterattack", name: "Contraataque", row: 4, col: 2, max: 1, current: 0, reqId: "h_deflection_h", desc: "Un golpe disponible tras parar un ataque del oponente. Inflige daño e inmoviliza al objetivo durante 5 s." },
          { id: "h_lightning_reflex", name: "Reflejos Relámpago", row: 5, col: 0, max: 5, current: 0, desc: "Aumenta tu agilidad total un 3/6/9/12/15%." },
          { id: "h_resourcefulness", name: "Inventiva", row: 5, col: 2, max: 3, current: 0, desc: "Reduce el coste de maná de todas las trampas, facultades cuerpo a cuerpo y Flecha negra un 20/40/60% y reduce el tiempo de reutilización de todas las trampas y Flecha negra 2/4/6 s." },
          { id: "h_expose_weakness", name: "Exponer Debilidad", row: 6, col: 0, max: 3, current: 0, reqId: "h_lightning_reflex", desc: "Tus golpes críticos a distancia tienen un 33/66/100% de probabilidad de otorgarte un bonus de poder de ataque igual al 25% de tu agilidad durante 7 s." },
          { id: "h_wyvern_sting", name: "Picadura Dracoleón", row: 6, col: 1, max: 1, current: 0, reqId: "h_killer_instinct", desc: "Un disparo punzante que duerme al objetivo durante 30 s (6 s en PvP). Cualquier daño cancelará el sueño. Al despertar inflige daño de Naturaleza durante 6 s." },
          { id: "h_thrill_hunt", name: "Emoción de la Caza", row: 6, col: 2, max: 3, current: 0, desc: "Otorga un 33/66/100% de probabilidad de recuperar el 40% del coste de maná de cualquier disparo que aseste un golpe crítico." },
          { id: "h_master_tactician", name: "Maestro Táctico", row: 7, col: 0, max: 5, current: 0, desc: "Tus ataques a distancia exitosos tienen un 10% de probabilidad de aumentar tu probabilidad de golpe crítico con todos los ataques un 2/4/6/8/10% durante 8 s." },
          { id: "h_noxious_stings", name: "Picaduras Nocivas", row: 7, col: 1, max: 3, current: 0, reqId: "h_wyvern_sting", desc: "Si disipan tu Picadura de dracoleón, el disipador queda afligido durante 10 s. Además, aumenta todo el daño infligido a objetivos afectados por tu Picadura de serpiente un 1/2/3%." },
          { id: "h_point_no_escape", name: "Sin Escapatoria", row: 8, col: 0, max: 2, current: 0, desc: "Aumenta la probabilidad de golpe crítico de todos tus ataques sobre objetivos afectados por tu Trampa congelante, Trampa de escarcha o Flecha negra un 3/6%." },
          { id: "h_black_arrow", name: "Flecha Negra", row: 8, col: 1, max: 1, current: 0, desc: "Dispara una Flecha negra al objetivo que aumenta todo el daño que le infliges un 6% e inflige daño de las Sombras durante 15 s. Comparte CD con trampas de Fuego." },
          { id: "h_sniper_training", name: "Entren. Francotirador", row: 8, col: 3, max: 3, current: 0, desc: "Aumenta el daño de Matar un 5/10/15%, el crítico de Disparo mortal un 5/10/15% y tras estar quieto 6 s ganas un 2/4/6% de daño extra en Disparo Firme, de puntería, Negra y Explosivo durante 15 s." },
          { id: "h_hunting_party", name: "Partida de Caza", row: 9, col: 2, max: 3, current: 0, reqId: "h_thrill_hunt", desc: "Aumenta tu agilidad total un 1/2/3% y tus golpes críticos con Disparo Arcano, Disparo explosivo y Disparo Firme tienen un 33/66/100% de probabilidad de otorgar Reabastecimiento a hasta 10 miembros de banda." },
          { id: "h_explosive_shot", name: "Disparo Explosivo", row: 10, col: 1, max: 1, current: 0, reqId: "h_black_arrow", desc: "Disparas una carga explosiva al objetivo enemigo que inflige daño de Fuego inicialmente y cada segundo durante 2 s." }
        ]
      }
    ]
  },
  rogue: {
    name: "Pícaro",
    color: "#FFF569",
    trees: [
      { name: "Asesinato", points: 0, talents: [
        { id: "r_evisc", name: "Eviscerar Mej.", row: 0, col: 0, max: 3, current: 0 },
        { id: "r_rem", name: "Ataques Despiad.", row: 0, col: 1, max: 2, current: 0 },
        { id: "r_malice", name: "Malicia", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Combate", points: 0, talents: [
        { id: "r_gouge", name: "Gubia Mej.", row: 0, col: 0, max: 3, current: 0 },
        { id: "r_ss", name: "Golpe Sinies. Mej.", row: 0, col: 1, max: 2, current: 0 },
        { id: "r_dual", name: "Especializ. Doble", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Sutileza", points: 0, talents: [
        { id: "r_rel", name: "Golpes Implacab.", row: 0, col: 0, max: 5, current: 0 },
        { id: "r_dec", name: "Maestro Engaño", row: 0, col: 1, max: 3, current: 0 }
      ]}
    ]
  },
  priest: {
    name: "Sacerdote",
    color: "#FFFFFF",
    trees: [
      { name: "Disciplina", points: 0, talents: [
        { id: "pr_unb", name: "Voluntad Inqueb.", row: 0, col: 1, max: 5, current: 0 },
        { id: "pr_twin", name: "Disciplinas Gem.", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Sagrado", points: 0, talents: [
        { id: "pr_focus", name: "Enfoque Sanación", row: 0, col: 0, max: 2, current: 0 },
        { id: "pr_renew", name: "Renovar Mej.", row: 0, col: 1, max: 3, current: 0 }
      ]},
      { name: "Sombras", points: 0, talents: [
        { id: "pr_tap", name: "Transfusión Espíritu", row: 0, col: 0, max: 3, current: 0 },
        { id: "pr_dark", name: "Oscuridad", row: 0, col: 2, max: 5, current: 0 }
      ]}
    ]
  },
  dk: {
    name: "Caballero de la Muerte",
    color: "#C41F3B",
    trees: [
      { name: "Sangre", points: 0, talents: [
        { id: "dk_butch", name: "Carnicería", row: 0, col: 0, max: 2, current: 0 },
        { id: "dk_subv", name: "Subversión", row: 0, col: 1, max: 3, current: 0 },
        { id: "dk_blade", name: "Barrera de Filos", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Escarcha", points: 0, talents: [
        { id: "dk_imp", name: "Toque Helado Mej.", row: 0, col: 0, max: 3, current: 0 },
        { id: "dk_runic", name: "Maestría Poder", row: 0, col: 1, max: 2, current: 0 },
        { id: "dk_tough", name: "Consistencia", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Profano", points: 0, talents: [
        { id: "dk_vir", name: "Golpes Virulentos", row: 0, col: 0, max: 2, current: 0 },
        { id: "dk_vic", name: "Golpes Sañosos", row: 0, col: 1, max: 2, current: 0 },
        { id: "dk_virul", name: "Virulencia", row: 0, col: 2, max: 3, current: 0 }
      ]}
    ]
  },
  shaman: {
    name: "Chamán",
    color: "#0070DE",
    trees: [
      { name: "Elemental", points: 0, talents: [
        { id: "s_conv", name: "Convección", row: 0, col: 1, max: 5, current: 0 },
        { id: "s_conc", name: "Conmoción", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Mejora", points: 0, talents: [
        { id: "s_know", name: "Conoc. Ancestral", row: 0, col: 1, max: 5, current: 0 },
        { id: "s_thund", name: "Golpes Atronad.", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Restauración", points: 0, talents: [
        { id: "s_hw", name: "Ola Sanación Mej.", row: 0, col: 1, max: 5, current: 0 },
        { id: "s_tot", name: "Enfoque Totémico", row: 0, col: 2, max: 5, current: 0 }
      ]}
    ]
  },
  mage: {
    name: "Mago",
    color: "#69CCF0",
    trees: [
      { name: "Arcano", points: 0, talents: [
        { id: "m_sub", name: "Sutileza Arcana", row: 0, col: 0, max: 2, current: 0 },
        { id: "m_focus", name: "Enfoque Arcano", row: 0, col: 1, max: 3, current: 0 },
        { id: "m_stab", name: "Estabilidad Arcana", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Fuego", points: 0, talents: [
        { id: "m_fb", name: "Bola Fuego Mej.", row: 0, col: 0, max: 5, current: 0 },
        { id: "m_inc", name: "Incineración", row: 0, col: 1, max: 3, current: 0 }
      ]},
      { name: "Escarcha", points: 0, talents: [
        { id: "m_bite", name: "Mordedura Escarcha", row: 0, col: 0, max: 3, current: 0 },
        { id: "m_frb", name: "Descarga Esc. Mej.", row: 0, col: 1, max: 5, current: 0 }
      ]}
    ]
  },
  warlock: {
    name: "Brujo",
    color: "#9482C9",
    trees: [
      { name: "Aflicción", points: 0, talents: [
        { id: "wl_supp", name: "Supresión", row: 0, col: 1, max: 3, current: 0 },
        { id: "wl_corr", name: "Corrupción Mej.", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Demonología", points: 0, talents: [
        { id: "wl_hs", name: "Piedra Salud Mej.", row: 0, col: 0, max: 2, current: 0 },
        { id: "wl_imp", name: "Diablillo Mej.", row: 0, col: 1, max: 3, current: 0 },
        { id: "wl_hug", name: "Abrazo Demoníaco", row: 0, col: 2, max: 3, current: 0 }
      ]},
      { name: "Destrucción", points: 0, talents: [
        { id: "wl_sb", name: "Descarga Somb. Mej.", row: 0, col: 1, max: 5, current: 0 },
        { id: "wl_bane", name: "Aterrar", row: 0, col: 2, max: 5, current: 0 }
      ]}
    ]
  },
  druid: {
    name: "Druida",
    color: "#FF7D0A",
    trees: [
      { name: "Equilibrio", points: 0, talents: [
        { id: "d_star", name: "Cólera Estelar", row: 0, col: 1, max: 5, current: 0 },
        { id: "d_gen", name: "Génesis", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Combate Feral", points: 0, talents: [
        { id: "d_fer", name: "Ferocidad", row: 0, col: 1, max: 5, current: 0 },
        { id: "d_agg", name: "Agresión Feral", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Restauración", points: 0, talents: [
        { id: "d_motw", name: "Marca Salvaje Mej.", row: 0, col: 0, max: 2, current: 0 },
        { id: "d_foc", name: "Enfoque Naturaleza", row: 0, col: 1, max: 3, current: 0 }
      ]}
    ]
  }
};

function renderClassSelector() {
  const selector = document.getElementById("class-selector");
  selector.innerHTML = "";

  Object.keys(CLASSES).forEach((key) => {
    const cls = CLASSES[key];
    const btn = document.createElement("button");
    btn.className = "class-btn" + (key === currentClassKey ? " active" : "");
    btn.textContent = cls.name;
    btn.style.borderColor = cls.color;
    if (key === currentClassKey) {
      btn.style.color = cls.color;
    }

    btn.onclick = () => {
      if (currentClassKey !== key) {
        currentClassKey = key;
        resetTalents();
        renderClassSelector();
        render();
      }
    };
    selector.appendChild(btn);
  });
}

const modeBtn = document.getElementById("mode-btn");
modeBtn.onclick = () => {
  isRemoveMode = !isRemoveMode;
  modeBtn.textContent = isRemoveMode ? "- Restar" : "+ Sumar";
  modeBtn.className = isRemoveMode ? "mode-remove" : "mode-add";
};

function render() {
  const container = document.getElementById("trees-container");
container.innerHTML = "";
const currentClass = CLASSES[currentClassKey];
document.getElementById("points-left").textContent = MAX_POINTS - pointsSpentTotal;
document.getElementById("req-level").textContent = pointsSpentTotal === 0 ? 10 : pointsSpentTotal + 9;
currentClass.trees.forEach((tree) => {
const treeDiv = document.createElement("div");
treeDiv.className = "talent-tree";
treeDiv.innerHTML = `<h3 style="color: ${currentClass.color}">${tree.name} (${tree.points})</h3>`;
const grid = document.createElement("div");
grid.className = "tree-grid";
const maxRow = Math.max(3, ...tree.talents.map(t => t.row));
for (let r = 0; r <= maxRow; r++) {
for (let c = 0; c < 4; c++) {
const talent = tree.talents.find(t => t.row === r && t.col === c);
const cell = document.createElement("div");
if (talent) {
cell.className = "talent-node";
const canUnlock = tree.points >= talent.row * 5 && checkDependency(tree, talent);
if (talent.current === talent.max) cell.classList.add("maxed");
else if (canUnlock && pointsSpentTotal < MAX_POINTS) cell.classList.add("available");
cell.innerHTML = `<span>${talent.name}</span><span class="talent-points">${talent.current}/${talent.max}</span>`;
cell.onclick = () => {
if (isRemoveMode) removePoint(tree, talent);
else addPoint(tree, talent);
   showTooltip(tree, talent);
};
}
grid.appendChild(cell);
}
}
treeDiv.appendChild(grid);
container.appendChild(treeDiv);
});
}
function checkDependency(tree, talent) {
if (!talent.reqId) return true;
const reqTalent = tree.talents.find(t => t.id === talent.reqId);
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
const rowTalents = tree.talents.filter(t => t.row === r);
const rowPoints = rowTalents.reduce((sum, t) => sum + t.current, 0);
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
Object.values(CLASSES).forEach(cls => {
cls.trees.forEach(tree => {
tree.points = 0;
tree.talents.forEach(t => t.current = 0);
    document.getElementById("tooltip-panel").classList.add("tooltip-hidden");
});
});
}
document.getElementById("reset-btn").onclick = () => {
resetTalents();
render();
};
function showTooltip(tree, talent) {
  const panel = document.getElementById("tooltip-panel");
  document.getElementById("tt-name").textContent = talent.name;
  document.getElementById("tt-rank").textContent = "Rango " + talent.current + "/" + talent.max;

  const reqDiv = document.getElementById("tt-req");
  const missingPoints = (talent.row * 5) - tree.points;
  let reqMessages = [];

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
  document.getElementById("tt-desc").textContent = talent.desc || "Sin descripción disponible aún.";
  panel.classList.remove("tooltip-hidden");
}

document.getElementById("tt-close").onclick = function() {
  document.getElementById("tooltip-panel").classList.add("tooltip-hidden");
};
renderClassSelector();
render();

