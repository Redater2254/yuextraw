const { chromium } = require('playwright');

/**
 * 인스타그램 닉네임 추출 함수 (Node.js 버전)
 * @param {string} url 인스타그램 게시물 URL
 * @param {Function} onProgress 진행 상황을 전달할 콜백 함수
 */
async function extractInstagramNicknames(url, onProgress) {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    viewport: { width: 1280, height: 1080 },
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();

  console.log(`[*] 접속 중: ${url}`);
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 60000 });
    await new Promise(r => setTimeout(r, 5000)); // 초기 로딩 대기

    const nicknameSelector = 'span._ap3a._aaco._aacw._aacx._aad7._aade';
    const commentContainerSelector = 'div.x5yr21d.xw2csxc.x1odjw0f.x1n2onr6';

    let allNicknames = new Set();
    let prevCount = 0;
    let noChangeCount = 0;
    const maxNoChange = 3;
    let scrollAttempt = 0;

    // 댓글창 요소 확인
    let container = null;
    try {
      container = await page.waitForSelector(commentContainerSelector, { timeout: 10000 });
      console.log("[+] 댓글창 컨테이너 인식 성공");
    } catch (e) {
      console.log("[-] 댓글창 컨테이너 미발견, 전체 스크롤 모드");
    }

    while (true) {
      scrollAttempt++;

      // 1. 현재 화면의 닉네임 수집
      const names = await page.$$eval(nicknameSelector, els => 
        els.map(el => el.textContent?.trim()).filter(t => t)
      );
      
      names.forEach(name => allNicknames.add(name));
      const currentCount = allNicknames.size;

      if (onProgress) onProgress(currentCount);
      console.log(`    - ${scrollAttempt}회차 스크롤 완료 (현재 누적 ${currentCount}명)`);

      // 2. 개수 변화 체크
      if (currentCount > prevCount) {
        prevCount = currentCount;
        noChangeCount = 0;
      } else {
        noChangeCount++;
        console.log(`    [!] 개수 변화 없음 (${noChangeCount}/${maxNoChange})`);
      }

      // 3. 종료 조건 확인
      if (noChangeCount >= maxNoChange) {
        console.log("[*] 수집 종료");
        break;
      }

      // 4. 스크롤 실행
      if (container) {
        await container.evaluate(el => el.scrollTop = el.scrollHeight);
      } else {
        await page.keyboard.press('End');
      }

      await new Promise(r => setTimeout(r, 2500));
    }

    return Array.from(allNicknames).sort();

  } catch (error) {
    console.error(`[!] 오류 발생: ${error.message}`);
    throw error;
  } finally {
    await browser.close();
  }
}

module.exports = { extractInstagramNicknames };
