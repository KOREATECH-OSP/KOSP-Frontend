'use client';

import { useState } from 'react';
import TermsAgreement from '@/common/components/TermsAgreement';

interface TermsStepProps {
  onAgree: (termsIds: number[]) => void;
  onBack?: () => void;
}

export default function TermsStep({ onAgree, onBack }: TermsStepProps) {
  const [agreedTermsIds, setAgreedTermsIds] = useState<number[] | null>(null);

  const handleNext = () => {
    if (agreedTermsIds) {
      onAgree(agreedTermsIds);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center">
        <p className="text-[15px] text-[#191f28] font-medium">약관 동의</p>
        <p className="text-[14px] text-[#8b95a1] mt-1">가입 전 약관을 확인해주세요</p>
      </div>

      <TermsAgreement onChange={setAgreedTermsIds} />

      <div className="space-y-3">
        <button
          type="button"
          onClick={handleNext}
          disabled={!agreedTermsIds}
          className={`w-full h-[54px] text-[16px] font-semibold rounded-2xl transition-colors ${
            agreedTermsIds
              ? 'bg-[#3182f6] text-white hover:bg-[#1b64da] active:bg-[#1957c2]'
              : 'bg-[#e5e8eb] text-[#8b95a1] cursor-not-allowed'
          }`}
        >
          다음
        </button>
        {onBack && (
          <button
            type="button"
            onClick={onBack}
            className="w-full h-[54px] bg-[#f2f4f6] text-[#4e5968] text-[16px] font-semibold rounded-2xl hover:bg-[#e5e8eb] transition-colors"
          >
            이전으로
          </button>
        )}
      </div>
    </div>
  );
}
