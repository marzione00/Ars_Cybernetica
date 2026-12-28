"""The figures of the chapters: every one appears, and every moment is drawn inside its frame, forwards and backwards."""

from playwright.sync_api import expect
from served import CHAPTERS, chromium, ready, report, serve, walk, watched

# What is wrong in the drawing: a number that is not one, or a visible part out of the frame.
FAULTS = """figure => {
  const found = [];
  if (/NaN|undefined|Infinity/.test(figure.outerHTML)) found.push('valore mancante');
  const frame = figure.querySelector('.scene').getBoundingClientRect();
  for (const part of figure.querySelectorAll('.scene path, .scene text, .scene rect, .scene circle')) {
    if (!part.checkVisibility({ visibilityProperty: true })) continue;
    const box = part.getBoundingClientRect();
    if (!box.width && !box.height) continue;
    const out = Math.max(frame.left - box.left, frame.top - box.top, box.right - frame.right,
      box.bottom - frame.bottom);
    if (out > 1.5) found.push(`fuori di ${Math.round(out)}: ${part.textContent || part.getAttribute('class')}`);
  }
  return found;
}"""


def moments(figure, where):
    """Goes to the end one step at a time and comes back; every moment has its sentence."""
    total = int(figure.locator('.count').inner_text().split('/')[1])
    for moment in range(1, total + 1):
        expect(figure.locator('.count')).to_have_text(f'{moment} / {total}')
        assert figure.locator('.moment').inner_text(), (where, moment)
        assert not (found := figure.evaluate(FAULTS)), (where, moment, found)
        if moment < total:
            figure.locator('.tools button').nth(2).click()
    expect(figure.locator('.tools button').nth(2)).to_be_disabled()
    for _ in range(total - 1):
        figure.locator('.tools button').nth(1).click()
    expect(figure.locator('.tools button').nth(1)).to_be_disabled()
    return total


def every(page, base, folder):
    figures = steps = 0
    for path in CHAPTERS:
        ready(page, f'{base}{folder}{path}/')
        walk(page)
        for figure in page.locator('article .figure').all():
            figures += 1
            if figure.locator('.count').count():
                steps += moments(figure, (folder, path, figures))
            else:
                assert not (found := figure.evaluate(FAULTS)), (folder, path, figures, found)
        cover = page.locator('.cover').first
        assert not (found := cover.evaluate(FAULTS)), (folder, path, 'copertina', found)
    report(f'{folder or "it/"}: {figures} figure, {steps} momenti disegnati nella loro cornice')


def moving(page, base):
    """The animation goes on by itself, stops when asked and never leaves a moment half drawn."""
    ready(page, f'{base}{CHAPTERS[0]}/')
    figure = page.locator('.figure', has=page.locator('.count')).first
    figure.scroll_into_view_if_needed()
    start, _, step = figure.locator('.tools button').all()
    total = int(figure.locator('.count').inner_text().split('/')[1])
    start.click()
    expect(start).to_have_text('Pausa')
    expect(figure.locator('.count')).to_have_text(f'2 / {total}', timeout=9000)
    start.click()
    expect(start).to_have_text('Avvia')
    step.click()
    expect(figure.locator('.count')).to_have_text(f'3 / {total}')
    page.wait_for_timeout(1600)
    assert not figure.evaluate(FAULTS)
    report('animazione: avanza, si ferma, riparte dalla mano di chi legge')


def narrow(page, base):
    """On a phone the section of the island is wider than the screen, and shows the ring of the chapter by itself."""
    for path in CHAPTERS:
        ready(page, f'{base}{path}/')
        figure = page.locator('.figure', has=page.locator('.scene.wide .curve.amber')).last
        walk(page)
        figure.scroll_into_view_if_needed()
        page.wait_for_timeout(200)
        for moment in range(2):
            box = figure.locator('.scene .text.strong text:visible').nth(moment).bounding_box()
            assert box['x'] > 0 and box['x'] + box['width'] < page.viewport_size['width'], (path, moment, box)
            if not moment:
                figure.locator('.tools button').nth(2).click()
                page.wait_for_timeout(200)
    report('schermo stretto: l’anello del capitolo e il globo entrano da soli nel riquadro')


def main():
    with serve() as base:
        with chromium(reduced_motion='reduce') as context:
            page = watched(context, base)
            every(page, base, '')
            every(page, base, 'en/')
            assert not page.wrong, page.wrong
        with chromium(viewport={'width': 412, 'height': 900}, reduced_motion='reduce') as context:
            page = watched(context, base)
            narrow(page, base)
            assert not page.wrong, page.wrong
        with chromium() as context:
            page = watched(context, base)
            moving(page, base)
            assert not page.wrong, page.wrong
    print('SUPERATA: figures')


if __name__ == '__main__':
    main()
