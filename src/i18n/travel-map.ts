import type { Lang } from './utils';

type StopCopy = [name: string, visit: string];
type RouteCopy = {
  name: string;
  plan: string;
  advice: string;
  stops: [StopCopy, StopCopy, StopCopy];
};

type MapCopy = {
  title: string;
  heading: string;
  description: string;
  card: string;
  intro: string;
  labels: [map: string, index: string, tips: string, faq: string, official: string, home: string];
  mapNote: string;
  routes: [RouteCopy, RouteCopy, RouteCopy, RouteCopy, RouteCopy];
  tips: [string, string][];
  faq: [string, string][];
  booking: [title: string, details: string, cta: string, disclosure: string, official: string];
};

type Route = {
  key: string;
  color: string;
  stops: { path?: string; official: string }[];
};

export const travelMapSlug = 'iguacu-travel-map';
export const parkTickets = 'https://tickets.cataratasdoiguacu.com.br/';
export const guidedTour = 'https://www.viator.com/tours/Foz-do-Iguacu/Brazilian-Falls-with-admission-and-transportation/d970-116204P8?pid=P00339361&mcid=42383&medium=link&campaign=cataratasbrasil-com';

export const mapRoutes: Route[] = [
  {
    "key": "culture",
    "color": "#85401f",
    "stops": [
      {
        "official": "https://www.destino.foz.br/gestao/atrativo/paroquia-sao-joao-batista/"
      },
      {
        "path": "explore/mesquita-omar-ibn-al-khattab",
        "official": "https://www.mesquitafoz.com.br/br"
      },
      {
        "path": "templo-budista-chen-tien",
        "official": "https://www.destino.foz.br/atrativo/templo-budista/"
      }
    ]
  },
  {
    "key": "falls",
    "color": "#256144",
    "stops": [
      {
        "official": "https://cataratasdoiguacu.com.br/ajuda-e-cuidados/informacoes-gerais/"
      },
      {
        "path": "trilha-das-cataratas",
        "official": "https://cataratasdoiguacu.com.br/o-passeio/"
      },
      {
        "path": "mirante-da-garganta-do-diabo",
        "official": "https://cataratasdoiguacu.com.br/guia-do-visitante/"
      }
    ]
  },
  {
    "key": "rivers",
    "color": "#155c79",
    "stops": [
      {
        "path": "explore/roda-gigante-yup-star",
        "official": "https://ingressos.foz.yupstar.com.br/"
      },
      {
        "path": "marco-das-tres-fronteiras",
        "official": "https://marcodastresfronteiras.com.br/"
      },
      {
        "path": "explore/kattamaram-tres-fronteiras",
        "official": "https://kattamaram.com.br/"
      }
    ]
  },
  {
    "key": "family",
    "color": "#8b3d64",
    "stops": [
      {
        "path": "parque-das-aves",
        "official": "https://www.parquedasaves.com.br/"
      },
      {
        "path": "explore/aquafoz",
        "official": "https://aquafoz.com.br/o-parque/"
      },
      {
        "path": "explore/big-land-wonder-park",
        "official": "https://wonderparkfoz.com.br/"
      }
    ]
  },
  {
    "key": "forest",
    "color": "#664996",
    "stops": [
      {
        "path": "explore/circuito-sao-joao",
        "official": "https://cataratasdoiguacu.com.br/blog/novo-circuito-sao-joao-conta-com-banho-de-cachoeira/"
      },
      {
        "path": "explore/caminho-das-bananeiras",
        "official": "https://cataratasdoiguacu.com.br/"
      },
      {
        "path": "explore/trilha-ytepopo",
        "official": "https://cataratasdoiguacu.com.br/"
      }
    ]
  }
];

export const travelMap: Record<Lang, MapCopy> = {
  "zh": {
    "title": "巴西伊瓜苏瀑布旅游地图：五条主题路线",
    "heading": "伊瓜苏瀑布与伊瓜苏市旅游地图",
    "description": "用五条路线规划巴西伊瓜苏自由行，比较瀑布步道、三国交界河景、宗教建筑、亲子景点和森林徒步，并查看官方购票入口。",
    "card": "用地图规划瀑布、市区、三国交界河景、亲子景点和森林步道。",
    "intro": "只有一天就先看瀑布。想看两河交汇，可把河景线排在下午；想多走路，可以选森林步道。五条路线均从巴西伊瓜苏市或巴西侧伊瓜苏国家公园出发。",
    "labels": [
      "路线示意图",
      "路线索引",
      "旅行贴士",
      "常见问题",
      "官方资讯",
      "首页"
    ],
    "mapNote": "示意图。编号对应下方景点清单，请通过链接确认交通及入口。",
    "routes": [
      {
        "name": "人文线",
        "plan": "半天 · 市中心至城北 · 周二至周五较容易衔接三个参观点。",
        "advice": "跨街区可搭出租车或网约车。节假日先确认宗教场所是否接待游客，穿着得体，室内拍照前先询问。",
        "stops": [
          [
            "圣若翰洗者堂（São João Batista）",
            "上午从市中心开始，避开弥撒时间，出发前查教堂的参观时段。"
          ],
          [
            "奥马尔·伊本·哈塔卜清真寺",
            "往北到 Rua Meca。清真寺公布周二至周六上午和下午接待、周一下午接待。出发前核对场次并向清真寺预约。"
          ],
          [
            "Chen Tien 佛寺",
            "乘车继续往北，到山坡上的寺院花园。白天参观，开放时段以市旅游部门公布为准。"
          ]
        ]
      },
      {
        "name": "瀑布生态线",
        "plan": "半天 · 游客中心至波尔图卡诺阿斯，再搭园区巴士返回。",
        "advice": "运营方估计常规瀑布游览约两小时，另留排队与返程时间。先订入园时段；水雾使栈道湿滑时沿标示路线行走。",
        "stops": [
          [
            "伊瓜苏国家公园游客中心",
            "从 BR-469 公路第 18 公里处入园。按预订时段入园后搭乘门票包含的园区巴士。"
          ],
          [
            "伊瓜苏瀑布步道",
            "在步道站下车，沿观景台步行约 1 公里。上午入园可多留一点停留与拍照时间。"
          ],
          [
            "魔鬼咽喉观景台与波尔图卡诺阿斯",
            "走到巴西侧栈道与上层观景台，然后从波尔图卡诺阿斯搭返程巴士。向工作人员确认电梯与开放的观景台。"
          ]
        ]
      },
      {
        "name": "河景观景线",
        "plan": "下午 · 从摩天轮经巴西侧三国界碑到波尔图梅拉。",
        "advice": "先订船，再按报到时间倒排前两站，给陆路接驳和返程留余量。不坐船可在陆上的界碑结束行程。",
        "stops": [
          [
            "Yup Star 摩天轮",
            "从界碑附近的高空视角开始。先确认当天营业时段，乘坐需另购票。"
          ],
          [
            "巴西侧三国界碑",
            "到巴西侧观景台看伊瓜苏河与巴拉那河交汇。运营方通常周二至周日 13:30 开放，门票另购。"
          ],
          [
            "波尔图梅拉 Kattamaram II",
            "搭出租车或网约车前往 Porto de Extração de Areia do Rio Iguaçu。向运营方核实码头、登船与返程时间，以及天气变动安排。游船从伊瓜苏市出发。"
          ]
        ]
      },
      {
        "name": "亲子线",
        "plan": "前两站半天 · 加上 Big Land 可留一天。",
        "advice": "鸟园与水族馆相邻。低龄儿童想慢慢逛可选其一。各景点单独售票，出发前确认入场安排。",
        "stops": [
          [
            "伊瓜苏鸟园",
            "上午先游览户外鸟园。园方公布每日 08:30–17:00 开放。先查无障碍设施，按标示步道行走。"
          ],
          [
            "AquaFoz 水族馆",
            "步行到隔壁的水族馆。每天 09:00 开放，17:00 停止入场。下雨可安排这站室内活动。"
          ],
          [
            "Wonder Park 的 Big Land",
            "搭出租车或网约车沿瀑布大道往市区方向走。Big Land 公布中午开始营业，加入这站前先核对当天安排。"
          ]
        ]
      },
      {
        "name": "乡野森林线",
        "plan": "一天 · 从圣若昂环线经林间步道到波尔图卡诺阿斯。",
        "advice": "路线在受保护的森林里。订上午入园，向工作人员确认开放路段与巴士站。遇大雨或步行时间有限，可只走圣若昂或香蕉林步道，再搭园车返回。",
        "stops": [
          [
            "圣若昂环线（Circuito São João）",
            "在园区巴士第一站下车，跟随 Escola Parque 附近标示，先走环线并确认开放路段。只在已开放的指定水域下水。"
          ],
          [
            "香蕉林步道（Caminho das Bananeiras）",
            "继续搭园车，问清 Macuco Safari 对面的停靠点。到河边 Espaço Taupá 平台的步道往返共 2.6 公里，包含在入园票内。"
          ],
          [
            "Ytepopo 步道",
            "时间与路况合适时，从香蕉林步道一带走 5 公里接到波尔图卡诺阿斯。运营方公布最晚 14:30 进入，起步前确认全程通行状态和返程园车。"
          ]
        ]
      }
    ],
    "tips": [
      [
        "开放时段与天气",
        "园方公布平日入园时段为 09:00–16:00，周末为 08:30–16:00。选早场，出发前查节假日时间、步道封闭情况和天气预报。"
      ],
      [
        "证件与预约",
        "按国籍查看巴西的入境要求，将门票、旅行证件和保险联系方式保存到可离线查看的设备上。向各运营方确认单独门票和无障碍安排。"
      ],
      [
        "交通、支付与网络",
        "120 路巴士连接伊瓜苏市中心和国家公园一带，园区巴士由游客中心发车。带些巴西雷亚尔和一张支付卡，下载路线，检查边境附近的漫游设置和住宿的插座及电压。"
      ],
      [
        "步道与宗教场所",
        "带水、穿防滑鞋，与野生动物保持距离。遵守宗教场所衣着和拍照规则。巴西报警电话是 190，医疗急救是 192。"
      ]
    ],
    "faq": [
      [
        "只有一天应该选哪条路线？",
        "选瀑布生态线并订上午入园。有时间和体力，可就近加伊瓜苏鸟园或 AquaFoz 水族馆。"
      ],
      [
        "没有汽车能去巴西侧瀑布吗？",
        "可以。在伊瓜苏市搭 120 路到国家公园一带，再搭门票包含的园区巴士。返程前先查市区巴士末班车。"
      ],
      [
        "河景线需要过境吗？",
        "摩天轮、巴西侧界碑和登船点均在伊瓜苏市，游船是观光项目。如果计划陆路前往阿根廷或巴拉圭，请另行核对证件和交通。"
      ],
      [
        "下雨天带幼儿去哪里？",
        "可选室内的 AquaFoz 水族馆。无雨的上午，也可按孩子体力加上邻近的鸟园。走户外瀑布步道前可先问园方婴儿车通行情况。"
      ]
    ],
    "booking": [
      "可选的巴西侧瀑布导览",
      "需要酒店接送和导游时，可查看 Viator 的巴西侧瀑布团。行程从伊瓜苏市酒店拼车往返，车辆有空调，费用含巴西国家公园门票。约 3–4 小时，最多 15 人，中途停靠巧克力店，餐食自理。预订前确认接送点和导游语言。",
      "到 Viator 查看瀑布导览",
      "通过此链接预订，我们可能获得佣金。",
      "向国家公园直接购票"
    ]
  },
  "en": {
    "title": "Iguaçu Falls travel map: 5 routes on the Brazilian side",
    "heading": "Iguaçu Falls and Foz do Iguaçu travel map",
    "description": "Plan five routes in Foz do Iguaçu, Brazil. Compare waterfall trails, river views, cultural stops and family outings, with official ticket links.",
    "card": "Five mapped routes for the falls, town, rivers, family outings and forest trails.",
    "intro": "Start with the falls if you have one day. Add the riverfront for views of the confluence, or choose the forest trails if you would rather walk. All five routes start in Foz do Iguaçu or its national park on the Brazilian side.",
    "labels": [
      "Route map",
      "Route index",
      "Travel tips",
      "Frequently asked questions",
      "Official information",
      "Home"
    ],
    "mapNote": "Schematic map. Codes match the stop list below. Use the linked details to plan transport and entrances.",
    "routes": [
      {
        "name": "Culture",
        "plan": "Half day · downtown to the north of Foz · Tuesday to Friday works best for combining visits.",
        "advice": "Use a taxi or a ride-hailing service between neighborhoods. Confirm visitor access at each place of worship, especially on holidays. Dress modestly and ask before taking indoor photos.",
        "stops": [
          [
            "São João Batista Parish",
            "Start downtown in the morning. Visit between services and check the parish’s visiting hours."
          ],
          [
            "Omar Ibn Al-Khattab Mosque",
            "Continue north to Rua Meca. The mosque lists morning and afternoon visitor sessions from Tuesday to Saturday and afternoon visits on Monday. Check the session and reserve through the mosque."
          ],
          [
            "Chen Tien Buddhist Temple",
            "Continue by car to the hilltop gardens in the north of Foz. Visit during daylight and check the municipal listing for visiting hours."
          ]
        ]
      },
      {
        "name": "Falls and forest",
        "plan": "Half day · Visitor Centre to Porto Canoas, then back by park bus.",
        "advice": "The operator estimates about two hours for the standard falls visit. Allow extra time for queues and the ride back. Book an entry slot and use the signed paths when spray makes the walkway slippery.",
        "stops": [
          [
            "Iguaçu National Park Visitor Centre",
            "Start at BR-469, km 18. Take the park bus included in admission after entering at your booked time."
          ],
          [
            "Trilha das Cataratas",
            "Get off at the trail stop and walk about 1 km along the viewpoints. Morning entry leaves time to pause and take photos."
          ],
          [
            "Devil’s Throat viewpoint and Porto Canoas",
            "Continue to the Brazilian walkway and upper viewpoint, then take the return bus from Porto Canoas. Ask staff about the lift and which viewpoints are open."
          ]
        ]
      },
      {
        "name": "Rivers and viewpoints",
        "plan": "Afternoon · from the Ferris wheel to Porto Meira via the Brazilian Three Borders Landmark.",
        "advice": "Book the boat first and work backward from its check-in time. Leave time for road transfers and prearrange the ride back. If you skip the boat, end at the landmark on land.",
        "stops": [
          [
            "Yup Star Ferris wheel",
            "Begin with elevated views near the landmark. Confirm the operator’s hours for your date and buy a separate ticket if you want to ride."
          ],
          [
            "Brazilian Three Borders Landmark",
            "Continue to the Brazilian viewpoint over the Iguaçu and Paraná confluence. The operator normally opens at 13:30, Tuesday to Sunday. Admission is separate."
          ],
          [
            "Kattamaram II at Porto Meira",
            "Take a taxi or ride-hailing service to Porto de Extração de Areia do Rio Iguaçu. Confirm the pier, boarding time, return and weather policy with the operator. This is a river outing from Foz."
          ]
        ]
      },
      {
        "name": "With children",
        "plan": "Half day for the first two stops · allow a day with Big Land.",
        "advice": "The bird park and aquarium are close together. Choose one with younger children if they need a slower pace. Each venue has its own ticket. Check entry arrangements before setting out.",
        "stops": [
          [
            "Parque das Aves",
            "Start outdoors in the morning. The park publishes daily hours of 08:30–17:00. Check accessibility and keep to the marked paths."
          ],
          [
            "AquaFoz",
            "Walk to the aquarium next door. It opens daily at 09:00 with last entry at 17:00. It is an indoor option if it rains."
          ],
          [
            "Big Land at Wonder Park",
            "Head back toward town along Avenida das Cataratas by taxi or ride-hailing. Big Land lists opening from noon. Check the schedule before adding this optional third stop."
          ]
        ]
      },
      {
        "name": "Countryside and forest trails",
        "plan": "Day outing · São João circuit to Porto Canoas via the forest trails.",
        "advice": "This route explores protected forest. Choose a morning park entry and ask staff about the open sections and shuttle stops. In heavy rain or with limited walking time, choose São João or Bananeiras alone and return by park bus.",
        "stops": [
          [
            "Circuito São João",
            "Get off at the first park bus stop and follow the signs near Escola Parque. Walk the circuit first and check which sections are open. Use only designated bathing areas when open."
          ],
          [
            "Caminho das Bananeiras",
            "Continue by park bus and ask for the stop near Macuco Safari. The 2.6 km round trip reaches the riverside deck at Espaço Taupá. It is included in park admission."
          ],
          [
            "Ytepopo Trail",
            "If time and conditions allow, walk the 5 km link from Bananeiras to Porto Canoas. The operator lists access until 14:30. Confirm the through route and return buses before starting."
          ]
        ]
      }
    ],
    "tips": [
      [
        "Opening hours and weather",
        "The falls operator lists entry from 09:00 to 16:00 on weekdays and 08:30 to 16:00 on weekends. Choose an early slot and check holiday times, trail closures and the forecast before leaving."
      ],
      [
        "Documents and bookings",
        "Check Brazil’s entry rules for your nationality. Save your tickets, travel documents and insurance contact offline. Confirm separate admission and accessibility with each operator."
      ],
      [
        "Transport, payments and data",
        "Bus 120 links central Foz with the national park area. The park bus runs from the Visitor Centre. Keep some Brazilian reais and a payment card, download the route, and check mobile roaming near the border and your accommodation’s plug and voltage."
      ],
      [
        "On trails and at sacred sites",
        "Carry water, wear shoes with grip and give wildlife space. Follow the rules for dress and photography at places of worship. In Brazil, dial 190 for police and 192 for medical emergencies."
      ]
    ],
    "faq": [
      [
        "Which route should I take with just one day?",
        "Choose the falls route and book a morning slot. Add Parque das Aves or AquaFoz if there is time and you have enough energy."
      ],
      [
        "Can I visit the Brazilian falls without a car?",
        "Yes. Take bus 120 from Foz to the national park area, then use the park shuttle included in admission. Check the last city bus for your return."
      ],
      [
        "Do I cross a border on the rivers route?",
        "The wheel, Brazilian landmark and boarding point are in Foz. The boat is a sightseeing trip. If you plan to visit Argentina or Paraguay overland, check documents and transport separately."
      ],
      [
        "What works with young children in the rain?",
        "Choose indoor AquaFoz. On a dry morning, combine it with the nearby bird park at your family’s pace. Ask staff about stroller access before following the outdoor falls route."
      ]
    ],
    "booking": [
      "Optional guided falls tour",
      "If you want hotel pickup and a guide, Viator lists a shared air-conditioned round trip from Foz do Iguaçu hotels with Brazilian national park entry. Allow about 3–4 hours. The group is capped at 15 and there is a chocolate shop stop. Meals are excluded. Confirm your pickup point and guide language.",
      "See the guided tour on Viator",
      "We may earn a commission if you book through this link.",
      "Buy park admission directly"
    ]
  },
  "es": {
    "title": "Mapa de las cataratas del Iguazú: 5 rutas en Brasil",
    "heading": "Mapa de las cataratas y de Foz do Iguaçu",
    "description": "Planifica cinco rutas en Foz do Iguaçu, Brasil, con senderos, miradores fluviales, cultura y paseos en familia. Consulta las entradas oficiales.",
    "card": "Cinco rutas por las cataratas, la ciudad, los ríos y la selva, con opciones para familias.",
    "intro": "Si tienes un día, empieza por las cataratas. Añade la ribera para ver la confluencia o elige los senderos de selva si prefieres caminar. Las cinco rutas parten de Foz do Iguaçu o de su parque nacional, en el lado brasileño.",
    "labels": [
      "Mapa de rutas",
      "Índice de rutas",
      "Consejos de viaje",
      "Preguntas frecuentes",
      "Información oficial",
      "Inicio"
    ],
    "mapNote": "Mapa esquemático. Los códigos corresponden a las paradas de la lista. Consulta los enlaces para planificar el transporte y las entradas.",
    "routes": [
      {
        "name": "Cultura",
        "plan": "Medio día · del centro al norte de Foz · de martes a viernes es más fácil combinar las visitas.",
        "advice": "Usa taxi o transporte por aplicación entre barrios. Confirma el acceso a los lugares de culto, sobre todo en festivos. Viste con discreción y pide permiso antes de hacer fotos en el interior.",
        "stops": [
          [
            "Parroquia de São João Batista",
            "Empieza por el centro por la mañana. Visita la parroquia entre misas y consulta sus horarios de visita."
          ],
          [
            "Mezquita Omar Ibn Al-Khattab",
            "Sigue al norte hasta Rua Meca. La mezquita publica visitas de mañana y tarde de martes a sábado y por la tarde el lunes. Consulta la sesión y reserva con la mezquita."
          ],
          [
            "Templo budista Chen Tien",
            "Continúa en coche hasta los jardines en la parte alta del norte de Foz. Ve de día y consulta los horarios en el portal municipal."
          ]
        ]
      },
      {
        "name": "Cataratas y selva",
        "plan": "Medio día · del Centro de Visitantes a Porto Canoas con regreso en el autobús del parque.",
        "advice": "La operadora calcula unas dos horas para la visita tradicional. Deja tiempo para las colas y el regreso. Reserva un horario de entrada y sigue los senderos señalizados si el agua vuelve resbaladiza la pasarela.",
        "stops": [
          [
            "Centro de Visitantes del Parque Nacional do Iguaçu",
            "Empieza en el km 18 de la BR-469. Tras entrar a la hora reservada, sube al autobús interno incluido en la entrada."
          ],
          [
            "Sendero de las Cataratas",
            "Baja en la parada del sendero y recorre cerca de 1 km entre miradores. Entrar por la mañana deja tiempo para hacer paradas y fotos."
          ],
          [
            "Mirador de la Garganta del Diablo y Porto Canoas",
            "Sigue hasta la pasarela brasileña y el mirador superior. Toma el autobús de regreso en Porto Canoas. Pregunta por el ascensor y los miradores abiertos."
          ]
        ]
      },
      {
        "name": "Ríos y miradores",
        "plan": "Por la tarde · de la noria a Porto Meira por el Hito de las Tres Fronteras brasileño.",
        "advice": "Reserva primero el barco y organiza el resto a partir de la hora de embarque. Deja margen para los trayectos y organiza el regreso. Si prescindes del barco, termina en el hito en tierra firme.",
        "stops": [
          [
            "Noria Yup Star",
            "Empieza por las vistas desde lo alto cerca del hito. Confirma el horario para tu fecha y compra una entrada aparte si quieres subir."
          ],
          [
            "Hito de las Tres Fronteras brasileño",
            "Sigue al mirador brasileño sobre la confluencia del Iguazú y el Paraná. El recinto suele abrir a las 13:30 de martes a domingo. La entrada se compra por separado."
          ],
          [
            "Kattamaram II en Porto Meira",
            "Ve en taxi o en coche por aplicación hasta el Porto de Extração de Areia do Rio Iguaçu. Confirma con la operadora el muelle, el embarque, el regreso y su política por mal tiempo. El paseo fluvial sale de Foz."
          ]
        ]
      },
      {
        "name": "Con niños",
        "plan": "Medio día para las dos primeras paradas · reserva un día si añades Big Land.",
        "advice": "El parque de aves y el acuario están juntos. Con niños pequeños, elige uno si necesitan un ritmo más tranquilo. Cada recinto tiene su entrada. Confirma las condiciones antes de salir.",
        "stops": [
          [
            "Parque das Aves",
            "Empieza al aire libre por la mañana. El parque publica un horario diario de 08:30 a 17:00. Consulta la accesibilidad y sigue los senderos señalizados."
          ],
          [
            "AquaFoz",
            "Camina al acuario de al lado. Abre a las 09:00 todos los días y la última entrada es a las 17:00. Es una opción cubierta si llueve."
          ],
          [
            "Big Land en Wonder Park",
            "Regresa hacia la ciudad en taxi o en coche por aplicación por la Avenida das Cataratas. Big Land anuncia apertura desde el mediodía. Consulta el programa antes de añadir esta parada opcional."
          ]
        ]
      },
      {
        "name": "Entorno rural y senderos de selva",
        "plan": "Un día · del Circuito São João a Porto Canoas por los senderos de selva.",
        "advice": "La ruta recorre selva protegida. Elige una entrada de mañana y pregunta qué tramos y paradas están abiertos. Con lluvia fuerte o poco tiempo para caminar, haz solo São João o Bananeiras y vuelve en el autobús del parque.",
        "stops": [
          [
            "Circuito São João",
            "Baja en la primera parada del autobús interno y sigue los carteles cerca de la Escola Parque. Haz el circuito primero y confirma los tramos abiertos. Báñate solo en las zonas autorizadas y abiertas."
          ],
          [
            "Caminho das Bananeiras",
            "Sigue en el autobús del parque y pregunta por la parada cerca de Macuco Safari. Son 2,6 km de ida y vuelta hasta la plataforma junto al río en Espaço Taupá. Está incluido en la entrada del parque."
          ],
          [
            "Sendero Ytepopo",
            "Si hay tiempo y las condiciones lo permiten, recorre los 5 km entre Bananeiras y Porto Canoas. La operadora indica acceso hasta las 14:30. Confirma que el recorrido esté abierto y comprueba los autobuses de regreso."
          ]
        ]
      }
    ],
    "tips": [
      [
        "Horarios y tiempo",
        "La operadora indica entradas de 09:00 a 16:00 entre semana y de 08:30 a 16:00 los fines de semana. Elige una franja temprana y consulta el horario de festivos, los cierres y la previsión antes de salir."
      ],
      [
        "Documentos y reservas",
        "Consulta las normas de entrada a Brasil para tu nacionalidad. Descarga entradas, documentos de viaje y el contacto del seguro. Confirma las entradas separadas y la accesibilidad con cada operadora."
      ],
      [
        "Transporte, pagos y conexión",
        "La línea 120 conecta el centro de Foz con la zona del parque nacional. El autobús interno sale del Centro de Visitantes. Lleva algo de efectivo en reales y una tarjeta, descarga el itinerario y revisa la itinerancia cerca de la frontera y el enchufe y voltaje de tu alojamiento."
      ],
      [
        "Senderos y lugares de culto",
        "Lleva agua, usa calzado con agarre y mantén la distancia con los animales. Respeta las normas de vestimenta y fotografía en los templos. En Brasil, llama al 190 para la policía y al 192 para emergencias médicas."
      ]
    ],
    "faq": [
      [
        "¿Qué ruta hago si tengo un solo día?",
        "Elige las cataratas y reserva la entrada por la mañana. Añade el Parque das Aves o AquaFoz si te quedan tiempo y fuerzas."
      ],
      [
        "¿Puedo visitar las cataratas brasileñas sin coche?",
        "Sí. Toma el autobús 120 desde Foz hasta el parque nacional y usa el autobús interno incluido en la entrada. Comprueba la última salida del autobús urbano para volver."
      ],
      [
        "¿La ruta de los ríos cruza la frontera?",
        "La noria, el hito brasileño y el embarque están en Foz. El barco es un paseo turístico. Para viajar por tierra a Argentina o Paraguay, consulta los documentos y el transporte por separado."
      ],
      [
        "¿Qué puedo hacer con niños pequeños si llueve?",
        "Elige AquaFoz, que es cubierto. En una mañana seca, combínalo con el vecino Parque das Aves al ritmo de tu familia. Pregunta por el acceso con cochecito antes de hacer el sendero de las cataratas."
      ]
    ],
    "booking": [
      "Visita guiada opcional a las cataratas",
      "Si quieres recogida en el hotel y guía, Viator ofrece ida y vuelta compartida en vehículo con aire acondicionado desde hoteles de Foz do Iguaçu y entrada al parque brasileño. Dura unas 3–4 horas, con un máximo de 15 personas y una parada en una tienda de chocolates. Las comidas se pagan aparte. Confirma el punto de recogida y el idioma del guía.",
      "Ver la visita guiada en Viator",
      "Podemos recibir una comisión si reservas a través de este enlace.",
      "Comprar la entrada en la web del parque"
    ]
  },
  "pt": {
    "title": "Mapa das Cataratas do Iguaçu: 5 roteiros em Foz",
    "heading": "Mapa das Cataratas e de Foz do Iguaçu",
    "description": "Planeje cinco roteiros em Foz do Iguaçu com trilhas, vistas dos rios, cultura e passeios em família. Consulte os ingressos oficiais.",
    "card": "Cinco roteiros no mapa pelas Cataratas, pela cidade, pelos rios e pela mata, com opções para famílias.",
    "intro": "Se você tem um dia, comece pelas Cataratas. Acrescente a orla para ver o encontro dos rios ou escolha as trilhas de mata para caminhar. Os cinco roteiros partem de Foz do Iguaçu ou do parque nacional, no lado brasileiro.",
    "labels": [
      "Mapa dos roteiros",
      "Índice dos roteiros",
      "Dicas de viagem",
      "Perguntas frequentes",
      "Informações oficiais",
      "Início"
    ],
    "mapNote": "Mapa esquemático. Os códigos correspondem à lista de paradas. Consulte os links para planejar o transporte e as entradas.",
    "routes": [
      {
        "name": "Cultura",
        "plan": "Meio dia · do centro ao norte de Foz · de terça a sexta é mais fácil combinar as visitas.",
        "advice": "Use táxi ou transporte por aplicativo entre bairros. Confirme a visitação dos espaços religiosos, especialmente em feriados. Vista-se com discrição e peça autorização para fotografar dentro dos espaços.",
        "stops": [
          [
            "Paróquia São João Batista",
            "Comece pela manhã no centro. Visite entre as missas e confira os horários de visitação da paróquia."
          ],
          [
            "Mesquita Omar Ibn Al-Khattab",
            "Siga para o norte até a Rua Meca. A mesquita divulga visitas de manhã e à tarde de terça a sábado e à tarde na segunda. Confira a sessão e reserve com a mesquita."
          ],
          [
            "Templo Budista Chen Tien",
            "Continue de carro até os jardins no alto da região norte de Foz. Visite de dia e confira os horários no portal municipal."
          ]
        ]
      },
      {
        "name": "Cataratas e mata",
        "plan": "Meio dia · do Centro de Visitantes a Porto Canoas com retorno pelo ônibus do parque.",
        "advice": "A operadora estima cerca de duas horas para o passeio tradicional. Reserve tempo para filas e retorno. Agende o horário de entrada e siga as trilhas sinalizadas quando o spray deixar a passarela escorregadia.",
        "stops": [
          [
            "Centro de Visitantes do Parque Nacional do Iguaçu",
            "Comece no km 18 da BR-469. Após entrar no horário reservado, embarque no ônibus interno incluído no ingresso."
          ],
          [
            "Trilha das Cataratas",
            "Desça na parada da trilha e percorra cerca de 1 km pelos mirantes. A entrada pela manhã deixa tempo para paradas e fotos."
          ],
          [
            "Mirante da Garganta do Diabo e Porto Canoas",
            "Siga até a passarela brasileira e o mirante superior. Pegue o ônibus de volta em Porto Canoas. Pergunte sobre o elevador e os mirantes abertos."
          ]
        ]
      },
      {
        "name": "Rios e mirantes",
        "plan": "À tarde · da roda-gigante a Porto Meira, passando pelo Marco brasileiro.",
        "advice": "Reserve primeiro o barco e organize o restante a partir do horário de apresentação. Deixe tempo para os deslocamentos e combine a volta. Se dispensar o barco, termine no Marco em terra firme.",
        "stops": [
          [
            "Roda-gigante Yup Star",
            "Comece com uma vista do alto perto do Marco. Confirme o horário para a data e compre ingresso separado se quiser embarcar."
          ],
          [
            "Marco das Três Fronteiras brasileiro",
            "Siga ao mirante brasileiro sobre o encontro dos rios Iguaçu e Paraná. O atrativo costuma abrir às 13h30, de terça a domingo. O ingresso é separado."
          ],
          [
            "Kattamaram II em Porto Meira",
            "Pegue um táxi ou carro de aplicativo até o Porto de Extração de Areia do Rio Iguaçu. Confirme o píer, o embarque, o retorno e a política em caso de mau tempo com a operadora. O passeio fluvial sai de Foz."
          ]
        ]
      },
      {
        "name": "Com crianças",
        "plan": "Meio dia para as duas primeiras paradas · reserve um dia com o Big Land.",
        "advice": "O parque de aves e o aquário são vizinhos. Com crianças pequenas, escolha apenas um se precisarem de um ritmo mais tranquilo. Cada atração tem ingresso próprio. Confira as regras antes de sair.",
        "stops": [
          [
            "Parque das Aves",
            "Comece ao ar livre pela manhã. O parque divulga abertura diária das 8h30 às 17h. Consulte a acessibilidade e fique nas trilhas sinalizadas."
          ],
          [
            "AquaFoz",
            "Caminhe até o aquário ao lado. Abre diariamente às 9h com última entrada às 17h. É uma opção coberta se chover."
          ],
          [
            "Big Land no Wonder Park",
            "Volte em direção ao centro pela Avenida das Cataratas de táxi ou carro de aplicativo. O Big Land anuncia abertura a partir do meio-dia. Consulte a programação antes de incluir esta parada opcional."
          ]
        ]
      },
      {
        "name": "Interior e trilhas de mata",
        "plan": "Um dia · do Circuito São João a Porto Canoas pelas trilhas da mata.",
        "advice": "O roteiro percorre mata protegida. Escolha uma entrada pela manhã e pergunte quais trechos e paradas estão abertos. Com chuva forte ou pouco tempo para caminhar, faça apenas São João ou Bananeiras e volte pelo ônibus do parque.",
        "stops": [
          [
            "Circuito São João",
            "Desça na primeira parada do ônibus interno e siga a sinalização perto da Escola Parque. Faça o circuito primeiro e confira os trechos abertos. Use somente as áreas de banho autorizadas e abertas."
          ],
          [
            "Caminho das Bananeiras",
            "Continue de ônibus e pergunte pela parada perto do Macuco Safari. São 2,6 km de ida e volta até o deque do Espaço Taupá. O caminho está incluído no ingresso do parque."
          ],
          [
            "Trilha Ytepopo",
            "Se houver tempo e boas condições, percorra a ligação de 5 km entre Bananeiras e Porto Canoas. A operadora informa acesso até as 14h30. Confira a travessia e os ônibus de volta antes de sair."
          ]
        ]
      }
    ],
    "tips": [
      [
        "Horários e clima",
        "A operadora informa entrada das 9h às 16h em dias úteis e das 8h30 às 16h no fim de semana. Escolha um horário cedo e confirme a programação de feriados, as trilhas abertas e a previsão."
      ],
      [
        "Documentos e reservas",
        "Confira as regras de entrada no Brasil para sua nacionalidade. Guarde passagens, ingressos, documentos e o contato do seguro para consulta offline. Confirme ingressos separados e acessibilidade com cada operadora."
      ],
      [
        "Transporte, pagamentos e conexão",
        "A linha 120 liga o centro de Foz à região do parque nacional. O ônibus interno parte do Centro de Visitantes. Tenha alguns reais e um cartão, salve o trajeto e verifique o roaming perto da fronteira e a tomada e a tensão na hospedagem."
      ],
      [
        "Trilhas e espaços religiosos",
        "Leve água, use calçado aderente e mantenha distância da fauna. Siga as regras de vestimenta e fotografia dos espaços religiosos. No Brasil, ligue 190 para a Polícia Militar e 192 para emergências médicas."
      ]
    ],
    "faq": [
      [
        "Qual roteiro fazer com apenas um dia?",
        "Escolha a rota das Cataratas e reserve a entrada pela manhã. Inclua o Parque das Aves ou o AquaFoz se tiver tempo e disposição."
      ],
      [
        "Dá para ir às Cataratas brasileiras sem carro?",
        "Sim. Pegue o ônibus 120 em Foz até a região do parque nacional e use o ônibus interno incluído no ingresso. Confira a última saída da linha para a volta."
      ],
      [
        "O roteiro dos rios cruza a fronteira?",
        "A roda-gigante, o Marco brasileiro e o embarque ficam em Foz. O barco é um passeio turístico. Para ir à Argentina ou ao Paraguai por terra, consulte documentos e transporte separadamente."
      ],
      [
        "O que fazer com crianças pequenas num dia de chuva?",
        "Escolha o AquaFoz, que é coberto. Em uma manhã seca, combine com o vizinho Parque das Aves no ritmo da família. Pergunte sobre carrinhos antes de seguir a trilha ao ar livre das Cataratas."
      ]
    ],
    "booking": [
      "Passeio guiado opcional às Cataratas",
      "Para quem quer busca no hotel e guia, a Viator oferece transporte compartilhado de ida e volta com ar-condicionado a partir de hotéis de Foz do Iguaçu e ingresso do parque brasileiro. São cerca de 3 a 4 horas, até 15 pessoas e uma parada em loja de chocolates. Refeições ficam à parte. Confirme o local de embarque e o idioma do guia.",
      "Ver o passeio guiado na Viator",
      "Podemos receber uma comissão se você reservar por este link.",
      "Comprar ingresso diretamente com o parque"
    ]
  },
  "ko": {
    "title": "브라질 이과수 폭포 여행 지도와 추천 코스 5가지",
    "heading": "이과수 폭포와 포스두이과수 여행 지도",
    "description": "브라질 포스두이과수의 폭포, 강 전망, 문화 명소, 가족 여행과 숲길을 다섯 코스로 비교하고 공식 예매처를 확인하세요.",
    "card": "폭포, 시내, 강 전망, 가족 명소와 숲길을 다섯 코스로 둘러보세요.",
    "intro": "하루만 있다면 폭포부터 보세요. 두 강이 만나는 풍경은 강변 코스로, 걷는 시간이 필요하다면 숲길 코스로 이어가면 됩니다. 다섯 코스 모두 브라질 쪽 포스두이과수 시내나 국립공원에서 시작합니다.",
    "labels": [
      "코스 지도",
      "코스 목록",
      "여행 팁",
      "자주 묻는 질문",
      "공식 안내",
      "홈"
    ],
    "mapNote": "동선을 보여 주는 약도입니다. 번호는 아래 방문지 목록과 연결됩니다. 교통편과 입구는 각 링크를 확인하세요.",
    "routes": [
      {
        "name": "문화 코스",
        "plan": "반나절 · 도심에서 도시 북쪽까지 · 화요일부터 금요일까지가 세 곳을 함께 들르기 편합니다.",
        "advice": "동네 사이에서는 택시나 호출 차량을 이용하세요. 특히 공휴일에는 종교 시설의 관람 여부를 확인하세요. 단정하게 입고 실내 촬영 전에는 허락을 받으세요.",
        "stops": [
          [
            "상주앙 바치스타 성당",
            "오전에 도심에서 출발하세요. 미사 사이에 방문할 수 있도록 성당의 관람 시간을 확인하세요."
          ],
          [
            "오마르 이븐 알카타브 모스크",
            "북쪽의 메카 거리로 이동하세요. 모스크는 화~토요일 오전과 오후, 월요일 오후 관람을 안내합니다. 회차를 확인한 뒤 모스크를 통해 예약하세요."
          ],
          [
            "천톈 불교 사원",
            "차량으로 도시 북쪽 언덕의 사원 정원까지 이동하세요. 낮에 방문하고 시 관광 안내에서 관람 시간을 확인하세요."
          ]
        ]
      },
      {
        "name": "폭포와 숲 코스",
        "plan": "반나절 · 방문자 센터에서 포르투 카노아스까지 둘러보고 공원 버스로 돌아오는 코스입니다.",
        "advice": "운영사는 일반 폭포 관람에 약 두 시간이 걸린다고 안내합니다. 대기와 복귀 시간은 따로 잡으세요. 입장 회차를 예약하고 물보라로 데크가 미끄러울 때는 표시된 길을 따르세요.",
        "stops": [
          [
            "이과수 국립공원 방문자 센터",
            "BR-469 도로 18km 지점에서 출발하세요. 예약한 시간에 입장한 뒤 입장권에 포함된 공원 버스를 타세요."
          ],
          [
            "이과수 폭포 산책로",
            "산책로 정류장에서 내려 전망대를 따라 약 1km를 걸으세요. 오전에 입장하면 중간에 쉬면서 사진을 찍을 여유가 있습니다."
          ],
          [
            "악마의 목구멍 전망대와 포르투 카노아스",
            "브라질 쪽 데크와 위쪽 전망대까지 간 뒤 포르투 카노아스에서 돌아오는 버스를 타세요. 엘리베이터와 개방된 전망대는 직원에게 확인하세요."
          ]
        ]
      },
      {
        "name": "강변 전망 코스",
        "plan": "오후 · 대관람차에서 브라질 쪽 삼국 국경 기념비를 거쳐 포르투 메이라까지 이어집니다.",
        "advice": "배를 먼저 예약하고 승선 확인 시간에 맞춰 앞선 일정을 잡으세요. 차량 이동에 여유를 두고 돌아갈 교통편을 정해 두세요. 배를 타지 않는다면 육상 기념비에서 마치면 됩니다.",
        "stops": [
          [
            "윱 스타 대관람차",
            "기념비 근처에서 높은 곳의 전망으로 시작하세요. 방문일 운영 시간을 확인하고 탑승하려면 별도 표를 구매하세요."
          ],
          [
            "브라질 쪽 삼국 국경 기념비",
            "이과수강과 파라나강의 합류점이 보이는 브라질 전망대로 이동하세요. 운영사는 보통 화~일요일 13시 30분에 문을 엽니다. 입장권은 별도입니다."
          ],
          [
            "포르투 메이라의 카타마람 II",
            "택시나 호출 차량으로 이과수강 모래 채취 항구(Porto de Extração de Areia do Rio Iguaçu)까지 가세요. 부두, 승선 및 복귀 시간, 기상 변경 규정을 운영사에 확인하세요. 유람선은 포스두이과수에서 출발합니다."
          ]
        ]
      },
      {
        "name": "가족 코스",
        "plan": "앞 두 곳은 반나절 · 빅랜드까지 들르면 하루를 잡으세요.",
        "advice": "새 공원과 수족관은 이웃해 있습니다. 어린아이가 천천히 둘러봐야 한다면 한 곳만 골라도 됩니다. 입장권은 각각 필요하므로 출발 전 입장 방법을 확인하세요.",
        "stops": [
          [
            "이과수 새 공원",
            "오전에는 야외 새 공원부터 보세요. 운영 시간은 매일 08:30~17:00입니다. 접근성을 확인하고 안내된 길로 다니세요."
          ],
          [
            "아쿠아포스 수족관",
            "옆에 있는 수족관까지 걸어가세요. 매일 09:00에 열고 마지막 입장은 17:00입니다. 비가 오면 실내 일정으로 삼기 좋습니다."
          ],
          [
            "원더파크 빅랜드",
            "택시나 호출 차량을 타고 카타라타스 대로를 따라 도심 쪽으로 돌아가세요. 빅랜드는 정오부터 문을 연다고 안내합니다. 선택 방문지로 넣기 전에 일정을 확인하세요."
          ]
        ]
      },
      {
        "name": "교외 숲길 코스",
        "plan": "하루 · 상주앙 순환로에서 숲길을 지나 포르투 카노아스까지 이어집니다.",
        "advice": "보호림을 걷는 코스입니다. 오전 입장을 선택하고 개방 구간과 버스 정류장을 물어보세요. 비가 많이 오거나 걸을 시간이 짧으면 상주앙이나 바나네이라스만 걷고 공원 버스로 돌아오세요.",
        "stops": [
          [
            "상주앙 순환로",
            "공원 버스 첫 정류장에서 내려 에스콜라 파르키 인근 표지판을 따라가세요. 순환로를 먼저 걷고 개방 구간을 확인하세요. 물놀이는 개방된 지정 구역에서만 하세요."
          ],
          [
            "바나네이라스 숲길",
            "공원 버스로 이어서 이동하며 마쿠쿠 사파리 인근 정류장을 물어보세요. 강변의 이스파수 타우파 데크까지 왕복 2.6km입니다. 공원 입장권에 포함됩니다."
          ],
          [
            "이테포포 숲길",
            "시간과 길 상태가 좋으면 바나네이라스에서 포르투 카노아스까지 이어지는 5km를 걸으세요. 운영사가 안내하는 입장 마감은 14:30입니다. 출발 전에 전 구간 통행과 돌아가는 버스를 확인하세요."
          ]
        ]
      }
    ],
    "tips": [
      [
        "운영 시간과 날씨",
        "운영사 기준 폭포 입장은 평일 09:00~16:00, 주말 08:30~16:00입니다. 이른 회차를 잡고 공휴일 시간, 폐쇄 구간, 일기예보를 출발 전에 확인하세요."
      ],
      [
        "서류와 예약",
        "국적에 적용되는 브라질 입국 요건을 확인하세요. 입장권, 여행 서류, 보험 연락처를 오프라인에서도 볼 수 있게 저장하세요. 별도 입장권과 접근성은 각 운영사에 확인하세요."
      ],
      [
        "교통, 결제, 데이터",
        "120번 버스는 포스두이과수 도심과 국립공원 일대를 연결합니다. 공원 버스는 방문자 센터에서 출발합니다. 브라질 헤알 현금과 카드를 챙기고 경로를 내려받으세요. 국경 부근 로밍 설정과 숙소 콘센트 및 전압도 확인하세요."
      ],
      [
        "숲길과 종교 시설",
        "물을 챙기고 미끄럼에 강한 신발을 신으세요. 야생동물과 거리를 유지하고 종교 시설의 복장 및 촬영 수칙을 지키세요. 브라질 경찰은 190, 의료 응급 전화는 192입니다."
      ]
    ],
    "faq": [
      [
        "하루밖에 없다면 어느 코스가 좋을까요?",
        "폭포 코스를 골라 오전 입장을 예약하세요. 시간과 체력이 남으면 이과수 새 공원이나 아쿠아포스를 한 곳 추가하세요."
      ],
      [
        "차가 없어도 브라질 쪽 폭포에 갈 수 있나요?",
        "네. 포스두이과수에서 120번 버스로 국립공원 일대까지 간 뒤 입장권에 포함된 공원 버스를 이용하세요. 돌아올 시내버스 막차를 미리 확인하세요."
      ],
      [
        "강변 코스는 국경을 넘나요?",
        "대관람차, 브라질 기념비, 승선 장소는 모두 포스두이과수에 있습니다. 배는 관광 유람선입니다. 육로로 아르헨티나나 파라과이에 갈 계획이라면 서류와 교통편을 별도로 확인하세요."
      ],
      [
        "비 오는 날 어린아이와 어디에 갈까요?",
        "실내 아쿠아포스를 선택하세요. 비가 오지 않는 오전에는 바로 옆 새 공원을 가족의 속도에 맞춰 함께 둘러보세요. 야외 폭포길을 가려면 유모차가 다닐 수 있는지 직원에게 물어보세요."
      ]
    ],
    "booking": [
      "선택 가능한 폭포 가이드 투어",
      "호텔 픽업과 가이드를 원한다면 Viator에서 포스두이과수 호텔 왕복 공용 차량과 브라질 국립공원 입장권이 포함된 상품을 확인하세요. 냉방 차량으로 약 3~4시간 진행하며 최대 15명입니다. 초콜릿 가게에 들르며 식사는 별도입니다. 픽업 장소와 가이드 언어를 확인하세요.",
      "Viator에서 가이드 투어 보기",
      "이 링크로 예약하면 사이트가 수수료를 받을 수 있습니다.",
      "국립공원에서 직접 입장권 구매"
    ]
  }
};
