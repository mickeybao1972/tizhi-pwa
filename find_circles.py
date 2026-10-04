import sys
sys.stdout.reconfigure(encoding='utf-8')
with open('index.html','r',encoding='utf-8') as f:
    t=f.read()

# 找 renderSheHuiGuanXi 函数中画十神圈的代码
idx=t.find('function renderSheHuiGuanXi')

# 找画十神节点的代码，搜索 r= 或 circle 在 rels 循环中
seg = t[idx:idx+12000]

# 找所有 circle 标签
import re
for m in re.finditer(r'circle', seg):
    pos=idx+m.start()
    print('circle at', pos)
    print(t[pos-50:pos+200])
    print('---')
