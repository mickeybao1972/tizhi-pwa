import sys
sys.stdout.reconfigure(encoding='utf-8')
with open('index.html','r',encoding='utf-8') as f:
    t=f.read()

# 找 renderSheHuiGuanXi 函数中画十神圈的代码
idx=t.find('function renderSheHuiGuanXi')

# 找 p.color 赋值的地方
seg = t[idx:idx+12000]

# 找 p.color 或 color 赋值
import re
for m in re.finditer(r'\.color', seg):
    pos=idx+m.start()
    print('color at', pos)
    print(t[pos-100:pos+100])
    print('---')
