import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
} from '@vis.gl/react-google-maps';
import {
  Calendar,
  Check,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import {useEffect, useMemo, useState} from 'react';
import {DesignerProfile, Language} from '../types/portfolio';

interface FooterHubProps {
  profile: DesignerProfile;
  lang: Language;
}

interface StudioMapCanvasProps {
  profile: DesignerProfile;
  lang: Language;
}

function StudioMapCanvas({profile, lang}: StudioMapCanvasProps) {
  const status = useApiLoadingStatus();
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  useEffect(() => {
    if (status === APILoadingStatus.AUTH_FAILURE) {
      window.dispatchEvent(new CustomEvent('gmp-quota-exceeded'));
    }
  }, [status]);

  const address =
    lang === 'uz' ? profile.studioAddressUz : profile.studioAddressEn;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${profile.coordinates.lat},${profile.coordinates.lng}`;

  if (
    status === APILoadingStatus.FAILED ||
    status === APILoadingStatus.AUTH_FAILURE
  ) {
    return (
      <div className="flex h-60 flex-col items-center justify-center rounded-xl border border-white/10 bg-[#14161A] p-5 text-center">
        <MapPin className="mb-2 h-6 w-6 text-[#60A5FA]" />
        <p className="text-sm font-medium text-[#F9F8F6]">{address}</p>
        <p className="mt-1 font-mono text-xs text-[#9CA3AF] tabular-nums">
          {profile.coordinates.lat.toFixed(4)}, {profile.coordinates.lng.toFixed(4)}
        </p>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2563EB]"
        >
          <span>{lang === 'uz' ? "Google Maps'da ochish" : 'Open in Google Maps'}</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    );
  }

  return (
    <div className="relative h-60 w-full overflow-hidden rounded-xl border border-white/10 bg-[#14161A]">
      {status === APILoadingStatus.LOADING && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#14161A] text-xs text-[#9CA3AF]">
          {lang === 'uz' ? 'Xarita yuklanmoqda...' : 'Loading Google Map...'}
        </div>
      )}

      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={profile.coordinates}
        defaultZoom={14}
        gestureHandling="cooperative"
        disableDefaultUI={false}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{width: '100%', height: '100%'}}
      >
        <AdvancedMarker
          ref={markerRef}
          position={profile.coordinates}
          onClick={() => setInfoOpen((prev) => !prev)}
          title={profile.fullName}
        >
          <Pin
            background="#1D4ED8"
            borderColor="#1E3A8A"
            glyphColor="#FFFFFF"
          />
        </AdvancedMarker>

        {infoOpen && marker && (
          <InfoWindow
            anchor={marker}
            maxWidth={220}
            onCloseClick={() => setInfoOpen(false)}
          >
            <div className="p-1 text-[#121316]">
              <p className="text-xs font-bold">{profile.fullName}</p>
              <p className="mt-0.5 text-[11px] text-[#5A5D65]">{address}</p>
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1 text-[11px] font-semibold text-[#1D4ED8] underline"
              >
                <span>{lang === 'uz' ? 'Yo‘nalish olish' : 'Directions'}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

function getDefaultDateString(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  return d.toISOString().slice(0, 10);
}

function formatGoogleCalendarUtc(dateStr: string, timeStr: string, addMinutes: number): string {
  const [year, month, day] = dateStr.split('-').map(Number);
  const [hour, minute] = timeStr.split(':').map(Number);
  const start = new Date(Date.UTC(year, month - 1, day, hour - 5, minute, 0));
  const end = new Date(start.getTime() + addMinutes * 60000);

  const fmt = (dt: Date) =>
    dt
      .toISOString()
      .replace(/[-:]/g, '')
      .replace(/\.\d{3}Z$/, 'Z');

  return `${fmt(start)}/${fmt(end)}`;
}

export function FooterHub({profile, lang}: FooterHubProps) {
  const mapsApiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined;

  // Gmail composer state
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [emailSubject, setEmailSubject] = useState('');
  const [emailBody, setEmailBody] = useState('');

  // Google Calendar scheduler state
  const [meetingType, setMeetingType] = useState<'30' | '45' | '60'>('30');
  const [meetingDate, setMeetingDate] = useState(getDefaultDateString);
  const [meetingTime, setMeetingTime] = useState('14:00');
  const [clientName, setClientName] = useState('');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const gmailComposeUrl = useMemo(() => {
    const subject =
      emailSubject.trim() ||
      (lang === 'uz'
        ? 'UI/UX Dizayn loyihasi bo‘yicha murojaat'
        : 'UI/UX Design Project Inquiry');
    const body =
      emailBody.trim() ||
      (lang === 'uz'
        ? `Assalomu alaykum ${profile.fullName},\n\nLoyihamiz uchun UI/UX dizayn xizmati bo‘yicha suhbatlashmoqchi edim.`
        : `Hello ${profile.fullName},\n\nI would like to discuss a UI/UX design collaboration.`);

    const params = new URLSearchParams({
      view: 'cm',
      fs: '1',
      to: profile.email,
      su: subject,
      body,
    });
    return `https://mail.google.com/mail/?${params.toString()}`;
  }, [emailSubject, emailBody, profile.email, profile.fullName, lang]);

  const calendarEventUrl = useMemo(() => {
    const durationMin = Number(meetingType);
    const topicMap = {
      '30':
        lang === 'uz'
          ? 'UI/UX Tanishuv uchrashuvi (30 daq)'
          : 'UI/UX Discovery Call (30 min)',
      '45':
        lang === 'uz'
          ? 'Mahsulot UX Auditi (45 daq)'
          : 'Product UX Audit Session (45 min)',
      '60':
        lang === 'uz'
          ? 'Dizayn tizimi va loyiha rejasi (60 daq)'
          : 'Design System & Roadmap (60 min)',
    };

    const title = clientName.trim()
      ? `${topicMap[meetingType]} — ${clientName.trim()}`
      : topicMap[meetingType];

    const dates = formatGoogleCalendarUtc(meetingDate, meetingTime, durationMin);
    const details =
      lang === 'uz'
        ? `UI/UX Dizayner ${profile.fullName} bilan konsultatsiya. Aloqa: ${profile.email}`
        : `Design consultation with ${profile.fullName}. Contact: ${profile.email}`;

    const params = new URLSearchParams({
      action: 'TEMPLATE',
      text: title,
      dates,
      details,
      location:
        lang === 'uz'
          ? `Onlayn (Google Meet) yoki ${profile.studioAddressUz}`
          : `Online (Google Meet) or ${profile.studioAddressEn}`,
      add: profile.email,
    });

    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  }, [
    meetingType,
    meetingDate,
    meetingTime,
    clientName,
    profile.fullName,
    profile.email,
    profile.studioAddressUz,
    profile.studioAddressEn,
    lang,
  ]);

  const address =
    lang === 'uz' ? profile.studioAddressUz : profile.studioAddressEn;
  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${profile.coordinates.lat},${profile.coordinates.lng}`;

  return (
    <footer
      id="footer-hub"
      className="border-t border-[#23262D] bg-[#121316] text-[#F9F8F6]"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 lg:py-20">
        {/* Footer Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#60A5FA]">
              {lang === 'uz'
                ? 'Bog‘lanish va uchrashuv belgilash'
                : 'Contact & Scheduling'}
            </p>
            <h2 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-white sm:text-4xl [text-wrap:balance]">
              {lang === 'uz'
                ? 'Yangi loyihani birga boshlaymizmi?'
                : 'Ready to design your next product?'}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#9CA3AF]">
            {lang === 'uz'
              ? 'Gmail orqali xabar yozing, Google Map orqali studiya manzilini ko‘ring yoki Google Calendar orqali qulay vaqtni band qiling.'
              : 'Send a note via Gmail, locate our Tashkent studio on Google Map, or reserve a consultation directly in Google Calendar.'}
          </p>
        </div>

        {/* 3-Pillar Interactive Google Workspace & Maps Footer Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* 1. GMAIL */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1A1C21] p-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#1D4ED8]/20 text-[#60A5FA]">
                    <Mail className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">Gmail</h3>
                    <p className="text-xs text-[#9CA3AF]">
                      {lang === 'uz' ? 'Tezkor elektron xat' : 'Direct Email'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy Gmail address"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#F9F8F6] transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      <span>{lang === 'uz' ? 'Nusxalandi' : 'Copied'}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{lang === 'uz' ? 'Nusxalash' : 'Copy'}</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={`mailto:${profile.email}`}
                className="mt-4 block truncate font-mono text-xs text-[#93C5FD] hover:underline"
              >
                {profile.email}
              </a>

              <div className="mt-5 space-y-3">
                <div>
                  <label
                    htmlFor="footer-gmail-subject"
                    className="block text-xs font-medium text-[#D1D5DB]"
                  >
                    {lang === 'uz' ? 'Mavzu' : 'Subject'}
                  </label>
                  <input
                    id="footer-gmail-subject"
                    type="text"
                    value={emailSubject}
                    onChange={(e) => setEmailSubject(e.target.value)}
                    placeholder={
                      lang === 'uz'
                        ? 'Masalan: Mobil ilova UI/UX dizayni'
                        : 'e.g. Mobile App UI/UX Redesign'
                    }
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#121316] px-3.5 py-2.5 text-sm text-white placeholder-[#6B7280] focus:border-[#60A5FA] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="footer-gmail-body"
                    className="block text-xs font-medium text-[#D1D5DB]"
                  >
                    {lang === 'uz' ? 'Qisqa xabar' : 'Message'}
                  </label>
                  <textarea
                    id="footer-gmail-body"
                    rows={3}
                    value={emailBody}
                    onChange={(e) => setEmailBody(e.target.value)}
                    placeholder={
                      lang === 'uz'
                        ? 'Loyiha maqsadi va muddati haqida qisqacha yozing...'
                        : 'Share a brief note about your product and timeline...'
                    }
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#121316] px-3.5 py-2.5 text-sm text-white placeholder-[#6B7280] focus:border-[#60A5FA] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5 pt-2">
              <a
                href={gmailComposeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#1D4ED8] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#2563EB] whitespace-nowrap"
              >
                <Send className="h-3.5 w-3.5" />
                <span>{lang === 'uz' ? "Gmail'da yuborish" : 'Send via Gmail'}</span>
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-white/15 px-3.5 py-2.5 text-xs font-semibold text-[#F9F8F6] transition-colors hover:bg-white/10 whitespace-nowrap"
              >
                Mailto
              </a>
            </div>
          </div>

          {/* 2. GOOGLE MAP */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1A1C21] p-6">
            <div>
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#1D4ED8]/20 text-[#60A5FA]">
                    <MapPin className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">Google Map</h3>
                    <p className="text-xs text-[#9CA3AF]">
                      {lang === 'uz' ? 'Studiya joylashuvi' : 'Studio Location'}
                    </p>
                  </div>
                </div>

                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#F9F8F6] transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
                >
                  <span>{lang === 'uz' ? 'Ochish' : 'Open'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {mapsApiKey ? (
                <APIProvider
                  apiKey={mapsApiKey}
                  libraries={['marker']}
                  language={lang === 'uz' ? 'uz' : 'en'}
                  region="UZ"
                >
                  <StudioMapCanvas profile={profile} lang={lang} />
                </APIProvider>
              ) : (
                <div className="flex h-60 flex-col items-center justify-center rounded-xl border border-white/10 bg-[#14161A] p-5 text-center">
                  <MapPin className="mb-2 h-6 w-6 text-[#60A5FA]" />
                  <p className="text-sm font-medium text-white">{address}</p>
                  <p className="mt-1 font-mono text-xs text-[#9CA3AF] tabular-nums">
                    {profile.coordinates.lat.toFixed(4)},{' '}
                    {profile.coordinates.lng.toFixed(4)}
                  </p>
                  <a
                    href={directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#1D4ED8] px-4 py-2 text-xs font-semibold text-white hover:bg-[#2563EB]"
                  >
                    <span>
                      {lang === 'uz' ? "Google Maps'da ko'rish" : 'View on Google Maps'}
                    </span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>

            <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-[#D1D5DB]">
              <span className="truncate">{address}</span>
              <span className="font-mono text-[11px] text-[#9CA3AF] tabular-nums shrink-0">
                UTC+5
              </span>
            </div>
          </div>

          {/* 3. GOOGLE CALENDAR */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#1A1C21] p-6">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#1D4ED8]/20 text-[#60A5FA]">
                    <Calendar className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-white">
                      Google Calendar
                    </h3>
                    <p className="text-xs text-[#9CA3AF]">
                      {lang === 'uz' ? 'Uchrashuv band qilish' : 'Schedule a Call'}
                    </p>
                  </div>
                </div>

                <a
                  href="https://calendar.google.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#F9F8F6] transition-colors hover:bg-white/10 whitespace-nowrap shrink-0"
                >
                  <span>{lang === 'uz' ? 'Taqvim' : 'Calendar'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Duration Segmented Control */}
              <div className="mt-5">
                <p className="mb-1.5 text-xs font-medium text-[#D1D5DB]">
                  {lang === 'uz' ? 'Konsultatsiya formati' : 'Session Format'}
                </p>
                <div className="grid grid-cols-3 gap-1.5 rounded-lg border border-white/10 bg-[#121316] p-1">
                  {(['30', '45', '60'] as const).map((mins) => (
                    <button
                      key={mins}
                      type="button"
                      onClick={() => setMeetingType(mins)}
                      className={`min-h-[38px] rounded-md px-2 py-1.5 font-mono text-xs font-semibold transition-colors tabular-nums ${
                        meetingType === mins
                          ? 'bg-[#1D4ED8] text-white'
                          : 'text-[#9CA3AF] hover:text-white'
                      }`}
                    >
                      {mins} {lang === 'uz' ? 'daq' : 'min'}
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="footer-cal-date"
                    className="block text-xs font-medium text-[#D1D5DB]"
                  >
                    {lang === 'uz' ? 'Sana' : 'Date'}
                  </label>
                  <input
                    id="footer-cal-date"
                    type="date"
                    value={meetingDate}
                    onChange={(e) => setMeetingDate(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#121316] px-3 py-2 font-mono text-xs text-white focus:border-[#60A5FA] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="footer-cal-time"
                    className="block text-xs font-medium text-[#D1D5DB]"
                  >
                    {lang === 'uz' ? 'Vaqt (Toshkent)' : 'Time (UZT)'}
                  </label>
                  <select
                    id="footer-cal-time"
                    value={meetingTime}
                    onChange={(e) => setMeetingTime(e.target.value)}
                    className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#121316] px-3 py-2 font-mono text-xs text-white focus:border-[#60A5FA] focus:outline-none"
                  >
                    <option value="10:00">10:00</option>
                    <option value="11:30">11:30</option>
                    <option value="14:00">14:00</option>
                    <option value="16:00">16:00</option>
                    <option value="18:00">18:00</option>
                  </select>
                </div>
              </div>

              <div className="mt-3">
                <label
                  htmlFor="footer-cal-name"
                  className="block text-xs font-medium text-[#D1D5DB]"
                >
                  {lang === 'uz' ? 'Ismingiz yoki kompaniya' : 'Your Name or Company'}
                </label>
                <input
                  id="footer-cal-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  placeholder={lang === 'uz' ? 'Masalan: Sardor, PayTech' : 'e.g. Alex, PayTech'}
                  className="mt-1.5 w-full rounded-lg border border-white/15 bg-[#121316] px-3.5 py-2.5 text-sm text-white placeholder-[#6B7280] focus:border-[#60A5FA] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 pt-2">
              <a
                href={calendarEventUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-white px-4 py-2.5 text-xs font-semibold text-[#121316] transition-colors hover:bg-[#E5E5E0] whitespace-nowrap"
              >
                <Calendar className="h-3.5 w-3.5 text-[#1D4ED8]" />
                <span>
                  {lang === 'uz'
                    ? "Google Calendar'da band qilish"
                    : 'Add to Google Calendar'}
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Quiet Copyright Bottom Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#9CA3AF] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profile.fullName}.{' '}
            {lang === 'uz'
              ? 'Barcha huquqlar himoyalangan.'
              : 'All rights reserved.'}
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#ishlar" className="hover:text-white transition-colors">
              {lang === 'uz' ? 'Ishlar' : 'Work'}
            </a>
            <a href="#haqimda" className="hover:text-white transition-colors">
              {lang === 'uz' ? 'Haqimda' : 'About'}
            </a>
            <a href="#jarayon" className="hover:text-white transition-colors">
              {lang === 'uz' ? 'Jarayon' : 'Process'}
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="hover:text-white transition-colors"
            >
              {profile.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
