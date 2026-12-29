"""The chapters and the forge as a reader uses them: first page, chapter, benches, editor, exercises, phone, paper."""

import re
from pathlib import Path

from playwright.sync_api import expect
from served import CHAPTERS, chromium, ready, report, serve, walk, watched

BROKEN = re.compile(r'NaN|undefined|Infinity')
CONTENT = Path(__file__).resolve().parents[2] / 'site/content/it/chapters'
MODEL = 'proprio/'  # the chapter whose sections and exercises are named here


def entry(page, base):
    page.goto(base)
    expect(page.locator('.choices > li')).to_have_count(len(CHAPTERS))
    names = page.locator('.choices h3 a').all_inner_texts()
    for name in names:
        page.goto(base)
        page.locator('.choices').get_by_role('link', name=name).click()
        expect(page.locator('h1')).to_have_text(name)
    report('pagina di ingresso: tutti i capitoli, e ciascuno si apre')
    menu = page.locator('#chapters')
    title = menu.locator('summary')
    for name in names:
        page.goto(base + 'crediti.html')
        expect(menu.locator('li')).to_have_count(len(CHAPTERS))
        expect(menu.locator('a')).to_have_count(len(CHAPTERS))
        title.click()
        menu.get_by_role('link', name=name).click()
        expect(page.locator('h1')).to_have_text(name)
        expect(menu.locator('[aria-current=page]')).to_contain_text(name)
    page.wait_for_selector('html[data-ready=true]')
    for leave in (lambda: page.keyboard.press('Escape'), lambda: page.click('h1')):
        title.click()
        expect(menu.locator('ul').first).to_be_visible()
        leave()
        expect(menu.locator('ul').first).to_be_hidden()
    report('menu dei capitoli: in ogni pagina, si chiude con Esc o toccando altrove')


# A curve is a line: a rule of the page that reaches the inside of a bench would fill the area under it.
FILLED = """bench => [...bench.querySelectorAll('.plot .curve')]
    .filter(line => getComputedStyle(line).fill !== 'none').map(line => line.getAttribute('class'))"""


def island(base):
    """The section of the island on the first page, which moves where the reader does not prefer less motion."""
    with chromium() as context:
        page = watched(context, base)
        page.goto(base)
        page.locator('.isle h2').scroll_into_view_if_needed()
        figure = page.locator('.isle .figure')
        # The loops begin to light up by themselves, and stop when they are told.
        expect(figure.locator('.count')).to_have_text(re.compile(r'^2 / \d+$'), timeout=15000)
        figure.get_by_role('button', name='Pausa').click()
        held = figure.locator('.count').inner_text()
        page.wait_for_timeout(5000)
        expect(figure.locator('.count')).to_have_text(held)
        assert not page.wrong, page.wrong
    report('pagina di ingresso: gli anelli dell’isola si accendono, e si fermano a richiesta')


def chapter(page, base):
    for path in CHAPTERS:
        ready(page, base + path + '/')
        walk(page)
        for i, bench in enumerate(page.locator('.bench').all()):
            before = bench.locator('.results').inner_text()
            # Some benches count events, and one notch may leave the count as it was: a few notches must change it.
            for _ in range(8):
                for slider in bench.locator('input[type=range]').all():
                    slider.focus()
                    slider.press('ArrowRight')
                page.wait_for_timeout(120)
                if bench.locator('.results').inner_text() != before:
                    break
            assert bench.locator('.results').inner_text() != before, i
            for tab in bench.locator('[role=tab]:visible').all():
                tab.click()
                page.wait_for_timeout(60)
                assert bench.locator('.view').inner_text().strip(), i
                assert not (found := bench.evaluate(FILLED)), (path, i, found)
            curve = bench.locator('.view .plot')
            expect(curve.first).to_be_visible(timeout=20000)
            bench.get_by_role('button', name='Dal primo passo').click()
            expect(bench.locator('.status')).to_contain_text('Passo 1 di')
            while bench.get_by_role('button', name='Passo', exact=True).count():
                bench.get_by_role('button', name='Passo', exact=True).click()
            # Only a program that draws random numbers can be repeated.
            many = bench.get_by_role('button', name='30 ripetizioni')
            if many.is_visible():
                many.click()
                expect(bench.locator('.results caption')).to_have_text('Medie di 30 campioni', timeout=20000)
            assert not BROKEN.search(bench.inner_text()), i
        report(f'{path}: {i + 1} banchi, con cursori, viste, curva, passi e ripetizioni')


def reading(page, base):
    ready(page, base + MODEL)
    opened = page.locator('details[data-depth][open]')
    counts = []
    for level in ('1', '2', '3'):
        page.select_option('#depth', level)
        counts.append(opened.count())
    assert counts[0] == 0 < counts[1] < counts[2] == page.locator('details[data-depth]').count(), counts
    page.reload()
    page.wait_for_selector('html[data-ready=true]')
    expect(page.locator('#depth')).to_have_value('3')
    page.click('.index a[href="#lacune"]')
    expect(page.locator('.index a[href="#lacune"]')).to_have_attribute('aria-current', 'location')
    page.wait_for_timeout(1500)
    page.evaluate('scrollTo(0, 0)')
    page.click('#tongue')
    expect(page.locator('h1')).to_contain_text('Self and nonself')
    assert page.url.endswith('#lacune'), page.url
    report('lettura: tre livelli ricordati, indice che segue il testo, cambio di lingua nello stesso punto')
    ready(page, base + MODEL)
    hint = page.locator('#duecento .hint')
    hint.click()
    expect(page.locator('#duecento .hints li:visible')).to_have_count(1)
    hint.click()
    expect(hint).to_be_disabled()
    page.click('#duecento .answer summary')
    expect(page.locator('#duecento .answer')).to_contain_text('20.700')
    report('esercizi a mano: suggerimenti uno alla volta, soluzione')


def forge(page, base):
    ready(page, base + 'lab.html')
    typed = page.locator('textarea')
    status = page.locator('.machine .status')
    for button in page.locator('#panel-examples .example').all():
        button.get_by_role('button', name='Esegui').click()
        expect(status).to_contain_text('Passo')
        assert page.locator('.results tbody tr').count()
    typed.fill("state x = 1;\nx' = -x\nrun 3;\n")
    page.click('#run')
    expect(status).to_contain_text('Riga 2')
    expect(page.locator('.mark.error')).to_be_visible()
    typed.fill("state x = 1;\nstate y = 0;\nx' = -y;\ny' = x;\nrun 6.3;\nshow x;\n")
    typed.press('Control+Enter')
    for name in ('Tempo', 'Fasi', 'Anello'):
        page.get_by_role('tab', name=name).click()
        expect(page.locator('.machine .view svg')).to_be_visible()
    expect(page.locator('.loops')).to_contain_text('Retroazione negativa')
    typed.fill("state x = 1;\nx' = (1 - 0.1 * x) * x - 2 * x / (1 + x);\nrun 40;\n")
    page.click('#run')
    page.get_by_role('tab', name='Fasi').click()
    expect(page.locator('.chart figcaption')).to_contain_text('stabile')
    with page.expect_download() as download:
        page.click('#download')
    assert download.value.path().read_text() == typed.input_value()
    page.click('#share')
    link = page.evaluate('navigator.clipboard.readText()')
    before = typed.input_value()
    ready(page, 'about:blank' if link == page.url else link)
    assert typed.input_value() == before
    typed.fill('')
    page.click('#run')
    expect(status).to_have_attribute('data-error', 'true')
    expect(page.locator('.machine').get_by_role('button', name='Al rallentatore')).to_be_disabled()
    page.click('#tab-guide')
    page.locator('#panel-guide .functions button').first.click()
    assert typed.input_value().strip()
    typed.fill('show 7;')
    choice = page.locator('#chapter')
    options = choice.locator('option')
    expect(options).to_have_count(len(CHAPTERS))
    page.click('#tab-examples')
    for option in options.all():
        name = option.inner_text().split(' · ')[1]
        path = option.get_attribute('value')
        choice.select_option(path)
        expect(page.locator('#panel-examples h2')).to_have_text(name)
        expect(page).to_have_url(f'{base}lab.html?capitolo={path}')
        expect(page.locator('#tongue')).to_have_attribute('href', re.compile(rf'[?]capitolo={path}$'))
        assert typed.input_value() == 'show 7;'
    page.reload()
    page.wait_for_selector('html[data-ready=true]')
    expect(choice).to_have_value(path)
    report('fucina: un capitolo dopo l’altro, senza perdere il programma dell’editor')
    report('fucina: esempi, errori sulla riga, viste, file, collegamento, guida')


def exercises(page, base):
    count = 0
    for name in ('impazienti', 'stagione'):
        ready(page, f'{base}lab.html?capitolo=5&esercizio={name}')
        card = page.locator('#' + name)
        page.click('#check')
        expect(card.locator('.failed')).to_be_visible()
        card.get_by_role('button', name='Suggerimento').click()
        assert card.locator('.hints li').count() == 1
        card.get_by_role('button', name='Mostra la soluzione').click()
        page.locator('textarea').fill('\n'.join(card.locator('.explained pre').all_inner_texts()))
        card.get_by_role('button', name='Verifica').click()
        expect(card.locator('.passed')).to_be_visible()
        count += 1
    report(f'esercizi della fucina: {count} respinti all’inizio e accettati con la soluzione')


def phone(base):
    for width in (360, 390):
        with chromium(viewport={'width': width, 'height': 740}, has_touch=True, is_mobile=True) as context:
            page = watched(context, base)
            for address in (
                '',
                'crediti.html',
                'lessico.html',
                'lab.html',
                'gioco-della-vita.html',
                'atlante-delle-regole.html',
                'museo-dei-periodi.html',
                'duello.html',
                'lampade.html',
                'pianeta.html',
                'gioco.html',
                'isola.html',
                *(path + '/' for path in CHAPTERS),
            ):
                page.goto(base + address)
                page.wait_for_timeout(400)
                if address.endswith('/'):
                    page.wait_for_selector('html[data-ready=true]')
                    walk(page)
                wide = page.evaluate('document.documentElement.scrollWidth - innerWidth')
                assert wide <= 0, (address, wide)
                for menu in ('#chapters', '#labs'):
                    page.click(menu + ' summary')
                    panel = page.locator(menu + ' > div')
                    expect(panel).to_be_in_viewport(ratio=0.9)
                    box = panel.bounding_box()
                    assert box['x'] >= 0 and box['x'] + box['width'] <= width, (address, box)
                    page.keyboard.press('Escape')
            ready(page, base + 'lab.html')
            for area in ('code', 'result', 'study'):
                page.click(f'.areas-bar [data-area={area}]')
                expect(page.locator('#' + area)).to_be_visible()
            page.locator('#panel-examples .example').first.get_by_role(
                'button', name='Al rallentatore'
            ).click()
            expect(page.locator('#result')).to_be_visible()
            assert not page.wrong, page.wrong
    report('telefono: nessuno scorrimento laterale della pagina, fucina una parte alla volta')


def plain(base):
    """Without JavaScript the text, the figures and the results are all there."""
    with chromium(java_script_enabled=False) as context:
        page = context.new_page()
        for path in CHAPTERS:
            page.goto(base + path + '/')
            expect(page.locator('article .figure svg').first).to_be_visible()
            text = next(CONTENT.glob(f'*-{path}.md')).read_text(encoding='utf-8')
            expect(page.locator('article .figure')).to_have_count(text.count('```figura '))
            for bench in page.locator('.bench').all():
                expect(bench.locator('.results')).to_be_visible()
            expect(page.locator('.notice')).to_be_visible()
    report('senza JavaScript: testo, figure e risultati al loro posto')


def paper(page, base):
    ready(page, base + MODEL)
    walk(page)
    page.emulate_media(media='print')
    assert page.locator('.scene .top').first.evaluate("node => getComputedStyle(node).display !== 'none'")
    for hidden in ('header.top', '.columns > aside', '.machine .tools'):
        expect(page.locator(hidden).first).to_be_hidden()
    assert len(page.pdf(format='A4', print_background=True)) > 100000
    page.emulate_media(media='screen')
    report('stampa: il capitolo in PDF, senza comandi')


def lexicon(page, base):
    """The search of the lexicon, and the way from a chapter to an entry that a search had hidden."""
    ready(page, base + 'comunita/')
    page.locator('.terms').get_by_role('link', name='Isteresi').click()
    expect(page.locator('#isteresi')).to_be_in_viewport()
    seen = page.locator('.lexicon article:visible')
    every = seen.count()
    words = page.get_by_label('Parole da cercare')
    words.fill('varieta SPECIE')
    assert 0 < seen.count() < every / 4
    expect(page.locator('#search [role=status]')).to_have_text(f'Voci: {seen.count()}')
    words.fill('xyz')
    expect(page.locator('#search [role=status]')).to_have_text('Nessuna voce contiene queste parole.')
    words.fill('')
    area = page.locator('#search button', has_text='Popolazioni e comunità')
    area.click()
    assert 20 < seen.count() < every
    page.locator('#nicchia').get_by_role('link', name='Copertura e lacune').click()
    expect(page.locator('#copertura')).to_be_in_viewport()
    assert seen.count() == every
    page.locator('#copertura .ways a').first.click()
    page.wait_for_url('**/proprio/#repertorio')
    report(f'lessico: {every} voci, la ricerca, il passaggio da un capitolo a una voce e ritorno')


def main():
    with serve() as base:
        with chromium(permissions=['clipboard-read', 'clipboard-write'], reduced_motion='reduce') as context:
            page = watched(context, base)
            for part in (entry, chapter, reading, lexicon, forge, exercises, paper):
                part(page, base)
                assert not page.wrong, (part.__name__, page.wrong)
        island(base)
        phone(base)
        plain(base)
    print('SUPERATA: reading')


if __name__ == '__main__':
    main()
