"""Ludus Vitae as a reader uses it: the pavement, the hand, time in both directions, the challenges, the atlas, the museum."""

import json
import re
from pathlib import Path

from playwright.sync_api import expect
from served import chromium, ready, report, serve, watched

PAGE = 'gioco-della-vita.html'
BROKEN = re.compile(r'NaN|undefined|Infinity')
ANSWERS = json.loads((Path(__file__).parents[1] / 'unit' / 'answers.json').read_text('utf-8'))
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


def lay(page, points, lattice, odd):
    """From the middle of a clearing, goes with the keys to some points and lays there what is in the hand."""
    steps = page.evaluate(
        """async ([points, lattice, odd]) => {
          const { bent, straight } = await import(new URL('assets/system/forms.mjs', document.baseURI));
          const [a, b] = straight(lattice, [100, 100 + odd]);
          return points.map(([q, r]) => bent(lattice, [a + q, b + r])).map(([x, y]) => [x - 100, y - 100 - odd]);
        }""",
        [points, lattice, odd],
    )
    board = page.locator('.board')
    board.evaluate('node => node.blur()')
    board.focus()
    here = [0, 0]
    for there in steps:
        for axis in (0, 1):
            by = there[axis] - here[axis]
            for _ in range(abs(by)):
                page.keyboard.press(ARROWS[axis][by > 0])
        page.keyboard.press(' ')
        here = there


def answer(page, task, given):
    """Lays the answer of a challenge, its stones or its forms, as the search has written it."""
    odd = task['room'] % 2
    if 'stones' in given:
        lay(page, [[int(v) for v in one.split(',')] for one in given['stones'].split()], task['lattice'], odd)
        return
    for name, a, b, turns, mirrored in given['laid']:
        # The form is taken again from the hand, as it is in the collection.
        card = page.locator('.trail .forms button').nth([one for one, _ in task['hand']].index(name))
        if card.get_attribute('aria-pressed') == 'true':
            card.click()
        page.locator('.trail .forms button').nth([one for one, _ in task['hand']].index(name)).click()
        for command in ['Rifletti'] * mirrored + ['Gira'] * turns:
            press(page, command)
        lay(page, [[a, b]], task['lattice'], odd)


def told(page):
    return page.locator('.trail [role=status]').inner_text()


def challenges(page, base):
    """Every challenge of the six regions is solved with an answer of the search, and receives its marks."""
    ready(page, base + PAGE)
    draw(page, 'piano')
    tasks = page.evaluate(
        "import(new URL('assets/life/trail/regions.mjs', document.baseURI)).then(({ TASKS }) => TASKS)"
    )
    for i, task in enumerate(tasks):
        best = ANSWERS[task['id']]
        page.evaluate(f"location.hash = '#sfida.{i // 10 + 1}.{i % 10 + 1}'")
        expect(page.locator('.trail .when')).to_contain_text(f'· {i % 10 + 1}')
        assert numbers(page)[0] == 0, task['id']
        # Without laying anything a challenge is not won.
        if i % 6 == 0:
            press(page, 'Un aiuto')
        given = best['time']
        answer(page, task, given)
        press(page, 'Fino in fondo')
        assert told(page).startswith('Riuscita'), (task['id'], told(page))
        marks = [int(v.replace('.', '')) for v in page.locator('.marks td:nth-child(2)').all_inner_texts()]
        assert marks == given['marks'][-len(marks) :], (task['id'], marks, given['marks'])
        assert page.locator('.marks .held').count() >= 1, task['id']
    page.goto(base)
    ready(page, base + PAGE + '#sfide')
    expect(page.locator('.chart .solved')).to_have_count(len(tasks))
    expect(page.locator('.chart .when')).to_contain_text(f'Risolte {len(tasks)} su {len(tasks)}')
    report(f'sfide: {len(tasks)} risolte con la tastiera, con le misure della ricerca, e ricordate')


def mistakes(page, base):
    """A challenge that fails can be corrected; what is not allowed is refused; time goes back without changing the marks."""
    ready(page, base + PAGE + '#sfida.1.1')
    lay(page, [[0, 0], [5, 5]], 'square', 0)
    press(page, 'Avvia')
    expect(page.locator('.trail [role=status]')).to_contain_text('volta no')
    press(page, 'Correggi')
    assert numbers(page)[:2] == [0, 2]
    lay(page, [[5, 5], [1, 0], [0, 1]], 'square', 0)
    press(page, 'Un passo')
    board = page.locator('.board')
    board.focus()
    page.keyboard.press(' ')
    expect(page.locator('.said')).to_contain_text('Da capo')
    page.get_by_label('Torna a una generazione passata').focus()
    page.keyboard.press('ArrowLeft')
    assert numbers(page)[0] == 0
    press(page, 'Fino in fondo')
    assert told(page).startswith('Riuscita') and '2' in page.locator('.marks').inner_text()
    press(page, 'Migliora')
    lay(page, [[3, 3], [4, 4]], 'square', 0)
    assert numbers(page)[1] == 4
    expect(page.locator('.said')).to_contain_text('non lo permette')
    # Two runs, one after the other; and a figure that is taken back.
    ready(page, base + PAGE + '#sfida.6.4')
    page.keyboard.press('Escape')
    lay(page, [[10, -10]], 'hexagon', 0)
    expect(page.locator('.said')).to_contain_text('non lo permette')
    lay(page, [[-9, 9]], 'hexagon', 0)
    assert numbers(page)[1] == 10
    expect(page.locator('.trail .left')).to_contain_text('Caso 1 di 2')
    lay(page, [[-9, 7]], 'hexagon', 0)
    assert numbers(page)[1] == 0
    expect(page.locator('.trail .forms button').first).to_have_attribute('aria-pressed', 'true')
    lay(page, [[-9, 9]], 'hexagon', 0)
    press(page, 'Avvia')
    page.click('#tab-pavement')
    page.get_by_label('Generazioni al secondo').fill('30')
    page.wait_for_selector('.trail [role=status]:has-text("Riuscita")', timeout=60000)
    page.click('#tab-trail')
    press(page, 'Tutte le sfide')
    press(page, 'Gioca liberamente')
    assert numbers(page)[1] > 100
    assert page.evaluate('location.hash') == ''
    expect(page.get_by_role('button', name='Riempi a caso')).to_be_visible()
    report('sfide: errori da correggere, mosse rifiutate, due casi, tempo che torna indietro')


def day(page, base):
    """The challenge of the day: the same for a date, solved with its own beginning and told to others."""
    ready(page, base + PAGE + '#oggi')
    drawn = page.evaluate(
        """async () => {
          const at = name => import(new URL('assets/' + name, document.baseURI));
          const [{ taskOf, dayOf }, { disc, covered }, { clearing }, { Board }] = await Promise.all(
            ['life/trail/daily.mjs', 'system/forms.mjs', 'life/clearing.mjs', 'system/life.mjs'].map(at));
          const { task, marks } = taskOf(dayOf(new Date()));
          const { wide, high, middle, open } = clearing(task.lattice, task.room);
          const board = new Board(task.lattice, wide, high, undefined, open);
          const places = disc(3, task.lattice);
          const wanted = String(covered(board, task.lit[0], middle).sort((a, b) => a - b));
          // The beginning is found again by trying them all, up to so many.
          for (let i = 0; i < 4e5; i++) {
            const some = Array.from({ length: marks[0] }, () => places[Math.floor(Math.random() * places.length)]);
            board.clear();
            for (const place of covered(board, some, middle)) board.set(place, true);
            for (let t = 0; t < marks[1]; t++) board.step();
            if (String([...board.cells.keys()].filter(k => board.cells[k])) === wanted)
              return { task, stones: [...new Set(some.map(String))].map(one => one.split(',').map(Number)) };
          }
          return { task, stones: null };
        }"""
    )
    if drawn['stones']:
        lay(page, drawn['stones'], drawn['task']['lattice'], 0)
        press(page, 'Fino in fondo')
        assert told(page).startswith('Riuscita'), told(page)
        expect(page.locator('.trail')).to_contain_text('Giorni di seguito: 1')
        press(page, 'Racconta')
        expect(page.locator('.said')).not_to_have_text('')
        press(page, 'Tutte le sfide')
        expect(page.locator('.chart .day')).to_contain_text('riuscita')
    report('sfida del giorno: ' + ('disegnata e raccontata' if drawn['stones'] else 'aperta'))


def compose(page, base):
    """A challenge composed on the bench, solved, sent with the address, opened by another reader."""
    page.goto(base)
    ready(page, base + PAGE + '#sfide')
    page.keyboard.press('Escape')
    page.click('#tab-trail')
    press(page, 'Componi una sfida')
    expect(page.get_by_role('button', name='Mettila alla prova')).to_be_disabled()
    page.get_by_role('combobox', name='Posti').last.select_option(label='quadrati')
    lay(page, [[0, 0], [1, 0]], 'square', 0)
    press(page, 'Posti accesi')
    lay(page, [[0, -1]], 'square', 0)
    press(page, 'Mettila alla prova')
    lay(page, [[-1, 0]], 'square', 0)
    press(page, 'Fino in fondo')
    assert told(page).startswith('Riuscita'), told(page)
    press(page, 'Manda la sfida')
    address = page.evaluate('location.hash')
    assert re.fullmatch(r'#gara\.q\.4\.r\.12-12-2o\.12-11-o\.1-1-5', address), address
    page.goto(base)
    ready(page, base + PAGE + address)
    expect(page.locator('.trail .when')).to_contain_text('altro lettore')
    assert numbers(page)[1] == 2
    for wrong in (
        address.replace('.q.', '.z.'),
        address.replace('2o', '99o'),
        address.replace('.r.', '.r9.'),
        address.replace('.4.', '.0.'),
        '#gara.q.4.<b>',
        '#sfida.7.1',
        '#sfida.1.11',
    ):
        page.goto(base)
        ready(page, base + PAGE + wrong)
        assert numbers(page)[1] > 100, wrong
    report('banco: una sfida composta, risolta e mandata; sette indirizzi guasti non fanno nulla')


def duel(page, base):
    """A whole match against the computer, some moves between two people, and what is not allowed."""
    ready(page, base + 'duello.html')
    page.click('#tab-match')
    page.get_by_role('combobox', name='Disegno').select_option(label='piano')
    page.get_by_role('combobox', name='Contro').select_option(label='il calcolo distratto')
    turn = page.locator('.turn')
    board = page.locator('.board')
    expect(turn).to_contain_text('Sassi in mano: 2')
    board.focus()
    page.keyboard.press(' ')
    expect(turn).to_contain_text('Sassi in mano: 1')
    page.keyboard.press(' ')
    expect(turn).to_contain_text('Sassi in mano: 2')
    for _ in range(3):
        page.keyboard.press(' ')
        page.keyboard.press('ArrowDown')
    expect(turn).to_contain_text('La mano è vuota')
    press(page, 'Riprendi')
    press(page, 'Anteprima')
    pressing = page.get_by_role('button', name='Passi una generazione', exact=True)
    for number in range(1, 11):
        if 'Vince' in turn.inner_text():
            break
        expect(page.locator('.numbers')).to_contain_text(f'turno {number} di 10')
        pressing.click()
        page.wait_for_function(
            """() => /Vince|pari|Tocca al colore Verde/.test(document.querySelector('.turn').innerText)""",
            timeout=20000,
        )
    expect(turn).to_have_text(re.compile('Vince il colore (Verde|Ambra)|sono pari'))
    page.get_by_role('combobox', name='Contro').select_option(label='un’altra persona')
    pressing.click()
    expect(turn).to_contain_text('Tocca al colore Ambra')
    pressing.click()
    expect(page.locator('.numbers')).to_contain_text('turno 2 di 10')
    page.get_by_role('combobox', name='Contro').select_option(label='il calcolo lungimirante')
    page.get_by_role('combobox', name='Comincia').select_option(label='l’altro')
    expect(turn).to_contain_text('Tocca al colore Ambra', timeout=20000)
    report('duello: una partita intera contro il calcolo, due persone, i sassi ripresi, chi comincia')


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
            mistakes(page, base)
            day(page, base)
            compose(page, base)
            duel(page, base)
            rooms(page, base)
            assert not page.wrong, page.wrong
        relief(base)
        moving(base)
        finger(base)
    print('SUPERATA: ludus')


if __name__ == '__main__':
    main()
