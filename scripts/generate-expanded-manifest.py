"""Regenerate the expanded asset index and first-frame video posters."""

import json
from pathlib import Path
import re
import subprocess

from PIL import Image


ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / 'public'
ASSETS = PUBLIC / 'assets/expanded'
MANIFEST = ROOT / 'src/data/expanded-assets.json'
FORMATS = {'.webp', '.png', '.jpg', '.jpeg', '.gif', '.svg', '.mp4'}
IMAGE_GROUPS = {
    'i09': '主视觉', 'i10': '吉祥物', 'i11': 'Mockup', 'i12': '图标',
    'i13': '城市全景', 'i14': '深色', 'i15': '四季', 'i16': '纹样',
    'i17': '应用视觉', 'i18': '应用视觉', 'i19': '实验', 'i20': '实验',
}


def public_url(file):
    return '/' + file.relative_to(PUBLIC).as_posix()


def group_for(file):
    folders = file.relative_to(ASSETS).parts
    if 'b-tier' in folders:
        return '实验'
    if file.suffix == '.mp4':
        return {'a-b-videos': 'A 级视频', 's-tier-videos': 'S 级视频'}.get(folders[0], '核心视频')
    for folder, label in [('icons', '图标'), ('stickers', '吉祥物'), ('modules', '模块')]:
        if folder in folders:
            return label
    match = re.search(r'(?:^|-)i(\d{2})', file.stem)
    if match and ('i' + match[1]) in IMAGE_GROUPS:
        return IMAGE_GROUPS['i' + match[1]]
    if 'videos-contact-sheet' in file.stem:
        return '视频总览'
    if folders[0] == 'core':
        return '核心场景与模块'
    return '素材总览'


def inspect(file, old):
    if file.suffix == '.svg':
        return {'kind': 'vector', 'dimensions': '自适应', 'transparency': 'Yes'}
    if file.suffix != '.mp4':
        with Image.open(file) as image:
            has_alpha = 'A' in image.getbands() or 'transparency' in image.info
            return {
                'kind': 'image', 'dimensions': f'{image.width} × {image.height}',
                'transparency': 'Yes' if has_alpha else 'No',
            }

    result = subprocess.run([
        'ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type,width,height',
        '-of', 'json', str(file),
    ], check=True, capture_output=True, text=True)
    streams = json.loads(result.stdout)['streams']
    video = next(stream for stream in streams if stream['codec_type'] == 'video')
    if any(stream['codec_type'] == 'audio' for stream in streams):
        raise ValueError(f'Expected a silent final video: {file}')
    poster = old.get('poster') or public_url(ASSETS / 'posters' / (file.stem + '.webp'))
    poster_file = PUBLIC / poster.lstrip('/')
    if not poster_file.is_file():
        if not poster_file.is_relative_to(ASSETS / 'posters'):
            raise ValueError(f'Missing custom poster: {poster}')
        poster_file.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run([
            'ffmpeg', '-nostdin', '-v', 'error', '-y', '-i', str(file), '-frames:v', '1',
            '-vf', "scale='min(960,iw)':-2", '-c:v', 'libwebp', '-quality', '82', str(poster_file),
        ], check=True)
    return {
        'kind': 'video', 'dimensions': f"{video['width']} × {video['height']}",
        'transparency': 'No', 'poster': poster,
    }


def sources(directory):
    entries = sorted(directory.iterdir(), key=lambda file: file.name)
    yield from (file for file in entries if file.is_file() and file.suffix.lower() in FORMATS)
    for folder in entries:
        if folder.is_dir() and folder != ASSETS / 'posters':
            yield from sources(folder)


def main():
    previous = json.loads(MANIFEST.read_text(encoding='utf-8')) if MANIFEST.exists() else []
    by_source = {item['source']: item for item in previous}
    next_id = max((int(item['id'].split('-')[-1]) for item in previous), default=0) + 1
    records = []
    for file in sources(ASSETS):
        source = file.relative_to(ASSETS).as_posix()
        old = by_source.get(source, {})
        asset_id = old.get('id')
        if asset_id is None:
            asset_id = f'PACK-{next_id:03}'
            next_id += 1
        stem = re.sub(r'-0-[0-9a-f-]{36}$', '', file.stem.removeprefix('media-generation-'))
        records.append({
            'id': asset_id,
            'name': old.get('name', stem.replace('-', ' ').title()),
            'group': group_for(file),
            'path': public_url(file),
            'pack': source.split('/')[0],
            'format': file.suffix[1:].upper(),
            'bytes': file.stat().st_size,
            'source': source,
            **inspect(file, old),
        })
    records.sort(key=lambda item: int(item['id'].split('-')[-1]))
    MANIFEST.write_text(
        json.dumps(records, indent=2, ensure_ascii=False) + '\n', encoding='utf-8', newline='\n',
    )
    print(f'Indexed {len(records)} assets with {sum("poster" in item for item in records)} video posters.')


if __name__ == '__main__':
    main()
