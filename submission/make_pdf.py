from pathlib import Path
import sys

WIDTH = 612
HEIGHT = 792
LEFT = 60
TOP = 735
LEADING = 21
MAX_CHARS = 78


def escape(text):
    return text.replace('\\', '\\\\').replace('(', '\\(').replace(')', '\\)')


def wrap(text):
    if len(text) <= MAX_CHARS:
        return [text]
    chunks = []
    while text:
        if len(text) <= MAX_CHARS:
            chunks.append(text)
            break
        split = max(text.rfind('/', 0, MAX_CHARS), text.rfind(' ', 0, MAX_CHARS))
        if split < 20:
            split = MAX_CHARS
        chunks.append(text[:split + 1] if text[split:split + 1] in ('/', ' ') else text[:split])
        text = text[split:].lstrip('/ ')
    return chunks


def build(lines, output):
    ops = ['BT', '1 0 0 1 0 0 Tm', f'{LEADING} TL', f'{LEFT} {TOP} Td']
    for text, size, bold in lines:
        ops.append(f"/{'F2' if bold else 'F1'} {size} Tf")
        ops.append(f'({escape(text)}) Tj')
        ops.append('T*')
    ops.append('ET')
    stream = '\n'.join(ops).encode('latin-1', 'replace')

    objects = [
        b'<< /Type /Catalog /Pages 2 0 R >>',
        b'<< /Type /Pages /Kids [3 0 R] /Count 1 >>',
        (b'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + str(WIDTH).encode() + b' ' + str(HEIGHT).encode() +
         b'] /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> /Contents 4 0 R >>'),
        b'<< /Length ' + str(len(stream)).encode() + b' >>\nstream\n' + stream + b'\nendstream',
        b'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>',
        b'<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>',
    ]

    pdf = bytearray(b'%PDF-1.4\n%\xe2\xe3\xcf\xd3\n')
    offsets = [0]
    for number, body in enumerate(objects, 1):
        offsets.append(len(pdf))
        pdf += f'{number} 0 obj\n'.encode() + body + b'\nendobj\n'

    startxref = len(pdf)
    pdf += f'xref\n0 {len(objects) + 1}\n'.encode()
    pdf += b'0000000000 65535 f \n'
    for offset in offsets[1:]:
        pdf += f'{offset:010d} 00000 n \n'.encode()
    pdf += (f'trailer\n<< /Size {len(objects) + 1} /Root 1 0 R >>\n'
            f'startxref\n{startxref}\n%%EOF\n').encode()

    Path(output).write_bytes(pdf)


def make(github_url, vercel_url, output):
    lines = [
        ('Assessment 1: Frontend Deployment on Vercel', 16, True),
        ('', 10, False),
        ('Live Deployment Link:', 12, True),
    ]
    lines += [(chunk, 11, False) for chunk in wrap(vercel_url)]
    lines += [
        ('', 10, False),
        ('GitHub Repository Link:', 12, True),
    ]
    lines += [(chunk, 11, False) for chunk in wrap(github_url)]
    lines += [
        ('', 10, False),
        ('Project: Wanderly - responsive travel discovery frontend', 10, False),
        ('Built with React + Vite. Deployed on Vercel from a public GitHub repository.', 10, False),
    ]
    build(lines, output)
    print(f'Created {output}')


if __name__ == '__main__':
    github = sys.argv[1] if len(sys.argv) > 1 else 'PASTE_PUBLIC_GITHUB_REPOSITORY_URL_HERE'
    vercel = sys.argv[2] if len(sys.argv) > 2 else 'PASTE_PUBLIC_VERCEL_DEPLOYMENT_URL_HERE'
    destination = sys.argv[3] if len(sys.argv) > 3 else str(Path(__file__).with_name('Assessment1_Frontend_Deployment.pdf'))
    make(github, vercel, destination)
