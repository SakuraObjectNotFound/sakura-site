"""Render the integer-array algorithms as readable Java, JS and TS functions.

Only parses the small set of constructs used by the hand-written routines in
this directory. This is a maintainer tool. The website never translates user input.
"""
import ast
import inspect


class Renderer:
    def __init__(self, mode, name, string=False):
        self.java = mode == 'java'
        self.ts = mode == 'ts'
        self.name = name
        self.string = string
        self.types = {}
        self.step = '    ' if self.java else '  '
        self.lines = []

    def exp(self, expr):
        e = self.exp
        match expr:
            case ast.Name(id=name):
                return name
            case ast.Constant(value=v):
                assert isinstance(v, int)
                return str(v)
            case ast.UnaryOp(op=ast.USub(), operand=x):
                return '-' + e(x)
            case ast.UnaryOp(op=ast.Not(), operand=x):
                return '!(' + e(x) + ')'
            case ast.BinOp(left=a, op=op, right=b):
                if isinstance(op,ast.FloorDiv):
                    q = e(a) + ' / ' + e(b)
                    return '(' + q + ')' if self.java else 'Math.floor(' + q + ')'
                operator = {ast.Add:'+', ast.Sub:'-', ast.Mult:'*', ast.Mod:'%', ast.BitXor:'^',
                            ast.BitAnd:'&', ast.BitOr:'|', ast.LShift:'<<', ast.RShift:'>>'}[type(op)]
                return '(' + e(a) + ' ' + operator + ' ' + e(b) + ')'
            case ast.BoolOp(op=op,values=items):
                join = ' && ' if isinstance(op,ast.And) else ' || '
                return '(' + join.join(e(x) for x in items) + ')'
            case ast.Compare(left=a,ops=[op],comparators=[b]):
                operator = {ast.Eq:'==' if self.java else '===', ast.NotEq:'!=' if self.java else '!==',
                            ast.Lt:'<', ast.LtE:'<=', ast.Gt:'>', ast.GtE:'>='}[type(op)]
                return e(a) + ' ' + operator + ' ' + e(b)
            case ast.IfExp(test=t,body=a,orelse=b):
                return '(' + e(t) + ' ? ' + e(a) + ' : ' + e(b) + ')'
            case ast.Subscript(value=a,slice=ast.Slice(lower=None,upper=b)):
                return f'Arrays.copyOf({e(a)}, {e(b)})' if self.java else f'{e(a)}.slice(0, {e(b)})'
            case ast.Subscript(value=a,slice=b):
                return e(a) + '[' + e(b) + ']'
            case ast.Call(func=ast.Name(id='len'),args=[a]):
                return e(a) + ('.length()' if self.java and self.string and e(a)=='values' else '.length')
            case ast.Call(func=ast.Name(id='ord'),args=[ast.Subscript(value=a,slice=b)]):
                if self.java:
                    return f'{e(a)}.charAt({e(b)})'
                return f'{e(a)}.charCodeAt({e(b)})'
            case ast.Call(func=ast.Name(id=name),args=items) if name in ('abs','min','max'):
                return 'Math.' + name + '(' + ', '.join(e(x) for x in items) + ')'
            case ast.Call(func=ast.Attribute(value=a,attr='get'),args=[key,default]):
                if self.java:
                    return f'{e(a)}.getOrDefault({e(key)}, {e(default)})'
                return f'({e(a)}.get({e(key)}) ?? {e(default)})'
            case _:
                raise ValueError(ast.dump(expr))

    def assign(self, target, value, depth):
        e = self.exp
        name = e(target)
        kind = 'int'
        if isinstance(value,ast.Dict):
            kind = 'map'
            text = 'new HashMap<>()' if self.java else 'new Map<number, number>()' if self.ts else 'new Map()'
        elif isinstance(value,ast.BinOp) and isinstance(value.left,ast.List):
            assert isinstance(value.op,ast.Mult)
            size, fill = e(value.right), e(value.left.elts[0])
            kind = 'array'
            text = f'new int[{size}]' if self.java else f'Array({size}).fill({fill})'
        elif isinstance(value,ast.Call) and isinstance(value.func,ast.Name) and value.func.id=='sorted':
            arr = e(value.args[0])
            kind = 'array'
            text = f'Arrays.copyOf({arr}, {arr}.length)' if self.java else f'[...{arr}].sort((a, b) => a - b)'
        else:
            text = e(value)
        if isinstance(target,ast.Subscript) and self.types.get(e(target.value)) == 'map':
            fn = 'put' if self.java else 'set'
            self.line(depth, f'{e(target.value)}.{fn}({e(target.slice)}, {text});')
            return
        prefix = suffix = ''
        if isinstance(target,ast.Name) and name not in self.types:
            self.types[name] = kind
            if self.java:
                prefix = {'int':'int ', 'array':'int[] ', 'map':'Map<Integer, Integer> '}[kind]
            else:
                prefix = 'let ' if kind=='int' else 'const '
                if self.ts and kind=='array':
                    suffix = ': number[]'
        self.line(depth, prefix + name + suffix + ' = ' + text + ';')
        if self.java and kind=='array':
            if text.startswith('Arrays.copyOf'):
                self.line(depth,f'Arrays.sort({name});')
            elif fill!='0':
                self.line(depth,f'Arrays.fill({name}, {fill});')

    def line(self, depth, text):
        self.lines.append(self.step * depth + text)

    def block(self, body, depth):
        outer = self.types.copy()
        e = self.exp
        for item in body:
            match item:
                case ast.Assign(targets=[target],value=value):
                    self.assign(target, value, depth)
                case ast.AugAssign(target=target,op=op,value=value):
                    operator = {ast.Add:'+=',ast.Sub:'-=',ast.Mult:'*=',ast.BitXor:'^='}[type(op)]
                    self.line(depth, f'{e(target)} {operator} {e(value)};')
                case ast.Return(value=a):
                    self.line(depth, 'return ' + e(a) + ';')
                case ast.Break():
                    self.line(depth,'break;')
                case ast.Continue():
                    self.line(depth,'continue;')
                case ast.If(test=test,body=yes,orelse=no):
                    self.line(depth, 'if (' + e(test) + ') {')
                    self.block(yes,depth+1)
                    if no:
                        self.line(depth,'} else {')
                        self.block(no,depth+1)
                    self.line(depth,'}')
                case ast.While(test=test,body=steps):
                    self.line(depth,'while (' + e(test) + ') {')
                    self.block(steps,depth+1)
                    self.line(depth,'}')
                case ast.For(target=ast.Name(id=i),iter=seq,body=steps):
                    if isinstance(seq,ast.Call):
                        assert seq.func.id=='range'
                        parts = [e(x) for x in seq.args]
                        start, stop, stride = (['0'] if len(parts)==1 else []) + parts + (['1'] if len(parts)<3 else [])
                        check, inc = ('<','++') if stride=='1' else ('>','--')
                        assert stride in ('1','-1')
                        decl = 'int' if self.java else 'let'
                        loop = f'{decl} {i} = {start}; {i} {check} {stop}; {i}{inc}'
                    else:
                        loop = f'int {i} : {e(seq)}' if self.java else f'const {i} of {e(seq)}'
                    self.line(depth,'for (' + loop + ') {')
                    self.block(steps,depth+1)
                    self.line(depth,'}')
                case _:
                    raise ValueError(ast.dump(item))
        self.types = outer

    def render(self, fn):
        tree = ast.parse(inspect.getsource(fn)).body[0]
        is_stage = self.name=='prepare'
        has_k = len(tree.args.args)==2
        if self.java:
            t = 'String' if self.string else 'int[]'
            params = t + ' values' + (', int k' if has_k else '')
            header = 'static ' + ('int[]' if is_stage else 'int') + ' ' + self.name + '(' + params + ')'
        else:
            t = ': string' if self.string else ': number[]'
            params = 'values' + (t if self.ts else '') + ((', k: number' if self.ts else ', k') if has_k else '')
            result = ': number[]' if is_stage else ': number'
            header = 'function ' + self.name + '(' + params + ')' + (result if self.ts else '')
        self.line(0,header+' {')
        self.block(tree.body,1)
        self.line(0,'}')
        return '\n'.join(self.lines)


def versions(fn, name, string=False):
    source = inspect.getsource(fn).strip().replace('def '+fn.__name__+'(', 'def '+name+'(',1)
    return [source] + [Renderer(mode,name,string).render(fn) for mode in ('java','js','ts')]
