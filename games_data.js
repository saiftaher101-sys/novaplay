const gamesList = [
    {
        "title": "لعبة 2048 - 2048",
        "en": "2048",
        "ar": "لعبة 2048",
        "category": "ذكاء وألغاز",
        "image": "covers/2048.jpg",
        "url": "2048.html"
    },
    {
        "title": "Minceraft I Notmine V6",
        "en": "Minceraft I Notmine V6",
        "ar": "",
        "category": "أركيد",
        "image": "covers/Minceraft-I-NotMine_V6.jpg",
        "url": "Minceraft-I-NotMine_V6.html"
    },
    {
        "title": "Planetclicker",
        "en": "Planetclicker",
        "ar": "",
        "category": "أركيد",
        "image": "covers/PlanetClicker.jpg",
        "url": "PlanetClicker.html"
    },
    {
        "title": "امونج اس - Among Us",
        "en": "Among Us",
        "ar": "امونج اس",
        "category": "أكشن ومغامرات",
        "image": "covers/among-us.jpg",
        "url": "among-us.html"
    },
    {
        "title": "الطيور الغاضبة - Angry Birds",
        "en": "Angry Birds",
        "ar": "الطيور الغاضبة",
        "category": "أركيد",
        "image": "covers/angry-birds.jpg",
        "url": "angry-birds.html"
    },
    {
        "title": "الطيور الغاضبة - Angry Birds Chrome",
        "en": "Angry Birds Chrome",
        "ar": "الطيور الغاضبة",
        "category": "أركيد",
        "image": "covers/angry_birds_chrome.jpg",
        "url": "angry_birds_chrome.html"
    },
    {
        "title": "Bad Piggies",
        "en": "Bad Piggies",
        "ar": "",
        "category": "أركيد",
        "image": "covers/bad-piggies.jpg",
        "url": "bad-piggies.html"
    },
    {
        "title": "بالدي - Baldi S Basics Classic Remastered",
        "en": "Baldi S Basics Classic Remastered",
        "ar": "بالدي",
        "category": "أكشن ومغامرات",
        "image": "covers/baldi_s_basics_classic_remastered.jpg",
        "url": "baldi_s_basics_classic_remastered.html"
    },
    {
        "title": "بالدي - Baldi S Basics Plus",
        "en": "Baldi S Basics Plus",
        "ar": "بالدي",
        "category": "أكشن ومغامرات",
        "image": "covers/baldi_s_basics_plus.jpg",
        "url": "baldi_s_basics_plus.html"
    },
    {
        "title": "بالدي - Baldi S Basics The Ultra Decompile",
        "en": "Baldi S Basics The Ultra Decompile",
        "ar": "بالدي",
        "category": "أكشن ومغامرات",
        "image": "covers/baldi_s_basics_the_ultra_decompile.jpg",
        "url": "baldi_s_basics_the_ultra_decompile.html"
    },
    {
        "title": "كرة سلة - Basketball Stars",
        "en": "Basketball Stars",
        "ar": "كرة سلة",
        "category": "رياضة",
        "image": "covers/basketball_stars.jpg",
        "url": "basketball_stars.html"
    },
    {
        "title": "Bitlife",
        "en": "Bitlife",
        "ar": "",
        "category": "أركيد",
        "image": "covers/bitlife.jpg",
        "url": "bitlife.html"
    },
    {
        "title": "Color Match",
        "en": "Color Match",
        "ar": "",
        "category": "ذكاء وألغاز",
        "image": "covers/color_match.jpg",
        "url": "color_match.html"
    },
    {
        "title": "رجل العصا - Count Masters  Stickman Games",
        "en": "Count Masters  Stickman Games",
        "ar": "رجل العصا",
        "category": "أكشن ومغامرات",
        "image": "covers/count_masters__stickman_games.jpg",
        "url": "count_masters__stickman_games.html"
    },
    {
        "title": "اقطع الحبل - Cut The Rope",
        "en": "Cut The Rope",
        "ar": "اقطع الحبل",
        "category": "ذكاء وألغاز",
        "image": "covers/cut_the_rope.jpg",
        "url": "cut_the_rope.html"
    },
    {
        "title": "Don T You Lecture Me",
        "en": "Don T You Lecture Me",
        "ar": "",
        "category": "أركيد",
        "image": "covers/don_t_you_lecture_me.jpg",
        "url": "don_t_you_lecture_me.html"
    },
    {
        "title": "دودل جامب - Doodle Jump",
        "en": "Doodle Jump",
        "ar": "دودل جامب",
        "category": "أركيد",
        "image": "covers/doodle_jump.jpg",
        "url": "doodle_jump.html"
    },
    {
        "title": "هروب - Escape Road",
        "en": "Escape Road",
        "ar": "هروب",
        "category": "سباقات",
        "image": "covers/escape_road.jpg",
        "url": "escape_road.html"
    },
    {
        "title": "هروب - Escape Road 2",
        "en": "Escape Road 2",
        "ar": "هروب",
        "category": "سباقات",
        "image": "covers/escape_road_2.jpg",
        "url": "escape_road_2.html"
    },
    {
        "title": "هروب - Escape Road 3",
        "en": "Escape Road 3",
        "ar": "هروب",
        "category": "سباقات",
        "image": "covers/escape_road_3.jpg",
        "url": "escape_road_3.html"
    },
    {
        "title": "فلابي بيرد - Flappy Bird",
        "en": "Flappy Bird",
        "ar": "فلابي بيرد",
        "category": "أركيد",
        "image": "covers/flappy-bird.jpg",
        "url": "flappy-bird.html"
    },
    {
        "title": "فرايدي نايت - Friday Night Funkin",
        "en": "Friday Night Funkin",
        "ar": "فرايدي نايت",
        "category": "أركيد",
        "image": "covers/friday_night_funkin.jpg",
        "url": "friday_night_funkin.html"
    },
    {
        "title": "جيومتري داش - Geometry Dash",
        "en": "Geometry Dash",
        "ar": "جيومتري داش",
        "category": "أركيد",
        "image": "covers/geometry-dash.jpg",
        "url": "geometry-dash.html"
    },
    {
        "title": "جيومتري داش - Geometry Dash Lite  Remake ",
        "en": "Geometry Dash Lite  Remake ",
        "ar": "جيومتري داش",
        "category": "أركيد",
        "image": "covers/geometry_dash_lite__remake_.jpg",
        "url": "geometry_dash_lite__remake_.html"
    },
    {
        "title": "روضة الأطفال - Kindergarten",
        "en": "Kindergarten",
        "ar": "روضة الأطفال",
        "category": "أركيد",
        "image": "covers/kindergarten.jpg",
        "url": "kindergarten.html"
    },
    {
        "title": "روضة الأطفال - Kindergarten 2",
        "en": "Kindergarten 2",
        "ar": "روضة الأطفال",
        "category": "أركيد",
        "image": "covers/kindergarten_2.jpg",
        "url": "kindergarten_2.html"
    },
    {
        "title": "روضة الأطفال - Kindergarten 3",
        "en": "Kindergarten 3",
        "ar": "روضة الأطفال",
        "category": "أركيد",
        "image": "covers/kindergarten_3.jpg",
        "url": "kindergarten_3.html"
    },
    {
        "title": "كيربي - Kirby   Soft   Wet",
        "en": "Kirby   Soft   Wet",
        "ar": "كيربي",
        "category": "أكشن ومغامرات",
        "image": "covers/kirby___soft___wet.jpg",
        "url": "kirby___soft___wet.html"
    },
    {
        "title": "Kitchen Bazar",
        "en": "Kitchen Bazar",
        "ar": "",
        "category": "أركيد",
        "image": "covers/kitchen_bazar.jpg",
        "url": "kitchen_bazar.html"
    },
    {
        "title": "ملعب البطيخ - Melon Playground",
        "en": "Melon Playground",
        "ar": "ملعب البطيخ",
        "category": "أكشن ومغامرات",
        "image": "covers/melon_playground.jpg",
        "url": "melon_playground.html"
    },
    {
        "title": "كاسحة الألغام - Minesweeper Plus",
        "en": "Minesweeper Plus",
        "ar": "كاسحة الألغام",
        "category": "ذكاء وألغاز",
        "image": "covers/minesweeper_plus.jpg",
        "url": "minesweeper_plus.html"
    },
    {
        "title": "Oneshot  Legacy ",
        "en": "Oneshot  Legacy ",
        "ar": "",
        "category": "أركيد",
        "image": "covers/oneshot__legacy_.jpg",
        "url": "oneshot__legacy_.html"
    },
    {
        "title": "Osu ",
        "en": "Osu ",
        "ar": "",
        "category": "أركيد",
        "image": "covers/osu_.jpg",
        "url": "osu_.html"
    },
    {
        "title": "اوفو - Ovo",
        "en": "Ovo",
        "ar": "اوفو",
        "category": "أكشن ومغامرات",
        "image": "covers/ovo.jpg",
        "url": "ovo.html"
    },
    {
        "title": "اوفو - Ovo 3 Dimensions",
        "en": "Ovo 3 Dimensions",
        "ar": "اوفو",
        "category": "أكشن ومغامرات",
        "image": "covers/ovo_3_dimensions.jpg",
        "url": "ovo_3_dimensions.html"
    },
    {
        "title": "باك مان - Pac Man",
        "en": "Pac Man",
        "ar": "باك مان",
        "category": "أركيد",
        "image": "covers/pac-man.jpg",
        "url": "pac-man.html"
    },
    {
        "title": "Papas Pizzeria",
        "en": "Papas Pizzeria",
        "ar": "",
        "category": "أركيد",
        "image": "covers/papas-pizzeria.jpg",
        "url": "papas-pizzeria.html"
    },
    {
        "title": "ملعب البشر - People Playground",
        "en": "People Playground",
        "ar": "ملعب البشر",
        "category": "أكشن ومغامرات",
        "image": "covers/people_playground.jpg",
        "url": "people_playground.html"
    },
    {
        "title": "نباتات ضد زومبي - Plants Vs  Zombies 2 Gardenless",
        "en": "Plants Vs  Zombies 2 Gardenless",
        "ar": "نباتات ضد زومبي",
        "category": "أكشن ومغامرات",
        "image": "covers/plants_vs__zombies_2_gardenless.jpg",
        "url": "plants_vs__zombies_2_gardenless.html"
    },
    {
        "title": "الكرة الحمراء - Red Ball 4",
        "en": "Red Ball 4",
        "ar": "الكرة الحمراء",
        "category": "أكشن ومغامرات",
        "image": "covers/red_ball_4.jpg",
        "url": "red_ball_4.html"
    },
    {
        "title": "Sandboxels",
        "en": "Sandboxels",
        "ar": "",
        "category": "أكشن ومغامرات",
        "image": "covers/sandboxels.jpg",
        "url": "sandboxels.html"
    },
    {
        "title": "سونيك - Sonic Cd",
        "en": "Sonic Cd",
        "ar": "سونيك",
        "category": "أكشن ومغامرات",
        "image": "covers/sonic_cd.jpg",
        "url": "sonic_cd.html"
    },
    {
        "title": "سونيك - Sonic Exe",
        "en": "Sonic Exe",
        "ar": "سونيك",
        "category": "أكشن ومغامرات",
        "image": "covers/sonic_exe.jpg",
        "url": "sonic_exe.html"
    },
    {
        "title": "سونيك - Sonic Exe  Original ",
        "en": "Sonic Exe  Original ",
        "ar": "سونيك",
        "category": "أكشن ومغامرات",
        "image": "covers/sonic_exe__original_.jpg",
        "url": "sonic_exe__original_.html"
    },
    {
        "title": "سونيك - Sonic Mania",
        "en": "Sonic Mania",
        "ar": "سونيك",
        "category": "أكشن ومغامرات",
        "image": "covers/sonic_mania.jpg",
        "url": "sonic_mania.html"
    },
    {
        "title": "سونيك - Sonic The Hedgehog 2  Community S Cut",
        "en": "Sonic The Hedgehog 2  Community S Cut",
        "ar": "سونيك",
        "category": "أكشن ومغامرات",
        "image": "covers/sonic_the_hedgehog_2__community_s_cut.jpg",
        "url": "sonic_the_hedgehog_2__community_s_cut.html"
    },
    {
        "title": "سونيك - Sonic The Hedgehog 3  Angel Island Remastered",
        "en": "Sonic The Hedgehog 3  Angel Island Remastered",
        "ar": "سونيك",
        "category": "أكشن ومغامرات",
        "image": "covers/sonic_the_hedgehog_3__angel_island_remastered.jpg",
        "url": "sonic_the_hedgehog_3__angel_island_remastered.html"
    },
    {
        "title": "جري - Sprunki",
        "en": "Sprunki",
        "ar": "جري",
        "category": "سباقات",
        "image": "covers/sprunki.jpg",
        "url": "sprunki.html"
    },
    {
        "title": "Stacky Dash",
        "en": "Stacky Dash",
        "ar": "",
        "category": "أركيد",
        "image": "covers/stacky_dash.jpg",
        "url": "stacky_dash.html"
    },
    {
        "title": "رجل العصا - Stickman And Guns",
        "en": "Stickman And Guns",
        "ar": "رجل العصا",
        "category": "أكشن ومغامرات",
        "image": "covers/stickman_and_guns.jpg",
        "url": "stickman_and_guns.html"
    },
    {
        "title": "رجل العصا - Stickman Duel",
        "en": "Stickman Duel",
        "ar": "رجل العصا",
        "category": "أكشن ومغامرات",
        "image": "covers/stickman_duel.jpg",
        "url": "stickman_duel.html"
    },
    {
        "title": "Web Dashers",
        "en": "Web Dashers",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_dashers.jpg",
        "url": "web_dashers.html"
    },
    {
        "title": "Blob Compressed",
        "en": "Blob Compressed",
        "ar": "",
        "category": "أركيد",
        "image": "covers/blob-compressed.jpg",
        "url": "Offline-HTML-Games-Pack-master/inline-tools/blob-compressed.html"
    },
    {
        "title": "Blob Online",
        "en": "Blob Online",
        "ar": "",
        "category": "أركيد",
        "image": "covers/blob-online.jpg",
        "url": "Offline-HTML-Games-Pack-master/inline-tools/blob-online.html"
    },
    {
        "title": "Blob",
        "en": "Blob",
        "ar": "",
        "category": "أركيد",
        "image": "covers/blob.jpg",
        "url": "Offline-HTML-Games-Pack-master/inline-tools/blob.html"
    },
    {
        "title": "Compressed",
        "en": "Compressed",
        "ar": "",
        "category": "أركيد",
        "image": "covers/compressed.jpg",
        "url": "Offline-HTML-Games-Pack-master/inline-tools/compressed.html"
    },
    {
        "title": "Full Inliner",
        "en": "Full Inliner",
        "ar": "",
        "category": "أركيد",
        "image": "covers/full_inliner.jpg",
        "url": "Offline-HTML-Games-Pack-master/inline-tools/full_inliner.html"
    },
    {
        "title": "Html To Offline",
        "en": "Html To Offline",
        "ar": "",
        "category": "أركيد",
        "image": "covers/html-to-offline.jpg",
        "url": "Offline-HTML-Games-Pack-master/inline-tools/html-to-offline.html"
    },
    {
        "title": "Code Org V2",
        "en": "Code Org V2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/code-org-v2.jpg",
        "url": "Offline-HTML-Games-Pack-master/methods/code-org-v2.html"
    },
    {
        "title": "Khan",
        "en": "Khan",
        "ar": "",
        "category": "أركيد",
        "image": "covers/khan.jpg",
        "url": "Offline-HTML-Games-Pack-master/methods/khan.html"
    },
    {
        "title": "كرة قدم - 1 On 1 Soccer",
        "en": "1 On 1 Soccer",
        "ar": "كرة قدم",
        "category": "رياضة",
        "image": "covers/1-on-1-soccer.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/1-on-1-soccer.html"
    },
    {
        "title": "1 On 1 Tennis",
        "en": "1 On 1 Tennis",
        "ar": "",
        "category": "رياضة",
        "image": "covers/1-on-1-tennis.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/1-on-1-tennis.html"
    },
    {
        "title": "1.12",
        "en": "1.12",
        "ar": "",
        "category": "أركيد",
        "image": "covers/1.12.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/1.12.html"
    },
    {
        "title": "1.5",
        "en": "1.5",
        "ar": "",
        "category": "أركيد",
        "image": "covers/1.5.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/1.5.html"
    },
    {
        "title": "1.8",
        "en": "1.8",
        "ar": "",
        "category": "أركيد",
        "image": "covers/1.8.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/1.8.html"
    },
    {
        "title": "10 Minutes Till Dawn",
        "en": "10 Minutes Till Dawn",
        "ar": "",
        "category": "أركيد",
        "image": "covers/10-minutes-till-dawn.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/10-minutes-till-dawn.html"
    },
    {
        "title": "12 Mini Battles",
        "en": "12 Mini Battles",
        "ar": "",
        "category": "أركيد",
        "image": "covers/12-mini-battles.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/12-mini-battles.html"
    },
    {
        "title": "1V1.Lol",
        "en": "1V1.Lol",
        "ar": "",
        "category": "أكشن ومغامرات",
        "image": "covers/1v1.lol.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/1v1.lol.html"
    },
    {
        "title": "لعبة 2048 - 2048 Cupcakes",
        "en": "2048 Cupcakes",
        "ar": "لعبة 2048",
        "category": "ذكاء وألغاز",
        "image": "covers/2048-cupcakes.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/2048-cupcakes.html"
    },
    {
        "title": "3D Flight Simulator",
        "en": "3D Flight Simulator",
        "ar": "",
        "category": "أركيد",
        "image": "covers/3D-flight-simulator.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/3D-flight-simulator.html"
    },
    {
        "title": "3D Free Kick",
        "en": "3D Free Kick",
        "ar": "",
        "category": "أركيد",
        "image": "covers/3d-free-kick.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/3d-free-kick.html"
    },
    {
        "title": "8 Ball Classic",
        "en": "8 Ball Classic",
        "ar": "",
        "category": "رياضة",
        "image": "covers/8-ball-classic.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/8-ball-classic.html"
    },
    {
        "title": "9007199254740992",
        "en": "9007199254740992",
        "ar": "",
        "category": "أركيد",
        "image": "covers/9007199254740992.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/9007199254740992.html"
    },
    {
        "title": "Alpha 1.2.6",
        "en": "Alpha 1.2.6",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_74.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/Alpha_1.2.6.html"
    },
    {
        "title": "Beta 1.3",
        "en": "Beta 1.3",
        "ar": "",
        "category": "أركيد",
        "image": "covers/Beta_1.3.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/Beta_1.3.html"
    },
    {
        "title": "Indev",
        "en": "Indev",
        "ar": "",
        "category": "أركيد",
        "image": "covers/Indev.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/Indev.html"
    },
    {
        "title": "Agar Io Lite",
        "en": "Agar Io Lite",
        "ar": "",
        "category": "أركيد",
        "image": "covers/agar-io-lite.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/agar-io-lite.html"
    },
    {
        "title": "Age Of War 2",
        "en": "Age Of War 2",
        "ar": "",
        "category": "أكشن ومغامرات",
        "image": "covers/age-of-war-2.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/age-of-war-2.html"
    },
    {
        "title": "Age Of War",
        "en": "Age Of War",
        "ar": "",
        "category": "أكشن ومغامرات",
        "image": "covers/age-of-war.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/age-of-war.html"
    },
    {
        "title": "Ages Of Conflict",
        "en": "Ages Of Conflict",
        "ar": "",
        "category": "أركيد",
        "image": "covers/ages-of-conflict.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/ages-of-conflict.html"
    },
    {
        "title": "الطيور الغاضبة - Angry Birds Showdown",
        "en": "Angry Birds Showdown",
        "ar": "الطيور الغاضبة",
        "category": "أركيد",
        "image": "covers/angry-birds-showdown.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/angry-birds-showdown.html"
    },
    {
        "title": "الطيور الغاضبة - Angry Birds Space",
        "en": "Angry Birds Space",
        "ar": "الطيور الغاضبة",
        "category": "أركيد",
        "image": "covers/angry-birds-space.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/angry-birds-space.html"
    },
    {
        "title": "دبابات - Awesome Tanks 2",
        "en": "Awesome Tanks 2",
        "ar": "دبابات",
        "category": "أكشن ومغامرات",
        "image": "covers/awesome-tanks-2.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/awesome-tanks-2.html"
    },
    {
        "title": "دبابات - Awesome Tanks",
        "en": "Awesome Tanks",
        "ar": "دبابات",
        "category": "أكشن ومغامرات",
        "image": "covers/awesome-tanks.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/awesome-tanks.html"
    },
    {
        "title": "Backrooms",
        "en": "Backrooms",
        "ar": "",
        "category": "أركيد",
        "image": "covers/backrooms.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/backrooms.html"
    },
    {
        "title": "Bacon May Die",
        "en": "Bacon May Die",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_86.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bacon-may-die.html"
    },
    {
        "title": "Bad Ice Cream 2",
        "en": "Bad Ice Cream 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/bad-ice-cream-2.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bad-ice-cream-2.html"
    },
    {
        "title": "Bad Ice Cream 3",
        "en": "Bad Ice Cream 3",
        "ar": "",
        "category": "أركيد",
        "image": "covers/bad-ice-cream-3.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bad-ice-cream-3.html"
    },
    {
        "title": "Bad Ice Cream",
        "en": "Bad Ice Cream",
        "ar": "",
        "category": "أركيد",
        "image": "covers/bad-ice-cream.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bad-ice-cream.html"
    },
    {
        "title": "Bad Parenting",
        "en": "Bad Parenting",
        "ar": "",
        "category": "أركيد",
        "image": "covers/bad-parenting.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bad-parenting.html"
    },
    {
        "title": "Bad Time Simulator",
        "en": "Bad Time Simulator",
        "ar": "",
        "category": "أركيد",
        "image": "covers/real_91.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bad-time-simulator.html"
    },
    {
        "title": "بالدي - Baldis Basics",
        "en": "Baldis Basics",
        "ar": "بالدي",
        "category": "أكشن ومغامرات",
        "image": "covers/web_92.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/baldis-basics.html"
    },
    {
        "title": "Bank Robbery 2",
        "en": "Bank Robbery 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_93.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bank-robbery-2.html"
    },
    {
        "title": "Bank Robbery 3",
        "en": "Bank Robbery 3",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_94.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bank-robbery-3.html"
    },
    {
        "title": "Baseball Bros",
        "en": "Baseball Bros",
        "ar": "",
        "category": "رياضة",
        "image": "covers/web_95.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/baseball-bros.html"
    },
    {
        "title": "كرة سلة - Basket Bros",
        "en": "Basket Bros",
        "ar": "كرة سلة",
        "category": "رياضة",
        "image": "covers/web_96.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/basket-bros.html"
    },
    {
        "title": "كرة سلة - Basket Random",
        "en": "Basket Random",
        "ar": "كرة سلة",
        "category": "رياضة",
        "image": "covers/web_97.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/basket-random.html"
    },
    {
        "title": "كرة سلة - Basketball Legends",
        "en": "Basketball Legends",
        "ar": "كرة سلة",
        "category": "رياضة",
        "image": "covers/basketball-legends.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/basketball-legends.html"
    },
    {
        "title": "Big Ice Tower Tiny Square",
        "en": "Big Ice Tower Tiny Square",
        "ar": "",
        "category": "أركيد",
        "image": "covers/big-ice-tower-tiny-square.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/big-ice-tower-tiny-square.html"
    },
    {
        "title": "Big Neon Tower Tiny Square",
        "en": "Big Neon Tower Tiny Square",
        "ar": "",
        "category": "أركيد",
        "image": "covers/big-neon-tower-tiny-square.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/big-neon-tower-tiny-square.html"
    },
    {
        "title": "Big Tower Tiny Square 2",
        "en": "Big Tower Tiny Square 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/big-tower-tiny-square-2.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/big-tower-tiny-square-2.html"
    },
    {
        "title": "Big Tower Tiny Square",
        "en": "Big Tower Tiny Square",
        "ar": "",
        "category": "أركيد",
        "image": "covers/big-tower-tiny-square.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/big-tower-tiny-square.html"
    },
    {
        "title": "Bit Planes",
        "en": "Bit Planes",
        "ar": "",
        "category": "أركيد",
        "image": "covers/bit-planes.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bit-planes.htm"
    },
    {
        "title": "الثعبان - Blocky Snakes",
        "en": "Blocky Snakes",
        "ar": "الثعبان",
        "category": "أركيد",
        "image": "covers/web_104.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/blocky-snakes.html"
    },
    {
        "title": "Bloons Td 2",
        "en": "Bloons Td 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/real_105.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bloons-TD-2.html"
    },
    {
        "title": "Bloons Td 3",
        "en": "Bloons Td 3",
        "ar": "",
        "category": "أركيد",
        "image": "covers/bloons-TD-3.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bloons-TD-3.html"
    },
    {
        "title": "Bloons Td 4",
        "en": "Bloons Td 4",
        "ar": "",
        "category": "أركيد",
        "image": "covers/bloons-TD-4.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bloons-TD-4.html"
    },
    {
        "title": "Bloons Td 5",
        "en": "Bloons Td 5",
        "ar": "",
        "category": "أركيد",
        "image": "covers/bloons-TD-5.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bloons-TD-5.html"
    },
    {
        "title": "Bloons Td",
        "en": "Bloons Td",
        "ar": "",
        "category": "أركيد",
        "image": "covers/bloons-TD.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bloons-TD.html"
    },
    {
        "title": "Bloxorz",
        "en": "Bloxorz",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_110.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bloxorz.html"
    },
    {
        "title": "سباق - Blumgi Racers",
        "en": "Blumgi Racers",
        "ar": "سباق",
        "category": "سباقات",
        "image": "covers/blumgi-racers.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/blumgi-racers.html"
    },
    {
        "title": "Blumgi Rocket",
        "en": "Blumgi Rocket",
        "ar": "",
        "category": "أركيد",
        "image": "covers/blumgi-rocket.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/blumgi-rocket.html"
    },
    {
        "title": "بوب السارق - Bob The Robber 2",
        "en": "Bob The Robber 2",
        "ar": "بوب السارق",
        "category": "أكشن ومغامرات",
        "image": "covers/web_113.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bob-the-robber-2.html"
    },
    {
        "title": "بوب السارق - Bob The Robber 5",
        "en": "Bob The Robber 5",
        "ar": "بوب السارق",
        "category": "أكشن ومغامرات",
        "image": "covers/bob-the-robber-5.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bob-the-robber-5.html"
    },
    {
        "title": "بوب السارق - Bob The Robber",
        "en": "Bob The Robber",
        "ar": "بوب السارق",
        "category": "أكشن ومغامرات",
        "image": "covers/bob-the-robber.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bob-the-robber.html"
    },
    {
        "title": "سباق الدراجات - Bouncy Motors",
        "en": "Bouncy Motors",
        "ar": "سباق الدراجات",
        "category": "سباقات",
        "image": "covers/web_116.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bouncy-motors.html"
    },
    {
        "title": "Bow Masters",
        "en": "Bow Masters",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_117.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bow-masters.html"
    },
    {
        "title": "Boxel Rebound",
        "en": "Boxel Rebound",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_118.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/boxel-rebound.html"
    },
    {
        "title": "Boxing Random",
        "en": "Boxing Random",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_119.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/boxing-random.htm"
    },
    {
        "title": "Breaking The Bank",
        "en": "Breaking The Bank",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_120.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/breaking-the-bank.html"
    },
    {
        "title": "Bubble Shooter",
        "en": "Bubble Shooter",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_121.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/bubble-shooter.html"
    },
    {
        "title": "Burrito Bison Launcha Libre",
        "en": "Burrito Bison Launcha Libre",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_122.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/burrito-bison-launcha-libre.html"
    },
    {
        "title": "كاندي كراش - Candy Crush",
        "en": "Candy Crush",
        "ar": "كاندي كراش",
        "category": "ذكاء وألغاز",
        "image": "covers/web_123.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/candy-crush.html"
    },
    {
        "title": "Capybara Clicker",
        "en": "Capybara Clicker",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_124.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/capybara-clicker.html"
    },
    {
        "title": "سباق سيارات - Car Drawing",
        "en": "Car Drawing",
        "ar": "سباق سيارات",
        "category": "سباقات",
        "image": "covers/web_125.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/car-drawing.html"
    },
    {
        "title": "سباق سيارات - Car King Arena",
        "en": "Car King Arena",
        "ar": "سباق سيارات",
        "category": "سباقات",
        "image": "covers/web_126.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/car-king-arena.html"
    },
    {
        "title": "Chaos Faction 2",
        "en": "Chaos Faction 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_127.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/chaos-faction-2.html"
    },
    {
        "title": "شطرنج - Chess",
        "en": "Chess",
        "ar": "شطرنج",
        "category": "ذكاء وألغاز",
        "image": "covers/web_128.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/chess.html"
    },
    {
        "title": "Choppy Orc",
        "en": "Choppy Orc",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_129.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/choppy-orc.html"
    },
    {
        "title": "Circloo 2",
        "en": "Circloo 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_130.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/circloO-2.html"
    },
    {
        "title": "Circloo",
        "en": "Circloo",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_131.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/circloO.html"
    },
    {
        "title": "Clash Of Vikings",
        "en": "Clash Of Vikings",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_132.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/clash-of-vikings.html"
    },
    {
        "title": "Cleanup Io",
        "en": "Cleanup Io",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_133.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/cleanup-io.html"
    },
    {
        "title": "Cluster Rush",
        "en": "Cluster Rush",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_134.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/cluster-rush.html"
    },
    {
        "title": "Cookie Clicker",
        "en": "Cookie Clicker",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_135.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/cookie-clicker.htm"
    },
    {
        "title": "Coreball",
        "en": "Coreball",
        "ar": "",
        "category": "رياضة",
        "image": "covers/web_136.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/coreball.html"
    },
    {
        "title": "سباق سيارات - Crazy Cars",
        "en": "Crazy Cars",
        "ar": "سباق سيارات",
        "category": "سباقات",
        "image": "covers/web_137.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/crazy-cars.html"
    },
    {
        "title": "Crazy Cattle 3D",
        "en": "Crazy Cattle 3D",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_138.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/crazy-cattle-3D.html"
    },
    {
        "title": "Crazy Crash Landing",
        "en": "Crazy Crash Landing",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_139.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/crazy-crash-landing.html"
    },
    {
        "title": "سباق الدراجات - Crazy Motorcycle",
        "en": "Crazy Motorcycle",
        "ar": "سباق الدراجات",
        "category": "سباقات",
        "image": "covers/web_140.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/crazy-motorcycle.html"
    },
    {
        "title": "Crossy Road",
        "en": "Crossy Road",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_141.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/crossy-road.htm"
    },
    {
        "title": "Cut The Rope 2",
        "en": "Cut The Rope 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/real_142.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/cut-the-rope-2.html"
    },
    {
        "title": "Cut The Rope Holiday Gift",
        "en": "Cut The Rope Holiday Gift",
        "ar": "",
        "category": "أركيد",
        "image": "covers/real_143.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/cut-the-rope-holiday-gift.html"
    },
    {
        "title": "Cut The Rope Time Travel",
        "en": "Cut The Rope Time Travel",
        "ar": "",
        "category": "أركيد",
        "image": "covers/real_144.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/cut-the-rope-time-travel.html"
    },
    {
        "title": "Dadish 2",
        "en": "Dadish 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_145.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/dadish-2.html"
    },
    {
        "title": "Dadish 3",
        "en": "Dadish 3",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_146.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/dadish-3.html"
    },
    {
        "title": "Dadish",
        "en": "Dadish",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_147.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/dadish.html"
    },
    {
        "title": "Deadly Descent",
        "en": "Deadly Descent",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_148.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/deadly-descent.html"
    },
    {
        "title": "Death Chase",
        "en": "Death Chase",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_149.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/death-chase.html"
    },
    {
        "title": "جري - Death Run 3D",
        "en": "Death Run 3D",
        "ar": "جري",
        "category": "سباقات",
        "image": "covers/real_150.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/death-run-3D.html"
    },
    {
        "title": "Demolition Derby Crash Racing",
        "en": "Demolition Derby Crash Racing",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_151.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/demolition-derby-crash-racing.html"
    },
    {
        "title": "Draw Climber",
        "en": "Draw Climber",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_152.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/draw-climber.html"
    },
    {
        "title": "Dreadhead Parkour",
        "en": "Dreadhead Parkour",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_153.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/dreadhead-parkour.htm"
    },
    {
        "title": "Drift Boss",
        "en": "Drift Boss",
        "ar": "",
        "category": "سباقات",
        "image": "covers/web_154.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/drift-boss.htm"
    },
    {
        "title": "Drift Hunters Pro",
        "en": "Drift Hunters Pro",
        "ar": "",
        "category": "سباقات",
        "image": "covers/web_155.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/drift-hunters-pro.html"
    },
    {
        "title": "Drive Mad",
        "en": "Drive Mad",
        "ar": "",
        "category": "سباقات",
        "image": "covers/web_156.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/drive-mad.htm"
    },
    {
        "title": "Duck Life 2",
        "en": "Duck Life 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_157.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/duck-life-2.html"
    },
    {
        "title": "Duck Life 3",
        "en": "Duck Life 3",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_158.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/duck-life-3.html"
    },
    {
        "title": "Duck Life 4",
        "en": "Duck Life 4",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_159.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/duck-life-4.html"
    },
    {
        "title": "Duck Life 5",
        "en": "Duck Life 5",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_160.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/duck-life-5.html"
    },
    {
        "title": "Duck Life",
        "en": "Duck Life",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_161.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/duck-life.html"
    },
    {
        "title": "Ducklings Io",
        "en": "Ducklings Io",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_162.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/ducklings-io.html"
    },
    {
        "title": "Eagle Ride",
        "en": "Eagle Ride",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_163.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/eagle-ride.html"
    },
    {
        "title": "Earn To Die 2",
        "en": "Earn To Die 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_164.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/earn-to-die-2.html"
    },
    {
        "title": "Earn To Die",
        "en": "Earn To Die",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_165.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/earn-to-die.html"
    },
    {
        "title": "سباق سيارات - Eggy Car",
        "en": "Eggy Car",
        "ar": "سباق سيارات",
        "category": "سباقات",
        "image": "covers/web_166.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/eggy-car.html"
    },
    {
        "title": "Elastic Face",
        "en": "Elastic Face",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_167.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/elastic-face.htm"
    },
    {
        "title": "Escaping The Prison",
        "en": "Escaping The Prison",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_168.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/escaping-the-prison.html"
    },
    {
        "title": "Eugenes Life",
        "en": "Eugenes Life",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_169.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/eugenes-life.html"
    },
    {
        "title": "Evil Glitch",
        "en": "Evil Glitch",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_170.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/evil-glitch.html"
    },
    {
        "title": "Fancy Pants Adventure 2",
        "en": "Fancy Pants Adventure 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_171.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/fancy-pants-adventure-2.html"
    },
    {
        "title": "Fancy Pants Adventure",
        "en": "Fancy Pants Adventure",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_172.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/fancy-pants-adventure.html"
    },
    {
        "title": "Fireblob",
        "en": "Fireblob",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_173.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/fireblob.html"
    },
    {
        "title": "Fireboy And Watergirl 2",
        "en": "Fireboy And Watergirl 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_174.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/fireboy-and-watergirl-2.html"
    },
    {
        "title": "Fireboy And Watergirl 3",
        "en": "Fireboy And Watergirl 3",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_175.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/fireboy-and-watergirl-3.html"
    },
    {
        "title": "Fireboy And Watergirl 4",
        "en": "Fireboy And Watergirl 4",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_176.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/fireboy-and-watergirl-4.html"
    },
    {
        "title": "Fireboy And Watergirl",
        "en": "Fireboy And Watergirl",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_177.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/fireboy-and-watergirl.html"
    },
    {
        "title": "Fleeing The Complex",
        "en": "Fleeing The Complex",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_178.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/fleeing-the-complex.html"
    },
    {
        "title": "جري - Flood Runner 2",
        "en": "Flood Runner 2",
        "ar": "جري",
        "category": "سباقات",
        "image": "covers/web_179.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/flood-runner-2.html"
    },
    {
        "title": "جري - Flood Runner 3",
        "en": "Flood Runner 3",
        "ar": "جري",
        "category": "سباقات",
        "image": "covers/web_180.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/flood-runner-3.html"
    },
    {
        "title": "جري - Flood Runner 4",
        "en": "Flood Runner 4",
        "ar": "جري",
        "category": "سباقات",
        "image": "covers/web_181.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/flood-runner-4.html"
    },
    {
        "title": "خمس ليال في فريدي - Fnaf 2",
        "en": "Fnaf 2",
        "ar": "خمس ليال في فريدي",
        "category": "أكشن ومغامرات",
        "image": "covers/web_182.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/fnaf-2.html"
    },
    {
        "title": "خمس ليال في فريدي - Fnaf 3",
        "en": "Fnaf 3",
        "ar": "خمس ليال في فريدي",
        "category": "أكشن ومغامرات",
        "image": "covers/web_183.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/fnaf-3.html"
    },
    {
        "title": "خمس ليال في فريدي - Fnaf 4",
        "en": "Fnaf 4",
        "ar": "خمس ليال في فريدي",
        "category": "أكشن ومغامرات",
        "image": "covers/web_184.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/fnaf-4.html"
    },
    {
        "title": "خمس ليال في فريدي - Fnaf Sister Location",
        "en": "Fnaf Sister Location",
        "ar": "خمس ليال في فريدي",
        "category": "أكشن ومغامرات",
        "image": "covers/web_185.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/fnaf-sister-location.html"
    },
    {
        "title": "خمس ليال في فريدي - Fnaf",
        "en": "Fnaf",
        "ar": "خمس ليال في فريدي",
        "category": "أكشن ومغامرات",
        "image": "covers/web_186.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/fnaf.html"
    },
    {
        "title": "كرة قدم - Football Bros",
        "en": "Football Bros",
        "ar": "كرة قدم",
        "category": "رياضة",
        "image": "covers/web_187.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/football-bros.html"
    },
    {
        "title": "كرة قدم - Football Legends",
        "en": "Football Legends",
        "ar": "كرة قدم",
        "category": "رياضة",
        "image": "covers/web_188.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/football-legends.html"
    },
    {
        "title": "Free Rider 3",
        "en": "Free Rider 3",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_189.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/free-rider-3.html"
    },
    {
        "title": "تقطيع الفواكه - Fruit Ninja",
        "en": "Fruit Ninja",
        "ar": "تقطيع الفواكه",
        "category": "أركيد",
        "image": "covers/real_190.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/fruit-ninja.html"
    },
    {
        "title": "Funny Battle 2",
        "en": "Funny Battle 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_191.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/funny-battle-2.html"
    },
    {
        "title": "Funny Battle",
        "en": "Funny Battle",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_192.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/funny-battle.html"
    },
    {
        "title": "Funny Mad Racing",
        "en": "Funny Mad Racing",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_193.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/funny-mad-racing.html"
    },
    {
        "title": "Funny Shooter 2",
        "en": "Funny Shooter 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_194.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/funny-shooter-2.html"
    },
    {
        "title": "جيومتري داش - Geometry Dash Lite",
        "en": "Geometry Dash Lite",
        "ar": "جيومتري داش",
        "category": "أركيد",
        "image": "covers/geometry-dash-lite.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/geometry-dash-lite.html"
    },
    {
        "title": "جيومتري داش - Geometry Vibes",
        "en": "Geometry Vibes",
        "ar": "جيومتري داش",
        "category": "أركيد",
        "image": "covers/web_196.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/geometry-vibes.html"
    },
    {
        "title": "Get On Top",
        "en": "Get On Top",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_197.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/get-on-top.html"
    },
    {
        "title": "Getaway Shootout",
        "en": "Getaway Shootout",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_198.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/getaway-shootout.html"
    },
    {
        "title": "Gladi Hoppers",
        "en": "Gladi Hoppers",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_199.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/gladi-hoppers.html"
    },
    {
        "title": "Google Baseball",
        "en": "Google Baseball",
        "ar": "",
        "category": "رياضة",
        "image": "covers/web_200.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/google-baseball.html"
    },
    {
        "title": "Google Dino",
        "en": "Google Dino",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_201.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/google-dino.html"
    },
    {
        "title": "Granny 2",
        "en": "Granny 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_202.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/granny-2.html"
    },
    {
        "title": "Granny",
        "en": "Granny",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_203.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/granny.html"
    },
    {
        "title": "Guess Their Answer",
        "en": "Guess Their Answer",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_204.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/guess-their-answer.html"
    },
    {
        "title": "Hanger 2",
        "en": "Hanger 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_205.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/hanger-2.html"
    },
    {
        "title": "Happy Wheels",
        "en": "Happy Wheels",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_206.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/happy-wheels.html"
    },
    {
        "title": "Helix Jump",
        "en": "Helix Jump",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_207.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/helix-jump.html"
    },
    {
        "title": "Highway Traffic",
        "en": "Highway Traffic",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_208.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/highway-traffic.html"
    },
    {
        "title": "Hill Climb Racing Lite",
        "en": "Hill Climb Racing Lite",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_209.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/hill-climb-racing-lite.html"
    },
    {
        "title": "Hole Io",
        "en": "Hole Io",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_210.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/hole-io.html"
    },
    {
        "title": "House Of Hazards",
        "en": "House Of Hazards",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_211.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/house-of-hazards.html"
    },
    {
        "title": "سباق - Hover Racer Drive",
        "en": "Hover Racer Drive",
        "ar": "سباق",
        "category": "سباقات",
        "image": "covers/web_212.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/hover-racer-drive.html"
    },
    {
        "title": "Ice Dodo",
        "en": "Ice Dodo",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_213.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/ice-dodo.html"
    },
    {
        "title": "Idle Breakout",
        "en": "Idle Breakout",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_214.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/idle-breakout.html"
    },
    {
        "title": "Idle Dice",
        "en": "Idle Dice",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_215.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/idle-dice.html"
    },
    {
        "title": "Infiltrating The Airship",
        "en": "Infiltrating The Airship",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_216.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/infiltrating-the-airship.html"
    },
    {
        "title": "Iron Snout",
        "en": "Iron Snout",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_217.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/iron-snout.html"
    },
    {
        "title": "Jacksmith",
        "en": "Jacksmith",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_218.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/jacksmith.html"
    },
    {
        "title": "Jetpack Joyride",
        "en": "Jetpack Joyride",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_219.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/jetpack-joyride.html"
    },
    {
        "title": "Johnny Trigger",
        "en": "Johnny Trigger",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_220.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/johnny-trigger.html"
    },
    {
        "title": "Jumping Shell",
        "en": "Jumping Shell",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_221.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/jumping-shell.html"
    },
    {
        "title": "Karate Bros",
        "en": "Karate Bros",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_222.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/karate-bros.html"
    },
    {
        "title": "Kart Bros",
        "en": "Kart Bros",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_223.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/kart-bros.html"
    },
    {
        "title": "Kittytoy",
        "en": "Kittytoy",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_224.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/kittytoy.html"
    },
    {
        "title": "Learn To Fly 2",
        "en": "Learn To Fly 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_225.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/learn-to-fly-2.html"
    },
    {
        "title": "Learn To Fly 3",
        "en": "Learn To Fly 3",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_226.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/learn-to-fly-3.html"
    },
    {
        "title": "Learn To Fly Idle",
        "en": "Learn To Fly Idle",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_227.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/learn-to-fly-idle.html"
    },
    {
        "title": "Learn To Fly",
        "en": "Learn To Fly",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_228.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/learn-to-fly.html"
    },
    {
        "title": "Level Devil",
        "en": "Level Devil",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_229.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/level-devil.html"
    },
    {
        "title": "Little Alchemy 2",
        "en": "Little Alchemy 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_230.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/little-alchemy-2.html"
    },
    {
        "title": "سباق سيارات - Madalin Stunt Cars 2",
        "en": "Madalin Stunt Cars 2",
        "ar": "سباق سيارات",
        "category": "سباقات",
        "image": "covers/web_231.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/madalin-stunt-cars-2.html"
    },
    {
        "title": "Madness Project Nexus",
        "en": "Madness Project Nexus",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_232.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/madness-project-nexus.html"
    },
    {
        "title": "سباق - Merge Round Racers",
        "en": "Merge Round Racers",
        "ar": "سباق",
        "category": "سباقات",
        "image": "covers/web_233.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/merge-round-racers.html"
    },
    {
        "title": "كاسحة الألغام - Minesweeper",
        "en": "Minesweeper",
        "ar": "كاسحة الألغام",
        "category": "ذكاء وألغاز",
        "image": "covers/web_234.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/minesweeper.html"
    },
    {
        "title": "Monkey Mart",
        "en": "Monkey Mart",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_235.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/monkey-mart.htm"
    },
    {
        "title": "Monster Tracks",
        "en": "Monster Tracks",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_236.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/monster-tracks.html"
    },
    {
        "title": "Motherload",
        "en": "Motherload",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_237.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/motherload.html"
    },
    {
        "title": "سباق الدراجات - Moto X3M 2",
        "en": "Moto X3M 2",
        "ar": "سباق الدراجات",
        "category": "سباقات",
        "image": "covers/web_238.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/moto-x3m-2.html"
    },
    {
        "title": "سباق الدراجات - Moto X3M 3",
        "en": "Moto X3M 3",
        "ar": "سباق الدراجات",
        "category": "سباقات",
        "image": "covers/web_239.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/moto-x3m-3.html"
    },
    {
        "title": "سباق الدراجات - Moto X3M Pool Party",
        "en": "Moto X3M Pool Party",
        "ar": "سباق الدراجات",
        "category": "سباقات",
        "image": "covers/web_240.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/moto-x3m-pool-party.html"
    },
    {
        "title": "سباق الدراجات - Moto X3M Spooky Land",
        "en": "Moto X3M Spooky Land",
        "ar": "سباق الدراجات",
        "category": "سباقات",
        "image": "covers/real_241.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/moto-x3m-spooky-land.html"
    },
    {
        "title": "سباق الدراجات - Moto X3M Winter",
        "en": "Moto X3M Winter",
        "ar": "سباق الدراجات",
        "category": "سباقات",
        "image": "covers/web_242.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/moto-x3m-winter.html"
    },
    {
        "title": "سباق الدراجات - Moto X3M",
        "en": "Moto X3M",
        "ar": "سباق الدراجات",
        "category": "سباقات",
        "image": "covers/web_243.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/moto-x3m.htm"
    },
    {
        "title": "Murder",
        "en": "Murder",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_244.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/murder.html"
    },
    {
        "title": "Noob Miner",
        "en": "Noob Miner",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_245.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/noob-miner.html"
    },
    {
        "title": "Openttd",
        "en": "Openttd",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_246.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/openTTD.html"
    },
    {
        "title": "Opposite Day",
        "en": "Opposite Day",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_247.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/opposite-day.html"
    },
    {
        "title": "اوفو - Ovo 2",
        "en": "Ovo 2",
        "ar": "اوفو",
        "category": "أكشن ومغامرات",
        "image": "covers/real_248.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/ovo-2.html"
    },
    {
        "title": "Papas Bakeria",
        "en": "Papas Bakeria",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_249.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/papas-bakeria.html"
    },
    {
        "title": "Papas Burgeria",
        "en": "Papas Burgeria",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_250.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/papas-burgeria.html"
    },
    {
        "title": "Papas Cheeseria",
        "en": "Papas Cheeseria",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_251.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/papas-cheeseria.html"
    },
    {
        "title": "Papas Cupcakeria",
        "en": "Papas Cupcakeria",
        "ar": "",
        "category": "رياضة",
        "image": "covers/web_252.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/papas-cupcakeria.html"
    },
    {
        "title": "Papas Donuteria",
        "en": "Papas Donuteria",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_253.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/papas-donuteria.html"
    },
    {
        "title": "Papas Freezeria",
        "en": "Papas Freezeria",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_254.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/papas-freezeria.html"
    },
    {
        "title": "Papas Hot Doggeria",
        "en": "Papas Hot Doggeria",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_255.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/papas-hot-doggeria.html"
    },
    {
        "title": "Papas Pancakeria",
        "en": "Papas Pancakeria",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_256.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/papas-pancakeria.html"
    },
    {
        "title": "Papas Pastaria",
        "en": "Papas Pastaria",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_257.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/papas-pastaria.html"
    },
    {
        "title": "Papas Scooperia",
        "en": "Papas Scooperia",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_258.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/papas-scooperia.html"
    },
    {
        "title": "Papas Sushiria",
        "en": "Papas Sushiria",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_259.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/papas-sushiria.html"
    },
    {
        "title": "Papas Taco Mia",
        "en": "Papas Taco Mia",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_260.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/papas-taco-mia.html"
    },
    {
        "title": "Papas Wingeria",
        "en": "Papas Wingeria",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_261.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/papas-wingeria.html"
    },
    {
        "title": "Paper Io 2",
        "en": "Paper Io 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_262.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/paper-io-2.htm"
    },
    {
        "title": "Parking Fury 2",
        "en": "Parking Fury 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_263.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/parking-fury-2.html"
    },
    {
        "title": "Parking Fury 3",
        "en": "Parking Fury 3",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_264.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/parking-fury-3.html"
    },
    {
        "title": "Parking Fury",
        "en": "Parking Fury",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_265.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/parking-fury.html"
    },
    {
        "title": "Picos School",
        "en": "Picos School",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_266.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/picos-school.html"
    },
    {
        "title": "Ping Pong Chaos",
        "en": "Ping Pong Chaos",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_267.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/ping-pong-chaos.html"
    },
    {
        "title": "جري - Pixel Speedrun",
        "en": "Pixel Speedrun",
        "ar": "جري",
        "category": "سباقات",
        "image": "covers/web_268.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/pixel-speedrun.html"
    },
    {
        "title": "نباتات ضد زومبي - Plants Vs Zombies",
        "en": "Plants Vs Zombies",
        "ar": "نباتات ضد زومبي",
        "category": "أكشن ومغامرات",
        "image": "covers/real_269.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/plants-vs-zombies.html"
    },
    {
        "title": "Plonky",
        "en": "Plonky",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_270.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/plonky.html"
    },
    {
        "title": "Polytrack",
        "en": "Polytrack",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_271.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/polytrack.html"
    },
    {
        "title": "Poor Bunny",
        "en": "Poor Bunny",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_272.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/poor-bunny.html"
    },
    {
        "title": "بو - Pou",
        "en": "Pou",
        "ar": "بو",
        "category": "أركيد",
        "image": "covers/pou.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/pou.html"
    },
    {
        "title": "Ragdoll Archers",
        "en": "Ragdoll Archers",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_274.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/ragdoll-archers.htm"
    },
    {
        "title": "Ragdoll Hit",
        "en": "Ragdoll Hit",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_275.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/ragdoll-hit.html"
    },
    {
        "title": "كرة قدم - Ragdoll Soccer",
        "en": "Ragdoll Soccer",
        "ar": "كرة قدم",
        "category": "رياضة",
        "image": "covers/web_276.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/ragdoll-soccer.html"
    },
    {
        "title": "Red Ball 4 Vol 1",
        "en": "Red Ball 4 Vol 1",
        "ar": "",
        "category": "رياضة",
        "image": "covers/red-ball-4-vol-1.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/red-ball-4-vol-1.html"
    },
    {
        "title": "Red Ball 4 Vol 2",
        "en": "Red Ball 4 Vol 2",
        "ar": "",
        "category": "رياضة",
        "image": "covers/red-ball-4-vol-2.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/red-ball-4-vol-2.html"
    },
    {
        "title": "Red Ball 4 Vol 3",
        "en": "Red Ball 4 Vol 3",
        "ar": "",
        "category": "رياضة",
        "image": "covers/red-ball-4-vol-3.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/red-ball-4-vol-3.html"
    },
    {
        "title": "Retro Bowl College",
        "en": "Retro Bowl College",
        "ar": "",
        "category": "رياضة",
        "image": "covers/real_280.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/retro-bowl-college.html"
    },
    {
        "title": "Retro Bowl",
        "en": "Retro Bowl",
        "ar": "",
        "category": "رياضة",
        "image": "covers/real_281.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/retro-bowl.html"
    },
    {
        "title": "Retro Highway",
        "en": "Retro Highway",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_282.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/retro-highway.html"
    },
    {
        "title": "Retro Ping Pong",
        "en": "Retro Ping Pong",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_283.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/retro-ping-pong.html"
    },
    {
        "title": "Riddle School 2",
        "en": "Riddle School 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_284.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/riddle-school-2.html"
    },
    {
        "title": "Riddle School 3",
        "en": "Riddle School 3",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_285.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/riddle-school-3.html"
    },
    {
        "title": "Riddle School 4",
        "en": "Riddle School 4",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_286.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/riddle-school-4.html"
    },
    {
        "title": "Riddle School 5",
        "en": "Riddle School 5",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_287.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/riddle-school-5.html"
    },
    {
        "title": "Riddle School",
        "en": "Riddle School",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_288.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/riddle-school.html"
    },
    {
        "title": "Riddle Transfer 2",
        "en": "Riddle Transfer 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_289.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/riddle-transfer-2.html"
    },
    {
        "title": "Riddle Transfer",
        "en": "Riddle Transfer",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_290.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/riddle-transfer.html"
    },
    {
        "title": "كرة قدم - Rocket Soccer Derby",
        "en": "Rocket Soccer Derby",
        "ar": "كرة قدم",
        "category": "رياضة",
        "image": "covers/web_291.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/rocket-soccer-derby.html"
    },
    {
        "title": "جري - Rooftop Run",
        "en": "Rooftop Run",
        "ar": "جري",
        "category": "سباقات",
        "image": "covers/web_292.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/rooftop-run.html"
    },
    {
        "title": "Rooftop Snipers 2",
        "en": "Rooftop Snipers 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_293.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/rooftop-snipers-2.html"
    },
    {
        "title": "Rooftop Snipers",
        "en": "Rooftop Snipers",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_294.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/rooftop-snipers.htm"
    },
    {
        "title": "جري - Run 2",
        "en": "Run 2",
        "ar": "جري",
        "category": "سباقات",
        "image": "covers/web_295.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/run-2.html"
    },
    {
        "title": "جري - Run 3",
        "en": "Run 3",
        "ar": "جري",
        "category": "سباقات",
        "image": "covers/web_296.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/run-3.html"
    },
    {
        "title": "جري - Run",
        "en": "Run",
        "ar": "جري",
        "category": "سباقات",
        "image": "covers/web_297.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/run.html"
    },
    {
        "title": "Sand Game",
        "en": "Sand Game",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_298.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/sand-game.html"
    },
    {
        "title": "Sandbox City",
        "en": "Sandbox City",
        "ar": "",
        "category": "أكشن ومغامرات",
        "image": "covers/web_299.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/sandbox-city.html"
    },
    {
        "title": "Short Life",
        "en": "Short Life",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_300.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/short-life.html"
    },
    {
        "title": "Six Cats Under",
        "en": "Six Cats Under",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_301.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/six-cats-under.html"
    },
    {
        "title": "المنحدر - Slope 2 Player",
        "en": "Slope 2 Player",
        "ar": "المنحدر",
        "category": "سباقات",
        "image": "covers/slope-2-player.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/slope-2-player.html"
    },
    {
        "title": "المنحدر - Slope 3",
        "en": "Slope 3",
        "ar": "المنحدر",
        "category": "سباقات",
        "image": "covers/real_303.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/slope-3.html"
    },
    {
        "title": "المنحدر - Slope",
        "en": "Slope",
        "ar": "المنحدر",
        "category": "سباقات",
        "image": "covers/slope.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/slope.html"
    },
    {
        "title": "Slow Roads",
        "en": "Slow Roads",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_305.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/slow-roads.html"
    },
    {
        "title": "Sm 63",
        "en": "Sm 63",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_306.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/sm-63.html"
    },
    {
        "title": "Sm 64",
        "en": "Sm 64",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_307.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/sm-64.html"
    },
    {
        "title": "بوب السارق - Snail Bob 2",
        "en": "Snail Bob 2",
        "ar": "بوب السارق",
        "category": "أكشن ومغامرات",
        "image": "covers/web_308.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/snail-bob-2.html"
    },
    {
        "title": "بوب السارق - Snail Bob 3",
        "en": "Snail Bob 3",
        "ar": "بوب السارق",
        "category": "أكشن ومغامرات",
        "image": "covers/web_309.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/snail-bob-3.html"
    },
    {
        "title": "بوب السارق - Snail Bob 4",
        "en": "Snail Bob 4",
        "ar": "بوب السارق",
        "category": "أكشن ومغامرات",
        "image": "covers/web_310.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/snail-bob-4.html"
    },
    {
        "title": "بوب السارق - Snail Bob 5",
        "en": "Snail Bob 5",
        "ar": "بوب السارق",
        "category": "أكشن ومغامرات",
        "image": "covers/web_311.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/snail-bob-5.html"
    },
    {
        "title": "بوب السارق - Snail Bob 6",
        "en": "Snail Bob 6",
        "ar": "بوب السارق",
        "category": "أكشن ومغامرات",
        "image": "covers/web_312.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/snail-bob-6.html"
    },
    {
        "title": "بوب السارق - Snail Bob 7",
        "en": "Snail Bob 7",
        "ar": "بوب السارق",
        "category": "أكشن ومغامرات",
        "image": "covers/web_313.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/snail-bob-7.html"
    },
    {
        "title": "بوب السارق - Snail Bob 8",
        "en": "Snail Bob 8",
        "ar": "بوب السارق",
        "category": "أكشن ومغامرات",
        "image": "covers/web_314.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/snail-bob-8.html"
    },
    {
        "title": "بوب السارق - Snail Bob",
        "en": "Snail Bob",
        "ar": "بوب السارق",
        "category": "أكشن ومغامرات",
        "image": "covers/web_315.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/snail-bob.html"
    },
    {
        "title": "Snow Rider",
        "en": "Snow Rider",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_316.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/snow-rider.htm"
    },
    {
        "title": "Snow Road",
        "en": "Snow Road",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_317.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/snow-road.htm"
    },
    {
        "title": "Snowball Io",
        "en": "Snowball Io",
        "ar": "",
        "category": "رياضة",
        "image": "covers/web_318.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/snowball-io.html"
    },
    {
        "title": "كرة قدم - Soccer Bros",
        "en": "Soccer Bros",
        "ar": "كرة قدم",
        "category": "رياضة",
        "image": "covers/web_319.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/soccer-bros.html"
    },
    {
        "title": "كرة قدم - Soccer Random",
        "en": "Soccer Random",
        "ar": "كرة قدم",
        "category": "رياضة",
        "image": "covers/web_320.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/soccer-random.htm"
    },
    {
        "title": "Space Is Key 2",
        "en": "Space Is Key 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_321.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/space-is-key-2.html"
    },
    {
        "title": "Space Is Key",
        "en": "Space Is Key",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_322.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/space-is-key.html"
    },
    {
        "title": "Space Waves",
        "en": "Space Waves",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_323.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/space-waves.html"
    },
    {
        "title": "Spacebar Clicker",
        "en": "Spacebar Clicker",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_324.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/spacebar-clicker.html"
    },
    {
        "title": "Speed Stars",
        "en": "Speed Stars",
        "ar": "",
        "category": "سباقات",
        "image": "covers/web_325.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/speed-stars.html"
    },
    {
        "title": "Stack",
        "en": "Stack",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_326.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/stack.html"
    },
    {
        "title": "Stacktris",
        "en": "Stacktris",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_327.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/stacktris.html"
    },
    {
        "title": "State Io",
        "en": "State Io",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_328.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/state-io.html"
    },
    {
        "title": "Stealing The Diamond",
        "en": "Stealing The Diamond",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_329.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/stealing-the-diamond.html"
    },
    {
        "title": "Stick Archers Battle",
        "en": "Stick Archers Battle",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_330.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/stick-archers-battle.html"
    },
    {
        "title": "Stick Fighter",
        "en": "Stick Fighter",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_331.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/stick-fighter.html"
    },
    {
        "title": "Stick Merge",
        "en": "Stick Merge",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_332.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/stick-merge.html"
    },
    {
        "title": "رجل العصا - Stickman Hook",
        "en": "Stickman Hook",
        "ar": "رجل العصا",
        "category": "أكشن ومغامرات",
        "image": "covers/web_333.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/stickman-hook.html"
    },
    {
        "title": "Subway Surfers Beijing",
        "en": "Subway Surfers Beijing",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_334.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/subway-surfers-beijing.html"
    },
    {
        "title": "Subway Surfers Havana",
        "en": "Subway Surfers Havana",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_335.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/subway-surfers-havana.html"
    },
    {
        "title": "Subway Surfers San Francisco",
        "en": "Subway Surfers San Francisco",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_336.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/subway-surfers-san-francisco.html"
    },
    {
        "title": "Super Bike The Champion",
        "en": "Super Bike The Champion",
        "ar": "",
        "category": "سباقات",
        "image": "covers/web_337.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/super-bike-the-champion.html"
    },
    {
        "title": "كرة قدم - Super Liquid Soccer",
        "en": "Super Liquid Soccer",
        "ar": "كرة قدم",
        "category": "رياضة",
        "image": "covers/web_338.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/super-liquid-soccer.html"
    },
    {
        "title": "سباق سيارات - Super Star Car",
        "en": "Super Star Car",
        "ar": "سباق سيارات",
        "category": "سباقات",
        "image": "covers/web_339.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/super-star-car.html"
    },
    {
        "title": "Superhot",
        "en": "Superhot",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_340.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/superhot.html"
    },
    {
        "title": "Table Tennis World Tour",
        "en": "Table Tennis World Tour",
        "ar": "",
        "category": "رياضة",
        "image": "covers/web_341.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/table-tennis-world-tour.html"
    },
    {
        "title": "Tag",
        "en": "Tag",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_342.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/tag.html"
    },
    {
        "title": "Tanuki Sunset",
        "en": "Tanuki Sunset",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_343.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/tanuki-sunset.html"
    },
    {
        "title": "Tap Road",
        "en": "Tap Road",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_344.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/tap-road.html"
    },
    {
        "title": "Temple Of Boom",
        "en": "Temple Of Boom",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_345.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/temple-of-boom.html"
    },
    {
        "title": "جري - Temple Run 2",
        "en": "Temple Run 2",
        "ar": "جري",
        "category": "سباقات",
        "image": "covers/web_346.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/temple-run-2.htm"
    },
    {
        "title": "Territorial Io",
        "en": "Territorial Io",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_347.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/territorial-io.html"
    },
    {
        "title": "Tetrominoes",
        "en": "Tetrominoes",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_348.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/tetrominoes.html"
    },
    {
        "title": "The Impossible Quiz 2",
        "en": "The Impossible Quiz 2",
        "ar": "",
        "category": "ذكاء وألغاز",
        "image": "covers/web_349.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/the-impossible-quiz-2.html"
    },
    {
        "title": "The Impossible Quiz",
        "en": "The Impossible Quiz",
        "ar": "",
        "category": "ذكاء وألغاز",
        "image": "covers/web_350.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/the-impossible-quiz.html"
    },
    {
        "title": "There Is No G",
        "en": "There Is No G",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_351.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/there-is-no-g.html"
    },
    {
        "title": "They Are Coming",
        "en": "They Are Coming",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_352.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/they-are-coming.html"
    },
    {
        "title": "This Is The Only Level Too",
        "en": "This Is The Only Level Too",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_353.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/this-is-the-only-level-too.html"
    },
    {
        "title": "This Is The Only Level",
        "en": "This Is The Only Level",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_354.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/this-is-the-only-level.html"
    },
    {
        "title": "Time Shooter 2",
        "en": "Time Shooter 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_355.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/time-shooter-2.html"
    },
    {
        "title": "Time Shooter 3",
        "en": "Time Shooter 3",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_356.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/time-shooter-3.htm"
    },
    {
        "title": "Tiny Fishing",
        "en": "Tiny Fishing",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_357.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/tiny-fishing.html"
    },
    {
        "title": "Tomb Of The Mask",
        "en": "Tomb Of The Mask",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_358.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/tomb-of-the-mask.htm"
    },
    {
        "title": "Trap The Cat",
        "en": "Trap The Cat",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_359.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/trap-the-cat.html"
    },
    {
        "title": "Trivia Crack",
        "en": "Trivia Crack",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_360.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/trivia-crack.html"
    },
    {
        "title": "Tube Jumpers",
        "en": "Tube Jumpers",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_361.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/tube-jumpers.html"
    },
    {
        "title": "Tunnel Rush",
        "en": "Tunnel Rush",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_362.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/tunnel-rush.html"
    },
    {
        "title": "Unicycle Hero",
        "en": "Unicycle Hero",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_363.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/unicycle-hero.html"
    },
    {
        "title": "فيكس - Vex 4",
        "en": "Vex 4",
        "ar": "فيكس",
        "category": "أكشن ومغامرات",
        "image": "covers/web_364.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/vex-4.html"
    },
    {
        "title": "فيكس - Vex 5",
        "en": "Vex 5",
        "ar": "فيكس",
        "category": "أكشن ومغامرات",
        "image": "covers/web_365.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/vex-5.html"
    },
    {
        "title": "فيكس - Vex 6",
        "en": "Vex 6",
        "ar": "فيكس",
        "category": "أكشن ومغامرات",
        "image": "covers/web_366.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/vex-6.htm"
    },
    {
        "title": "فيكس - Vex 7",
        "en": "Vex 7",
        "ar": "فيكس",
        "category": "أكشن ومغامرات",
        "image": "covers/web_367.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/vex-7.htm"
    },
    {
        "title": "فيكس - Vex 8",
        "en": "Vex 8",
        "ar": "فيكس",
        "category": "أكشن ومغامرات",
        "image": "covers/web_368.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/vex-8.htm"
    },
    {
        "title": "فيكس - Vex X3M 2",
        "en": "Vex X3M 2",
        "ar": "فيكس",
        "category": "أكشن ومغامرات",
        "image": "covers/web_369.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/vex-x3m-2.html"
    },
    {
        "title": "فيكس - Vex X3M",
        "en": "Vex X3M",
        "ar": "فيكس",
        "category": "أكشن ومغامرات",
        "image": "covers/web_370.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/vex-x3m.html"
    },
    {
        "title": "Volley Random",
        "en": "Volley Random",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_371.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/volley-random.html"
    },
    {
        "title": "War The Knights",
        "en": "War The Knights",
        "ar": "",
        "category": "أكشن ومغامرات",
        "image": "covers/web_372.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/war-the-knights.html"
    },
    {
        "title": "We Become What We Behold",
        "en": "We Become What We Behold",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_373.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/we-become-what-we-behold.html"
    },
    {
        "title": "Wheelie Bike",
        "en": "Wheelie Bike",
        "ar": "",
        "category": "سباقات",
        "image": "covers/web_374.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/wheelie-bike.html"
    },
    {
        "title": "Wheely 2",
        "en": "Wheely 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_375.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/wheely-2.html"
    },
    {
        "title": "Wheely 3",
        "en": "Wheely 3",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_376.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/wheely-3.html"
    },
    {
        "title": "Wheely 4",
        "en": "Wheely 4",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_377.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/wheely-4.html"
    },
    {
        "title": "Wheely 5",
        "en": "Wheely 5",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_378.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/wheely-5.html"
    },
    {
        "title": "Wheely 6",
        "en": "Wheely 6",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_379.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/wheely-6.html"
    },
    {
        "title": "Wheely 7",
        "en": "Wheely 7",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_380.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/wheely-7.html"
    },
    {
        "title": "Wheely 8",
        "en": "Wheely 8",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_381.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/wheely-8.html"
    },
    {
        "title": "Wheely",
        "en": "Wheely",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_382.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/wheely.html"
    },
    {
        "title": "كلمات - Wordle Unlimited",
        "en": "Wordle Unlimited",
        "ar": "كلمات",
        "category": "ذكاء وألغاز",
        "image": "covers/web_383.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/wordle-unlimited.html"
    },
    {
        "title": "Worlds Hardest Game 2",
        "en": "Worlds Hardest Game 2",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_384.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/worlds-hardest-game-2.html"
    },
    {
        "title": "Worlds Hardest Game 3",
        "en": "Worlds Hardest Game 3",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_385.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/worlds-hardest-game-3.html"
    },
    {
        "title": "Worlds Hardest Game",
        "en": "Worlds Hardest Game",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_386.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/worlds-hardest-game.html"
    },
    {
        "title": "Wrestle Bros",
        "en": "Wrestle Bros",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_387.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/wrestle-bros.html"
    },
    {
        "title": "Yohoho Io",
        "en": "Yohoho Io",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_388.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/yohoho-io.html"
    },
    {
        "title": "زومبي - Zombie Rush",
        "en": "Zombie Rush",
        "ar": "زومبي",
        "category": "أكشن ومغامرات",
        "image": "covers/web_389.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/zombie-rush.html"
    },
    {
        "title": "Zrist",
        "en": "Zrist",
        "ar": "",
        "category": "أركيد",
        "image": "covers/web_390.jpg",
        "url": "Offline-HTML-Games-Pack-master/offline/zrist.html"
    }
];
