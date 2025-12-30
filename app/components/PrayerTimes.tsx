"use client";

import { useState, useEffect } from "react";

type Prayer = {
  name: string;
  time: string;
  icon: string;
};

export default function PrayerTimes() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [prayerSchedule, setPrayerSchedule] = useState<Prayer[]>([]);
  const [nextPrayer, setNextPrayer] = useState("");
  const [timeUntilNext, setTimeUntilNext] = useState("");
  const [mounted, setMounted] = useState(false);
  const [location, setLocation] = useState("Bandung");

  /* ===============================
     Fetch Prayer Times API
  =============================== */
  useEffect(() => {
    async function fetchPrayerTimes() {
      const res = await fetch("/api/prayer");
      const data = await res.json();

      const today = data.items[0];

      setPrayerSchedule([
        { name: "Subuh", time: today.fajr, icon: "ri-moon-line" },
        { name: "Dzuhur", time: today.dhuhr, icon: "ri-sun-line" },
        { name: "Ashar", time: today.asr, icon: "ri-sun-cloudy-line" },
        { name: "Maghrib", time: today.maghrib, icon: "ri-contrast-2-line" },
        { name: "Isya", time: today.isha, icon: "ri-moon-clear-line" },
      ]);

      setLocation(data.state || "Bandung");
    }

    fetchPrayerTimes();
  }, []);

  /* ===============================
     Clock (hydration safe)
  =============================== */
  useEffect(() => {
    setMounted(true);
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  /* ===============================
     Next Prayer + Countdown
  =============================== */
  useEffect(() => {
    if (!prayerSchedule.length) return;

    const interval = setInterval(() => {
      const now = new Date();

      for (let prayer of prayerSchedule) {
        const prayerTime = parseTime(prayer.time);

        if (prayerTime > now) {
          setNextPrayer(prayer.name);

          const diff = prayerTime.getTime() - now.getTime();
          const h = Math.floor(diff / 1000 / 60 / 60);
          const m = Math.floor((diff / 1000 / 60) % 60);
          const s = Math.floor((diff / 1000) % 60);

          setTimeUntilNext(
            `${h}:${m.toString().padStart(2, "0")}:${s
              .toString()
              .padStart(2, "0")}`
          );
          break;
        }
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [prayerSchedule]);

  return (
    <div className="bg-gradient-to-br from-[#2C3E50] to-[#1A2530] py-16 px-4 sm:px-6 lg:px-8 -mt-20 relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 border border-white/20 shadow-2xl">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            {/* LEFT */}
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-bold text-white mb-2">
                Jadwal Sholat Hari Ini
              </h2>

              <p className="text-gray-300 text-lg" suppressHydrationWarning>
                {mounted
                  ? currentTime.toLocaleDateString("id-ID", {
                      weekday: "long",
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })
                  : ""}
              </p>

              <div className="mt-4 inline-block bg-[#C6A87C]/20 px-6 py-3 rounded-full">
                <p className="text-[#C6A87C] font-semibold">
                  Waktu Sholat Berikutnya:{" "}
                  <span className="text-white">{nextPrayer}</span>
                </p>
                <p className="text-white text-2xl font-bold mt-1">
                  {timeUntilNext}
                </p>
              </div>
            </div>

            {/* RIGHT */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 w-full lg:w-auto">
              {prayerSchedule.map((prayer, index) => (
                <div
                  key={index}
                  className={`bg-white/10 backdrop-blur-sm rounded-2xl p-6 text-center border-2 transition-all hover:scale-105 ${
                    prayer.name === nextPrayer
                      ? "border-[#C6A87C] bg-[#C6A87C]/20"
                      : "border-white/20"
                  }`}
                >
                  <div className="w-12 h-12 flex items-center justify-center bg-[#C6A87C] rounded-full mx-auto mb-3">
                    <i className={`${prayer.icon} text-2xl text-white`} />
                  </div>
                  <h3 className="text-white font-semibold text-lg mb-1">
                    {prayer.name}
                  </h3>
                  <p className="text-[#C6A87C] text-2xl font-bold">
                    {prayer.time}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-white/20 text-center">
            <p className="text-gray-300 text-sm">
              📍 Lokasi: Bandung | Metode Perhitungan: Kementrian Agama Republik Indonesia
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ===============================
   Helper: convert "4:07 am"
=============================== */
function parseTime(timeStr: string) {
  const [time, modifier] = timeStr.split(" ");
  let [hours, minutes] = time.split(":").map(Number);

  if (modifier === "pm" && hours !== 12) hours += 12;
  if (modifier === "am" && hours === 12) hours = 0;

  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
}
