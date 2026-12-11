'use client';

import { useState, useEffect, useCallback } from 'react';
import { useSession } from '@/lib/auth/AuthContext';
import { Loader2 } from 'lucide-react';
import { getAnalyticsSummary, getDailyAnalytics, getMonthlyAnalytics } from '@/lib/api/admin';
import type {
  AnalyticsSummaryResponse,
  DailyAnalyticsEntry,
  MonthlyAnalyticsEntry,
} from '@/types/admin';

export default function AnalyticsPage() {
  const { data: session } = useSession();
  const [summary, setSummary] = useState<AnalyticsSummaryResponse | null>(null);
  const [dailyData, setDailyData] = useState<DailyAnalyticsEntry[]>([]);
  const [monthlyData, setMonthlyData] = useState<MonthlyAnalyticsEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    if (!session?.accessToken) return;
    const auth = { accessToken: session.accessToken };

    try {
      setLoading(true);
      setError(null);

      const [summaryRes, dailyRes, monthlyRes] = await Promise.all([
        getAnalyticsSummary(auth),
        getDailyAnalytics({ }, auth),
        getMonthlyAnalytics({ }, auth),
      ]);

      setSummary(summaryRes);
      setDailyData(dailyRes.data);
      setMonthlyData(monthlyRes.data);
    } catch {
      setError('통계 데이터를 불러오는데 실패했습니다.');
    } finally {
      setLoading(false);
    }
  }, [session?.accessToken]);

  useEffect(() => {
    if (session?.accessToken) fetchData();
  }, [session?.accessToken, fetchData]);

  if (loading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-gray-400" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-6 md:p-8">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
            <p className="mb-4 text-red-600">{error}</p>
            <button
              onClick={fetchData}
              className="rounded-xl bg-red-600 px-4 py-2 text-sm text-white transition-colors hover:bg-red-700"
            >
              다시 시도
            </button>
          </div>
        </div>
      </div>
    );
  }

  const maxDau = Math.max(...dailyData.map((d) => d.dau), 1);
  const maxMau = Math.max(...monthlyData.map((m) => m.mau), 1);

  return (
    <div className="p-6 md:p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <div>
          <h1 className="text-xl font-bold text-gray-900">접속 통계</h1>
          <p className="mt-0.5 text-sm text-gray-500">로그인 사용자 기준 · KST</p>
        </div>

        {/* KPI 카드 */}
        <div className="grid grid-cols-2 gap-4">
          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <div className="mb-1 text-sm text-gray-500">오늘 로그인 방문자 (DAU)</div>
            <div className="text-3xl font-bold text-gray-900">
              {summary?.todayDau.toLocaleString() ?? '-'}
              <span className="ml-1 text-base font-normal text-gray-400">명</span>
            </div>
          </div>
          <div className="rounded-2xl border border-gray-200 bg-white p-5">
            <div className="mb-1 text-sm text-gray-500">이번 달 로그인 방문자 (MAU)</div>
            <div className="text-3xl font-bold text-gray-900">
              {summary?.thisMonthMau.toLocaleString() ?? '-'}
              <span className="ml-1 text-base font-normal text-gray-400">명</span>
            </div>
          </div>
        </div>

        {/* 일별 DAU 추이 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="mb-4 text-base font-semibold text-gray-900">최근 30일 DAU 추이</h2>
          {dailyData.length === 0 ? (
            <p className="py-8 text-center text-sm text-gray-400">데이터가 없습니다</p>
          ) : (
            <div className="flex items-end gap-1" style={{ height: '120px' }}>
              {dailyData.map((entry) => (
                <div
                  key={entry.date}
                  className="group relative flex flex-1 flex-col items-center justify-end"
                  style={{ height: '100%' }}
                >
                  <div
                    className="w-full rounded-t bg-blue-400 transition-colors group-hover:bg-blue-500"
                    style={{ height: `${(entry.dau / maxDau) * 100}%`, minHeight: '2px' }}
                  />
                  <div className="absolute -top-6 left-1/2 hidden -translate-x-1/2 whitespace-nowrap rounded bg-gray-800 px-1.5 py-0.5 text-xs text-white group-hover:block">
                    {entry.date.slice(5)}: {entry.dau}명
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* 월별 MAU 추이 */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6">
          <h2 className="mb-4 text-base font-semibold text-gray-900">최근 12개월 MAU 추이</h2>
          {monthlyData.length === 0 ? (
            <p className="py-8 text-center text-sm text-gray-400">데이터가 없습니다</p>
          ) : (
            <div className="space-y-2">
              {monthlyData.map((entry) => (
                <div key={entry.month} className="flex items-center gap-3">
                  <span className="w-16 shrink-0 text-xs text-gray-500">{entry.month.slice(0, 7)}</span>
                  <div className="flex-1 overflow-hidden rounded-full bg-gray-100" style={{ height: '12px' }}>
                    <div
                      className="h-full rounded-full bg-indigo-400"
                      style={{ width: `${(entry.mau / maxMau) * 100}%` }}
                    />
                  </div>
                  <span className="w-10 shrink-0 text-right text-xs font-medium text-gray-700">
                    {entry.mau}명
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
