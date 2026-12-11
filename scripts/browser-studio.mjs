import assert from 'node:assert/strict';
export async function verifyStudio({ go, js, click, wait, resize }) {
  await resize(360);
  await go('/prompt-builder?c=C-001');
  await click('[data-pb-reset]');
  assert.equal(await js('location.search'), '?empty=1');
  await go('/prompt-builder?empty=1');
  assert(await js('document.querySelector("#pb-output").dataset.empty==="true"'));
  await click('[data-pb-preset="quiet-back"]');
  await js(
    'Object.defineProperty(navigator,"clipboard",{configurable:true,value:{writeText:async()=>{throw Error("test denial")}}})',
  );
  for (const [button, expected] of [
    ['url', 'location.href'],
    ['guard', 'document.querySelector("#pb-copy-guard-btn").dataset.guardText'],
  ]) {
    await click('#pb-copy-' + button + '-btn');
    await wait(
      '!document.querySelector("#pb-fallback").hidden && document.querySelector("#pb-fallback textarea").value===' +
        expected,
      'manual copy ' + button,
    );
  }
  await go('/search?q=疾走感');
  await wait('!!document.querySelector("#direction a")', 'direction');
  assert(await js('getComputedStyle(document.querySelector("#direction a")).textDecorationLine.includes("underline")'));
  await click('#direction a');
  await wait('document.querySelector("#pb-output")?.textContent.includes("vintage chrome")', 'finish');
  await click('#save-item');
  await go('/composition/C-014');
  await click('#save-item');
  await click('#shelf-open');
  assert.equal(await js('document.querySelectorAll("#entries input").length'), 2);
  await click('#entries input[data-index="0"]');
  await click('#entries input[data-index="1"]');
  assert.equal(await js('document.querySelectorAll("#comparison article").length'), 2);
  assert(
    await js('document.querySelector("#shelf").scrollWidth<=document.querySelector("#shelf").clientWidth+1'),
  );
  await click('#entries button[data-remove="1"]');
  await click('#entries button[data-remove="0"]');
  await click('#recent summary');
  await click('#remember');
  assert.equal(await js('document.querySelectorAll("#recent li").length'), 1);
  await click('#remember');
  assert.equal(await js('document.querySelectorAll("#recent li").length'), 0);
  await go('/p/elastic-button');
  await click('[data-widget] a[href="/browse"]');
  await wait('location.pathname==="/browse" && !!document.querySelector(".specimen")', 'back to pattern list');
  await go('/browse');
  await js('window.originalFetch=fetch; window.fetch=async()=>{throw Error("offline")}');
  await click('a[data-cat]:not([data-cat=""])');
  await wait(
    '!!document.querySelector("#results button")&&!document.querySelector(".specimen")',
    'clear stale results',
  );
  await js('window.fetch=window.originalFetch');
  await click('#results button');
  await wait('!!document.querySelector(".specimen")', 'retry');
  for (const kind of ['typography', 'color']) {
    await go('/knowledge/idea-' + kind + '-01');
    assert(
      await js(
        'document.querySelectorAll(".sample").length===2 && document.documentElement.scrollWidth<=innerWidth+1',
      ),
    );
  }
  console.log('PASS empty state, clipboard denial, discovery, save/compare/remove, retry and lessons');
}
