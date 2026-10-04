import sys
sys.stdout.reconfigure(encoding='utf-8')
with open('index.html','r',encoding='utf-8') as f:
    t=f.read()

# 找 renderSheHuiGuanXi 函数中 rels 数组定义
idx=t.find('function renderSheHuiGuanXi')
rels_idx = t.find('var rels=[', idx)

# 提取 rels 数组
rels_end = t.find('];', rels_idx)
rels_str = t[rels_idx:rels_end+2]
print(rels_str)
