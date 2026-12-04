"use client";

import { useEffect, useState } from "react";
import { CalendarHeart, Users, Clock, CheckCircle } from "lucide-react";
import { getCommunityStats, type CommunityStats } from "@/lib/events";

const statistics = [
  {
    key: "totalEvents",
    label: "Events Created",
    icon: CalendarHeart,
  },
  {
    key: "totalParticipants",
    label: "Participants",
    icon: Users,
  },
  {
    key: "upcomingEvents",
    label: "Upcoming Events",
    icon: Clock,
  },
  {
    key: "completedEvents",
    label: "Completed Events",
    icon: CheckCircle,
  },
] as const;

export default function CommunityImpact() {
  const [stats, setStats] = useState<CommunityStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await getCommunityStats();
        setStats(data);
      } catch (error) {
        console.error("Failed to load community statistics:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchStats();
  }, []);

  return (
    <section className="bg-[#F5F7F2] px-4 py-20 dark:bg-[#17251D]">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-[#6F9471]">
            Our Community Impact
          </p>

          <h2 className="font-serif text-3xl font-bold text-[#315C43] dark:text-[#A7C5A9] sm:text-4xl">
            Together, We Make a Difference
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Every event and every participant brings us one step closer to
            building a stronger, kinder community.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {statistics.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.key}
                className="rounded-2xl border border-[#DCE5D9] bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md dark:border-[#344B3A] dark:bg-[#203328]"
              >
                <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-[#EAF1E7] text-[#315C43] dark:bg-[#344B3A] dark:text-[#A7C5A9]">
                  <Icon size={28} />
                </div>

                <p className="font-serif text-4xl font-bold text-[#315C43] dark:text-[#A7C5A9]">
                  {isLoading
                    ? "..."
                    : (stats?.[item.key] ?? 0).toLocaleString()}
                </p>

                <p className="mt-2 font-medium text-muted-foreground">
                  {item.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
