"""Ludus Vitae as a reader uses it: the pavement, the hand, time in both directions, the challenges, the atlas, the museum."""

import re

from playwright.sync_api import expect
from served import chromium, ready, report, serve, watched

PAGE = 'gioco-della-vita.html'
BROKEN = re.compile(r'NaN|undefined|Infinity')
ARROWS = (('ArrowLeft', 'ArrowRight'), ('ArrowUp', 'ArrowDown'))


def numbers(page):
    """Generation, stones, places."""
    text = page.locator('.numbers').inner_text()
    assert not BROKEN.search(text), text
    return [int(one.replace('.', '')) for one in re.findall(r'\d[\d.]*', text)]


def press(page, name):
    page.get_by_role('button', name=name, exact=True).click()


def draw(page, kind):
    """Chooses the drawing, in relief or flat."""
    page.click('#tab-pavement')
    page.get_by_role('combobox', name='Disegno').select_option(label=kind)
    page.click('#tab-forms')


def play_freely(page, base):
    ready(page, base + PAGE)
    draw(page, 'piano')
    board = page.locator('.board')
    generation, stones, places = numbers(page)
    assert generation == 0 and 0.3 < stones / places < 0.5
    press(page, 'Svuota')
    assert numbers(page)[1] == 0
    # Two stones side by side by the keyboard: a pair, which beats.
    board.focus()
    page.keyboard.press(' ')
    page.keyboard.press('ArrowRight')
    page.keyboard.press(' ')
    assert numbers(page)[1] == 2
    for _ in range(3):
        press(page, 'Un passo')
    expect(page.locator('.said')).to_contain_text('ogni 2')
    page.click('#tab-people')
    expect(page.locator('#panel-people tbody tr').first).to_contain_text('coppia')
    # A stone by the mouse, then a line of them.
    press(page, 'Svuota')
    box = board.bounding_box()
    page.mouse.click(box['x'] + box['width'] / 3, box['y'] + box['height'] / 2)
    assert numbers(page)[1] == 1
    page.mouse.move(box['x'] + box['width'] * 0.3, box['y'] + box['height'] * 0.6)
    page.mouse.down()
    page.mouse.move(box['x'] + box['width'] * 0.6, box['y'] + box['height'] * 0.6, steps=30)
    page.mouse.up()
    assert numbers(page)[1] > 10
    report('selciato: sassi con la tastiera e con il mouse, e la coppia riconosciuta')


def hold(page):
    """The hand: every figure of both boards, turned and laid; one is picked up and kept."""
    middle = "document.querySelector('.board').focus()"
    for lattice in ('quadrati', 'esagoni'):
        page.click('#tab-pavement')
        page.get_by_role('combobox', name='Posti').select_option(label=lattice)
        page.click('#tab-forms')
        for i in range(page.locator('.hand > .forms').first.locator('button').count()):
            press(page, 'Svuota')
            page.locator('.hand > .forms').first.locator('button').nth(i).click()
            press(page, 'Gira')
            press(page, 'Rifletti')
            page.evaluate(middle)
            page.keyboard.press(' ')
            stones = numbers(page)[1]
            assert stones > 1, (lattice, i)
            press(page, 'Un passo')
            assert numbers(page)[0] == 1
            press(page, 'Posa la mano')
        page.click('#tab-pavement')
        page.get_by_role('button', name='Riporta la regola').click()
    page.click('#tab-forms')
    press(page, 'Svuota')
    page.get_by_role('button', name='trottola').click()
    page.evaluate(middle)
    page.keyboard.press(' ')
    press(page, 'Posa la mano')
    press(page, 'Prendi una figura dal selciato')
    for key in ('ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'):
        page.evaluate(middle)
        page.keyboard.press(' ')
        if page.get_by_role('button', name='Conserva').is_visible():
            break
        page.keyboard.press(key)
    press(page, 'Conserva')
    expect(page.get_by_role('heading', name='La mia raccolta')).to_be_visible()
    page.reload()
    page.wait_for_selector('html[data-ready=true]')
    expect(page.locator('.hand > .forms').last.locator('button')).to_have_count(1)
    report('mano: ogni figura si gira, si riflette e si posa; una presa dal selciato resta nella raccolta')


def go_back(page):
    press(page, 'Riempi a caso')
    for _ in range(12):
        press(page, 'Un passo')
    late = numbers(page)
    cursor = page.get_by_label('Torna a una generazione passata')
    cursor.focus()
    for _ in range(8):
        page.keyboard.press('ArrowLeft')
    assert numbers(page)[0] == 4 and numbers(page)[1] > late[1]
    for _ in range(8):
        press(page, 'Un passo')
    assert numbers(page) == late, (numbers(page), late)
    page.get_by_role('button', name='Anteprima').click()
    press(page, 'Un passo')
    page.get_by_role('button', name='Anteprima').click()
    # The ash: the pavement calms down, is struck, and calms down again.
    page.click('#tab-pavement')
    page.get_by_label('Generazioni al secondo').fill('30')
    shares = []
    for command in ('Avvia', 'Colpisci'):
        press(page, command)
        expect(page.locator('.said')).to_contain_text('la figura si ripete', timeout=90000)
        _, stones, places = numbers(page)
        shares.append(round(100 * stones / places, 1))
    assert all(0.4 < share < 4 for share in shares), shares
    press(page, 'Ferma')
    report(
        f'tempo: si torna indietro e si riprende; ceneri al {shares[0]}% e, dopo un colpo, al {shares[1]}%'
    )


def share(page, base):
    press(page, 'Svuota')
    page.click('#tab-forms')
    page.get_by_role('button', name='rosa').click()
    page.evaluate("document.querySelector('.board').focus()")
    page.keyboard.press(' ')
    press(page, 'Condividi')
    address = page.evaluate('location.hash')
    assert address.startswith('#e.2-35.') and len(address) < 80, address
    page.goto(base)
    ready(page, base + PAGE + address)
    assert numbers(page)[:2] == [0, 12]
    # What does not have the form of an address is as if it were not there.
    for wrong in ('#e.2-35.<b>', '#q.3-23.99999o', '#e.9-9.2o', '#testo'):
        page.goto(base)
        ready(page, base + PAGE + wrong)
        assert numbers(page)[1] > 100, wrong
    report('condivisione: una figura viaggia nell’indirizzo, e un indirizzo guasto non fa nulla')


def moves(page, task, odd):
    """From the middle of the pavement, the keys that lay the answer of a challenge; odd: whether the middle is on an odd row."""
    return page.evaluate(
        """async ([id, odd]) => {
          const [{ PATH, pointsOf }, { bent, straight }] = await Promise.all(
            ['life/path.mjs', 'system/forms.mjs'].map(name => import(new URL('assets/' + name, document.baseURI))));
          const { lattice, solved } = PATH.find(one => one.id === id);
          const [a, b] = straight(lattice, [100, 100 + odd]);
          return (solved.stones ? pointsOf(solved.stones) : [solved.at]).map(([q, r]) => {
            const [x, y] = bent(lattice, [a + q, b + r]);
            return [x - 100, y - 100 - odd];
          });
        }""",
        [task, odd],
    )


def solve(page, task, turns, odd):
    """Lays the answer by the keyboard and lets time go until the challenge is decided."""
    if turns is not None:
        page.click('#tab-forms')
        for _ in range(turns):
            press(page, 'Gira')
    page.evaluate("document.querySelector('.board').blur()")
    page.evaluate("document.querySelector('.board').focus()")
    here = [0, 0]
    for there in moves(page, task, odd):
        for axis in (0, 1):
            by = there[axis] - here[axis]
            for _ in range(abs(by)):
                page.keyboard.press(ARROWS[axis][by > 0])
        page.keyboard.press(' ')
        here = there
    press(page, 'Avvia')
    page.wait_for_selector(
        '.trail [role=status]:has-text("Riuscita"), .trail [role=status]:has-text("volta no")'
    )
    return 'Riuscita' in page.locator('.trail [role=status]').inner_text()


def challenges(page, base):
    ready(page, base + PAGE)
    page.click('#tab-pavement')
    page.get_by_label('Generazioni al secondo').fill('30')
    tasks = page.evaluate(
        """import(new URL('assets/life/path.mjs', document.baseURI))
             .then(({ PATH }) => PATH.map(({ id, solved }) => [id, solved.turns ?? null]))"""
    )
    page.click('#tab-trail')
    for i, (task, turns) in enumerate(tasks):
        page.locator('.trail li button').nth(i).click()
        if turns is None:
            press(page, 'Un aiuto')
            press(page, 'Ricomincia')
        if not solve(page, task, turns, 0):
            press(page, 'Ricomincia')
            assert solve(page, task, turns, 1), task
        press(page, 'Tutte le sfide')
    expect(page.locator('.trail .solved')).to_have_count(len(tasks))
    page.reload()
    page.wait_for_selector('html[data-ready=true]')
    expect(page.locator('.trail .solved')).to_have_count(len(tasks))
    report(f'sfide: {len(tasks)} risolte con la tastiera, e ricordate alla visita seguente')


def rooms(page, base):
    ready(page, base + 'atlante-delle-regole.html')
    chosen = page.locator('.chosen')
    expect(chosen.locator('h2')).to_have_text('Nasce accanto a 2. Resta accanto a 3, 5.')
    page.locator('.map').focus()
    page.keyboard.press('ArrowDown')
    expect(chosen.locator('h2')).not_to_have_text('Nasce accanto a 2. Resta accanto a 3, 5.')
    box = page.locator('.map').bounding_box()
    page.mouse.click(box['x'] + box['width'] * 0.7, box['y'] + box['height'] * 0.6)
    expect(chosen.locator('dl')).to_contain_text('resta agitata')
    page.get_by_role('button', name='Favo').click()
    rule = chosen.locator('h2').inner_text()
    page.get_by_role('link', name='Portala sull’isola').click()
    page.wait_for_selector('html[data-ready=true]')
    expect(page.locator('.rule-text')).to_have_text(rule)
    ready(page, base + 'museo-dei-periodi.html')
    shown = page.locator('.museum canvas').count()
    assert shown >= 12, shown
    assert not BROKEN.search(page.locator('.museum').inner_text())
    page.locator('.museum a').nth(1).click()
    page.wait_for_selector('html[data-ready=true]')
    assert numbers(page)[1] == 6
    report(
        f'stanze: una regola dell’atlante e una figura del museo arrivano sull’isola; {shown} periodi esposti'
    )


def relief(base):
    """The drawing in relief, which here is made without a graphics card, in a small window."""
    with chromium(viewport={'width': 480, 'height': 420}, reduced_motion='reduce') as context:
        page = watched(context, base)
        page.set_default_timeout(120000)
        ready(page, base + PAGE)
        draw(page, 'in rilievo')
        page.click('#tab-forms')  # on a narrow screen it closes, and the island is seen
        press(page, 'Svuota')
        # A touch lays a stone where the eye sees it: another touch on the same point takes it away.
        press(page, 'Da vicino')
        for x, y in ((240, 150), (120, 130), (330, 170)):
            page.locator('.board').click(position={'x': x, 'y': y})
            assert numbers(page)[1] == 1, (x, y)
            page.locator('.board').click(position={'x': x, 'y': y})
            assert numbers(page)[1] == 0, (x, y)
        for lattice in ('quadrati', 'esagoni'):
            page.click('#tab-pavement')
            page.get_by_role('combobox', name='Posti').select_option(label=lattice)
            page.get_by_role('combobox', name='Isola').select_option(label='grande')
            assert numbers(page)[2] > 200000
            press(page, 'Un passo')
            page.get_by_role('combobox', name='Isola').select_option(label='piccola')
            page.click('#tab-pavement')
        page.click('#theme')
        page.click('#theme')
        assert not page.wrong, page.wrong
    report(
        'rilievo: il tocco cade dove si guarda; esagoni e quadrati, isola piccola e grande, giorno e notte'
    )


def moving(base):
    """Without the preference for less motion the columns rise, and time goes on by itself until it is stopped."""
    with chromium() as context:
        page = watched(context, base)
        ready(page, base + PAGE)
        press(page, 'Avvia')
        page.wait_for_timeout(1500)
        press(page, 'Ferma')
        held = numbers(page)
        assert held[0] >= 3
        page.wait_for_timeout(600)
        assert numbers(page) == held
        assert not page.wrong, page.wrong
    report('il corso si avvia e si ferma')


def finger(base):
    """On a phone a touch lays a stone."""
    with chromium(viewport={'width': 390, 'height': 800}, has_touch=True, is_mobile=True) as context:
        page = watched(context, base)
        ready(page, base + PAGE)
        press(page, 'Svuota')
        for left in (1, 0):
            page.locator('.board').tap(position={'x': 200, 'y': 320})
            assert numbers(page)[1] == left
        assert not page.wrong, page.wrong
    report('telefono: un tocco posa un sasso, un altro lo toglie')


def main():
    with serve() as base:
        with chromium(reduced_motion='reduce') as context:
            context.grant_permissions(['clipboard-read', 'clipboard-write'])
            page = watched(context, base)
            play_freely(page, base)
            hold(page)
            go_back(page)
            share(page, base)
            challenges(page, base)
            rooms(page, base)
            assert not page.wrong, page.wrong
        relief(base)
        moving(base)
        finger(base)
    print('SUPERATA: ludus')


if __name__ == '__main__':
    main()
