"""Rebuild the browser lab assets in a staging folder with Python 3.13."""
import argparse
import gzip
import hashlib
from io import BytesIO
from pathlib import Path
from urllib.request import urlopen
from zipfile import ZipFile, ZipInfo

PYTHON = 'https://github.com/brettcannon/cpython-wasi-build/releases/download/v3.15.3/python-3.15.3-wasi_sdk-33.zip'
TEAVM = 'https://teavm.org/playground/'
PINS = {
    'python.zip': '5c16423350e8ea3fc91d197ba17a3bff79e3ff17e4378c8e47f8f69be277ae09',
    'compiler.wasm': 'a79245353ac623df4fde5740bb2bedacedc9c98544253f01aa4b63268f9cb8ba',
    'compiler.wasm-runtime.js': '75b2b94394f162c384d42d540836375cdbb0207e6e5605b92a18ce56eb158741',
    'compile-classlib-teavm.bin': '4ed72de9e6ea1b58adfaa1b75c30379d7bccde71c529f795df383d62045367d9',
    'runtime-classlib-teavm.bin': 'e62ab99ce291a3379abc0756a1e80f4796f00c60fee655e488b82e37b469d5b7',
}


def read_uint(buf):
    value = 0
    for index in range(5):
        byte = buf.read(1)[0]
        value |= (byte & 127) << (7 * index)
        if byte < 128:
            return value
    raise ValueError('invalid LEB128')


def uint(value):
    out = bytearray()
    while value >= 128:
        out.append(value % 128 + 128)
        value >>= 7
    out.append(value)
    return bytes(out)


def interpreter(data):
    """Drop debug sections and cap the module's linear memory at 1,536 pages."""
    buf = BytesIO(data)
    out = bytearray(buf.read(8))
    bounded = False
    while tag := buf.read(1):
        section = buf.read(read_uint(buf))
        contents = BytesIO(section)
        if tag == b'\x00':
            name = contents.read(read_uint(contents)).decode()
            if name.startswith(('.debug', 'name', '.zdebug')):
                continue
        if tag == b'\x05':
            count, flags, initial = (read_uint(contents) for _ in range(3))
            if (count, flags, initial) != (1, 0, 640):
                raise ValueError('unexpected memory section')
            section = uint(1) + uint(1) + uint(initial) + uint(1536)
            bounded = True
        out += tag + uint(len(section)) + section
    if not bounded:
        raise ValueError('missing memory section')
    return out


def standard_library(source):
    # Store modules without inner compression. CPython reads the zip from WASI memory.
    buf = BytesIO()
    prefix = 'lib/python3.15/'
    with ZipFile(buf, 'w') as archive:
        for name in sorted(source.namelist()):
            if not name.startswith(prefix) or not name.endswith('.py'):
                continue
            path = name.removeprefix(prefix)
            if path.split('/')[0] in {'test','ensurepip','idlelib','turtledemo','tkinter','venv','lib2to3'}:
                continue
            info = ZipInfo(path)
            info.create_system = 0
            archive.writestr(info, source.read(name))
    return buf.getvalue()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('out', type=Path)
    parser.add_argument('--cache', type=Path, help='Directory of original files for offline processing')
    args = parser.parse_args()

    def read(name):
        if args.cache:
            path = args.cache / name if name == 'python.zip' else args.cache / 'teavm' / name
            data = path.read_bytes()
        else:
            with urlopen(PYTHON if name == 'python.zip' else TEAVM + name, timeout=180) as response:
                data = response.read()
        if hashlib.sha256(data).hexdigest() != PINS[name]:
            raise ValueError('Unexpected upstream bytes for ' + name)
        return data

    files = {name: read(name) for name in PINS}
    args.out.mkdir(parents=True, exist_ok=False)
    with ZipFile(BytesIO(files['python.zip'])) as python:
        result = {
            'LICENSE-python.txt': python.read('LICENSE'),
            'python.bin': gzip.compress(interpreter(python.read('python.wasm')), 6, mtime=0),
            'stdlib.bin': gzip.compress(standard_library(python), 6, mtime=0),
            'javac.bin': gzip.compress(files['compiler.wasm'], 9, mtime=0),
            'sdk.bin': files['compile-classlib-teavm.bin'],
            'classes.bin': files['runtime-classlib-teavm.bin'],
            'compiler.wasm-runtime.js': files['compiler.wasm-runtime.js']
        }
    for name, data in result.items():
        (args.out / name).write_bytes(data)
        print(name, hashlib.sha256(data).hexdigest())


if __name__ == '__main__':
    main()
