'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import TermsAgreement from '@/common/components/TermsAgreement';

function TermsAgreementContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get('callbackUrl') || '/';

  const [agreedTermsIds, setAgreedTermsIds] = useState<number[] | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const canSubmit = !!agreedTermsIds && !isSubmitting;

  const handleAgree = async () => {
    if (!agreedTermsIds || isSubmitting) return;

    if (agreedTermsIds.length === 0) {
      router.replace(callbackUrl);
      return;
    }

    setIsSubmitting(true);

    try {
      const res = await fetch('/api/terms/agree-proxy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ termsIds: agreedTermsIds }),
      });

      if (!res.ok) {
        toast.error('약관 동의에 실패했습니다. 다시 시도해주세요.');
        return;
      }

      toast.success('약관 동의가 완료되었습니다');
      router.replace(callbackUrl);
    } catch {
      toast.error('약관 동의에 실패했습니다. 다시 시도해주세요.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-[20px] font-bold text-[#191f28]">약관 동의</h1>
          <p className="text-[14px] text-[#8b95a1] mt-2">서비스 이용을 위해 약관 동의가 필요합니다</p>
        </div>

        <TermsAgreement onChange={setAgreedTermsIds} />

        <button
          type="button"
          onClick={handleAgree}
          disabled={!canSubmit}
          className={`w-full h-[54px] text-[16px] font-semibold rounded-2xl transition-colors ${
            canSubmit
              ? 'bg-[#3182f6] text-white hover:bg-[#1b64da] active:bg-[#1957c2]'
              : 'bg-[#e5e8eb] text-[#8b95a1] cursor-not-allowed'
          }`}
        >
          {isSubmitting ? '처리 중...' : '동의하고 계속하기'}
        </button>
      </div>
    </div>
  );
}

export default function TermsAgreementPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-12 h-12 border-4 border-gray-200 border-t-gray-900 rounded-full animate-spin" />
        </div>
      }
    >
      <TermsAgreementContent />
    </Suspense>
  );
}
