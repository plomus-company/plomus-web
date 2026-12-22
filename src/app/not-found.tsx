import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { PageHero } from "@/components/ui/PageHero";

export const metadata: Metadata = {
  title: "페이지를 찾을 수 없습니다",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <PageHero
      eyebrow="404"
      title="페이지를 찾을 수 없습니다"
      lead="주소가 바뀌었거나 삭제된 페이지입니다. 홈에서 다시 찾아보시거나, 필요한 내용을 알려 주세요."
      beforeBand
    >
      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/" size="lg">
          홈으로 가기
        </Button>
        <Button href="/contact" size="lg" variant="outline">
          문의하기
        </Button>
      </div>
    </PageHero>
  );
}
