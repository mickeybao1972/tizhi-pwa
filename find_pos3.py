import sys
sys.stdout.reconfigure(encoding='utf-8')
with open('index.html','r',encoding='utf-8') as f:
    t=f.read()

# 找 renderSheHuiGuanXi 函数中 pos 赋值的地方
idx=t.find('function renderSheHuiGuanXi')

# 找 pos[rels[i].id] 的完整赋值
pos_idx = t.find('pos[rels[i].id]', idx)

# 找 rels 数组定义
rels_idx = t.find('var rels=[', idx)
rels_end = t.find('];', rels_idx)
rels_str = t[rels_idx:rels_end+2]

print('rels 数组:')
print(rels_str)
print()
print('pos 赋值:')
print(t[pos_idx-50:pos_idx+300])
