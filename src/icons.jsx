// Simple, friendly stroke icons (single-line, 1.8 stroke). Sized via parent CSS.
const Icon = ({ d, size = 22, fill = 'none', stroke = 'currentColor', sw = 1.8, children }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill={fill} stroke={stroke}
       strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round">
    {d ? <path d={d} /> : children}
  </svg>
);

const IconHome = (p) => <Icon {...p}><path d="M3.5 11 12 4l8.5 7"/><path d="M5.5 9.7V20h13V9.7"/><path d="M10 20v-5h4v5"/></Icon>;
const IconBook = (p) => <Icon {...p}><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H19v15H5.5A1.5 1.5 0 0 0 4 20.5z"/><path d="M4 17.5A1.5 1.5 0 0 1 5.5 16H19"/></Icon>;
const IconExam = (p) => <Icon {...p}><rect x="5" y="3.5" width="14" height="17" rx="2"/><path d="M9 8h6M9 12h6M9 16h4"/></Icon>;
const IconBell = (p) => <Icon {...p}><path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2.5h-15z"/><path d="M10 19.5a2 2 0 0 0 4 0"/></Icon>;
const IconMenu = (p) => <Icon {...p}><circle cx="5" cy="6" r="1.5"/><circle cx="5" cy="12" r="1.5"/><circle cx="5" cy="18" r="1.5"/><path d="M10 6h10M10 12h10M10 18h10"/></Icon>;
const IconChat = (p) => <Icon {...p}><path d="M4 5.5A1.5 1.5 0 0 1 5.5 4h13A1.5 1.5 0 0 1 20 5.5V15a1.5 1.5 0 0 1-1.5 1.5H9l-4 3.5V5.5z"/></Icon>;
const IconCalendar = (p) => <Icon {...p}><rect x="3.5" y="5" width="17" height="15.5" rx="2"/><path d="M3.5 9.5h17M8 3.5v3M16 3.5v3"/></Icon>;
const IconCheck = (p) => <Icon {...p}><path d="M5 12.5l4 4 10-10"/></Icon>;
const IconClock = (p) => <Icon {...p}><circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/></Icon>;
const IconLoc = (p) => <Icon {...p}><path d="M12 21s-7-6.5-7-12a7 7 0 1 1 14 0c0 5.5-7 12-7 12z"/><circle cx="12" cy="9" r="2.5"/></Icon>;
const IconUser = (p) => <Icon {...p}><circle cx="12" cy="8.5" r="3.5"/><path d="M5 20c1-3.5 4-5.5 7-5.5s6 2 7 5.5"/></Icon>;
const IconArrow = (p) => <Icon {...p}><path d="M9 5l7 7-7 7"/></Icon>;
const IconSend = (p) => <Icon {...p}><path d="M4 12l16-8-6 16-3-7-7-1z"/></Icon>;
const IconPhone = (p) => <Icon {...p}><path d="M5 5.5C5 4.7 5.7 4 6.5 4H9l2 4.5-2 1.5a11 11 0 0 0 5 5l1.5-2L20 15v2.5c0 .8-.7 1.5-1.5 1.5C10.5 19 5 13.5 5 5.5z"/></Icon>;
const IconStar = (p) => <Icon {...p}><path d="M12 3.5l2.7 5.6 6.1.8-4.5 4.3 1.1 6L12 17.5l-5.4 2.8 1.1-6-4.5-4.3 6.1-.8z"/></Icon>;
const IconPlus = (p) => <Icon {...p}><path d="M12 5v14M5 12h14"/></Icon>;
const IconClose = (p) => <Icon {...p}><path d="M6 6l12 12M18 6L6 18"/></Icon>;
const IconChevR = (p) => <Icon {...p}><path d="M9 6l6 6-6 6"/></Icon>;
const IconChevL = (p) => <Icon {...p}><path d="M15 6l-6 6 6 6"/></Icon>;
const IconChevD = (p) => <Icon {...p}><path d="M6 9l6 6 6-6"/></Icon>;
const IconGlobe = (p) => <Icon {...p}><circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 3 2.5 13.5 0 17M12 3.5c-2.5 3-2.5 13.5 0 17"/></Icon>;
const IconShield = (p) => <Icon {...p}><path d="M12 3.5l7 2.5v6c0 4-3 7.5-7 8.5-4-1-7-4.5-7-8.5v-6z"/></Icon>;
const IconPaper = (p) => <Icon {...p}><path d="M6 3.5h9l4 4V20.5H6z"/><path d="M14.5 3.5V8H19"/><path d="M9 12.5h7M9 16h5"/></Icon>;
const IconCard = (p) => <Icon {...p}><rect x="3.5" y="6" width="17" height="12.5" rx="2"/><path d="M3.5 10h17M7 15h4"/></Icon>;
const IconHeart = (p) => <Icon {...p}><path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/></Icon>;
const IconWave = (p) => (
  <Icon><path d="M2 14c2 0 2-3 4-3s2 3 4 3 2-3 4-3 2 3 4 3 2-3 4-3"/><path d="M2 19c2 0 2-3 4-3s2 3 4 3 2-3 4-3 2 3 4 3 2-3 4-3"/></Icon>
);

export {
  IconHome, IconBook, IconExam, IconBell, IconMenu, IconChat, IconCalendar,
  IconCheck, IconClock, IconLoc, IconUser, IconArrow, IconSend, IconPhone,
  IconStar, IconPlus, IconClose, IconChevR, IconChevL, IconChevD, IconGlobe,
  IconShield, IconPaper, IconCard, IconHeart, IconWave,
};