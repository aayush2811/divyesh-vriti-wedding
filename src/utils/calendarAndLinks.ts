export interface WeddingCalendarEvent {
  title: string;
  start: string; // YYYYMMDDTHHMMSS
  end: string;
  location: string;
  description: string;
}

export const VENUES = {
  sangeet: {
    name: 'Shree Jain Visa Oswal Club, Ambawadi, Ahmedabad',
    guj: 'શ્રી જૈન વિસા ઓસવાલ ક્લબ, શ્રેયસ ફાઉન્ડેશન પાસે, મિથિલા સોસાયટીની સામે, માણેકબાગ હોલની પાછળ, શ્રેયસ ટેકરા, આંબાવાડી, અમદાવાદ ૩૮૦૦૧૫',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(
        'Shree Jain Visa Oswal Club Shreyas Foundation Ambawadi Ahmedabad 380015'
      ),
  },
  manglik: {
    name: '604 Sindoor Samarthya, Karmachari Nagar, Naranpura, Ahmedabad',
    guj: '૬૦૪, સિંદૂર સામર્થ્ય, સેલેસ્ટિયાની સામે, કર્મચારી નગર, નારણપુરા, અમદાવાદ ૩૮૦૦૬૩',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(
        'Sindoor Samarthya Karmachari Nagar Naranpura Ahmedabad 380063'
      ),
  },
  haldi: {
    name: 'Bliss Dine Restaurant and Banquet, Chandlodiya, Ahmedabad',
    guj: 'બ્લિસ ડાઇન રેસ્ટોરન્ટ એન્ડ બેન્કવેટ, ચાંદલોડિયા, અમદાવાદ',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(
        'Bliss Dine Restaurant and Banquet Chandlodiya Ahmedabad'
      ),
  },
  wedding: {
    name: 'Brooks Restaurant and Banquet, Mansarovar Road, Tragad, Ahmedabad',
    guj: 'બ્રુક્સ રેસ્ટોરન્ટ એન્ડ બેન્કવેટ, માન સરોવર રોડ, કટારીયા મારુતિ સર્વિસ સ્ટેશનની બાજુમાં, ત્રાગડ, અમદાવાદ — ૩૮૨૪૭૦',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(
        'Brooks Restaurant and Banquet Mansarovar Road Tragad Ahmedabad 382470'
      ),
  },
};

export const CALENDAR_EVENTS: Record<'sangeet' | 'manglik' | 'haldi' | 'wedding', WeddingCalendarEvent> = {
  sangeet: {
    title: 'Divyesh & Vriti — Sangeet Sandhya & Ring Ceremony',
    start: '20270124T183000',
    end: '20270124T223000',
    location: VENUES.sangeet.name,
    description:
      'Ring Ceremony at 6:30 PM | Sangeet Sandhya at 7:00 PM | Dinner at 7:30 PM. ॥ સંગીત સંધ્યા / રિંગ સેરેમની ॥',
  },
  manglik: {
    title: 'Divyesh & Vriti — Manglik Prasango',
    start: '20270125T070000',
    end: '20270125T110000',
    location: VENUES.manglik.name,
    description:
      'Ganesh Sthapana: 7:00 AM | Mandap Muhurat: 7:30 AM | Mameru: 10:00 AM. ॥ માંગલિક પ્રસંગો ॥',
  },
  haldi: {
    title: 'Divyesh & Vriti — Haldi (Shades of Blue)',
    start: '20270125T110000',
    end: '20270125T150000',
    location: VENUES.haldi.name,
    description:
      'Dress Code: Shades of Blue. Haldi at 11:00 AM | Lunch at 12:00 PM. ॥ હલ્દી — SHADES OF BLUE ॥',
  },
  wedding: {
    title: 'Divyesh & Vriti — Shubh Lagnotshav (Wedding)',
    start: '20270126T083000',
    end: '20270126T150000',
    location: VENUES.wedding.name,
    description:
      'Jaan Prasthan: 8:30 AM (from Karmachari Nagar, Naranpura) | Lunch: 11:30 AM | Hast Melap: 12:39 PM. ॥ શુભ લગ્નોત્સવ ॥',
  },
};

export function getGoogleCalendarUrl(event: WeddingCalendarEvent): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.title,
    dates: `${event.start}/${event.end}`,
    details: event.description,
    location: event.location,
    ctz: 'Asia/Kolkata',
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadAllEventsIcs(): void {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Divyesh & Vriti Wedding//E-Kankotri//EN',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    'X-WR-CALNAME:Divyesh & Vriti Wedding',
    'X-WR-TIMEZONE:Asia/Kolkata',
  ];

  Object.entries(CALENDAR_EVENTS).forEach(([key, evt]) => {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${key}-divyesh-vriti-2027@ekankotri`,
      `DTSTART;TZID=Asia/Kolkata:${evt.start}`,
      `DTEND;TZID=Asia/Kolkata:${evt.end}`,
      `SUMMARY:${evt.title}`,
      `LOCATION:${evt.location.replace(/,/g, '\\,')}`,
      `DESCRIPTION:${evt.description.replace(/\n/g, '\\n')}`,
      'END:VEVENT'
    );
  });

  lines.push('END:VCALENDAR');
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Divyesh-Vriti-Wedding-2027.ics';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
