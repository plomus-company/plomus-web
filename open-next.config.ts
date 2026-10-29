import { defineCloudflareConfig } from "@opennextjs/cloudflare";

// 파일럿 프리뷰용 최소 설정(증분 캐시·큐·태그 캐시 바인딩 없음).
export default defineCloudflareConfig();
