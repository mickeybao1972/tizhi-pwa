import sys
sys.stdout.reconfigure(encoding='utf-8')
with open('index.html','r',encoding='utf-8') as f:
    t=f.read()

# 找 renderSheHuiGuanXi 函数中画十神圈的代码
idx=t.find('function renderSheHuiGuanXi')

# 找 svg+= 中画十神圈的代码
seg = t[idx:idx+8000]

# 找所有 fill 属性
import re
for m in re.finditer(r'fill=', seg):
    pos=idx+m.start()
    print('fill at', pos)
    print(t[pos-30:pos+120])
    print('---')
