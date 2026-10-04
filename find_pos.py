import sys
sys.stdout.reconfigure(encoding='utf-8')
with open('index.html','r',encoding='utf-8') as f:
    t=f.read()

# 找 renderSheHuiGuanXi 函数中 pos 赋值的地方
idx=t.find('function renderSheHuiGuanXi')

# 找 pos[rels[i].id] 赋值
seg = t[idx:idx+12000]

# 找 pos[rels[i].id] 的完整赋值
pos_idx = seg.find('pos[rels[i].id]')
print('pos[rels[i].id] at', idx+pos_idx)
print(t[idx+pos_idx-50:idx+pos_idx+300])
