const MAX_POINTS = 71;
let pointsSpentTotal = 0;
let isRemoveMode = false;
let currentClassKey = "paladin";

const CLASSES = {
  warrior: {
    name: "Guerrero",
    color: "#C79C6E",
    trees: [
      { name: "Armas", points: 0, talents: [
        { id: "w_hs", name: "Golpe Heroico", row: 0, col: 0, max: 3, current: 0 },
        { id: "w_def", name: "Desvío", row: 0, col: 1, max: 5, current: 0 },
        { id: "w_rend", name: "Desgarrar Mej.", row: 0, col: 2, max: 2, current: 0 }
      ]},
      { name: "Furia", points: 0, talents: [
        { id: "w_arm", name: "Armado Dientes", row: 0, col: 0, max: 3, current: 0 },
        { id: "w_boom", name: "Voz Retumbante", row: 0, col: 1, max: 2, current: 0 },
        { id: "w_cruel", name: "Crueldad", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Protección", points: 0, talents: [
        { id: "w_br", name: "Ira Sangrienta", row: 0, col: 0, max: 2, current: 0 },
        { id: "w_spec", name: "Especializ. Escudos", row: 0, col: 1, max: 5, current: 0 }
      ]}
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
      { name: "Bestias", points: 0, talents: [
        { id: "h_hawk", name: "Halcón Mej.", row: 0, col: 1, max: 5, current: 0 },
        { id: "h_end", name: "Entren. Robustez", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Puntería", points: 0, talents: [
        { id: "h_conc", name: "Disparo Conmoc.", row: 0, col: 0, max: 2, current: 0 },
        { id: "h_focus", name: "Puntería Focaliz.", row: 0, col: 1, max: 3, current: 0 },
        { id: "h_lethal", name: "Disparos Letales", row: 0, col: 2, max: 5, current: 0 }
      ]},
      { name: "Supervivencia", points: 0, talents: [
        { id: "h_track", name: "Rastreo Mej.", row: 0, col: 0, max: 5, current: 0 },
        { id: "h_hawk_eye", name: "Ojo de Halcón", row: 0, col: 1, max: 3, current: 0 }
      ]}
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

