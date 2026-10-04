import sys
sys.stdout.reconfigure(encoding='utf-8')
with open('index.html','r',encoding='utf-8') as f:
    t=f.read()

# 找 renderSheHuiGuanXi 函数中画圈的代码
idx=t.find('function renderSheHuiGuanXi')

# 找内圈和外圈 circle 的 fill 属性
seg = t[idx:idx+12000]

# 找 p.color 的使用
import re
for m in re.finditer(r'fill=.', seg):
    pos=idx+m.start()
    print('fill at', pos)
    print(t[pos-20:pos+80])
    print('---')
