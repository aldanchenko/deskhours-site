"""Screenshots and social images for the site, from the app's own tour.

    python3 _src/images.py <dir>

<dir> holds a folder per language (en/, de/, es/, fr/, pt/, ru/, uk/), each the
output of the app repo's
`tool/screenshot_tour.sh <simulator-id> <dir>/<lang> <lang>`. Writes
assets/img/shots/<lang>/<name>.webp (540 wide) and assets/img/og-<lang>.png
(1200×630). Needs Pillow with WebP.
"""

import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

SITE = Path(__file__).resolve().parent.parent
ICON = SITE / 'assets/img/apple-touch-icon.png'

# Site name → the tour's capture.
SHOTS = {
    'today': '01_today',
    'running': '02_today_running',
    'sessions': '04_sessions',
    'stats': '06_stats',
    'tags': '07b_stats_tags_month',
    'end-of-day': '11_end_of_day',
    'plan': '12_shutdown_ritual',
}

# iPhone and iPad only until the Mac app is in the App Store (IND-189).
TAGLINE = {
    'en': ('The work-hours tracker', 'that tells you to stop', 'iPhone & iPad'),
    'de': ('Der Arbeitszeit-Tracker,', 'der dir sagt, wann Schluss ist', 'iPhone & iPad'),
    'es': ('El control de horas', 'que te dice cuándo parar', 'iPhone y iPad'),
    'fr': ('Le suivi des heures', 'qui vous dit d’arrêter', 'iPhone et iPad'),
    'pt': ('O controle de horas', 'que diz quando parar', 'iPhone e iPad'),
    'ru': ('Трекер рабочего времени,', 'который напомнит остановиться', 'iPhone и iPad'),
    'uk': ('Трекер робочого часу,', 'який нагадає зупинитися', 'iPhone і iPad'),
}

FONT = '/System/Library/Fonts/SFNS.ttf'


def font(size, weight):
    # SF's axes: width, optical size, grade, weight.
    f = ImageFont.truetype(FONT, size)
    f.set_variation_by_axes([100, min(max(size / 2, 17), 96), 400, weight])
    return f


def rounded(img, radius):
    mask = Image.new('L', img.size, 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, *img.size), radius, fill=255)
    out = img.convert('RGBA')
    out.putalpha(mask)
    return out


def shots(lang, src):
    dest = SITE / 'assets/img/shots' / lang
    dest.mkdir(parents=True, exist_ok=True)
    for name, capture in SHOTS.items():
        img = Image.open(src / f'{capture}.png').convert('RGB')
        img = img.resize((540, round(img.height * 540 / img.width)), Image.LANCZOS)
        img.save(dest / f'{name}.webp', 'WEBP', quality=82, method=6)


def og(lang, src):
    w, h = 1200, 630
    top, bottom = (59, 130, 246), (29, 78, 216)
    card = Image.new('RGB', (w, h))
    draw = ImageDraw.Draw(card)
    for y in range(h):
        t = y / (h - 1)
        draw.line([(0, y), (w, y)], fill=tuple(round(a + (b - a) * t) for a, b in zip(top, bottom)))

    # The running timer, cut off at the bottom like a phone rising into view.
    phone = Image.open(src / f"{SHOTS['running']}.png").convert('RGB')
    pw = 360
    phone = phone.resize((pw, round(phone.height * pw / phone.width)), Image.LANCZOS)
    phone = rounded(phone, 40)
    card.paste(phone, (w - pw - 56, 70), phone)

    icon = Image.open(ICON).convert('RGBA').resize((112, 112), Image.LANCZOS)
    card.paste(rounded(icon, 26), (72, 82), rounded(icon, 26))

    first, second, devices = TAGLINE[lang]
    draw.text((72, 236), 'Desk Hours', font=font(80, 800), fill='white')
    sub = font(36, 600)
    draw.text((72, 346), first, font=sub, fill='white')
    draw.text((72, 392), second, font=sub, fill='white')
    draw.text((72, 500), devices, font=font(28, 600), fill=(214, 228, 255))
    card.save(SITE / f'assets/img/og-{lang}.png', optimize=True)


def main():
    root = Path(sys.argv[1])
    for lang in TAGLINE:
        src = root / lang
        shots(lang, src)
        og(lang, src)
        print(lang, 'ok')


if __name__ == '__main__':
    main()
