'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Check, ChevronDown } from 'lucide-react';
import { getActiveTerms } from '@/lib/api/terms';
import {
  TERMS_AGREE_ALL_LABEL,
  TERMS_EMPTY_TEXT,
  TERMS_ERROR_TEXT,
  TERMS_LOADING_TEXT,
  TERMS_PRIVACY_POLICY_URL,
  TERMS_REQUIRED_PREFIX,
} from '@/constants/terms';
import type { TermsResponse } from '@/lib/api/types';

interface TermsAgreementProps {
  /**
   * 동의 상태가 바뀔 때 호출된다.
   * 현재 유효한 약관 전체에 동의하면 약관 ID 목록, 아니면 null.
   * 활성 약관이 없으면 빈 목록을 전달한다 (동의 없이 진행 가능).
   */
  onChange: (agreedTermsIds: number[] | null) => void;
}

function CheckMark({ checked }: { checked: boolean }) {
  return (
    <div
      className={`w-[22px] h-[22px] rounded-md flex items-center justify-center flex-shrink-0 transition-all duration-200 ${
        checked ? 'bg-[#3182f6]' : 'bg-white border-2 border-[#d1d6db] group-hover:border-[#3182f6]'
      }`}
    >
      {checked && <Check className="w-3.5 h-3.5 text-white stroke-[3]" />}
    </div>
  );
}

export default function TermsAgreement({ onChange }: TermsAgreementProps) {
  const [terms, setTerms] = useState<TermsResponse[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);
  const [checkedIds, setCheckedIds] = useState<Set<number>>(new Set());
  const [expandedId, setExpandedId] = useState<number | null>(null);

  useEffect(() => {
    getActiveTerms()
      .then((res) => setTerms(res.terms))
      .catch(() => setError(true))
      .finally(() => setIsLoading(false));
  }, []);

  const isAllChecked = !!terms && terms.every((t) => checkedIds.has(t.id));

  useEffect(() => {
    onChange(terms && isAllChecked ? terms.map((t) => t.id) : null);
  }, [terms, isAllChecked, onChange]);

  const toggleAll = (checked: boolean) => {
    setCheckedIds(checked && terms ? new Set(terms.map((t) => t.id)) : new Set());
  };

  const toggleOne = (id: number, checked: boolean) => {
    setCheckedIds((prev) => {
      const next = new Set(prev);
      if (checked) {
        next.add(id);
      } else {
        next.delete(id);
      }
      return next;
    });
  };

  if (isLoading || error || !terms) {
    return (
      <div
        className={`flex items-center justify-center h-48 rounded-2xl border border-[#e5e8eb] text-[14px] ${
          isLoading ? 'text-[#8b95a1]' : 'text-[#ef4444]'
        }`}
      >
        {isLoading ? TERMS_LOADING_TEXT : TERMS_ERROR_TEXT}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {terms.length === 0 ? (
        <div className="flex items-center justify-center h-24 rounded-2xl border border-[#e5e8eb] text-[14px] text-[#8b95a1]">
          {TERMS_EMPTY_TEXT}
        </div>
      ) : (
        <div className="rounded-2xl border border-[#e5e8eb] overflow-hidden">
          <label className="flex items-center gap-3 p-4 bg-[#f8f9fa] cursor-pointer group">
            <input
              type="checkbox"
              checked={isAllChecked}
              onChange={(e) => toggleAll(e.target.checked)}
              className="sr-only"
            />
            <CheckMark checked={isAllChecked} />
            <span className="text-[15px] font-semibold text-[#191f28]">{TERMS_AGREE_ALL_LABEL}</span>
          </label>

          <ul className="divide-y divide-[#f2f4f6] border-t border-[#e5e8eb]">
            {terms.map((t) => {
              const isExpanded = expandedId === t.id;
              return (
                <li key={t.id}>
                  <div className="flex items-center gap-3 px-4 py-3">
                    <label className="flex flex-1 items-center gap-3 cursor-pointer group min-w-0">
                      <input
                        type="checkbox"
                        checked={checkedIds.has(t.id)}
                        onChange={(e) => toggleOne(t.id, e.target.checked)}
                        className="sr-only"
                      />
                      <CheckMark checked={checkedIds.has(t.id)} />
                      <span className="text-[14px] text-[#191f28] truncate">
                        <span className="text-[#3182f6] font-medium">{TERMS_REQUIRED_PREFIX}</span> {t.title}
                      </span>
                    </label>
                    <button
                      type="button"
                      onClick={() => setExpandedId(isExpanded ? null : t.id)}
                      aria-expanded={isExpanded}
                      className="flex items-center gap-0.5 text-[13px] text-[#8b95a1] hover:text-[#4e5968] flex-shrink-0"
                    >
                      보기
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                      />
                    </button>
                  </div>
                  {isExpanded && (
                    <div className="mx-4 mb-3 rounded-xl bg-[#f8fafc] border border-[#e5e8eb]">
                      <div className="px-3 py-2 border-b border-[#e5e8eb] text-right text-[12px] text-[#8b95a1]">
                        v{t.version}
                      </div>
                      <div className="h-48 overflow-y-auto p-3">
                        <pre className="text-[13px] text-[#4e5968] whitespace-pre-wrap leading-relaxed font-sans">
                          {t.content}
                        </pre>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      )}

      <p className="text-[13px] text-[#8b95a1] text-center">
        동의 전{' '}
        <Link href={TERMS_PRIVACY_POLICY_URL} className="text-[#3182f6] hover:underline" target="_blank">
          개인정보처리방침
        </Link>
        도 확인해주세요.
      </p>
    </div>
  );
}
