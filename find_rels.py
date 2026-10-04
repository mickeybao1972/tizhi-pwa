import sys
sys.stdout.reconfigure(encoding='utf-8')
with open('index.html','r',encoding='utf-8') as f:
    t=f.read()

# 找 renderSheHuiGuanXi 函数中 rels 数组定义
idx=t.find('function renderSheHuiGuanXi')
rels_idx = t.find('var rels=[', idx)
print('rels at', rels_idx)
print(t[rels_idx:rels_idx+800])
